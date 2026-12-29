import assert from 'node:assert/strict';
import { test } from 'node:test';
import worker, { pragueNow } from '../src/index.mjs';

const OWNER = '111', NOW = Date.UTC(2027, 0, 4, 15); // pondělí 4. 1. 2027, 16:00 v Praze
const keys = await crypto.subtle.generateKey('Ed25519', true, ['sign', 'verify']);
const hex = bytes => Buffer.from(bytes).toString('hex');
const PUBLIC_KEY = hex(await crypto.subtle.exportKey('raw', keys.publicKey));
const env = { PUBLIC_KEY, OWNER_ID: OWNER, NOTION_TOKEN: 'tajne' };

const page = (id, name, extra = {}) => ({ id, url: `https://notion.so/${id}`, properties: { Name: { type: 'title', title: [{ plain_text: name }] }, ...extra } });
const SUBJECTS = [page('psi-1', 'PSI'), page('cjl-1', 'ČJL'), page('nej-1', 'NEJ')];

/* Pošle botovi podepsanou zprávu; síť je nahrazená: Notion a úprava zprávy na Discordu. */
async function send(body, { existing = [], blocks = {}, queryFails, create, now = NOW, signWith = keys.privateKey } = {}) {
  const timestamp = '1', text = JSON.stringify({ application_id: '9', token: 'zeton', user: { id: OWNER }, ...body });
  const signature = hex(await crypto.subtle.sign('Ed25519', signWith, new TextEncoder().encode(timestamp + text)));
  const calls = [], jobs = [], realFetch = globalThis.fetch, realNow = Date.now;
  Date.now = () => now;
  globalThis.fetch = async (url, init = {}) => {
    const call = { url: String(url), method: init.method ?? 'GET', headers: init.headers, body: init.body && JSON.parse(init.body) };
    calls.push(call);
    if (call.url.includes('discord.com')) return Response.json({});
    if (call.url.includes('692bceb1')) return Response.json({ results: SUBJECTS });
    if (call.url.endsWith('/query') && !queryFails) return Response.json({ results: existing });
    if (call.url.includes('/children')) return Response.json({ results: (blocks[call.url.split('/').at(-2)] ?? []).map(text => ({ type: 'paragraph', paragraph: { rich_text: [{ plain_text: text }] } })) });
    if (queryFails) return new Response('ne', { status: 500 });
    return create ? create(call) : Response.json(page('nova', call.body.properties.Name.title[0].text.content));
  };
  try {
    const response = await worker.fetch(new Request('https://bot.example/', { method: 'POST', body: text, headers: { 'X-Signature-Ed25519': signature, 'X-Signature-Timestamp': timestamp } }), env, { waitUntil: job => jobs.push(job) });
    const reply = response.headers.get('content-type')?.includes('json') ? await response.json() : null;
    await Promise.all(jobs);
    const edit = calls.find(call => call.url.includes('discord.com'));
    const created = calls.filter(call => call.url.endsWith('/v1/pages')).map(call => call.body);
    return { status: response.status, reply, data: reply?.data, calls, edit, created };
  } finally { globalThis.fetch = realFetch; Date.now = realNow; }
}
const write = (text, options) => send({ type: 2, data: { name: 'zapis', options: [{ name: 'co', value: text }] } }, options);
const click = (data, label, { values, ...options } = {}) => {
  const parts = data.components.flatMap(row => row.components);
  const part = values ? parts.find(p => p.type === 3) : parts.find(p => p.label === label);
  assert.ok(part, `chybí ${label ?? 'nabídka'}: ${JSON.stringify(parts)}`);
  return send({ type: 3, message: { content: data.content }, data: { custom_id: part.custom_id, values } }, options);
};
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

test('cizí člověk zapisovat nemůže', async () => {
  const foreign = await send({ type: 2, user: undefined, member: { user: { id: '222' } }, data: { name: 'zapis', options: [{ name: 'co', value: 'zítra test z PSI' }] } });
  assert.match(foreign.data.content, /jen do Notionu svého majitele/);
  assert.equal(foreign.data.flags, 64);
  const button = await send({ type: 3, user: { id: '222' }, message: { content: '> zítra test z PSI' }, data: { custom_id: 'u|abc|' } });
  assert.match(button.data.content, /majitele/);
  assert.equal(button.calls.length, 0);
});

