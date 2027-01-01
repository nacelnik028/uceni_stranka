/* Discord bot na Cloudflare Workers: posílá odkazy na zápisy, zapisuje testy a úkoly do Notionu, hledá v nich, maže je, drží kalendář, rozdává role a každý den dá otázku z IT. */
import { sendMessage } from '../../bot/discord.mjs';
import { describeDate, pragueNow } from './cas.mjs';
import { chooser } from './gemini.mjs';
import { searchWords } from './hledani.mjs';
import { refreshCalendar } from './kalendar.mjs';
import { announceStreak, answerQuiz, dailyQuiz, HOUR, Kviz, quizPlayers, setBoards, setQuiz, setStreaks, STREAK_STEP } from './kviz.mjs';
import { pack, parse, preview, unpack } from './nahled.mjs';
import { openNotion, titleOf } from './notion.mjs';
import { allowedIn, help } from './prikazy.mjs';
import { canPing, greetNewcomers, memberRoles, setArrivals } from './prichod.mjs';
import { assignable, checkNewcomer, powerful, setNewcomer, swapRole } from './role.mjs';
import { clip, plain } from './text.mjs';
import {
  arrivalDone, arrivalsFailed, arrivalsNeedChannel, arrivalsSet, askForNote, askSimilar, boardsSet, canceled, commandFailed, confirmRemoval, MAX_NOTES, newcomerSet, noteLinks, notHere, notionDown, notYours, offerMessage, ownerOnly,
  quizBoard, quizDown, quizNotSet, quizResult, quizSet, removed, removeFailed, removing, roleChanged, roleFailed, roleRefused, savedMessage, saveFailed, saving, serverOnly, streaksSet, tooMany, upcomingMessage,
} from './zpravy.mjs';

export { Kviz, pragueNow }; // Kviz si odtud bere Cloudflare (wrangler.jsonc)

const PRIVATE = 64;

async function signed(request, body, publicKey) {
  const signature = request.headers.get('X-Signature-Ed25519'), timestamp = request.headers.get('X-Signature-Timestamp');
  if (!timestamp || !/^[0-9a-f]{128}$/i.test(signature ?? '')) return false;
  const bytes = hex => Uint8Array.from(hex.match(/../g), pair => parseInt(pair, 16));
  const key = await crypto.subtle.importKey('raw', bytes(publicKey), 'Ed25519', false, ['verify']);
  return crypto.subtle.verify('Ed25519', key, bytes(signature), new TextEncoder().encode(timestamp + body));
}

/* Doplní už odeslanou odpověď. Kdyby byl Discord pozadu, zkusí to za vteřinu znovu. */
async function edit({ application_id, token }, message) {
  for (let attempt = 1; attempt <= 3; attempt += 1) {
    const response = await fetch(`https://discord.com/api/v10/webhooks/${application_id}/${token}/messages/@original`, {
      method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ allowed_mentions: { parse: [] }, ...message }),
    });
    if (response.ok) return;
    console.error(`Discord: úprava zprávy skončila ${response.status}`);
    await new Promise(resolve => setTimeout(resolve, 1000));
  }
}

/* Odpověď na kliknutí, kterou vidí jen ten, kdo klikl */
async function whisper({ application_id, token }, message) {
  const response = await fetch(`https://discord.com/api/v10/webhooks/${application_id}/${token}`, {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ allowed_mentions: { parse: [] }, flags: PRIVATE, ...message }),
  });
  if (!response.ok) console.error(`Discord: odpověď na kliknutí skončila ${response.status}`);
}

/* Proč se příkaz nepovedl, patří jen do kanálu pro chyby (CHYBY). V odpovědi je jen, že to nejde.
   Když kanál není nastavený nebo nefunguje, zůstane důvod v protokolu na Cloudflare. */
