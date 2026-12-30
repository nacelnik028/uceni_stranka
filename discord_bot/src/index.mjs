/* Discord bot na Cloudflare Workers: posílá odkazy na zápisy, zapisuje testy a úkoly do Notionu, hledá v nich, maže je a drží kalendář. */
import { describeDate, pragueNow } from './cas.mjs';
import { chooser } from './gemini.mjs';
import { searchWords } from './hledani.mjs';
import { refreshCalendar } from './kalendar.mjs';
import { button, cancel, menu, pack, parse, preview, row, unpack } from './nahled.mjs';
import { openNotion, titleOf } from './notion.mjs';
import { help } from './prikazy.mjs';
import { clip, escape, plain } from './text.mjs';

export { pragueNow };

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

/* ---------- /zapis ---------- */

const MAX_NOTES = 5;

async function sendNotes(interaction, env, text, now) {
  const items = parse(text, { now, picks: [] });
  const subject = items.find(item => item.predmet);
  const words = searchWords(subject ? items.map(item => item.tema).join(' ') : text);
  let content;
  if (!subject && !words.length) content = 'Napiš, jaký zápis hledáš, třeba „PSI porty“.';
  else try {
    const { missing, found } = await openNotion(env.NOTION_TOKEN).notes({
      subject, words, limit: MAX_NOTES + 1, choose: env.GEMINI_API_KEY && chooser(env.GEMINI_API_KEY, text, MAX_NOTES),
    });
    const lines = found.slice(0, MAX_NOTES).map(({ title, url, path }) => `[${escape(clip(title, 100))}](<${url}>)${path.length ? ` – ${escape(clip(path.join(' › '), 120))}` : ''}`);
    if (found.length > MAX_NOTES) lines.push('Je jich víc, přidej předmět nebo další slovo.');
    content = missing ? `${subject.predmet} v zápisech v Notionu není.`
      : lines.join('\n') || `${subject ? `${subject.predmet}: takový` : 'Takový'} zápis v Notionu není. Testy a úkoly se přidávají přes /pridej.`;
  } catch (error) {
    content = `Notion teď neodpovídá, zkus to za chvíli. (${error.message})`;
  }
  return edit(interaction, { content: clip(content, 2000) });
}

/* ---------- /pridej ---------- */

async function save(interaction, env, text, state, force) {
  const content = `> ${text}\n`;
  try {
    const { similar, saved, existing } = await openNotion(env.NOTION_TOKEN).save(parse(text, state), force);
    if (similar !== undefined) {
      return await edit(interaction, { content: `${content}Na ten den už máš „${escape(similar)}“. Uložit i tak?`, components: [row(button('Uložit i tak', `i|${pack(state)}`, 3), cancel)] });
    }
    await edit(interaction, {
      content: content + (saved.length ? 'Uloženo do Notionu.' : 'Tohle už v Notionu je, podruhé to neukládám.'),
      embeds: [...saved, ...existing].map(page => ({ title: clip(titleOf(page), 200), url: page.url })),
      components: [],
    });
    return await refreshCalendar(env, { added: saved });
  } catch (error) {
    const reason = error.status === 403 ? 'Bot nemá v Notionu právo zapisovat. U integrace „Bot na uceni“ zapni Insert content.' : error.message;
    return edit(interaction, { content: `${content}Neuložilo se to. ${reason}`, components: [row(button('Zkusit znovu', `${force ? 'i' : 'u'}|${pack(state)}`, 1), cancel)] });
  }
}

/* ---------- /kdy ---------- */

function questionFor(text, now) {
  const words = plain(text);
  const tags = /\b(pis|test|zkous|ctvrtlet|prover)/.test(words) ? ['Test'] : /\b(ukol|du\b|odevzd|projekt|referat)/.test(words) ? ['Úkol', 'Projekt'] : ['Test', 'Úkol', 'Projekt'];
  const subject = text ? parse(text, { now, picks: [] }).find(item => item.predmet) : null;
  return { tags, subject, today: now.slice(0, 10) };
}

function nothing({ tags, subject }) {
  const what = tags.length === 1 ? 'žádný nadcházející test' : tags.length === 2 ? 'žádný nadcházející úkol' : 'nic nadcházejícího';
  return subject ? `${subject.predmet}: v Notionu nemáš ${what}.` : `V Notionu nemáš ${what}.`;
}

