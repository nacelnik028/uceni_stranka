import test from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { mkdtempSync, mkdirSync, writeFileSync, readFileSync, readdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { prepare, runPrepare, runSend } from '../index.mjs';
import { readPages, readTopics } from '../stranka.mjs';
import { QuotaError, SetupError } from '../chyby.mjs';
import { nastav } from '../../texty/texty.mjs';

nastav({}); // výchozí texty, ať testy neshodí úprava z editoru

const settings = { testy: 'ds-testy', zapisy: 'ds-zapisy', dniPredem: 5, modely: ['a'] };
const note = { id: 'vlan', title: 'VLAN', path: 'PSI / VLAN', url: 'https://app.notion.com/p/vlan', created: '2026-12-10', text: 'Trunk nese víc VLAN. '.repeat(20) };
const psi = extra => ({ id: 'aaaa-1', title: 'Písemka z PSI – VLANy & spol.', date: '2027-01-06', created: '2026-12-16', tags: ['Test'], done: false, subjectPageIds: ['psi'], ...extra });

function root(manual = '[]') {
  const dir = mkdtempSync(path.join(tmpdir(), 'bot-'));
  mkdirSync(path.join(dir, 'data'));
  mkdirSync(path.join(dir, 'bot'));
  writeFileSync(path.join(dir, 'data/test_prep.js'), `window.TEST_PREP = ${manual};`);
  return dir;
}
const notion = (tests, linked = []) => ({
  linkNotes: async (testId, ids) => { linked.push([testId, ids]); return ids.length; },
  tests: async () => tests,
  subjects: async () => [{ id: 'psi', name: 'PSI' }],
  readTree: async id => (id === 'psi' ? { text: '', notes: [note] } : { text: 'Téma: VLANy', notes: [] }),
});
const question = i => ({ typ: 'vyber', otazka: `Otázka ${i}?`, spravne: 'dobře', spatne: ['x', 'y', 'z'], odpovedi: [], proc: 'proto', zdroj: 0 });
const ai = () => ({ json: async prompt => {
  if (prompt.includes('Vyber, které zápisy')) return { temata: [{ nazev: 'VLAN & trunk', podtitul: 'co nese trunk', hlavni: true, zapisy: [0] }] };
  if (prompt.includes('tahak:')) return { tahak: [], otazky: Array.from({ length: 8 }, (_, i) => question(i)), karticky: [{ predni: 'Trunk', zadni: 'víc VLAN' }] };
  return { odpovedi: [...prompt.matchAll(/\[(\d+)\][\s\S]*?([A-D])\) dobře/g)].map(m => ({ id: Number(m[1]), odpoved: m[2] })) };
} });
const noAi = { json: async () => assert.fail('Gemini se nemá volat') };

test('na nový test vytvoří stránku a zapíše ji do seznamu', async () => {
  const dir = root();
  const items = await prepare({ root: dir, today: '2027-01-01', notion: notion([psi()]), ai: ai(), settings });
  assert.deepEqual(items, [{ kind: 'nova', code: 'PSI', title: 'Písemka z PSI – VLANy & spol.', date: '2027-01-06', daysLeft: 5, file: 'test-psi-2027-01-06.html', questions: 8 }]);
  assert.ok(readFileSync(path.join(dir, 'test-psi-2027-01-06.html'), 'utf8').includes('ve středu 6. 1. 2027'));
  assert.deepEqual(readPages(dir).auto, [{
    soubor: 'test-psi-2027-01-06.html', nazev: 'Počítačové sítě – VLAN & trunk', datum: '2027-01-06', predmety: ['Počítačové sítě'],
    popis: 'co nese trunk. Připravil bot ze zápisů v Notionu.', otazek: 8, karticek: 1, notion: 'aaaa-1',
  }]);
});

test('další den už nic negeneruje, jen připomene dávku', async () => {
  const dir = root();
  await prepare({ root: dir, today: '2027-01-01', notion: notion([psi()]), ai: ai(), settings });
  const items = await prepare({ root: dir, today: '2027-01-02', notion: notion([psi()]), ai: noAi, settings });
  assert.deepEqual(items.map(i => [i.kind, i.daysLeft]), [['davka', 4]]);
});

