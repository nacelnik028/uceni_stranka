import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import worker, { Kviz } from '../src/index.mjs';
import { QUESTIONS } from '../src/otazky.mjs';
import { quizQuestion, quizResult } from '../src/zpravy.mjs';
import { nastav } from '../../texty/texty.mjs';

nastav({}); // výchozí texty, ať testy neshodí úprava z editoru

const CHYBY = 'https://discord.com/api/webhooks/6/klic';
const OWNER = '111', GUILD = '500', DAY = 86400000;
const RANO = Date.UTC(2027, 0, 4, 6); // pondělí 4. 1. 2027, 7:00 v Praze
const keys = await crypto.subtle.generateKey('Ed25519', true, ['sign', 'verify']);
const hex = bytes => Buffer.from(bytes).toString('hex');
const PUBLIC_KEY = hex(await crypto.subtle.exportKey('raw', keys.publicKey));

/* Objekt s body jako na Cloudflare: požadavky bere po jednom a uložené hodnoty vrací jako kopie. */
function openKviz() {
  const saved = new Map();
  const object = new Kviz({
    storage: {
      get: async key => structuredClone(saved.get(key)),
      put: async (key, value) => { saved.set(key, structuredClone(value)); },
      list: async ({ prefix }) => new Map([...saved].filter(([key]) => key.startsWith(prefix)).sort(([a], [b]) => (a < b ? -1 : 1))),
    },
  });
  let queue = Promise.resolve();
  const stub = { fetch: (url, init) => (queue = queue.catch(() => {}).then(() => object.fetch(new Request(url, init)))) };
  return { saved, binding: { idFromName: name => name, get: () => stub } };
}

function openGuild() {
  const { saved, binding } = openKviz(), messages = [];
  const guild = { saved, messages, now: RANO, mute: null, muted: {} }; // mute = odpověď Discordu místo odeslání zprávy, muted = totéž jen pro některé kanály
  const env = { PUBLIC_KEY, OWNER_ID: OWNER, GUILD_ID: GUILD, DISCORD_TOKEN: 'token-bota', NOTION_TOKEN: 'n', CHYBY, KVIZ: binding, LIMIT: { limit: async () => ({ success: true }) } };

  async function online(action) {
    const realFetch = globalThis.fetch, realNow = Date.now, realError = console.error, calls = [], jobs = [];
    Date.now = () => guild.now;
    console.error = () => {};
    globalThis.fetch = async (url, init = {}) => {
      const call = { url: String(url), method: init.method ?? 'GET', body: init.body && JSON.parse(init.body) };
      calls.push(call);
      const [, channel] = call.url.match(/\/channels\/(\w+)\/messages$/) ?? [];
      if (!channel) return Response.json({});
      const refuse = guild.mute ?? guild.muted[channel];
      if (refuse) return refuse();
      messages.push({ channel, ...call.body });
      return Response.json({ id: '1' });
    };
    try {
      const result = await action({ waitUntil: job => jobs.push(job) });
      await Promise.all(jobs);
      return { result, calls, errors: calls.filter(call => call.url.startsWith(CHYBY)).map(call => call.body.content) };
    } finally { globalThis.fetch = realFetch; Date.now = realNow; console.error = realError; }
  }
  async function interact(content) {
    const body = JSON.stringify({ application_id: '9', token: 'zeton', guild_id: GUILD, ...content });
    const signature = hex(await crypto.subtle.sign('Ed25519', keys.privateKey, new TextEncoder().encode(`1${body}`)));
    const { result, calls, errors } = await online(ctx => worker.fetch(new Request('https://bot.example/', { method: 'POST', body, headers: { 'X-Signature-Ed25519': signature, 'X-Signature-Timestamp': '1' } }), env, ctx));
    const reply = await result.json(), data = calls.find(call => call.url.endsWith('/@original'))?.body ?? reply.data;
    return { reply, calls, errors, data, says: data.content ?? data.embeds?.[0].description, secret: reply.data?.flags === 64 };
  }
  const person = (id, name = `člověk ${id}`) => ({ user: { id, username: `ucet${id}`, global_name: name } });
  guild.command = (name, options = {}, { by = OWNER, where = GUILD } = {}) => interact({
    type: 2, guild_id: where, member: person(by), data: { name, options: Object.entries(options).map(([key, value]) => ({ name: key, value })), resolved: {} },
  });
  const press = (message, custom_id, by, { where = GUILD, ...member } = {}) => interact({ type: 3, guild_id: where, member: { ...person(by), ...member }, message, data: { custom_id, component_type: 2 } });
  guild.questions = () => messages.filter(message => message.components);
  /* klikne na správnou, nebo na špatnou odpověď pod poslední (nebo danou) otázkou */
  guild.answer = (by, correct = true, { message = guild.questions().at(-1), ...options } = {}) => {
    const { open } = saved.get('stav'), buttons = message.components[0].components;
    return press(message, buttons[correct ? open.right : (open.right + 1) % open.choices.length].custom_id, by, options);
  };
  guild.board = by => { const message = guild.questions().at(-1); return press(message, message.components[1].components[0].custom_id, by); };
  /* za pár minut Cloudflare bota vzbudí */
  guild.tick = (at = guild.now + 5 * 60000) => { guild.now = at; return online(ctx => worker.scheduled({ cron: '*/5 * * * *' }, env, ctx)); };
  guild.nextDay = () => guild.tick(guild.now + DAY);
  return guild;
}
async function running() {
  const guild = openGuild();
  await guild.command('kviz', { kanal: 'kviz' });
  return guild;
}

