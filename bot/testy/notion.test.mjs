import test from 'node:test';
import assert from 'node:assert/strict';
import { blocksToText, NotionClient } from '../notion.mjs';
import { SetupError } from '../chyby.mjs';

const rt = text => [{ plain_text: text }];
const block = (type, value, extra = {}) => ({ id: `${type}-1`, type, has_children: false, [type]: value, ...extra });

test('převede nadpisy, odrážky, kód a callout na čitelný text', () => {
  const text = blocksToText([
    block('heading_2', { rich_text: rt('MAC tabulka') }),
    block('bulleted_list_item', { rich_text: rt('učí se ze zdrojové MAC') }, { children: [
      block('bulleted_list_item', { rich_text: rt('aging 300 s') }),
    ] }),
    block('code', { rich_text: rt('show mac address-table'), language: 'plain text' }),
    block('callout', { rich_text: rt('Bude v testu') }),
  ]);
  assert.equal(text, '## MAC tabulka\n- učí se ze zdrojové MAC\n  - aging 300 s\n```\nshow mac address-table\n```\nBude v testu');
});

test('tabulku převede po řádcích a podstránky do textu nemíchá', () => {
  const text = blocksToText([
    block('table', {}, { children: [
      { type: 'table_row', table_row: { cells: [rt('Port'), rt('Služba')] } },
      { type: 'table_row', table_row: { cells: [rt('53'), rt('DNS')] } },
    ] }),
    block('child_page', { title: 'Jiná stránka' }),
  ]);
  assert.equal(text, 'Port | Služba\n53 | DNS');
});

// Falešný server: skutečný klient, jen bez sítě.
function fakeFetch(routes, log = []) {
  return async (url, options = {}) => {
    const path = String(url).replace('https://api.notion.com/v1', '');
    log.push({ path, options });
    const hit = routes[path];
    const response = typeof hit === 'function' ? hit(options) : hit;
    if (!response) return new Response('{"message":"not found"}', { status: 404 });
    if (response instanceof Response) return response;
    return new Response(JSON.stringify(response), { status: 200 });
  };
}

test('načte podstránky jako samostatné zápisy a projde stránkování', async () => {
  const client = new NotionClient({ token: 't', sleep: async () => {}, fetch: fakeFetch({
    '/blocks/psi/children?page_size=100': { results: [
      { id: 'sw', type: 'child_page', has_children: true, created_time: '2026-11-18T10:00:00.000Z', child_page: { title: 'Switche' } },
    ], has_more: true, next_cursor: 'c2' },
    '/blocks/psi/children?page_size=100&start_cursor=c2': { results: [
      { id: 'arp', type: 'child_page', has_children: false, created_time: '2026-11-01T10:00:00.000Z', child_page: { title: 'ARP' } },
    ], has_more: false },
    '/blocks/sw/children?page_size=100': { results: [
      block('paragraph', { rich_text: rt('Switch pracuje na 2. vrstvě.') }),
      { id: 'vlan', type: 'child_page', has_children: true, created_time: '2026-11-19T10:00:00.000Z', child_page: { title: 'VLAN a porty' } },
    ], has_more: false },
    '/blocks/vlan/children?page_size=100': { results: [block('paragraph', { rich_text: rt('Trunk nese víc VLAN.') })], has_more: false },
  }) });
  const { notes } = await client.readTree('psi', 'PSI');
  assert.deepEqual(notes.map(n => [n.title, n.path, n.text]), [
    ['Switche', 'PSI / Switche', 'Switch pracuje na 2. vrstvě.'],
    ['VLAN a porty', 'PSI / Switche / VLAN a porty', 'Trunk nese víc VLAN.'],
    ['ARP', 'PSI / ARP', ''],
  ]);
  assert.equal(notes[1].url, 'https://app.notion.com/p/vlan');
  assert.equal(notes[1].created, '2026-11-19');
});