test('ručně dělanou stránku nechá být', async () => {
  const dir = root('[{ soubor: "moje.html", datum: "2027-01-06", predmety: ["Počítačové sítě"], otazek: 239 }]');
  const items = await prepare({ root: dir, today: '2027-01-03', notion: notion([psi()]), ai: noAi, settings });
  assert.deepEqual(items.map(i => [i.kind, i.file]), [['rucni', 'moje.html']]);
  assert.deepEqual(readdirSync(dir), ['bot', 'data']);
});

test('přesunutý test dostane nové datum, i když už je mimo okno', async () => {
  const dir = root();
  await prepare({ root: dir, today: '2027-01-01', notion: notion([psi()]), ai: ai(), settings });
  const items = await prepare({ root: dir, today: '2027-01-02', notion: notion([psi({ date: '2027-01-13' })]), ai: noAi, settings });
  assert.deepEqual(items, []);
  assert.equal(readPages(dir).auto[0].datum, '2027-01-13');
  assert.ok(readFileSync(path.join(dir, 'test-psi-2027-01-06.html'), 'utf8').includes('ve středu 13. 1. 2027'));
});

test('chybějící zápisy hlásí jen první den, den předem a u čerstvě zapsaného testu', async () => {
  const ele = psi({ title: 'Test z ELE', subjectPageIds: [] });
  const kinds = async (today, extra) => (await prepare({ root: root(), today, notion: notion([{ ...ele, ...extra }]), ai: noAi, settings })).map(i => i.kind);
  assert.deepEqual(await kinds('2027-01-01'), ['bezZapisu']);
  assert.deepEqual(await kinds('2027-01-03'), []);
  assert.deepEqual(await kinds('2027-01-03', { created: '2027-01-02' }), ['bezZapisu']);
  assert.deepEqual(await kinds('2027-01-05'), ['bezZapisu']);
});

test('po vyčerpání limitu už další test negeneruje, ale zprávu pošle', async () => {
  let calls = 0;
  const dry = { json: async () => { calls += 1; throw new QuotaError('limit'); } };
  const items = await prepare({ root: root(), today: '2027-01-02', notion: notion([psi(), psi({ id: 'b', date: '2027-01-07' })]), ai: dry, settings });
  assert.deepEqual(items.map(i => i.kind), ['limit', 'limit']);
  assert.equal(calls, 1);
});

test('chyba u jednoho testu nezastaví ostatní; špatný klíč běh ukončí', async () => {
  const broken = { json: async () => { throw new Error('Chyba Gemini API (500).'); } };
  assert.deepEqual((await prepare({ root: root(), today: '2027-01-02', notion: notion([psi()]), ai: broken, settings, log: () => {} })).map(i => i.kind), ['chyba']);
  const badKey = { json: async () => { throw new SetupError('klíč'); } };
  await assert.rejects(prepare({ root: root(), today: '2027-01-02', notion: notion([psi()]), ai: badKey, settings }), SetupError);
});

test('při ručním spuštění řekne o chybějících zápisech vždycky', async () => {
  const ele = psi({ title: 'Test z ELE', subjectPageIds: [] });
  const items = await prepare({ root: root(), today: '2027-01-03', notion: notion([ele]), ai: noAi, settings, manual: true });
  assert.deepEqual(items.map(i => i.kind), ['bezZapisu']);
});

const WEBHOOK = 'https://discord.com/api/webhooks/1/tajne';
const ERRORS = 'https://discord.com/api/webhooks/2/tajne';
const env = extra => ({ NOTION_TOKEN: 'n', GEMINI_API_KEY: 'g', DISCORD_WEBHOOK: WEBHOOK, DISCORD_WEBHOOK_CHYBY: ERRORS, ...extra });
const discord = sent => async (url, options) => {
  assert.ok(String(url).startsWith(ERRORS), `nečekaný požadavek na ${url}`);
  sent.push(JSON.parse(options.body).content);
  return new Response(null, { status: 204 });
};

