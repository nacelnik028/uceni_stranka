import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, writeFileSync, readFileSync, readdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { prepare, runPrepare, runSend } from '../index.mjs';
import { readPages, writeAutoPages } from '../stranka.mjs';
import { QuotaError, SetupError } from '../chyby.mjs';

const settings = { testy: 'ds-testy', zapisy: 'ds-zapisy', dniPredem: 5, modely: ['a'] };
const note = { id: 'vlan', title: 'VLAN', path: 'PSI / VLAN', url: 'https://app.notion.com/p/vlan', created: '2026-12-10', text: 'Trunk nese víc VLAN. '.repeat(20) };
const psi = extra => ({ id: 'aaaa-1', title: 'Písemka z PSI – VLANy & spol.', date: '2027-01-06', created: '2026-12-16', tags: ['Test'], done: false, subjectPageIds: ['psi'], ...extra });

function root(manual = '[]') {
  const dir = mkdtempSync(path.join(tmpdir(), 'bot-'));
  mkdirSync(path.join(dir, 'data'));
  writeFileSync(path.join(dir, 'data/test_prep.js'), `window.TEST_PREP = ${manual};`);
  return dir;
}
const notion = tests => ({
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
  assert.deepEqual(items, [{ kind: 'nova', code: 'PSI', title: 'Písemka z PSI – VLANy & spol.', daysLeft: 5, file: 'test-psi-2027-01-06.html', questions: 8 }]);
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
  assert.deepEqual(readdirSync(dir), ['data']);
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
const env = extra => ({ NOTION_TOKEN: 'n', GEMINI_API_KEY: 'g', DISCORD_WEBHOOK: WEBHOOK, ...extra });
const discord = sent => async (url, options) => {
  assert.ok(String(url).startsWith(WEBHOOK), `nečekaný požadavek na ${url}`);
  sent.push(JSON.parse(options.body).content);
  return new Response(null, { status: 204 });
};

test('chybějící secret pozná předem a napíše ho na Discord', async () => {
  const sent = [];
  await assert.rejects(runPrepare({ root: root(), env: env({ GEMINI_API_KEY: '' }), settings, fetch: discord(sent) }), SetupError);
  assert.equal(sent.length, 1);
  assert.match(sent[0], /GEMINI_API_KEY/);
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

test('zprávu pošle, až když je nová stránka opravdu na webu', async () => {
  const file = path.join(root(), 'zprava.json');
  writeFileSync(file, JSON.stringify({ message: { content: 'ahoj' }, waitFor: ['https://example.github.io/test.html'] }));
  const steps = [];
  const asked = [];
  const replies = [404, 200];
  await runSend({ env: env({ ZPRAVA: file }), sleep: async () => { steps.push('čeká'); }, fetch: async url => {
    if (String(url).startsWith(WEBHOOK)) { steps.push('discord'); return new Response(null, { status: 204 }); }
    asked.push(String(url));
    const status = replies.shift();
    steps.push(status);
    return new Response('', { status });
  } });
  assert.deepEqual(steps, [404, 'čeká', 200, 'discord']);
  assert.notEqual(asked[0], asked[1], 'každý dotaz jinou adresou, ať si web nezapamatuje 404');
});
