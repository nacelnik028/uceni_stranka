import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import worker, { pragueNow } from '../src/index.mjs';
import { calendarMessage } from '../src/kalendar.mjs';
import { parsePages } from '../src/procvicovna.mjs';
import { nastav } from '../../texty/texty.mjs';

nastav({}); // výchozí texty, ať testy neshodí úprava z editoru

const OWNER = '111', NOW = Date.UTC(2027, 0, 4, 15); // pondělí 4. 1. 2027, 16:00 v Praze
const keys = await crypto.subtle.generateKey('Ed25519', true, ['sign', 'verify']);
const hex = bytes => Buffer.from(bytes).toString('hex');
const PUBLIC_KEY = hex(await crypto.subtle.exportKey('raw', keys.publicKey));
const KALENDAR = 'https://discord.com/api/v10/webhooks/5/klic/messages/7';
const CHYBY = 'https://discord.com/api/webhooks/6/klic';
const env = { PUBLIC_KEY, OWNER_ID: OWNER, NOTION_TOKEN: 'tajne', DISCORD_TOKEN: 'token-bota', GUILD_ID: '500', KALENDAR, CHYBY, LIMIT: { limit: async () => ({ success: true }) } };

const page = (id, name, extra = {}) => ({ id, url: `https://notion.so/${id}`, properties: { Name: { type: 'title', title: [{ plain_text: name }] }, ...extra } });
const SUBJECTS = [page('psi-1', 'PSI'), page('cjl-1', 'ČJL'), page('nej-1', 'NEJ')];

/* Pošle botovi podepsanou zprávu; síť je nahrazená: Notion a úprava zprávy na Discordu. */
async function send(body, { existing = [], notes = [], inBlock = {}, blocks = {}, queryFails, create, trash, sitePages = '', gemini, rights = [], parent = '27dbceb1-e413-8051-83ab-000bcbd409cc', now = NOW, with: setup = env, signWith = keys.privateKey } = {}) {
  const timestamp = '1', text = JSON.stringify({ application_id: '9', token: 'zeton', user: { id: OWNER }, ...body });
  const signature = hex(await crypto.subtle.sign('Ed25519', signWith, new TextEncoder().encode(timestamp + text)));
  const calls = [], jobs = [], realFetch = globalThis.fetch, realNow = Date.now;
  Date.now = () => now;
  globalThis.fetch = async (url, init = {}) => {
    const call = { url: String(url), method: init.method ?? 'GET', headers: init.headers, body: init.body && JSON.parse(init.body) };
    calls.push(call);
    if (call.url.includes('/applications/')) { // příkazy bota a kde jsou povolené
      assert.equal(call.headers.Authorization, 'Bot token-bota');
      if (call.url.endsWith('/applications/9/commands')) return Response.json(['zapis', 'pridej', 'kdy', 'zebricek', 'smaz', 'role', 'novacek', 'prichod', 'kviz', 'serie', 'zebricek_kanal', 'help'].map(name => ({ id: `id-${name}`, name })));
      assert.ok(call.url.endsWith('/applications/9/guilds/500/commands/permissions'), call.url);
      return rights === 'výpadek' ? Response.json({ message: 'Výpadek' }, { status: 500 }) : Response.json(rights);
    }
    if (call.url.includes('discord.com')) return Response.json({});
    if (call.url.includes('generativelanguage')) return gemini(call);
    if (call.url.includes('github.io')) return new Response(call.url.endsWith('auto.js') ? sitePages : '');
    if (call.url.includes('692bceb1')) return Response.json({ results: SUBJECTS });
    if (call.url.includes('/v1/search') && !queryFails) {
      const from = Number(call.body.start_cursor ?? 0), to = from + call.body.page_size;
      return Response.json({ results: notes.slice(from, to), has_more: to < notes.length, next_cursor: to < notes.length ? String(to) : null });
    }
    if (/\/v1\/blocks\/[^/]+$/.test(call.url)) return Response.json({ parent: inBlock[call.url.split('/').at(-1)] });
    if (call.url.endsWith('/query') && !queryFails) return Response.json({ results: existing });
    if (call.url.includes('/children')) return Response.json({ results: (blocks[call.url.split('/').at(-2)] ?? []).map(block => (typeof block === 'string' ? { type: 'paragraph', paragraph: { rich_text: [{ type: 'text', plain_text: block }] } } : block)) });
    if (queryFails) return new Response('ne', { status: 500 });
    if (call.url.includes('/v1/pages/')) {
      if (trash && call.method === 'PATCH') return trash();
      return Response.json({ ...existing.find(p => call.url.endsWith(p.id)), parent: { type: 'data_source_id', data_source_id: parent } });
    }
    return create ? create(call) : Response.json(page('nova', call.body.properties.Name.title[0].text.content));
  };
  try {
    const response = await worker.fetch(new Request('https://bot.example/', { method: 'POST', body: text, headers: { 'X-Signature-Ed25519': signature, 'X-Signature-Timestamp': timestamp } }), setup, { waitUntil: job => jobs.push(job) });
    const reply = response.headers.get('content-type')?.includes('json') ? await response.json() : null;
    await Promise.all(jobs);
    const edit = calls.find(call => call.url.endsWith('/@original'));
    const calendar = calls.find(call => call.url.startsWith(KALENDAR));
    const errors = calls.filter(call => call.url.startsWith(CHYBY)).map(call => call.body.content);
    const trashed = calls.filter(call => call.url.includes('/v1/pages/') && call.method === 'PATCH');
    const created = calls.filter(call => call.url.endsWith('/v1/pages')).map(call => call.body);
    return { status: response.status, reply, data: reply?.data, calls, edit, calendar, errors, trashed, created };
  } finally { globalThis.fetch = realFetch; Date.now = realNow; }
}
const write = (text, options) => send({ type: 2, data: { name: 'pridej', options: [{ name: 'co', value: text }] } }, options);
const click = (data, label, { values, by, ...options } = {}) => {
  const parts = data.components.flatMap(row => row.components);
  const part = values ? parts.find(p => p.type === 3) : parts.find(p => p.label === label);
  assert.ok(part, `chybí ${label ?? 'nabídka'}: ${JSON.stringify(parts)}`);
  return send({ type: 3, ...by, message: { content: data.content, components: data.components, interaction_metadata: { user: { id: by?.invoker ?? OWNER } } }, data: { custom_id: part.custom_id, values } }, options);
};
/* někdo jiný než majitel, na serveru majitele */
const member = (id = '222', guild = '500') => ({ user: undefined, member: { user: { id } }, guild_id: guild, authorizing_integration_owners: { 0: guild } });
const labels = data => data.components.flatMap(row => row.components).filter(p => p.type === 2).map(p => p.label);
const select = data => data.components.flatMap(row => row.components).find(p => p.type === 3);