test('chybějící secret pozná předem a napíše ho jen do kanálu pro chyby', async () => {
  const sent = [];
  await assert.rejects(runPrepare({ root: root(), env: env({ GEMINI_API_KEY: '' }), settings, fetch: discord(sent) }), SetupError);
  assert.equal(sent.length, 1);
  assert.match(sent[0], /GEMINI_API_KEY/);
});

test('bez kanálu pro chyby nic neprosákne jinam, důvod zůstane ve výpisu', async t => {
  const lines = [];
  t.mock.method(console, 'log', line => lines.push(line));
  const nowhere = async url => assert.fail(`nemá se volat ${url}`);
  await assert.rejects(runPrepare({ root: root(), env: env({ GEMINI_API_KEY: '', DISCORD_WEBHOOK_CHYBY: '' }), settings, fetch: nowhere }), /GEMINI_API_KEY/);
  assert.match(lines.join('\n'), /DISCORD_WEBHOOK_CHYBY/);
});

test('nepovedené otázky ohlásí do kanálu pro chyby a do oznámení je nedá', async t => {
  t.mock.method(console, 'log', () => {});
  const dir = root();
  const file = path.join(dir, 'zprava.json');
  const page = { id: 'aaaa-1', created_time: '2026-12-16T08:00:00Z', properties: { Name: { title: [{ plain_text: 'Písemka z PSI – VLANy' }] }, Date: { date: { start: '2027-01-06' } }, Tags: { multi_select: [{ name: 'Test' }] }, Hotovo: { checkbox: false } } };
  const subject = { id: 'psi', created_time: '2026-09-01T08:00:00Z', properties: { Name: { type: 'title', title: [{ plain_text: 'PSI' }] } } };
  const block = { id: 'b1', type: 'paragraph', has_children: false, created_time: '2026-12-20T08:00:00Z', paragraph: { rich_text: [{ plain_text: 'VLAN dělí síť na menší celky. '.repeat(20) }] } };
  const sent = [];
  const fetch = async (url, options) => {
    const address = String(url);
    if (address.startsWith(ERRORS)) { sent.push(JSON.parse(options.body)); return new Response(null, { status: 204 }); }
    assert.ok(!address.startsWith(WEBHOOK), 'do oznámení se chyby neposílají');
    if (address.includes('generativelanguage')) return Response.json({ error: { message: 'ne' } }, { status: 400 });
    if (address.includes('/children')) return Response.json({ results: [block], has_more: false });
    return Response.json({ results: [address.includes('ds-testy') ? page : subject], has_more: false });
  };
  await runPrepare({ root: dir, env: env({ ZPRAVA: file }), settings: { ...settings, web: 'https://example.github.io/' }, today: '2027-01-02', fetch });
  assert.equal(sent.length, 1);
  assert.match(sent[0].embeds[0].description, /nepovedlo připravit/);
  const { message } = JSON.parse(readFileSync(file, 'utf8'));
  assert.match(message.content, /Za 4 dny píšeš z PSI/);
  assert.doesNotMatch(JSON.stringify(message), /nepovedlo/);
});

test('ruční spuštění bez testů potvrdí, že bot běží; plánované mlčí', async () => {
  const run = async extra => {
    const dir = root();
    const file = path.join(dir, 'zprava.json');
    const empty = async () => new Response('{"results":[],"has_more":false}');
    await runPrepare({ root: dir, env: env({ ZPRAVA: file, ...extra }), settings: { ...settings, web: 'https://example.github.io/' }, today: '2027-01-02', fetch: empty });
    return JSON.parse(readFileSync(file, 'utf8'));
  };
  assert.equal((await run()).message, null);
  assert.match((await run({ RUCNE: 'true', DNI: '14' })).message.content, /14 dní/);
});

const sha = text => createHash('sha256').update(text).digest('hex');