test('věta se ukáže jako návrh jen pro mě a nic se zatím neuloží', async () => {
  const { reply, data, calls } = await write('další hodinu PSI píšu test z DHCP');
  assert.equal(reply.type, 4);
  assert.equal(data.flags, 64);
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

test('když Notion zápis nepovolí, řekne co zapnout a jde to zkusit znovu', async () => {
  const first = await write('další hodinu PSI píšu test z DHCP');
  const failed = await click(first.data, 'Uložit', { create: () => Response.json({ code: 'restricted_resource' }, { status: 403 }) });
  assert.match(failed.edit.body.content, /Insert content/);
  assert.deepEqual(labels(failed.edit.body), ['Zkusit znovu', 'Zrušit']);
  const retried = await click(failed.edit.body, 'Zkusit znovu');
  assert.equal(retried.created.length, 1);
  const down = await click(first.data, 'Uložit', { create: () => new Response('ne', { status: 502 }) });
  assert.match(down.edit.body.content, /Neuložilo se.*502/s);
});

test('Zrušit nic neuloží', async () => {
  const first = await write('další hodinu PSI píšu test z DHCP');
  const { reply, calls } = await click(first.data, 'Zrušit');
  assert.equal(reply.type, 7);
  assert.deepEqual([reply.data.content, reply.data.embeds, reply.data.components], ['Zrušeno, nic se neuložilo.', [], []]);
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

const ask = (text, options) => send({ type: 2, data: { name: 'kdy', options: text ? [{ name: 'co', value: text }] : undefined } }, options);
const planned = (id, name, start, tag = 'Test') => page(id, name, { Date: { type: 'date', date: { start } }, Tags: { type: 'multi_select', multi_select: [{ name: tag }] } });

test('/kdy píšeme ze PSI odpoví všem, kdy a na co', async () => {
  const { reply, edit, calls } = await ask('píšeme ze PSI', {
    existing: [planned('a', 'Písemka z PSI – VLANy', '2027-01-06T08:50:00.000+01:00'), planned('b', 'Test z PSI', '2027-01-13')],
    blocks: { a: ['Téma: VLANy'], b: ['', 'OSPF a statické směrování'] },
  });
  assert.deepEqual(reply, { type: 5 }); // bez příznaku „vidíš jen ty“
  assert.equal(edit.body.content, [
    '**st 6. 1. v 8:50** (za 2 dny) – [Písemka z PSI – VLANy](<https://notion.so/a>)',
    '**st 13. 1.** (za 9 dní) – [Test z PSI](<https://notion.so/b>)\n> OSPF a statické směrování',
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

test('/kdy řekne, že téma nebo test v Notionu chybí', async () => {
  const bare = await ask('píšeme z PSI', { existing: [planned('b', 'Test z PSI', '2027-01-04')] });
  assert.equal(bare.edit.body.content, '**po 4. 1.** (dnes) – [Test z PSI](<https://notion.so/b>)\n> Téma v Notionu napsané není.');
  assert.equal((await ask('píšeme z PSI')).edit.body.content, 'PSI: v Notionu nemáš žádný nadcházející test.');
  assert.equal((await ask('')).edit.body.content, 'V Notionu nemáš nic nadcházejícího.');
  assert.match((await ask('píšeme z PSI', { queryFails: true })).edit.body.content, /Notion teď neodpovídá.*500/);
});

test('otázka napsaná omylem do /zapis se nezapisuje, ale zodpoví', async () => {
  const { reply, edit } = await write('kdy píšeme ze PSI', { existing: [planned('b', 'Test z PSI – DHCP', '2027-01-06')] });
  assert.equal(reply.type, 5);
  assert.match(edit.body.content, /^\*\*st 6\. 1\.\*\* \(za 2 dny\)/);
});