test('při přetížení počká a zkusí to znovu', async () => {
  let calls = 0;
  const waits = [];
  const client = new NotionClient({ token: 't', sleep: async ms => { waits.push(ms); }, fetch: fakeFetch({
    '/blocks/x/children?page_size=100': () => (++calls === 1
      ? new Response('{}', { status: 429, headers: { 'retry-after': '2' } })
      : { results: [], has_more: false }),
  }) });
  assert.deepEqual(await client.children('x'), []);
  assert.equal(calls, 2);
  assert.ok(waits.includes(2000));
});

test('neplatný token ohlásí srozumitelně a bez tokenu v textu', async () => {
  const client = new NotionClient({ token: 'tajny-token', sleep: async () => {}, fetch: async () => new Response('{}', { status: 401 }) });
  await assert.rejects(client.children('x'), error => error instanceof SetupError && /NOTION_TOKEN/.test(error.message) && !error.message.includes('tajny-token'));
});

test('testy vrátí s datem v pražském čase, štítky a předmětem', async () => {
  const log = [];
  const client = new NotionClient({ token: 't', sleep: async () => {}, fetch: fakeFetch({
    '/data_sources/ds/query': { results: [{
      id: 'test-1', created_time: '2026-12-16T08:00:00.000Z',
      properties: {
        Name: { title: rt('Písemka z PSI – VLANy') },
        Date: { date: { start: '2027-01-05T23:30:00.000Z' } },
        Tags: { multi_select: [{ name: 'Test' }] },
        Hotovo: { checkbox: false },
        'Předmět': { relation: [{ id: 'psi-page' }] },
      },
    }], has_more: false },
  }, log) });
  assert.deepEqual(await client.tests('ds', '2026-10-01', '2027-01-07'), [{
    id: 'test-1', title: 'Písemka z PSI – VLANy', date: '2027-01-06', due: '2027-01-06', created: '2026-12-16',
    tags: ['Test'], done: false, subjectPageIds: ['psi-page'],
  }]);
  assert.equal(log[0].options.headers['Notion-Version'], '2025-09-03');
});

test('odliší vypnuté právo číst od databáze, ke které integrace nemá přístup', async () => {
  const failing = status => new NotionClient({ token: 'x', fetch: async () => Response.json({}, { status }) }).query('ds');
  await assert.rejects(failing(403), error => error instanceof SetupError && /Capabilities.*Read content/.test(error.message));
  await assert.rejects(failing(404), error => error instanceof SetupError && /Content access.*Testy & úkoly/.test(error.message));
});

test('do stránky testu přidá odkazy na zápisy, které tam ještě nejsou', async () => {
  const log = [];
  const client = new NotionClient({ token: 't', sleep: async () => {}, fetch: fakeFetch({
    '/blocks/test-1/children?page_size=100': { results: [
      block('link_to_page', { type: 'page_id', page_id: 'aa-1' }),
      block('paragraph', { rich_text: [{ plain_text: 'ARP', href: 'https://app.notion.com/p/bb2' }] }),
    ], has_more: false },
    '/blocks/test-1/children': {},
  }, log) });
  assert.equal(await client.linkNotes('test-1', ['aa-1', 'bb-2', 'cc-3', 'cc-3']), 1);
  assert.deepEqual([log[1].options.method, JSON.parse(log[1].options.body)], ['PATCH', { children: [{ type: 'link_to_page', link_to_page: { type: 'page_id', page_id: 'cc-3' } }] }]);
  assert.equal(await client.linkNotes('test-1', ['aa-1']), 0);
  assert.equal(log.length, 3); // podruhé nic nezapisuje
});

test('když integrace nesmí zapisovat, řekne co zapnout', async () => {
  const client = new NotionClient({ token: 't', sleep: async () => {}, fetch: fakeFetch({
    '/blocks/t/children?page_size=100': { results: [], has_more: false },
    '/blocks/t/children': () => new Response('{}', { status: 403 }),
  }) });
  await assert.rejects(client.linkNotes('t', ['a']), /Insert content/);
});