test('když se web nestihne přestavět, pošle aspoň starší verzi, ale odkaz na nic nikdy', async () => {
  const run = async status => {
    const file = path.join(root(), 'zprava.json');
    writeFileSync(file, JSON.stringify({ message: { content: 'ahoj' }, waitFor: [{ url: 'https://example.github.io/test.html', otisk: 'x' }] }));
    let sent = 0;
    await runSend({ env: env({ ZPRAVA: file }), sleep: async () => {}, fetch: async url => {
      if (!String(url).startsWith(WEBHOOK)) return new Response('stará', { status });
      sent += 1;
      return new Response(null, { status: 204 });
    } });
    return sent;
  };
  assert.equal(await run(200), 1);
  await assert.rejects(run(404), /neobjevila/);
});

test('počká na každou stránku, na kterou zpráva odkazuje', async () => {
  const dir = await withPage();
  const file = path.join(dir, 'zprava.json');
  const page = { id: 'aaaa-1', created_time: '2026-12-16T08:00:00Z', properties: { Name: { title: [{ plain_text: 'Písemka z PSI – VLANy & spol.' }] }, Date: { date: { start: '2027-01-06' } }, Tags: { multi_select: [{ name: 'Test' }] }, Hotovo: { checkbox: false } } };
  const fetch = async url => Response.json({ results: String(url).includes('ds-testy') ? [page] : [], has_more: false });
  await runPrepare({ root: dir, env: env({ ZPRAVA: file }), settings: { ...settings, web: 'https://example.github.io/' }, today: '2027-01-02', fetch });
  assert.deepEqual(JSON.parse(readFileSync(file, 'utf8')).waitFor, [{ url: 'https://example.github.io/test-psi-2027-01-06.html', otisk: sha(pageOf(dir)) }]);
});

test('zprávu pošle, až když je nová stránka opravdu na webu', async () => {
  const file = path.join(root(), 'zprava.json');
  writeFileSync(file, JSON.stringify({ message: { content: 'ahoj' }, waitFor: [{ url: 'https://example.github.io/test.html', otisk: sha('nová') }] }));
  const steps = [];
  const asked = [];
  const replies = [[404, ''], [200, 'stará'], [200, 'nová']];
  await runSend({ env: env({ ZPRAVA: file }), sleep: async () => { steps.push('čeká'); }, fetch: async url => {
    if (String(url).startsWith(WEBHOOK)) { steps.push('discord'); return new Response(null, { status: 204 }); }
    asked.push(String(url));
    const [status, body] = replies.shift();
    steps.push(body || status);
    return new Response(body, { status });
  } });
  assert.deepEqual(steps, [404, 'čeká', 'stará', 'čeká', 'nová', 'discord']);
  assert.notEqual(asked[0], asked[1], 'každý dotaz jinou adresou, ať si web nezapamatuje 404');
});

test('úkol na zítra dá do zprávy, ale jeho název nevypíše do veřejného výpisu', async t => {
  const dir = root();
  const file = path.join(dir, 'zprava.json');
  const lines = [];
  t.mock.method(console, 'log', line => lines.push(line));
  const page = { id: 'u-1', created_time: '2027-01-01T08:00:00Z', properties: { Name: { title: [{ plain_text: 'Tajný úkol' }] }, Date: { date: { start: '2027-01-01', end: '2027-01-03' } }, Tags: { multi_select: [{ name: 'Projekt' }] }, Hotovo: { checkbox: false } } };
  const fetch = async url => Response.json({ results: String(url).includes('ds-testy') ? [page] : [], has_more: false });
  await runPrepare({ root: dir, env: env({ ZPRAVA: file }), settings: { ...settings, web: 'https://example.github.io/' }, today: '2027-01-02', fetch });
  const { message } = JSON.parse(readFileSync(file, 'utf8'));
  assert.match(message.embeds[0].description, /Tajný úkol · \[odškrtnout\]\(https:\/\/app\.notion\.com\/p\/u1\)/);
  assert.ok(lines.length && !lines.join().includes('Tajný'));
});