test('zprávu bez platného podpisu odmítne a na zkoušku od Discordu odpoví', async () => {
  const other = await crypto.subtle.generateKey('Ed25519', true, ['sign', 'verify']);
  assert.equal((await send({ type: 1 }, { signWith: other.privateKey })).status, 401);
  assert.deepEqual((await send({ type: 1 })).reply, { type: 1 });
  const bare = await worker.fetch(new Request('https://bot.example/', { method: 'POST', body: '{"type":1}' }), env, {});
  assert.equal(bare.status, 401);
});

test('otevření adresy v prohlížeči nic neprozradí', async () => {
  const response = await worker.fetch(new Request('https://bot.example/'), env, {});
  assert.equal(response.status, 200);
  assert.equal(await response.text(), 'Bot běží.');
});

test('mimo server majitele ostatním neodpoví na nic', async () => {
  const { GUILD_ID, ...noServer } = env; // bot ještě není na serveru majitele
  for (const [who, setup] of [[{ user: { id: '222' } }], [member('222', '999')], [{ ...member('222', '999'), authorizing_integration_owners: { 1: '222' } }], [member(), noServer], [{ user: { id: '222' } }, noServer]]) {
    for (const name of ['zapis', 'pridej', 'kdy', 'help', 'smaz']) {
      const refused = await send({ type: 2, ...who, data: { name, options: [{ name: 'co', value: 'zítra test z PSI' }] } }, { with: setup });
      assert.match(refused.data.content, /jen na serveru/, name);
      assert.deepEqual([refused.data.flags, refused.data.embeds, refused.calls.length], [64, undefined, 0]);
    }
    const button = await send({ type: 3, ...who, message: { content: '> zítra test z PSI', interaction_metadata: { user: { id: '222' } } }, data: { custom_id: 'u|abc|' } }, { with: setup });
    assert.deepEqual([button.data.flags, button.calls.length], [64, 0]);
  }
});

test('na serveru majitele smí ostatní hledat a přidávat', async () => {
  const add = await send({ type: 2, ...member(), data: { name: 'pridej', options: [{ name: 'co', value: 'další hodinu PSI píšu test z DHCP' }] } });
  assert.deepEqual(labels(add.data), ['Uložit', 'Zrušit']);
  assert.equal((await click(add.data, 'Uložit', { by: { ...member(), invoker: '222' } })).created.length, 1);
  assert.match((await click(add.data, 'Zrušit', { by: { ...member(), invoker: '222' } })).data.content, /Zrušeno/);
  const found = await look('uefi', { notes: NOTES }, member());
  assert.match(lines(found)[0], /UEFI/);
  const asked = await ask('píšeme z PSI', { existing: [planned('b', 'Test z PSI – DHCP', '2027-01-06')] }, member());
  assert.match(asked.edit.body.content, /Test z PSI – DHCP/);
});

test('na cizí tlačítko kliknout nejde, majitel smí', async () => {
  const { data } = await send({ type: 2, ...member(), data: { name: 'pridej', options: [{ name: 'co', value: 'další hodinu PSI píšu test z DHCP' }] } });
  const other = await click(data, 'Uložit', { by: { ...member('333'), invoker: '222' } });
  assert.match(other.data.content, /kdo příkaz napsal/);
  assert.deepEqual([other.data.flags, other.calls.length], [64, 0]);
  assert.equal((await click(data, 'Uložit', { by: { ...member(OWNER), invoker: '222' } })).created.length, 1);
});

/* Počítadlo jako na Cloudflare, s limitem z wrangler.jsonc: každý klíč má svoje. */
function limited() {
  const { ratelimits: [{ name, simple }] } = JSON.parse(readFileSync(new URL('../wrangler.jsonc', import.meta.url), 'utf8').replace(/\/\/.*$/gm, ''));
  const used = new Map();
  const limit = async ({ key }) => {
    const count = used.get(key) ?? 0;
    if (count < simple.limit) used.set(key, count + 1);
    return { success: count < simple.limit };
  };
  return { max: simple.limit, used, setup: { ...env, [name]: { limit } } };
}

test('kdo píše moc příkazů, chvíli počká, ostatním bot odpovídá dál', async () => {
  const { max, setup } = limited(), type = 2, options = { with: setup };
  const ask = (who, name) => send({ type, ...who, data: { name, options: [{ name: 'co', value: 'porty' }] } }, options);
  for (let i = 0; i < max; i += 1) assert.equal((await ask(member(), ['zapis', 'kdy', 'pridej', 'help'][i % 4])).data?.flags, undefined);
  for (const name of ['zapis', 'kdy', 'pridej', 'help']) { // limit je na všechny příkazy dohromady
    const refused = await ask(member(), name);
    assert.match(refused.data.content, /Moc příkazů/);
    assert.deepEqual([refused.reply.type, refused.data.flags, refused.calls.length], [4, 64, 0]); // vidí to jen on a na Notion ani Gemini se nesáhne
  }
  for (const who of [member('333'), member(OWNER), {}]) assert.equal((await ask(who, 'zapis')).reply.type, 5);
});

test('limit platí i pro majitele, i když píše jednou na serveru a jednou do soukromé zprávy', async () => {
  const { max, setup } = limited();
  for (let i = 0; i < max; i += 1) await send({ type: 2, ...(i % 2 ? member(OWNER) : {}), data: { name: 'help' } }, { with: setup });
  assert.match((await send({ type: 2, data: { name: 'help' } }, { with: setup })).data.content, /Moc příkazů/);
});

test('tlačítka, příkazy jen pro majitele a odmítnuté příkazy se do limitu nepočítají', async () => {
  const { max, used, setup } = limited(), options = { with: setup };
  const { data } = await send({ type: 2, ...member(), data: { name: 'pridej', options: [{ name: 'co', value: 'další hodinu PSI píšu test z DHCP' }] } }, options);
  for (let i = 1; i < max; i += 1) await send({ type: 2, ...member(), data: { name: 'help' } }, options);
  assert.equal(used.get('222'), max);
  assert.equal((await click(data, 'Uložit', { by: { ...member(), invoker: '222' }, ...options })).created.length, 1); // rozdělané jde dokončit
  for (let i = 0; i <= max; i += 1) {
    assert.equal((await send({ type: 2, data: { name: 'smaz', options: [] } }, options)).reply.type, 5);
    assert.match((await send({ type: 2, ...member('333'), data: { name: 'smaz' } }, options)).data.content, /jen majitel/);
  }
  assert.deepEqual([...used.keys()], ['222']);
});

test('věta se ukáže jako veřejný návrh a nic se zatím neuloží', async () => {
  const { reply, data, calls } = await write('další hodinu PSI píšu test z DHCP');
  assert.equal(reply.type, 4);
  assert.equal(data.flags, undefined); // vidí všichni
  assert.equal(data.content, '> další hodinu PSI píšu test z DHCP');
  assert.deepEqual(data.embeds.map(e => [e.title, e.description]), [['Test z PSI – DHCP', 'Test · st 6. 1. 2027 · 8:50–9:35']]);
  assert.deepEqual(labels(data), ['Uložit', 'Zrušit']);
  assert.equal(calls.length, 0);
});