async function report(env, name, error, noRight) {
  console.error(`/${name}: ${error.message}`);
  if (!env.CHYBY) return;
  await sendMessage(env.CHYBY, commandFailed(name, error, noRight), { secret: 'DISCORD_WEBHOOK_CHYBY' })
    .catch(problem => console.error(`Kanál pro chyby: ${problem.message}`));
}

/* ---------- /zapis ---------- */

async function sendNotes(interaction, env, text, now) {
  const items = parse(text, { now, picks: [] });
  const subject = items.find(item => item.predmet);
  const words = searchWords(subject ? items.map(item => item.tema).join(' ') : text);
  if (!subject && !words.length) return edit(interaction, askForNote());
  let message;
  try {
    const choose = env.GEMINI_API_KEY && chooser(env.GEMINI_API_KEY, text, MAX_NOTES);
    message = noteLinks({ subject: subject?.predmet, ...await openNotion(env.NOTION_TOKEN).notes({ subject, words, limit: MAX_NOTES + 1, choose }) });
  } catch (error) {
    await edit(interaction, notionDown());
    return report(env, 'zapis', error);
  }
  return edit(interaction, message);
}

/* ---------- /pridej ---------- */

async function save(interaction, env, text, state, force) {
  try {
    const { similar, saved, existing } = await openNotion(env.NOTION_TOKEN).save(parse(text, state), force);
    if (similar !== undefined) return await edit(interaction, askSimilar(text, similar, pack(state)));
    await edit(interaction, savedMessage(text, saved.length > 0, [...saved, ...existing].map(page => ({ title: titleOf(page), url: page.url }))));
    return await refreshCalendar(env, { added: saved });
  } catch (error) {
    await edit(interaction, saveFailed(text, `${force ? 'i' : 'u'}|${pack(state)}`));
    return report(env, 'pridej', error, 'pridej.bez_prava');
  }
}

/* ---------- /kdy ---------- */

function questionFor(text, now) {
  const words = plain(text);
  const tags = /\b(pis|test|zkous|ctvrtlet|prover)/.test(words) ? ['Test'] : /\b(ukol|du\b|odevzd|projekt|referat)/.test(words) ? ['Úkol', 'Projekt'] : ['Test', 'Úkol', 'Projekt'];
  const subject = text ? parse(text, { now, picks: [] }).find(item => item.predmet) : null;
  return { tags, subject, today: now.slice(0, 10) };
}

async function answer(interaction, env, text, now) {
  const question = questionFor(text, now);
  let message;
  try {
    message = upcomingMessage(await openNotion(env.NOTION_TOKEN).upcoming({ ...question, topicOnly: !isOwner(interaction, env) }), question);
  } catch (error) {
    await edit(interaction, notionDown());
    return report(env, 'kdy', error);
  }
  return edit(interaction, message);
}

/* ---------- /smaz ---------- */

async function offerRemoval(interaction, env, text, now) {
  const question = questionFor(text, now);
  let message;
  try {
    const items = await openNotion(env.NOTION_TOKEN).find({ ...question, limit: 25 });
    message = offerMessage(items.map(({ id, title, start }) => ({ value: id, label: clip(title, 100) || 'bez názvu', description: describeDate(start, question.today).when })), question);
  } catch (error) {
    await edit(interaction, notionDown());
    return report(env, 'smaz', error);
  }
  return edit(interaction, message);
}

async function remove(interaction, env, id) {
  let title;
  try {
    title = await openNotion(env.NOTION_TOKEN).trash(id);
  } catch (error) {
    await edit(interaction, removeFailed(id));
    return report(env, 'smaz', error, 'smaz.bez_prava');
  }
  await edit(interaction, removed(title));
  return refreshCalendar(env, { removed: id });
}

/* ---------- /role, /novacek a /prichod ---------- */

const optionsOf = ({ data }) => Object.fromEntries((data.options ?? []).map(({ name, value }) => [name, value]));