/* ---------- doplnění nových zápisů ---------- */
const arp = { id: 'arp', title: 'ARP', path: 'PSI / ARP', url: 'https://app.notion.com/p/arp', created: '2027-01-02', text: 'ARP hledá MAC podle IP. '.repeat(10) };
const withNotes = (notes, { text = 'Téma: VLANy', tests = [psi()] } = {}) => ({ ...notion(tests), readTree: async id => (id === 'psi' ? { text: '', notes } : { text, notes: [] }) });
// Gemini, které z nových zápisů udělá téma „ARP“ se třemi otázkami
const updateAi = (prompts = []) => ({ json: async prompt => {
  prompts.push(prompt);
  if (prompt.includes('Vyber, které zápisy')) return { temata: [{ nazev: 'ARP', podtitul: 'IP na MAC', hlavni: false, zapisy: [0] }] };
  if (prompt.includes('tahak:')) return { tahak: [], otazky: [10, 11, 12].map(question), karticky: [] };
  return ai().json(prompt);
} });
const memory = dir => JSON.parse(readFileSync(path.join(dir, 'bot/videno.json'), 'utf8'));
const pageOf = dir => readFileSync(path.join(dir, 'test-psi-2027-01-06.html'), 'utf8');
async function withPage() {
  const dir = root();
  await prepare({ root: dir, today: '2027-01-01', notion: withNotes([note]), ai: ai(), settings });
  return dir;
}

test('nový zápis přidá na stránku jako další téma a staré otázky nechá na místě', async () => {
  const dir = await withPage();
  const before = readTopics(pageOf(dir));
  const items = await prepare({ root: dir, today: '2027-01-02', notion: withNotes([note, arp]), ai: updateAi(), settings });
  assert.deepEqual(items, [{ kind: 'davka', code: 'PSI', title: 'Písemka z PSI – VLANy & spol.', date: '2027-01-06', daysLeft: 4, file: 'test-psi-2027-01-06.html', questions: 11, added: 3, topic: 't2' }]);
  const after = readTopics(pageOf(dir));
  assert.deepEqual(after.slice(0, 1), before);
  assert.deepEqual([after[1].id, after[1].title, after[1].added, after[1].qs.length], ['t2', 'ARP', '2. 1.', 3]);
  assert.equal(readPages(dir).auto[0].otazek, 11);
  const next = await prepare({ root: dir, today: '2027-01-03', notion: withNotes([note, arp]), ai: noAi, settings });
  assert.equal(next[0].added, undefined);
});

test('v upraveném zápisu pošle Gemini jako nové jen přidané řádky', async () => {
  const dir = await withPage();
  const prompts = [];
  await prepare({ root: dir, today: '2027-01-02', notion: withNotes([{ ...note, text: `${note.text}\nUplink vede nahoru.` }]), ai: updateAi(prompts), settings });
  assert.ok(prompts[1].includes('\n[NOVÉ] Uplink vede nahoru.') && !prompts[1].includes('[NOVÉ] Trunk'));
});

test('když v zadání testu přibude téma, projde i zápisy, které na stránce ještě nejsou', async () => {
  const dir = root();
  await prepare({ root: dir, today: '2027-01-01', notion: withNotes([note, arp]), ai: ai(), settings });
  const prompts = [];
  const items = await prepare({ root: dir, today: '2027-01-02', notion: withNotes([note, arp], { text: 'Téma: VLANy\nARP' }), ai: updateAi(prompts), settings });
  assert.equal(items[0].added, 3);
  assert.ok(prompts[0].includes('PSI / ARP') && !prompts[0].includes('PSI / VLAN'));
});

test('nepovedené doplnění stránku nezmění, řekne to a zkusí to další den', async () => {
  const dir = await withPage();
  const before = pageOf(dir);
  for (const error of [new Error('Chyba Gemini API 500'), new QuotaError('limit'), new SetupError('klíč')]) {
    const items = await prepare({ root: dir, today: '2027-01-02', notion: withNotes([note, arp]), ai: { json: async () => { throw error; } }, settings, log: () => {} });
    assert.deepEqual(items.map(i => [i.kind, i.failed]), [['davka', true]]);
    assert.equal(pageOf(dir), before);
  }
  assert.equal((await prepare({ root: dir, today: '2027-01-03', notion: withNotes([note, arp]), ai: updateAi(), settings }))[0].added, 3);
});