test('Uložit zapíše do Notionu totéž co aplikace a pošle odkaz', async () => {
  const preview = await write('další hodinu PSI píšu test z DHCP');
  const { reply, created, edit, calls } = await click(preview.data, 'Uložit', { now: NOW + 3 * 60000 });
  assert.equal(reply.type, 7);
  assert.match(reply.data.content, /Ukládám/);
  assert.deepEqual(reply.data.components, []); // dvojí kliknutí neuloží dvakrát
  assert.deepEqual(created, [{
    parent: { type: 'data_source_id', data_source_id: '27dbceb1-e413-8051-83ab-000bcbd409cc' },
    properties: {
      Name: { title: [{ text: { content: 'Test z PSI – DHCP' } }] },
      Date: { date: { start: '2027-01-06T08:50:00+01:00', end: '2027-01-06T09:35:00+01:00' } },
      Tags: { multi_select: [{ name: 'Test' }] },
      Hotovo: { checkbox: false },
      Předmět: { relation: [{ id: 'psi-1' }] },
    },
    children: [{ object: 'block', type: 'paragraph', paragraph: { rich_text: [{ text: { content: 'Téma: DHCP' } }] } }],
  }]);
  assert.equal(calls.find(c => c.url.endsWith('/v1/pages')).headers.Authorization, 'Bearer tajne');
  assert.equal(edit.method, 'PATCH');
  assert.equal(edit.url, 'https://discord.com/api/v10/webhooks/9/zeton/messages/@original');
  assert.match(edit.body.content, /Uloženo do Notionu/);
  assert.deepEqual(edit.body.embeds.map(e => [e.title, e.url]), [['Test z PSI – DHCP', 'https://notion.so/nova']]);
  assert.deepEqual(edit.body.components, []);
});

test('když ten den předmět není, nechá mě vybrat termín a pak teprve jde uložit', async () => {
  const first = await write('zítra test z HW');
  assert.deepEqual(labels(first.data), ['Zrušit']);
  assert.match(first.data.embeds[0].description, /není hodina HW/);
  assert.deepEqual(select(first.data).options.map(o => o.label), ['po 11. 1. 2027 · 9:45–10:30 (nejbližší hodina po)', 'út 5. 1. 2027 · celý den (celodenní položka)']);
  const picked = await click(first.data, null, { values: ['1'] });
  assert.equal(picked.reply.type, 7);
  assert.equal(picked.data.embeds[0].description, 'Test · út 5. 1. 2027 · celý den');
  const { created } = await click(picked.data, 'Uložit');
  assert.deepEqual(created[0].properties.Date.date, { start: '2027-01-05' });
  assert.equal('Předmět' in created[0].properties, false); // HW v Notionu stránku nemá
  assert.equal('children' in created[0], false);
});

test('bez předmětu se zeptá na předmět a jde pokračovat i bez něj', async () => {
  const first = await write('v pátek test');
  const menu = select(first.data);
  assert.equal(menu.options.length, 19);
  assert.deepEqual(menu.options.find(o => o.value === 'PSI'), { value: 'PSI', label: 'PSI – Počítačové sítě' });
  const psi = await click(first.data, null, { values: ['PSI'] });
  assert.equal(psi.data.embeds[0].title, 'Test z PSI');
  const none = await click(first.data, null, { values: ['-'] });
  assert.equal(none.data.embeds[0].title, 'Test');
  assert.deepEqual(labels(none.data), ['Uložit', 'Zrušit']);
});

test('jde vybrat i jiná hodina, než bot navrhl', async () => {
  const first = await write('další hodinu PSI píšu test z DHCP');
  const other = await click(first.data, null, { values: ['1'] });
  assert.equal(other.data.embeds[0].description, 'Test · st 6. 1. 2027 · 11:35–12:20');
});

test('dvě věci v jedné větě se uloží obě', async () => {
  const first = await write('ve středu test z PSI a do pátku úkol do němčiny cvičení 5');
  assert.deepEqual(first.data.embeds.map(e => e.title), ['Test z PSI', 'DÚ z NEJ – cvičení 5']);
  const { created, edit } = await click(first.data, 'Uložit');
  assert.deepEqual(created.map(c => [c.properties.Tags.multi_select[0].name, c.properties.Date.date.start]), [['Test', '2027-01-06T08:50:00+01:00'], ['Úkol', '2027-01-08T11:35:00+01:00']]);
  assert.equal(edit.body.embeds.length, 2);
});

test('na podobnou položku upozorní a uloží až po potvrzení', async () => {
  const existing = [page('stary', 'Písemka z PSI', { Předmět: { type: 'relation', relation: [{ id: 'psi-1' }] } }), page('jiny', 'Test z MAT', { Předmět: { type: 'relation', relation: [{ id: 'mat-1' }] } })];
  const first = await write('další hodinu PSI píšu test z DHCP');
  const asked = await click(first.data, 'Uložit', { existing });
  assert.equal(asked.created.length, 0);
  assert.match(asked.edit.body.content, /už máš „Písemka z PSI“/);
  assert.deepEqual(labels(asked.edit.body), ['Uložit i tak', 'Zrušit']);
  const forced = await click(asked.edit.body, 'Uložit i tak', { existing });
  assert.equal(forced.created.length, 1);
});

test('úplně stejná položka se podruhé neuloží', async () => {
  const first = await write('další hodinu PSI píšu test z DHCP');
  const { created, edit } = await click(first.data, 'Uložit', { existing: [page('stary', 'Test z PSI – DHCP')] });
  assert.equal(created.length, 0);
  assert.match(edit.body.content, /už v Notionu je/);
  assert.equal(edit.body.embeds[0].url, 'https://notion.so/stary');
});

test('když Notion zápis nepovolí, jde to zkusit znovu a co zapnout, je jen v kanálu pro chyby', async () => {
  const first = await write('další hodinu PSI píšu test z DHCP');
  const failed = await click(first.data, 'Uložit', { create: () => Response.json({ code: 'restricted_resource' }, { status: 403 }) });
  assert.match(failed.edit.body.content, /Neuložilo se to\.$/);
  assert.equal(failed.errors.length, 1);
  assert.match(failed.errors[0], /\/pridej.*Insert content/);
  assert.deepEqual(labels(failed.edit.body), ['Zkusit znovu', 'Zrušit']);
  const retried = await click(failed.edit.body, 'Zkusit znovu');
  assert.equal(retried.created.length, 1);
  assert.deepEqual(retried.errors, []);
  const down = await click(first.data, 'Uložit', { create: () => new Response('ne', { status: 502 }) });
  assert.match(down.edit.body.content, /Neuložilo se to\.$/);
  assert.match(down.errors[0], /\/pridej.*502/);
});