async function changeRole(interaction, env) {
  const { clovek, nova, stara } = optionsOf(interaction);
  const { members, roles } = interaction.data.resolved;
  if (!members?.[clovek]) return edit(interaction, notHere(clovek));
  if (!assignable(env, roles[nova])) return edit(interaction, roleRefused('role.nejde'));
  try {
    const result = await swapRole(env, { id: clovek, roles: members[clovek].roles }, nova, stara);
    await edit(interaction, roleChanged(clovek, nova, result));
    return result.error && await report(env, 'role', result.error, 'role.bez_prava');
  } catch (error) {
    await edit(interaction, roleFailed());
    return report(env, 'role', error, 'role.bez_prava');
  }
}

async function changeNewcomer(interaction, env) {
  const { role: id } = optionsOf(interaction);
  const role = id && interaction.data.resolved.roles[id];
  if (role && !assignable(env, role)) return edit(interaction, roleRefused('role.nejde'));
  if (role && powerful(role)) return edit(interaction, roleRefused('role.spravcovska'));
  try {
    if (role) await checkNewcomer(env, role, interaction.application_id);
    await setNewcomer(env, id);
  } catch (error) {
    await edit(interaction, roleFailed());
    return report(env, 'novacek', error, error.text ?? 'role.bez_prava');
  }
  return edit(interaction, newcomerSet(id));
}

async function changeArrivals(interaction, env) {
  const { kanal, ping, role: id } = optionsOf(interaction);
  if ((ping || id) && !kanal) return edit(interaction, arrivalsNeedChannel());
  const role = id && interaction.data.resolved.roles[id];
  if (role && !assignable(env, role)) return edit(interaction, roleRefused('role.nejde'));
  let loud;
  try {
    if (role) await checkNewcomer(env, role, interaction.application_id);
    loud = ping && await canPing(env, interaction.data.resolved.roles[ping], interaction.application_id);
    await setArrivals(env, kanal, ping, role);
  } catch (error) {
    await edit(interaction, arrivalsFailed());
    return report(env, 'prichod', error, error.text ?? 'prichod.bez_prava');
  }
  return edit(interaction, arrivalsSet(kanal, { ping, loud, role: id }));
}

/* Tlačítko pod zprávou o příchodu. Když se to nepovede, zpráva zůstane i s ním a jde to zkusit znovu. */
async function giveByButton(interaction, env, id, role) {
  const { content } = interaction.message;
  try {
    const roles = await memberRoles(env, id);
    if (!roles) return await edit(interaction, arrivalDone(content, notHere(id)));
    const result = await swapRole(env, { id, roles }, role);
    await edit(interaction, arrivalDone(content, roleChanged(id, role, result)));
    return result.error && await report(env, 'prichod', result.error, 'role.bez_prava');
  } catch (error) {
    await whisper(interaction, roleFailed());
    return report(env, 'prichod', error, 'role.bez_prava');
  }
}

/* ---------- /kviz, /serie, /zebricek_kanal a /zebricek ---------- */

/* Příkaz, který k něčemu z kvízu nastaví kanál, a bez kanálu to vypne. save = uložení, answer = odpověď */
const quizChannel = (save, answer) => async (interaction, env) => {
  const { kanal } = optionsOf(interaction);
  try {
    await save(env, kanal);
  } catch (error) {
    await edit(interaction, quizNotSet());
    return report(env, interaction.data.name, error, 'prichod.bez_prava');
  }
  await edit(interaction, answer(kanal));
  return dailyQuiz(env, report); // po zapnutí kvízu přijde první otázka hned
};
const changeQuiz = quizChannel(setQuiz, kanal => quizSet(kanal, HOUR));
const changeStreaks = quizChannel(setStreaks, kanal => streaksSet(kanal, STREAK_STEP));
const changeBoards = quizChannel(setBoards, kanal => boardsSet(kanal, HOUR));

const nameOf = ({ nick, user }) => nick ?? user.global_name ?? user.username;