test('výpadek Notionu u hotové stránky nezastaví odkaz na dávku', async () => {
  const dir = await withPage();
  const broken = { ...notion([psi()]), readTree: async () => { throw new Error('Chyba Notion API (500).'); } };
  assert.deepEqual((await prepare({ root: dir, today: '2027-01-02', notion: broken, ai: noAi, settings, log: () => {} })).map(i => [i.kind, i.failed]), [['davka', undefined]]);
});

test('stránku z doby před touhle funkcí jen převede na novou šablonu a zápisy si zapamatuje', async () => {
  const dir = await withPage();
  const fresh = pageOf(dir);
  writeFileSync(path.join(dir, 'test-psi-2027-01-06.html'), fresh.replace('<body', '<!-- stará šablona --><body'));
  writeFileSync(path.join(dir, 'bot/videno.json'), '{}');
  const items = await prepare({ root: dir, today: '2027-01-02', notion: withNotes([note, arp]), ai: noAi, settings });
  assert.deepEqual(items.map(i => [i.kind, i.added]), [['davka', undefined]]);
  assert.equal(pageOf(dir), fresh);
  assert.deepEqual(Object.keys(memory(dir)), ['aaaa-1']);
});

test('paměť proběhlých testů smaže', async () => {
  const dir = await withPage();
  assert.deepEqual(Object.keys(memory(dir)), ['aaaa-1']);
  await prepare({ root: dir, today: '2027-01-07', notion: withNotes([note]), ai: noAi, settings });
  assert.deepEqual(memory(dir), {});
});

/* ---------- odkazy na zápisy ve stránce testu ---------- */
test('do stránky testu dá odkazy na zápisy, které k tématu vybral Gemini, a na nic jiného', async () => {
  const dir = root(), linked = [];
  const { linkNotes } = notion([], linked);
  await prepare({ root: dir, today: '2027-01-01', notion: { ...withNotes([note, arp]), linkNotes }, ai: ai(), settings });
  assert.deepEqual(linked, [['aaaa-1', ['vlan']]]);
  await prepare({ root: dir, today: '2027-01-02', notion: { ...withNotes([note, arp]), linkNotes }, ai: noAi, settings });
  assert.equal(linked.length, 1); // další den už nic
  const third = { ...arp, id: 'stp', title: 'STP', url: 'https://app.notion.com/p/stp', text: 'STP brání smyčkám. '.repeat(10) };
  await prepare({ root: dir, today: '2027-01-03', notion: { ...withNotes([note, arp, third]), linkNotes }, ai: updateAi(), settings });
  assert.deepEqual(linked[1], ['aaaa-1', ['stp']]);
});

test('odkazy přidá, i když pak na otázky nezbude limit', async () => {
  const linked = [];
  const short = { json: async prompt => { if (prompt.includes('Vyber, které zápisy')) return ai().json(prompt); throw new QuotaError('limit'); } };
  const items = await prepare({ root: root(), today: '2027-01-01', notion: notion([psi()], linked), ai: short, settings });
  assert.deepEqual([items.map(i => i.kind), linked], [['limit'], [['aaaa-1', ['vlan']]]]);
});

test('když odkazy do Notionu nejdou zapsat, stránka na procvičování vznikne i tak', async () => {
  const lines = [];
  const denied = { ...notion([psi()]), linkNotes: async () => { throw new SetupError('zapni Insert content'); } };
  const items = await prepare({ root: root(), today: '2027-01-01', notion: denied, ai: ai(), settings, log: line => lines.push(line) });
  assert.deepEqual(items.map(i => i.kind), ['nova']);
  assert.ok(lines.some(line => line.includes('Insert content')));
  assert.ok(!lines.join().includes('VLAN')); // výpis běhu je veřejný
});