test('bez kanálu pro chyby nebo když nejde, příkaz odpoví stejně a důvod nikam jinam nenapíše', async t => {
  const lines = [];
  t.mock.method(console, 'error', line => lines.push(line));
  const { CHYBY: _, ...noChannel } = env;
  for (const setup of [noChannel, { ...env, CHYBY: 'https://zlo.cz/tajne' }]) {
    const { edit, calls } = await send({ type: 2, data: { name: 'kdy' } }, { queryFails: true, with: setup });
    assert.match(edit.body.content, /Notion teď neodpovídá/);
    assert.doesNotMatch(JSON.stringify(calls.map(call => call.body)), /500/);
    assert.ok(!calls.some(call => call.url.includes('zlo.cz')));
  }
  assert.match(lines[0], /\/kdy.*500/);
  assert.ok(!lines.join().includes('tajne'));
});

test('Zrušit nic neuloží', async () => {
  const first = await write('další hodinu PSI píšu test z DHCP');
  const { reply, calls } = await click(first.data, 'Zrušit');
  assert.equal(reply.type, 7);
  assert.deepEqual([reply.data.content, reply.data.embeds, reply.data.components], ['Zrušeno, nic se nezměnilo.', [], []]);
  assert.equal(calls.length, 0);
});

test('dlouhá věta se vejde do limitů Discordu', async () => {
  const { data } = await write(`další hodinu PSI píšu test z ${'velmi dlouhého tématu '.repeat(13)}`.slice(0, 300));
  assert.ok(data.embeds[0].title.length <= 200);
  for (const row of data.components) for (const part of row.components) assert.ok(part.custom_id.length <= 100);
});

test('aktuální čas je pražský v zimě i v létě', () => {
  const format = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Prague', dateStyle: 'short', timeStyle: 'short' });
  for (let ms = Date.UTC(2026, 8, 1); ms < Date.UTC(2028, 0, 1); ms += 3 * 3600000) assert.equal(pragueNow(ms), format.format(ms).replace(' ', 'T'));
});

const ask = (text, options, who = {}) => send({ type: 2, ...who, data: { name: 'kdy', options: text ? [{ name: 'co', value: text }] : undefined } }, options);
const planned = (id, name, start, tag = 'Test') => page(id, name, { Date: { type: 'date', date: { start } }, Tags: { type: 'multi_select', multi_select: [{ name: tag }] } });

test('/kdy píšeme ze PSI odpoví všem, kdy a na co', async () => {
  const { reply, edit, calls } = await ask('píšeme ze PSI', {
    existing: [planned('a', 'Písemka z PSI – VLANy', '2027-01-06T08:50:00.000+01:00'), planned('b', 'Test z PSI', '2027-01-13')],
    blocks: { a: ['Téma: VLANy'], b: ['', 'OSPF a statické směrování'] },
  });
  assert.deepEqual(reply, { type: 5 }); // bez příznaku „vidíš jen ty“
  assert.equal(edit.body.content, [
    '**st 6. 1. v 8:50** (za 2 dny) – [Písemka z PSI – VLANy](<https://notion.so/a>)',
    '**st 13. 1.** (za 9 dní) – [Test z PSI](<https://notion.so/b>)\n> Téma: OSPF a statické směrování',
  ].join('\n'));
  const { filter, sorts } = calls.find(c => c.url.includes('27dbceb1')).body;
  assert.deepEqual(filter.and, [
    { property: 'Hotovo', checkbox: { equals: false } },
    { property: 'Date', date: { on_or_after: '2027-01-04' } },
    { or: [{ property: 'Tags', multi_select: { contains: 'Test' } }] },
    { or: [{ property: 'Name', title: { contains: 'PSI' } }, { property: 'Předmět', relation: { contains: 'psi-1' } }] },
  ]);
  assert.deepEqual(sorts, [{ property: 'Date', direction: 'ascending' }]);
});

test('/kdy rozezná otázku na úkoly a bez textu ukáže všechno', async () => {
  const tags = async text => (await ask(text)).calls.find(c => c.url.includes('27dbceb1')).body.filter.and[2].or.map(f => f.multi_select.contains);
  assert.deepEqual(await tags('je úkol do němčiny'), ['Úkol', 'Projekt']);
  assert.deepEqual(await tags('máme něco z češtiny'), ['Test', 'Úkol', 'Projekt']);
  const all = await ask('', { existing: [planned('c', 'DÚ z NEJ – cv. 5', '2027-01-05', 'Úkol')] });
  assert.equal(all.edit.body.content, '**út 5. 1.** (zítra) – [DÚ z NEJ – cv. 5](<https://notion.so/c>)');
  assert.equal(all.calls.find(c => c.url.includes('27dbceb1')).body.filter.and.length, 3);
});

test('/kdy z popsané stránky ukáže jen téma', async () => {
  const link = { type: 'paragraph', paragraph: { rich_text: [{ type: 'text', plain_text: '🖨️ K vytisknutí: ' }, { type: 'mention', plain_text: 'Tahák na test' }] } };
  const box = { type: 'callout', callout: { rich_text: [{ type: 'text', plain_text: 'Co víme o testu' }] } };
  const note = async (...blocks) => (await ask('píšeme z PSI', { existing: [planned('b', 'Test z PSI', '2027-01-04')], blocks: { b: blocks } })).edit.body.content.split('\n').slice(1).join('\n');
  assert.equal(await note('Téma: Flask', link, box), '> Téma: Flask');
  assert.equal(await note(link, box, 'téma: Flask\na šablony'), '> Téma: Flask'); // „Téma:“ může být i níž
  assert.equal(await note('', 'Cele PSI', 'V testu: všechno o switchi'), '> Téma: Cele PSI'); // jinak první řádek
  assert.equal(await note('Switch\nTrunk'), '> Téma: Switch');
  assert.equal(await note(link, box), '> Téma v Notionu napsané není.'); // odkaz ani rámeček téma není
  assert.equal(await note(box, 'Zdroj: OrgPad'), '> Téma v Notionu napsané není.');
});

test('/kdy u úkolu ukáže první řádek tak, jak je', async () => {
  const { edit } = await ask('je úkol z němčiny', { existing: [planned('c', 'DÚ z NEJ', '2027-01-05', 'Úkol')], blocks: { c: ['Pracovní sešit str. 20'] } });
  assert.equal(edit.body.content.split('\n')[1], '> Pracovní sešit str. 20');
});

test('/kdy ostatním neukáže ze stránky nic než řádek „Téma:“', async () => {
  const existing = [planned('b', 'Test z PSI', '2027-01-06'), planned('c', 'DÚ z NEJ', '2027-01-07', 'Úkol')];
  const secret = await ask('', { existing, blocks: { b: ['Soukromá poznámka'], c: ['Jen pro mě'] } }, member());
  assert.doesNotMatch(secret.edit.body.content, /Soukromá|Jen pro mě/);
  assert.match(secret.edit.body.content, /Test z PSI[^]*DÚ z NEJ/);
  const named = await ask('', { existing, blocks: { b: ['Soukromá poznámka', 'Téma: DHCP'] } }, member());
  assert.match(named.edit.body.content, /> Téma: DHCP/);
});