async function takeAnswer(interaction, env, n, chosen) {
  let result;
  try {
    result = await answerQuiz(env, n, chosen, { id: authorId(interaction), name: nameOf(interaction.member) });
  } catch (error) {
    await edit(interaction, quizDown());
    return report(env, 'kviz', error);
  }
  await edit(interaction, quizResult(result));
  return announceStreak(env, report, authorId(interaction), result);
}

async function showBoard(interaction, env) {
  let players;
  try {
    players = await quizPlayers(env);
  } catch (error) {
    await edit(interaction, quizDown());
    return report(env, 'zebricek', error);
  }
  return edit(interaction, quizBoard(players, authorId(interaction)));
}

/* ---------- /help ---------- */

/* Na serveru ukáže jen to, co jde v kanálu, kde se člověk ptá. */
async function sendHelp(interaction, env, names) {
  let here;
  try {
    here = await allowedIn(env, interaction.application_id, interaction.channel);
  } catch (error) {
    await edit(interaction, help(names));
    return report(env, 'help', error);
  }
  return edit(interaction, help(names, here));
}

/* ---------- příjem zpráv z Discordu ---------- */

const authorId = ({ member, user }) => (member?.user ?? user)?.id;
const isOwner = (interaction, env) => authorId(interaction) === env.OWNER_ID;

/* Co smí i ostatní: příkazy a tlačítka od /pridej (nahled.mjs, zpravy.mjs). Nový příkaz je jen majitele, dokud sem nepřibude. */
const OPEN_COMMANDS = ['zapis', 'pridej', 'kdy', 'zebricek', 'help'];
const OPEN_BUTTONS = ['p', 't', 'u', 'i', 'z'];
const QUIZ_BUTTONS = ['k', 'b']; // pod denní otázkou, kliká každý sám za sebe
const SERVER_COMMANDS = { role: changeRole, novacek: changeNewcomer, prichod: changeArrivals, kviz: changeQuiz, serie: changeStreaks, zebricek_kanal: changeBoards }; // i majitel jen na svém serveru

/* Majitel smí všechno. Ostatní jen na jeho serveru, bez mazání, a klikat jen pod svým vlastním příkazem
   (tlačítka v kanálu vidí každý) a pod denní otázkou. Vrátí odmítnutí, nebo nic, když je to v pořádku. */
function refusal(interaction, env) {
  const { type, member, guild_id: guild, data, message } = interaction;
  const home = env.GUILD_ID && guild === env.GUILD_ID;
  if (isOwner(interaction, env)) return home || !Object.hasOwn(SERVER_COMMANDS, data.name ?? '') ? undefined : serverOnly();
  if (!home) return serverOnly();
  if (type === 3 && QUIZ_BUTTONS.includes(data.custom_id.split('|')[0])) return undefined;
  if (!(type === 2 ? OPEN_COMMANDS.includes(data.name) : OPEN_BUTTONS.includes(data.custom_id.split('|')[0]))) return ownerOnly();
  return type === 2 || message.interaction_metadata?.user?.id === member?.user?.id ? undefined : notYours();
}

/* Každý člověk má vlastní počítadlo, limit je ve wrangler.jsonc. Příkazy jen pro majitele se nepočítají
   a tlačítka taky ne, ať jde rozdělané /pridej dokončit. */
async function overLimit(interaction, env) {
  if (interaction.type !== 2 || !OPEN_COMMANDS.includes(interaction.data.name)) return false;
  return !(await env.LIMIT.limit({ key: authorId(interaction) })).success;
}