/* ---------- otázky z webu ---------- */

test('otázky jsou ze všech IT předmětů, jdou kliknout a vejdou se do zprávy', () => {
  assert.deepEqual([...QUESTIONS.keys()].sort(), ['Databáze', 'Hardware', 'Kybernetická bezpečnost', 'Operační systémy', 'Počítačová grafika', 'Počítačové sítě', 'Programování', 'Vývoj webových aplikací', 'Číslicová technika'].sort());
  const ids = new Set();
  for (const [subject, questions] of QUESTIONS) {
    assert.ok(questions.length >= 10, subject);
    for (const question of questions) {
      const { id, choices, answer } = question;
      assert.ok(!ids.has(id), id);
      ids.add(id);
      assert.equal(new Set(choices).size, choices.length, id);
      assert.ok(choices.length >= 2 && choices.length <= 5 && choices.includes(answer), id);
      const right = choices.indexOf(answer);
      const { content, components } = quizQuestion(1, question);
      assert.ok(content.length <= 2000 && !/undefined|\[object/.test(content), id);
      assert.equal(components[0].components.length, choices.length, id);
      const result = quizResult({ question: { ...question, right }, correct: false, streak: 0, right: 0, total: 1 }).content;
      assert.ok(result.length <= 2000 && !/undefined|\[object/.test(result), id);
    }
  }
});

test('data webu po sobě v botovi nenechají falešné okno prohlížeče', () => {
  assert.equal(globalThis.window, undefined);
});

test('nové otázky na webu bota znovu nasadí', () => {
  const workflow = readFileSync(new URL('../../.github/workflows/discord-bot.yml', import.meta.url), 'utf8');
  assert.match(workflow, /"data\/\*exercises\.js"/);
});

test('kód v otázce zůstane kódem a ostatní znaky nic nenaformátují', () => {
  const { content } = quizQuestion(1, { subject: 'PRG', text: 'Co vypíše `a_b * 2` a co *_*?', choices: ['<b>', '`x|y`'] });
  assert.ok(content.includes('`a_b * 2`') && content.includes('`x|y`'));
  assert.ok(content.includes('\\*\\_\\*') && content.includes('\\<b\\>'));
});

/* ---------- posílání ---------- */

test('/kviz se v kanálu představí a pošle první otázku, další den přijde nová', async () => {
  const guild = openGuild();
  const { says } = await guild.command('kviz', { kanal: 'kviz' });
  assert.match(says, /<#kviz>/);
  assert.deepEqual(guild.messages.map(({ channel }) => channel), ['kviz', 'kviz']);
  assert.match(guild.messages[0].content, /7:00/);
  const [question] = guild.questions();
  assert.deepEqual(question.allowed_mentions, { parse: [] });
  assert.deepEqual(question.components[0].components.map(({ label }) => label), ['A', 'B', 'C', 'D', 'E'].slice(0, guild.saved.get('stav').open.choices.length));

  for (let i = 0; i < 5; i += 1) await guild.tick();
  assert.equal(guild.questions().length, 1); // jen jednou denně
  await guild.tick(RANO + DAY - 60000);
  assert.equal(guild.questions().length, 1); // v 6:59 ještě ne
  await guild.tick(RANO + DAY);
  assert.equal(guild.questions().length, 2);
});

test('před sedmou ráno první otázka počká', async () => {
  const guild = openGuild();
  guild.now = RANO - 3600000;
  await guild.command('kviz', { kanal: 'kviz' });
  assert.deepEqual([guild.messages.length, guild.questions().length], [1, 0]);
  await guild.tick(RANO);
  assert.equal(guild.questions().length, 1);
});

test('předměty se střídají a otázka se neopakuje, dokud nedojdou všechny', async () => {
  const guild = await running(), subjects = [], ids = [];
  const smallest = Math.min(...[...QUESTIONS.values()].map(list => list.length)), rounds = QUESTIONS.size * (smallest + 1);
  for (let i = 0; i < rounds; i += 1) {
    const { open } = guild.saved.get('stav');
    subjects.push(open.subject);
    ids.push(open.id);
    await guild.nextDay();
  }
  assert.equal(new Set(subjects.slice(0, QUESTIONS.size)).size, QUESTIONS.size);
  assert.deepEqual(subjects.slice(0, QUESTIONS.size), subjects.slice(QUESTIONS.size, 2 * QUESTIONS.size));
  assert.equal(new Set(ids.slice(0, QUESTIONS.size * smallest)).size, QUESTIONS.size * smallest);
  assert.equal(guild.questions().length, rounds + 1); // ani vyčerpaný předmět nic nezastaví
});

test('správná odpověď není pořád na stejném místě', async () => {
  const guild = await running(), places = new Set();
  for (let i = 0; i < 60; i += 1) { places.add(guild.saved.get('stav').open.right); await guild.nextDay(); }
  assert.ok(places.size >= 4);
});

test('prázdné /kviz ho vypne, body zůstanou', async () => {
  const guild = await running();
  await guild.answer('1');
  assert.match((await guild.command('kviz')).says, /vypnut/);
  await guild.nextDay();
  assert.equal(guild.questions().length, 1);
  await guild.command('kviz', { kanal: 'jiny' });
  assert.deepEqual([guild.questions().length, guild.questions().at(-1).channel], [2, 'jiny']);
  assert.match((await guild.command('zebricek')).says, /člověk 1/);
});

test('když bot do kanálu nesmí, řekne to hned, nic nenastaví a důvod jde do kanálu pro chyby', async () => {
  const guild = openGuild();
  guild.mute = () => Response.json({ message: 'Missing Access', code: 50001 }, { status: 403 });
  const { says, errors } = await guild.command('kviz', { kanal: 'tajny' });
  assert.match(says, /Nenastavilo/);
  assert.match(errors[0], /\/kviz.*Oprávnění/);
  assert.equal(guild.saved.size, 0);
});

test('výpadek Discordu zkusí za pět minut znovu, ztracený kanál ohlásí jednou denně a série se nepřeruší', async () => {
  const guild = await running();
  await guild.answer('1');
  guild.mute = () => new Response('', { status: 502 });
  assert.deepEqual((await guild.nextDay()).errors, []);
  guild.mute = null;
  await guild.tick();
  assert.equal(guild.questions().length, 2);
  await guild.answer('1');

  guild.mute = () => Response.json({ message: 'Unknown Channel', code: 10003 }, { status: 404 });
  assert.equal((await guild.nextDay()).errors.length, 1);
  assert.equal((await guild.tick()).errors.length, 0);
  guild.mute = null;
  await guild.command('kviz', { kanal: 'novy' }); // oprava platí hned, ne až zítra
  assert.equal(guild.questions().length, 3);
  assert.match((await guild.answer('1')).says, /Série: 3/);
});

/* ---------- odpovědi, žebříček a série ---------- */

test('odpověď vidí jen ten, kdo klikl, a dozví se, co je správně a proč', async () => {
  const guild = await running();
  const question = guild.saved.get('stav').open;
  const good = await guild.answer('1'), bad = await guild.answer('2', false);
  assert.deepEqual([good.reply.type, good.secret, bad.secret], [5, true, true]);
  assert.match(good.says, /Správně!/);
  assert.match(good.says, /Série: 1/);
  assert.match(bad.says, /Vedle/);
  assert.match(bad.says, new RegExp(`\\*\\*${'ABCDE'[question.right]}\\)`));
  for (const { says } of [good, bad]) assert.ok(says.length > 60); // je tam i vysvětlení
  assert.equal(guild.questions().length, 1);
});

test('počítá se jen první kliknutí, i když jich přijde víc najednou', async () => {
  const guild = await running();
  await guild.answer('1', false);
  const again = await guild.answer('1');
  assert.match(again.says, /už máš/);
  assert.match(again.says, /Vedle/); // pořád podle první odpovědi
  assert.match(again.says, /0 z 1/);
  const message = guild.questions().at(-1);
  for (let i = 0; i < 3; i += 1) await guild.answer('2', true, { message });
  assert.match((await guild.board('2')).says, /1 správně z 1/);
});

test('na starou otázku už odpovědět nejde', async () => {
  const guild = await running(), [message] = guild.questions();
  await guild.nextDay();
  assert.match((await guild.answer('1', true, { message })).says, /skončila/);
  assert.match((await guild.board('1')).says, /nikdo/);
});

test('série roste správnými odpověďmi den po dni, chyba a vynechaný den ji vrátí na začátek', async () => {
  const guild = await running();
  const streak = async (correct = true) => (await guild.answer('1', correct)).says.match(/Série: (\d+)/)[1];
  assert.equal(await streak(), '1');
  await guild.nextDay();
  assert.match((await guild.board('1')).says, /🔥 1/); // dnes ještě neodpověděl, série platí
  assert.equal(await streak(), '2');
  await guild.nextDay();
  assert.equal(await streak(false), '0');
  await guild.nextDay();
  assert.equal(await streak(), '1');
  await guild.nextDay();
  await guild.nextDay();
  assert.doesNotMatch((await guild.board('1')).says, /🔥/); // včera vynechal
  assert.equal(await streak(), '1');
});

test('žebříček řadí podle správných odpovědí, při shodě podle série', async () => {
  const guild = await running();
  for (const [a, b, c] of [[true, true, false], [true, false, true], [true, null, null], [false, null, true]]) {
    for (const [id, correct] of [['1', a], ['2', b], ['3', c]]) if (correct !== null) await guild.answer(id, correct);
    await guild.nextDay();
  }
  // první má tři, třetí dvě, druhý jednu
  const { says, secret } = await guild.board('1');
  assert.deepEqual([...says.matchAll(/člověk (\d)/g)].map(([, id]) => id), ['1', '3', '2']);
  assert.match(says, /^🥇 \*\*člověk 1\*\* – 3 správně z 4$/m);
  assert.match(says, /^🥈 \*\*člověk 3\*\* – 2 správně z 3 · 🔥 1$/m);
  assert.ok(secret); // tlačítko nezaplní kanál
  await guild.answer('2');
  await guild.nextDay();
  await guild.answer('2'); // druhý dorovnal prvního a navíc má sérii
  assert.deepEqual([...(await guild.board('1')).says.matchAll(/člověk (\d)/g)].map(([, id]) => id), ['2', '1', '3']);
});

test('/zebricek vidí všichni, ukáže deset nejlepších a k nim toho, kdo se ptá', async () => {
  const guild = await running();
  for (let id = 1; id <= 12; id += 1) await guild.answer(String(id), id <= 11);
  const shown = async by => [...(await guild.command('zebricek', {}, { by })).says.matchAll(/^(\S+) \*\*člověk (\d+)\*\*/gm)].map(([, place, id]) => [place, id]);
  assert.equal((await shown('1')).length, 10);
  // bez lomítka by Discord udělal číslovaný seznam a 12. místo přečísloval na 11.
  assert.deepEqual((await shown('12')).at(-1), ['12\\.', '12']);
  assert.equal((await shown('12')).length, 11);
  const { reply } = await guild.command('zebricek', {}, { by: '5' });
  assert.deepEqual([reply.type, reply.data], [5, undefined]);
});

test('v žebříčku je přezdívka ze serveru a nic nenaformátuje', async () => {
  const guild = await running();
  await guild.answer('1', true, { nick: '**Péťa** <@1>' });
  assert.ok((await guild.board('1')).says.includes('\\*\\*Péťa\\*\\* \\<@1\\>'));
  await guild.nextDay();
  await guild.answer('1', true, { nick: 'Petr' });
  assert.match((await guild.board('1')).says, /\*\*Petr\*\* – 2/); // nová přezdívka, stejný člověk
});

/* ---------- /serie ---------- */

const said = (guild, channel) => guild.messages.filter(message => message.channel === channel).map(({ content }) => content);

test('/serie do vybraného kanálu napíše každou pátou správnou odpověď v řadě, a to jednou', async () => {
  const guild = await running();
  const { says } = await guild.command('serie', { kanal: 'slava' });
  assert.match(says, /<#slava>/);
  assert.match(said(guild, 'slava')[0], /5, 10, 15/); // hned se ukáže, že tam bot smí
  for (let day = 1; day <= 11; day += 1) {
    await guild.answer('1');
    await guild.answer('1'); // druhé kliknutí nic neohlásí
    await guild.answer('2', day !== 5); // v pátý den udělá chybu
    await guild.nextDay();
  }
  const [, ...news] = guild.messages.filter(({ channel }) => channel === 'slava');
  assert.deepEqual(news.map(({ content }) => content.match(/<@(\d)>.*?(\d+)/).slice(1)), [['1', '5'], ['1', '10'], ['2', '5']]);
  for (const message of news) assert.deepEqual(message.allowed_mentions, { parse: [] }); // nikomu to necinkne
  assert.equal(said(guild, 'kviz').filter(content => /<@/.test(content)).length, 0);
});

test('bez /serie ani po jeho vypnutí se série nikam nepíšou, kvíz běží dál', async () => {
  const guild = await running();
  const five = async () => { for (let i = 0; i < 5; i += 1) { await guild.answer('1'); await guild.nextDay(); } };
  await five();
  await guild.command('serie', { kanal: 'slava' });
  assert.match((await guild.command('serie')).says, /nebudu/);
  await five();
  assert.equal(said(guild, 'slava').length, 1); // jen úvodní zpráva
  assert.equal(guild.questions().length, 11);
});

test('/serie a /kviz se nastavují nezávisle', async () => {
  const guild = openGuild();
  await guild.command('serie', { kanal: 'slava' });
  assert.equal(guild.questions().length, 0);
  await guild.command('kviz', { kanal: 'kviz' });
  await guild.command('kviz');
  await guild.command('kviz', { kanal: 'jiny' });
  assert.equal(guild.questions().length, 1); // dnešní otázka už byla
  for (let i = 0; i < 5; i += 1) { await guild.answer('1'); await guild.nextDay(); }
  assert.equal(said(guild, 'slava').length, 2);
});

test('když do kanálu se sériemi nejde psát, odpověď se započítá a důvod jde do kanálu pro chyby', async () => {
  const guild = await running(), denied = () => Response.json({ message: 'Missing Access', code: 50001 }, { status: 403 });
  guild.mute = denied;
  const refused = await guild.command('serie', { kanal: 'tajny' });
  assert.match(refused.says, /Nenastavilo/);
  assert.match(refused.errors[0], /\/serie.*Oprávnění/);
  guild.mute = null;
  await guild.command('serie', { kanal: 'slava' });
  for (let i = 0; i < 4; i += 1) { await guild.answer('1'); await guild.nextDay(); }
  guild.mute = denied;
  const fifth = await guild.answer('1');
  assert.match(fifth.says, /Série: 5/);
  assert.match(fifth.errors[0], /\/serie.*Oprávnění/);
});

/* ---------- /zebricek_kanal ---------- */

test('/zebricek_kanal pošle žebříček hned a pak každé ráno po nové otázce', async () => {
  const guild = await running();
  await guild.answer('1');
  const { says } = await guild.command('zebricek_kanal', { kanal: 'slava' });
  assert.match(says, /<#slava>/);
  assert.match(said(guild, 'slava')[0], /Žebříček\n🥇 \*\*člověk 1\*\* – 1 správně z 1 · 🔥 1$/);
  await guild.tick();
  assert.equal(said(guild, 'slava').length, 1); // dnes už byl

  await guild.answer('2');
  await guild.answer('3', false);
  await guild.tick(RANO + DAY - 60000);
  assert.equal(said(guild, 'slava').length, 1); // v 6:59 ještě ne
  await guild.tick(RANO + DAY);
  await guild.tick();
  assert.equal(said(guild, 'slava').length, 2);
  assert.equal(said(guild, 'slava')[1].match(/člověk/g).length, 3);
  const [, morning] = guild.messages.filter(({ channel }) => channel === 'slava');
  assert.deepEqual([morning.allowed_mentions, morning.embeds], [{ parse: [] }, undefined]); // na kartu by bot potřeboval další právo

  await guild.nextDay(); // včera nikdo neodpověděl, série skončily
  assert.doesNotMatch(said(guild, 'slava')[2], /🔥/);
});

test('ranní žebříček ukáže jen deset nejlepších', async () => {
  const guild = await running();
  for (let id = 1; id <= 12; id += 1) await guild.answer(String(id));
  await guild.command('zebricek_kanal', { kanal: 'slava' });
  assert.equal(said(guild, 'slava')[0].match(/člověk/g).length, 10);
});

test('bez odpovědí ranní žebříček nechodí, ani později během dne', async () => {
  const guild = await running();
  await guild.command('zebricek_kanal', { kanal: 'slava' });
  assert.match(said(guild, 'slava')[0], /nikdo neodpověděl/);
  await guild.nextDay();
  await guild.answer('1');
  await guild.tick();
  assert.equal(said(guild, 'slava').length, 1);
  await guild.nextDay();
  assert.equal(said(guild, 'slava').length, 2);
});

test('prázdné /zebricek_kanal nebo vypnutý kvíz ranní žebříček zastaví', async () => {
  const guild = await running();
  await guild.answer('1');
  await guild.command('zebricek_kanal', { kanal: 'slava' });
  await guild.command('kviz');
  await guild.nextDay();
  assert.equal(said(guild, 'slava').length, 1);
  await guild.command('kviz', { kanal: 'kviz' });
  assert.equal(said(guild, 'slava').length, 2);
  assert.match((await guild.command('zebricek_kanal')).says, /nebudu/);
  await guild.nextDay();
  assert.equal(said(guild, 'slava').length, 2);
});

test('výpadek ranní žebříček jen odloží, zakázaný kanál se ohlásí jednou denně a otázky chodí dál', async () => {
  const guild = await running();
  await guild.answer('1');
  const broken = answer => { guild.muted = { slava: answer }; };
  await guild.command('zebricek_kanal', { kanal: 'slava' });
  broken(() => new Response('', { status: 502 }));
  assert.deepEqual((await guild.nextDay()).errors, []);
  assert.equal(guild.questions().length, 2);
  guild.muted = {};
  await guild.tick();
  assert.equal(said(guild, 'slava').length, 2);

  broken(() => Response.json({ message: 'Missing Access', code: 50001 }, { status: 403 }));
  assert.match((await guild.nextDay()).errors[0], /\/zebricek_kanal.*Oprávnění/);
  assert.equal((await guild.tick()).errors.length, 0);
  assert.equal(guild.questions().length, 3);
  assert.match((await guild.command('zebricek_kanal', { kanal: 'slava' })).says, /Nenastavilo/);
});

/* ---------- kdo to smí ---------- */

test('kvíz zapíná jen majitel na svém serveru a mimo něj odpovídat nejde', async () => {
  const guild = openGuild();
  assert.match((await guild.command('kviz', { kanal: 'kviz' }, { by: '222' })).says, /majitel/);
  assert.match((await guild.command('kviz', { kanal: 'kviz' }, { where: '600' })).says, /na serveru/);
  for (const name of ['serie', 'zebricek_kanal']) assert.match((await guild.command(name, { kanal: 'kviz' }, { by: '222' })).says, /majitel/);
  assert.match((await guild.command('zebricek', {}, { by: '222', where: '600' })).says, /na serveru/);
  assert.deepEqual([guild.saved.size, guild.messages.length], [0, 0]);
  await guild.command('kviz', { kanal: 'kviz' });
  assert.match((await guild.answer('222', true, { where: '600' })).says, /na serveru/);
  assert.equal([...guild.saved.keys()].filter(key => key.startsWith('hrac:')).length, 0);
});

test('když body nejdou uložit, řekne to a důvod jde do kanálu pro chyby', async () => {
  const guild = await running(), realFetch = Kviz.prototype.fetch;
  Kviz.prototype.fetch = async () => { throw new Error('Objekt neběží'); };
  try {
    const { says, errors } = await guild.answer('1');
    assert.match(says, /zkus to/);
    assert.match(errors[0], /Objekt neběží/);
  } finally { Kviz.prototype.fetch = realFetch; }
});