test('/kdy řekne, že téma nebo test v Notionu chybí', async () => {
  const bare = await ask('píšeme z PSI', { existing: [planned('b', 'Test z PSI', '2027-01-04')] });
  assert.equal(bare.edit.body.content, '**po 4. 1.** (dnes) – [Test z PSI](<https://notion.so/b>)\n> Téma v Notionu napsané není.');
  assert.equal((await ask('píšeme z PSI')).edit.body.content, 'PSI: v Notionu není žádný nadcházející test.');
  assert.equal((await ask('')).edit.body.content, 'V Notionu není nic nadcházejícího.');
  const down = await ask('píšeme z PSI', { queryFails: true });
  assert.equal(down.edit.body.content, 'Notion teď neodpovídá, zkus to za chvíli.');
  assert.match(down.errors[0], /\/kdy.*500/);
});

test('otázka napsaná omylem do /pridej se nezapisuje, ale zodpoví', async () => {
  const { reply, edit } = await write('kdy píšeme ze PSI', { existing: [planned('b', 'Test z PSI – DHCP', '2027-01-06')] });
  assert.equal(reply.type, 5);
  assert.match(edit.body.content, /^\*\*st 6\. 1\.\*\* \(za 2 dny\)/);
});

/* ---------- /zapis ---------- */

const look = (text, options, who = {}) => send({ type: 2, ...who, data: { name: 'zapis', options: [{ name: 'co', value: text }] } }, options);
const note = (id, name, parent, type = 'page_id') => ({ ...page(id, name), parent: { type, [type]: parent } });
const SUBJECTS_ID = '692bceb1-e413-838f-9884-0786552534d0', TESTS_ID = '27dbceb1-e413-8051-83ab-000bcbd409cc';
const NOTES = [
  note('boot', 'Bootování UEFI – EFI oddíl, boot manager a BCD', 'psi-1'),
  note('pojmy', 'UEFI a základní pojmy', 'uefi'),
  note('uefi', 'UEFI', 'cjl-1'),
  note('porty', 'Porty a sockety – služby', 'psi-1'),
  note('vlan', 'VLAN a porty – access, trunk', 'switche'),
  note('switche', 'Síťové přepínače', 'psi-1'),
  note('test', 'Test z UEFI a portů', TESTS_ID, 'data_source_id'),
  note('stary', 'BIOS a UEFI', 'archiv'),
  note('archiv', 'Zápisy 1.D', true, 'workspace'),
  note('psi-1', 'PSI', SUBJECTS_ID, 'data_source_id'),
];
const lines = result => result.edit.body.content.split('\n');

test('/zapis pošle všem odkazy na zápisy s tím slovem v názvu, nejlepší shodu první', async () => {
  const found = await look('uefi', { notes: NOTES });
  assert.deepEqual(found.reply, { type: 5 }); // vidí všichni
  assert.deepEqual(lines(found), [ // bez testu a bez loňského archivu
    '[UEFI](<https://notion.so/uefi>) – ČJL',
    '[UEFI a základní pojmy](<https://notion.so/pojmy>) – ČJL › UEFI',
    '[Bootování UEFI – EFI oddíl, boot manager a BCD](<https://notion.so/boot>) – PSI',
  ]);
  assert.equal(found.created.length, 0);
});

test('/zapis s předmětem hledá jen v něm a samotný předmět pošle jeho stránku', async () => {
  assert.deepEqual(lines(await look('uefi z PSI', { notes: NOTES })), ['[Bootování UEFI – EFI oddíl, boot manager a BCD](<https://notion.so/boot>) – PSI']);
  assert.deepEqual(lines(await look('PSI', { notes: NOTES })), ['[PSI](<https://notion.so/psi-1>)']);
  assert.deepEqual(lines(await look('zápis z češtiny', { notes: NOTES })), ['[ČJL](<https://notion.so/cjl-1>)']);
  assert.equal((await look('zápis z matiky o funkcích', { notes: NOTES })).edit.body.content, 'MAT v zápisech v Notionu není.');
});

test('/zapis nehledí na háčky, velikost písmen ani koncovky', async () => {
  for (const text of ['PREPINACE', 'zápis o přepínačích', 'přepínačů']) assert.match(lines(await look(text, { notes: NOTES }))[0], /switche/, text);
  assert.deepEqual(lines(await look('o portech', { notes: NOTES })).map(line => line.match(/so\/(\w+)/)[1]), ['porty', 'vlan']);
});

test('/zapis dá přednost zápisu, kde sedí víc slov', async () => {
  assert.deepEqual(lines(await look('porty vlan', { notes: NOTES })), ['[VLAN a porty – access, trunk](<https://notion.so/vlan>) – PSI › Síťové přepínače']);
});

test('/zapis najde i zápis schovaný v rozbalovacím bloku a až na druhé stránce výsledků', async () => {
  const notes = [...Array.from({ length: 120 }, (_, i) => note(`x${i}`, `Výklad ${i}`, 'psi-1')), note('dhcp', 'DHCP', 'blok-1', 'block_id')];
  const found = await look('dhcp', { notes, inBlock: { 'blok-1': { type: 'block_id', block_id: 'blok-2' }, 'blok-2': { type: 'page_id', page_id: 'psi-1' } } });
  assert.deepEqual(lines(found), ['[DHCP](<https://notion.so/dhcp>) – PSI']);
});

test('/zapis pošle nejvýš pět odkazů a řekne, že je jich víc', async () => {
  const notes = Array.from({ length: 60 }, (_, i) => note(`x${i}`, `Výklad ${i}`, 'psi-1'));
  const many = lines(await look('výklad', { notes }));
  assert.equal(many.length, 6);
  assert.match(many[5], /víc/);
  // Cloudflare zdarma dovolí 50 dotazů na jednu zprávu
  const nested = Array.from({ length: 90 }, (_, i) => note(`x${i}`, `Výklad ${i}`, `b${i}`, 'block_id'));
  const inBlock = Object.fromEntries(nested.map((_, i) => [`b${i}`, { type: 'workspace', workspace: true }]));
  assert.ok((await look('výklad', { notes: nested, inBlock, with: { ...env, GEMINI_API_KEY: 'g' }, gemini: () => new Response('', { status: 500 }) })).calls.length <= 50);
});

test('/zapis řekne, když nic nenajde nebo Notion neodpovídá', async () => {
  assert.match((await look('kvantová fyzika', { notes: NOTES })).edit.body.content, /^Takový zápis v Notionu není\..*\/pridej/);
  assert.match((await look('sinus z PSI', { notes: NOTES })).edit.body.content, /^PSI: takový zápis v Notionu není\./);
  assert.match((await look('o', { notes: NOTES })).edit.body.content, /Napiš/);
  const down = await look('uefi', { queryFails: true });
  assert.match(down.edit.body.content, /Notion teď neodpovídá/);
  assert.doesNotMatch(down.edit.body.content, /500/);
  assert.match(down.errors[0], /\/zapis.*500/);
});