async function answer(interaction, env, text, now) {
  const question = questionFor(text, now);
  let content;
  try {
    const items = await openNotion(env.NOTION_TOKEN).upcoming(question);
    content = items.map(({ title, url, start, test, text: body }) => {
      const { when, left } = describeDate(start, question.today);
      const topic = body.replace(/^Téma:\s*/, '');
      const note = topic ? (plain(title).includes(plain(topic)) ? '' : clip(topic, 150)) : test && !/ [–-] /.test(title) ? 'Téma v Notionu napsané není.' : '';
      return `**${when}** (${left}) – [${escape(title)}](<${url}>)${note && `\n> ${escape(note)}`}`;
    }).join('\n') || nothing(question);
  } catch (error) {
    content = `Notion teď neodpovídá, zkus to za chvíli. (${error.message})`;
  }
  return edit(interaction, { content: clip(content, 2000) });
}

/* ---------- /smaz ---------- */

const confirm = (id, title, when) => ({
  content: `Smazat „${escape(title)}“ (${when})?`, components: [row(button('Smazat', `s|${id}`, 4), cancel)],
});

async function offerRemoval(interaction, env, text, now) {
  const question = questionFor(text, now);
  let message;
  try {
    const items = (await openNotion(env.NOTION_TOKEN).find({ ...question, limit: 25 }))
      .map(({ id, title, start }) => ({ value: id, label: clip(title, 100) || 'bez názvu', description: describeDate(start, question.today).when }));
    message = !items.length ? { content: nothing(question) }
      : items.length === 1 ? confirm(items[0].value, items[0].label, items[0].description)
        : { content: 'Co chceš smazat?', components: [menu('v', 'Vyber test nebo úkol', items), row(cancel)] };
  } catch (error) {
    message = { content: `Notion teď neodpovídá, zkus to za chvíli. (${error.message})` };
  }
  return edit(interaction, message);
}

async function remove(interaction, env, id) {
  let title;
  try {
    title = await openNotion(env.NOTION_TOKEN).trash(id);
  } catch (error) {
    const reason = error.status === 403 ? 'Bot nemá v Notionu právo mazat. U integrace „Bot na uceni“ zapni Update content.' : error.message;
    return edit(interaction, { content: `Nesmazalo se to. ${reason}`, components: [row(button('Zkusit znovu', `s|${id}`, 4), cancel)] });
  }
  await edit(interaction, { content: `Smazáno: „${escape(title)}“. Kdyby to byl omyl, v Notionu je to v koši.`, components: [] });
  return refreshCalendar(env, { removed: id });
}

/* ---------- příjem zpráv z Discordu ---------- */

/* Majitel smí všechno. Ostatní jen mazat na jeho serveru, kde jim /smaz povolila role (to hlídá Discord),
   a klikat jen pod svým vlastním /smaz: tlačítka v kanálu vidí každý. */
function allowed({ type, member, user, guild_id: guild, authorizing_integration_owners: owners, data, message }, env) {
  const id = (member?.user ?? user)?.id;
  if (id === env.OWNER_ID) return true;
  if (!env.GUILD_ID || guild !== env.GUILD_ID || owners?.[0] !== env.GUILD_ID) return false;
  return type === 2 ? data.name === 'smaz' : /^[vsz](\||$)/.test(data.custom_id) && message.interaction_metadata?.user?.id === id;
}

function command(interaction, env, ctx) {
  if (interaction.data.name === 'help') return { type: 4, data: help() };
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
  if (action === 'z') return { type: 7, data: { content: 'Zrušeno, nic se nezměnilo.', embeds: [], components: [] } };
  if (action === 'v') {
    const { value, label, description } = message.components.flatMap(line => line.components).find(part => part.type === 3).options.find(option => option.value === data.values[0]);
    return { type: 7, data: confirm(value, label, description) };
  }
  if (action === 's') {
    ctx.waitUntil(remove(interaction, env, time));
    return { type: 7, data: { content: 'Mažu…', components: [] } };
  }
  const text = message.content.split('\n')[0].slice(2);
  const state = unpack(time, picks);
  if (action === 'u' || action === 'i') {
    ctx.waitUntil(save(interaction, env, text, state, action === 'i'));
    return { type: 7, data: { content: `> ${text}\nUkládám…`, components: [] } };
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
    if (!allowed(interaction, env)) return Response.json({ type: 4, data: { content: 'Tohle smí jen majitel bota.', flags: PRIVATE } });
    const reply = interaction.type === 3 ? component(interaction, env, ctx) : command(interaction, env, ctx);
    if (reply.data) reply.data.allowed_mentions = { parse: [] }; // zprávy vidí všichni, nikoho neoznačovat
    return Response.json(reply);
  },

  /* Pravidelně podle wrangler.jsonc: do kalendáře se dostane i to, co se změní přímo v Notionu. */
  async scheduled(event, env, ctx) {
    ctx.waitUntil(refreshCalendar(env));
  },
};