function command(interaction, env, ctx) {
  if (interaction.data.name === 'help') {
    const names = isOwner(interaction, env) ? undefined : OPEN_COMMANDS;
    if (!env.GUILD_ID || interaction.guild_id !== env.GUILD_ID) return { type: 4, data: help(names) }; // jinde kanály omezené nejsou
    ctx.waitUntil(sendHelp(interaction, env, names));
    return { type: 5 };
  }
  if (Object.hasOwn(SERVER_COMMANDS, interaction.data.name)) {
    ctx.waitUntil(SERVER_COMMANDS[interaction.data.name](interaction, env));
    return { type: 5 };
  }
  if (interaction.data.name === 'zebricek') {
    ctx.waitUntil(showBoard(interaction, env));
    return { type: 5 };
  }
  const text = (interaction.data.options?.[0]?.value ?? '').replace(/\s+/g, ' ').trim();
  const now = pragueNow(Date.now());
  if (interaction.data.name === 'zapis') {
    ctx.waitUntil(sendNotes(interaction, env, text, now));
    return { type: 5 };
  }
  if (interaction.data.name === 'smaz') {
    ctx.waitUntil(offerRemoval(interaction, env, text, now));
    return { type: 5 };
  }
  if (interaction.data.name === 'kdy' || /^kdy\b/i.test(text)) {
    ctx.waitUntil(answer(interaction, env, text, now));
    return { type: 5 };
  }
  return { type: 4, data: preview(text, { now, picks: [] }) };
}

function component(interaction, env, ctx) {
  const { data, message } = interaction;
  const [action, time, picks = '', index] = data.custom_id.split('|');
  if (action === 'z') return { type: 7, data: canceled() };
  if (action === 'k' || action === 'b') {
    ctx.waitUntil(action === 'k' ? takeAnswer(interaction, env, Number(time), Number(picks)) : showBoard(interaction, env));
    return { type: 5, data: { flags: PRIVATE } };
  }
  if (action === 'r') {
    ctx.waitUntil(giveByButton(interaction, env, time, picks));
    return { type: 6 };
  }
  if (action === 'v') {
    const { value, label, description } = message.components.flatMap(line => line.components).find(part => part.type === 3).options.find(option => option.value === data.values[0]);
    return { type: 7, data: confirmRemoval(value, label, description) };
  }
  if (action === 's') {
    ctx.waitUntil(remove(interaction, env, time));
    return { type: 7, data: removing() };
  }
  const text = message.content.split('\n')[0].slice(2);
  const state = unpack(time, picks);
  if (action === 'u' || action === 'i') {
    ctx.waitUntil(save(interaction, env, text, state, action === 'i'));
    return { type: 7, data: saving(text) };
  }
  const value = data.values[0];
  state.picks[index] = action === 'p' ? { predmet: value === '-' ? '' : value } : { ...state.picks[index], termin: Number(value) };
  return { type: 7, data: preview(text, state) };
}

export default {
  async fetch(request, env, ctx) {
    if (request.method !== 'POST') return new Response('Bot běží.');
    const body = await request.text();
    if (!await signed(request, body, env.PUBLIC_KEY)) return new Response('Neplatný podpis.', { status: 401 });
    const interaction = JSON.parse(body);
    if (interaction.type === 1) return Response.json({ type: 1 });
    const refused = refusal(interaction, env) ?? (await overLimit(interaction, env) ? tooMany() : undefined);
    if (refused) return Response.json({ type: 4, data: { ...refused, flags: PRIVATE } });
    const reply = interaction.type === 3 ? component(interaction, env, ctx) : command(interaction, env, ctx);
    if (reply.data) reply.data.allowed_mentions = { parse: [] }; // zprávy vidí všichni, nikoho neoznačovat
    return Response.json(reply);
  },

  /* Pravidelně podle wrangler.jsonc: každou minutu nováčci (role a zpráva), jednou za pět minut kalendář,
     ať se do něj dostane i to, co se změní přímo v Notionu, a ráno denní otázka se žebříčkem. */
  async scheduled(event, env, ctx) {
    ctx.waitUntil(event.cron === '* * * * *' ? greetNewcomers(env, report) : Promise.all([refreshCalendar(env), dailyQuiz(env, report)]));
  },
};