const smart = { ...env, GEMINI_API_KEY: 'klic-g' };
const picks = zapisy => () => Response.json({ candidates: [{ content: { parts: [{ text: JSON.stringify({ zapisy }) }] } }] });
const prompt = result => result.calls.find(c => c.url.includes('generativelanguage'))?.body.contents[0].parts[0].text;

test('/zapis nechá vybrat Gemini, takže najde i zápis, který se jmenuje jinak', async () => {
  const seen = [];
  const found = await look('oddělení sítí na switchi', { notes: NOTES, with: smart, gemini: call => {
    seen.push(call);
    const list = call.body.contents[0].parts[0].text;
    return picks([Number(list.match(/\[(\d+)\] PSI › Síťové přepínače › VLAN/)[1]), 999, 'x'])();
  } });
  assert.deepEqual(lines(found), ['[VLAN a porty – access, trunk](<https://notion.so/vlan>) – PSI › Síťové přepínače']);
  assert.equal(seen.length, 1); // jeden dotaz na jedno hledání
  assert.equal(seen[0].headers['x-goog-api-key'], 'klic-g');
  assert.ok(!seen[0].url.includes('klic-g'));
});

test('/zapis dá Gemini vybírat jen ze Zápisů 2.D a u předmětu jen z něj', async () => {
  const all = prompt(await look('uefi', { notes: NOTES, with: smart, gemini: picks([]) }));
  assert.ok(all.includes('ČJL › UEFI') && !all.includes('BIOS a UEFI') && !all.includes('Test z UEFI'));
  const psi = prompt(await look('uefi z PSI', { notes: NOTES, with: smart, gemini: picks([]) }));
  assert.ok(psi.includes('Bootování UEFI') && !psi.includes('ČJL'));
  assert.equal(prompt(await look('PSI', { notes: NOTES, with: smart, gemini: picks([]) })), undefined); // na stránku předmětu AI netřeba
});

test('/zapis bez Gemini rozhodne podle názvů: vyčerpaný limit, výpadek, nesmysl i prázdný výběr', async () => {
  const plainAnswer = lines(await look('uefi', { notes: NOTES }));
  const broken = [
    () => Response.json({ error: { status: 'RESOURCE_EXHAUSTED' } }, { status: 429 }),
    () => { throw new Error('síť'); },
    () => Response.json({ candidates: [{ content: { parts: [{ text: 'nevím' }] } }] }),
    picks([]),
  ];
  for (const gemini of broken) assert.deepEqual(lines(await look('uefi', { notes: NOTES, with: smart, gemini })), plainAnswer);
});

test('/zapis najde Wi-Fi i jako wifi', async () => {
  for (const text of ['wifi', 'Wi-Fi']) assert.match(lines(await look(text, { notes: [note('w', 'Připojení – Wi-Fi a hosté', 'psi-1')] }))[0], /so\/w/, text);
});

/* ---------- /help ---------- */

test('/help vypíše všechny příkazy', async () => {
  const { reply, data, calls } = await send({ type: 2, data: { name: 'help' } });
  assert.equal(reply.type, 4);
  assert.equal(data.flags, undefined);
  for (const name of ['zapis', 'pridej', 'kdy', 'smaz', 'help']) assert.ok(data.embeds[0].description.includes(`**/${name}**`), name);
  assert.equal(calls.length, 0);
});

/* nastavení z Discordu: Nastavení serveru → Integrace; id = příkaz nebo celý bot, rules = { kanál: povoleno } */
const VSUDE = '499', BOT = '9';
const rule = (id, rules) => ({ id, application_id: BOT, guild_id: '500', permissions: Object.entries(rules).map(([place, permission]) => ({ id: place, type: 3, permission })) });
/* které příkazy ukáže /help v kanálu na serveru majitele */
async function helpIn(channel, rights, who = member()) {
  const { reply, edit, errors } = await send({ type: 2, ...who, channel_id: channel.id, channel, data: { name: 'help' } }, { rights });
  assert.equal(reply.type, 5);
  const { description } = edit.body.embeds[0];
  return { names: [...description.matchAll(/\*\*\/(\w+)\*\*/g)].map(([, name]) => name), description, errors };
}
const TESTY = { id: '70', type: 0, parent_id: '60' }, JINY = { id: '71', type: 0, parent_id: '60' };
const majitel = { user: undefined, member: { user: { id: OWNER } }, guild_id: '500' };

test('/help na serveru bez omezení ukáže všechno, co člověk smí', async () => {
  assert.deepEqual((await helpIn(TESTY, [])).names, ['zapis', 'pridej', 'kdy', 'zebricek', 'help']);
  assert.deepEqual((await helpIn(TESTY, [], majitel)).names, ['zapis', 'pridej', 'kdy', 'zebricek', 'smaz', 'role', 'novacek', 'prichod', 'kviz', 'serie', 'zebricek_kanal', 'help']);
  // omezení podle role nebo člověka se kanálu netýká
  assert.equal((await helpIn(TESTY, [{ ...rule('id-kdy', {}), permissions: [{ id: '70', type: 1, permission: false }] }])).names.length, 5);
});

test('/help v kanálu, kde jde jen /pridej, ukáže jen /pridej, i majiteli', async () => {
  const rights = [rule(BOT, { 70: false }), rule('id-pridej', { 70: true }), rule('id-help', { 70: true })];
  for (const who of [member(), majitel]) {
    assert.deepEqual((await helpIn(TESTY, rights, who)).names, ['pridej']);
    assert.ok((await helpIn(JINY, rights, who)).names.includes('zapis'));
  }
});

test('/help se řídí nejdřív nastavením příkazu, pak celého bota, a kanálem dřív než všemi kanály', async () => {
  // bot je vypnutý všude kromě kanálu 70, /kdy naopak
  const rights = [rule(BOT, { [VSUDE]: false, 70: true }), rule('id-kdy', { [VSUDE]: true, 70: false })];
  assert.deepEqual((await helpIn(TESTY, rights)).names, ['zapis', 'pridej', 'zebricek']);
  assert.deepEqual((await helpIn(JINY, rights)).names, ['kdy']);
});

test('/help ve vlákně platí podle kanálu, ve kterém vlákno je', async () => {
  const rights = [rule(BOT, { 70: false }), rule('id-pridej', { 70: true })];
  assert.deepEqual((await helpIn({ id: '80', type: 11, parent_id: '70' }, rights)).names, ['pridej']);
  assert.equal((await helpIn({ id: '81', type: 0, parent_id: '70' }, rights)).names.length, 5); // u kanálu je parent_id kategorie
});

test('/help v kanálu, kde nejde nic, to řekne', async () => {
  const { names, description } = await helpIn(TESTY, [rule(BOT, { 70: false })]);
  assert.deepEqual(names, []);
  assert.match(description, /žádný příkaz/);
});

test('když Discord neřekne, co je kde povolené, /help ukáže všechno a důvod jde do kanálu pro chyby', async () => {
  const { names, errors } = await helpIn(TESTY, 'výpadek');
  assert.deepEqual(names, ['zapis', 'pridej', 'kdy', 'zebricek', 'help']);
  assert.match(errors[0], /\/help.*Výpadek/);
});

/* ---------- /smaz ---------- */

const remove = (text, options, who = {}) => send({ type: 2, ...who, data: { name: 'smaz', options: text ? [{ name: 'co', value: text }] : undefined } }, options);
const mat = planned('m', 'Test z MAT – rovnice', '2027-01-08');

test('/smaz se nejdřív zeptá, pak přesune do koše a opraví kalendář', async () => {
  const asked = await remove('test z MAT', { existing: [mat] });
  assert.deepEqual(asked.reply, { type: 5 });
  assert.equal(asked.edit.body.content, 'Smazat „Test z MAT – rovnice“ (pá 8. 1.)?');
  assert.deepEqual(labels(asked.edit.body), ['Smazat', 'Zrušit']);
  assert.equal(asked.trashed.length, 0);
  const done = await click(asked.edit.body, 'Smazat', { existing: [mat] });
  assert.deepEqual([done.reply.type, done.data.components], [7, []]);
  assert.deepEqual(done.trashed.map(c => [c.url, c.body]), [['https://api.notion.com/v1/pages/m', { in_trash: true }]]);
  assert.match(done.edit.body.content, /^Smazáno: „Test z MAT – rovnice“\..*koš/);
  assert.ok(!JSON.stringify(done.calendar.body).includes('rovnice')); // i když ho Notion ještě chvíli vrací
});

test('/smaz dá při víc položkách vybrat', async () => {
  const existing = [mat, planned('n', 'Test z MAT – funkce', '2027-01-15')];
  const asked = await remove('test z MAT', { existing });
  assert.deepEqual(select(asked.edit.body).options, [
    { value: 'm', label: 'Test z MAT – rovnice', description: 'pá 8. 1.' }, { value: 'n', label: 'Test z MAT – funkce', description: 'pá 15. 1.' }]);
  const picked = await click(asked.edit.body, null, { values: ['n'], existing });
  assert.equal(picked.data.content, 'Smazat „Test z MAT – funkce“ (pá 15. 1.)?');
  const done = await click(picked.data, 'Smazat', { existing });
  assert.equal(done.trashed[0].url, 'https://api.notion.com/v1/pages/n');
  assert.equal((await remove('test z MAT')).edit.body.content, 'MAT: v Notionu není žádný nadcházející test.');
});

test('mazat smí jen majitel, na serveru ani jinde nikdo další', async () => {
  const existing = [mat];
  const refused = await remove('test z MAT', { existing }, member()); // i kdyby mu Discord příkaz ukázal
  assert.match(refused.data.content, /majitel/);
  assert.deepEqual([refused.data.flags, refused.calls.length], [64, 0]);
  // ani tlačítkem pod starší zprávou, kterou si vyvolal, když ještě směl
  const asked = await remove('test z MAT', { existing }, member(OWNER));
  assert.deepEqual(labels(asked.edit.body), ['Smazat', 'Zrušit']);
  for (const invoker of ['222', OWNER]) {
    const pressed = await click(asked.edit.body, 'Smazat', { existing, by: { ...member(), invoker } });
    assert.match(pressed.data.content, /majitel/);
    assert.deepEqual([pressed.trashed.length, pressed.data.flags, pressed.calls.length], [0, 64, 0]);
  }
  const two = await remove('test z MAT', { existing: [mat, planned('n', 'Test z MAT – funkce', '2027-01-15')] });
  assert.match((await click(two.edit.body, null, { values: ['n'], by: { ...member(), invoker: '222' } })).data.content, /majitel/);
  assert.equal((await click(asked.edit.body, 'Smazat', { existing, by: member(OWNER) })).trashed.length, 1);
});

test('/smaz nesmaže stránku mimo Testy a úkoly a chybějící právo pojmenuje', async () => {
  const asked = await remove('test z MAT', { existing: [mat] });
  const notes = await click(asked.edit.body, 'Smazat', { existing: [mat], parent: '692bceb1-e413-838f-9884-0786552534d0' });
  assert.equal(notes.trashed.length, 0);
  assert.match(notes.edit.body.content, /^Nesmazalo se to\.$/);
  assert.match(notes.errors[0], /\/smaz.*není test ani úkol/);
  const denied = await click(asked.edit.body, 'Smazat', { existing: [mat], trash: () => Response.json({}, { status: 403 }) });
  assert.match(denied.edit.body.content, /^Nesmazalo se to\.$/);
  assert.match(denied.errors[0], /\/smaz.*Update content/);
  assert.deepEqual(labels(denied.edit.body), ['Zkusit znovu', 'Zrušit']);
});

/* ---------- kalendář ---------- */

/* rozložení zprávy na Discordu: 17 karta, 10 text, 14 čára, 9 řádek s tlačítkem */
const text = (...lines) => ({ type: 10, content: lines.join('\n') });
const practise = url => ({ type: 2, style: 5, label: 'Procvičit', emoji: { name: '🎯' }, url });

test('kalendář ukáže tenhle a příští měsíc, seznam a u testu tlačítko na procvičovnu', () => {
  const message = calendarMessage([
    { title: 'Písemka z PSI', url: 'https://notion.so/a', start: '2027-01-06T08:50:00.000+01:00', test: true, practice: 'https://web/test-psi.html' },
    { title: 'DÚ z NEJ', url: 'https://notion.so/b', start: '2027-01-08', test: false },
    { title: 'Test z VWA', url: 'https://notion.so/c', start: '2027-01-11', test: true },
    { title: 'Projekt', url: 'https://notion.so/d', start: '2027-02-03', test: false },
  ], NOW);
  assert.deepEqual(message, {
    flags: 32768,
    components: [{
      type: 17,
      accent_color: 0xf0a030, // nejbližší test je do tří dnů
      components: [
        text('## 📅 Co nás čeká', '-# Aktualizováno po 4. 1. v 16:00',
          '**Leden 2027**', '```', ' po  út  st  čt  pá  so  ne',
          '                  1   2   3', '‹ 4›  5 [ 6]  7 ( 8)  9  10', '[11] 12  13  14  15  16  17', ' 18  19  20  21  22  23  24', ' 25  26  27  28  29  30  31', '```',
          '**Únor 2027**', '```', ' po  út  st  čt  pá  so  ne',
          '  1   2 ( 3)  4   5   6   7', '  8   9  10  11  12  13  14', ' 15  16  17  18  19  20  21', ' 22  23  24  25  26  27  28', '```',
          '-# [ ] test   ( ) úkol   ‹ › dnes'),
        { type: 14 },
        text('### Tento týden'),
        { type: 9, components: [text('📝 **[Písemka z PSI](https://notion.so/a)**', 'st 6. 1. v 8:50 · za 2 dny')], accessory: practise('https://web/test-psi.html') },
        text('📌 **[DÚ z NEJ](https://notion.so/b)**', 'pá 8. 1. · za 4 dny'),
        { type: 14 },
        text('### Příští týden', '📝 **[Test z VWA](https://notion.so/c)**', 'po 11. 1. · za 7 dní'),
        { type: 14 },
        text('### Týden od 1. 2.', '📌 **[Projekt](https://notion.so/d)**', 'st 3. 2. · za 30 dní'),
      ],
    }],
  });
});

const parts = component => 1 + [...(component.components ?? []), ...(component.accessory ? [component.accessory] : [])].reduce((sum, child) => sum + parts(child), 0);
const texts = component => (component.content ?? '') + (component.components ?? []).map(texts).join('');

test('kalendář je i prázdný a dlouhý se vejde do zprávy', () => {
  const [empty] = calendarMessage([], Date.UTC(2026, 11, 29, 20)).components;
  assert.match(texts(empty), /\*\*Prosinec 2026\*\*[\s\S]* 28 ‹29› 30  31\n```\n\*\*Leden 2027\*\*/);
  assert.match(texts(empty), /Nic nás nečeká\. 🎉$/);
  const item = (i, days) => ({ title: '*x*'.repeat(60), url: `https://notion.so/${'a'.repeat(40)}`, start: new Date(NOW + i * days * 86400000).toISOString().slice(0, 10), test: true, practice: 'https://web/test.html' });
  for (const [count, days] of [[50, 1], [50, 0], [60, 7], [9, 3]]) {
    const [card] = calendarMessage(Array.from({ length: count }, (_, i) => item(i, days)), NOW).components;
    // Discord dovolí 40 dílů a 4000 znaků
    assert.ok(parts(card) <= 40 && texts(card).length <= 4000, `${count}/${days}: ${parts(card)} dílů, ${texts(card).length} znaků`);
    if (count > 9) assert.match(texts(card), /a další \d+$/);
    else assert.equal(JSON.stringify(card).match(/https:\/\/web\/test\.html/g).length, count); // odkaz má každý test, i když už se tlačítko nevejde
  }
});

test('tlačítko dostane test, ke kterému je na webu stránka od bota i ruční', async () => {
  const auto = `/* x */\nwindow.TEST_PREP = (window.TEST_PREP || []).concat(${JSON.stringify([{ soubor: 'test-psi.html', datum: '2027-01-06', predmety: ['Počítačové sítě'], notion: 'a-1' }], null, 2)});\n`;
  const manual = 'window.TEST_PREP = [\n  {\n    soubor: "test-nej.html#/x",\n    nazev: "Němčina: slovíčka",\n    datum: "2027-01-08",\n    predmety: ["Němčina", "Hardware"],\n    otazek: 3\n  }\n];\n';
  assert.deepEqual(parsePages(manual), [{ soubor: 'test-nej.html#/x', nazev: 'Němčina: slovíčka', datum: '2027-01-08', predmety: ['Němčina', 'Hardware'], otazek: 3 }]);
  assert.deepEqual(parsePages('window.TEST_PREP = (window.TEST_PREP || []).concat([]);'), []);

  const existing = [planned('a1', 'Písemka ze sítí', '2027-01-06'), planned('b1', 'Test z NEJ', '2027-01-08'), planned('c1', 'DÚ z HW', '2027-01-08', 'Úkol'), planned('d1', 'Test z VWA', '2027-01-11')];
  const calls = [], jobs = [], realFetch = globalThis.fetch;
  globalThis.fetch = async (url, init) => {
    calls.push([String(url), init]);
    if (String(url).endsWith('data/test_prep_auto.js')) return new Response(auto);
    if (String(url).endsWith('data/test_prep.js')) return new Response(manual);
    return String(url).includes('692bceb1') ? Response.json({ results: SUBJECTS }) : Response.json({ results: existing });
  };
  try { await worker.scheduled({}, env, { waitUntil: job => jobs.push(job) }); await Promise.all(jobs); } finally { globalThis.fetch = realFetch; }
  const buttons = JSON.parse(calls.at(-1)[1].body).components[0].components.filter(part => part.type === 9).map(part => [part.components[0].content.split('](')[0], part.accessory.url]);
  assert.deepEqual(buttons, [['📝 **[Písemka ze sítí', 'https://nacelnik028.github.io/uceni_stranka/test-psi.html'], ['📝 **[Test z NEJ', 'https://nacelnik028.github.io/uceni_stranka/test-nej.html#/x']]);
});

test('kalendář se přepíše po uložení i sám podle plánu, chyba Notionu ho nesmaže', async () => {
  const first = await write('další hodinu PSI píšu test z DHCP');
  const { calendar } = await click(first.data, 'Uložit', { existing: [mat], create: () => Response.json(planned('nova', 'Test z PSI – DHCP', '2027-01-06T08:50:00.000+01:00')) });
  assert.equal(calendar.method, 'PATCH');
  assert.deepEqual([calendar.body.content, calendar.body.embeds, calendar.body.allowed_mentions], [null, null, { parse: [] }]); // staré karty musí pryč, jinak Discord nové rozložení odmítne
  const shown = texts(calendar.body.components[0]);
  assert.ok(shown.indexOf('Test z PSI – DHCP') < shown.indexOf('Test z MAT – rovnice') && shown.includes('Test z PSI – DHCP')); // nový hned a na správném místě

  const plan = async (environment, answer, site = () => new Response('')) => {
    const urls = [], jobs = [], realFetch = globalThis.fetch;
    globalThis.fetch = async (url, init) => { urls.push([init?.method, String(url)]); return String(url).includes('notion') ? answer() : String(url).includes('github.io') ? site() : Response.json({}); };
    try { await worker.scheduled({}, environment, { waitUntil: job => jobs.push(job) }); await Promise.all(jobs); } finally { globalThis.fetch = realFetch; }
    return urls;
  };
  assert.deepEqual((await plan(env, () => Response.json({ results: [mat] }))).at(-1), ['PATCH', `${KALENDAR}?with_components=true`]);
  // bez webu s procvičováním se kalendář přepíše taky, jen bez tlačítek
  const offline = await plan(env, () => Response.json({ results: [mat] }), () => { throw new Error('web nejde'); });
  assert.equal(offline.at(-1)[0], 'PATCH');
  assert.ok(!(await plan(env, () => new Response('', { status: 500 }))).some(([, url]) => url.startsWith(KALENDAR)));
  assert.deepEqual(await plan({ ...env, KALENDAR: undefined }, () => Response.json({ results: [] })), []);
});
