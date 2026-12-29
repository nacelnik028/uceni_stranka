import test from 'node:test';
import assert from 'node:assert/strict';
import { format, sheetHtml, cleanQuestions, crossCheck, examQuotas, prepareTopics, usableNotes } from '../otazky.mjs';
import { NoNotesError } from '../chyby.mjs';

const sources = [{ title: 'MAC tabulka', url: 'https://app.notion.com/p/mac' }];
const mc = extra => ({ typ: 'vyber', otazka: 'Podle čeho se switch učí?', spravne: 'zdrojová MAC', spatne: ['cílová MAC', 'IP adresa', 'číslo portu TCP'], odpovedi: [], proc: 'Čte zdrojovou MAC rámce.', zdroj: 0, ...extra });
const fill = extra => ({ typ: 'doplneni', otazka: 'Aging je ___ s.', spravne: '', spatne: [], odpovedi: ['300'], proc: 'Výchozí hodnota.', zdroj: 0, ...extra });
const open = extra => ({ typ: 'otevrena', otazka: 'Vysvětli flooding.', spravne: 'Rozeslání na všechny porty.', spatne: [], odpovedi: [], proc: '', zdroj: 0, ...extra });

test('format pustí jen tučné a kód, ostatní HTML zneškodní', () => {
  assert.equal(format('**VLAN** přes `<iframe src=x>` & <script>alert(1)</script>'),
    '<b>VLAN</b> přes <code>&lt;iframe src=x&gt;</code> &amp; &lt;script&gt;alert(1)&lt;/script&gt;');
});

test('format nemění hvězdičky uvnitř kódu', () => {
  assert.equal(format('`a ** b ** c`'), '<code>a ** b ** c</code>');
});

test('víceřádkový kód zůstane blokem s odsazením', () => {
  assert.equal(format('Aktivace:\n```powershell\npip install flask\n  **x**\n```'), 'Aktivace:<pre class="code">pip install flask\n  **x**</pre>');
});

test('tahák složí nadpisy, odrážky a tabulku a doplní odkazy na zápisy', () => {
  assert.equal(sheetHtml([{ nadpis: 'Záznam', body: ['MAC → **port**'], hlavicka: ['Typ', 'Význam'], radky: [['statický', 'ruční'], ['jen jedna buňka']] }], sources),
    '<h3>Záznam</h3>\n<ul>\n<li>MAC → <b>port</b></li>\n</ul>\n<div class="tablewrap"><table>\n<tr><th>Typ</th><th>Význam</th></tr>\n<tr><td>statický</td><td>ruční</td></tr>\n</table></div>\n'
    + '<p class="muted small">Zápisy: <a href="https://app.notion.com/p/mac" target="_blank" rel="noopener">MAC tabulka</a></p>');
});

test('převede tři druhy otázek do formátu stránky a přidá odkaz na zápis', () => {
  const link = '<a href="https://app.notion.com/p/mac" target="_blank" rel="noopener">zápis</a>';
  assert.deepEqual(cleanQuestions([mc(), fill(), open()], sources), [
    { t: 'mc', q: 'Podle čeho se switch učí?', a: 'zdrojová MAC', w: ['cílová MAC', 'IP adresa', 'číslo portu TCP'], e: `Čte zdrojovou MAC rámce. ${link}` },
    { t: 'fill', q: 'Aging je ___ s.', a: ['300'], e: `Výchozí hodnota. ${link}`, exact: 1 },
    { t: 'open', q: 'Vysvětli flooding.', a: `Rozeslání na všechny porty. ${link}` },
  ]);
});

test('zahodí vadné otázky: málo možností, shodné možnosti, prázdná odpověď, opakování, chybějící mezera', () => {
  const kept = cleanQuestions([
    mc(),
    mc({ otazka: 'podle čeho se SWITCH učí' }),
    mc({ otazka: 'Dvě možnosti?', spatne: ['a', 'b'] }),
    mc({ otazka: 'Stejná možnost?', spatne: ['Zdrojova  MAC.', 'b', 'c'] }),
    mc({ otazka: 'Bez zdroje?', zdroj: 7 }),
    fill({ otazka: 'Bez mezery?' }),
    fill({ otazka: 'Značka je ___.', odpovedi: ['<iframe>'] }),
    open({ spravne: ' ' }),
  ], sources);
  assert.deepEqual(kept.map(q => q.q), ['Podle čeho se switch učí?']);
});

test('uznávané odpovědi zbaví značek formátování a opakování', () => {
  const [question] = cleanQuestions([fill({ otazka: 'Port zapne ___.', odpovedi: ['no shutdown', '`no shutdown`', '**no shut**'] })], sources);
  assert.deepEqual(question.a, ['no shutdown', 'no shut']);
});

test('slovní doplňovačka má toleranci překlepu, zkratka a číslo ne', () => {
  const [word, code] = cleanQuestions([fill({ otazka: 'Rozeslání všem je ___.', odpovedi: ['flooding'] }), fill({ otazka: 'Tag je ___.', odpovedi: ['802.1Q'] })], sources);
  assert.equal(word.exact, undefined);
  assert.equal(code.exact, 1);
});

test('kontrola vyřadí otázky, kde nezávislá odpověď nesedí', async () => {
  const questions = cleanQuestions([
    mc(), mc({ otazka: 'Špatný klíč?', spravne: 'nepravda', spatne: ['pravda', 'x', 'y'] }), mc({ otazka: 'Dvě správné?' }),
    fill(), fill({ otazka: 'Jiné číslo ___.', odpovedi: ['400'] }), open(),
  ], sources);
  let prompt;
  const ai = { json: async text => {
    prompt = text;
    // „Učitel“ odpovídá podle textu možností, písmena si najde sám.
    const letter = (id, wanted) => text.match(new RegExp(`\\[${id}\\][\\s\\S]*?([A-D])\\) ${wanted}`))[1];
    return { odpovedi: [
      { id: 0, odpoved: letter(0, 'zdrojová MAC') },
      { id: 1, odpoved: letter(1, 'pravda') },
      { id: 2, odpoved: 'VÍC' },
      { id: 3, odpoved: '300 ' },
      { id: 4, odpoved: '300' },
    ] };
  } };
  const kept = await crossCheck(ai, questions, 'text zápisů');
  assert.deepEqual(kept.map(q => q.q), ['Podle čeho se switch učí?', 'Aging je ___ s.', 'Vysvětli flooding.']);
  assert.ok(!prompt.includes('Čte zdrojovou MAC rámce'), 'kontrola nesmí vidět vysvětlení');
});

test('otázka, na kterou kontrola neodpověděla, neprojde', async () => {
  const kept = await crossCheck({ json: async () => ({ odpovedi: [] }) }, cleanQuestions([mc()], sources), '');
  assert.deepEqual(kept, []);
});

test('zkušební test rozdělí 25 otázek, hlavní témata dostanou víc a nikdy víc, než mají', () => {
  const topic = (id, main, count) => ({ id, main, qs: Array.from({ length: count }, () => ({ t: 'mc' })) });
  const quotas = examQuotas([topic('t1', 1, 20), topic('t2', 0, 20), topic('t3', 0, 3)]);
  assert.equal(Object.values(quotas).reduce((a, b) => a + b), 25);
  assert.ok(quotas.t1 > quotas.t2);
  assert.ok(quotas.t3 <= 3);
  assert.deepEqual(examQuotas([topic('t1', 1, 4)]), { t1: 4 });
});

const notes = [
  { title: 'VLAN a porty', path: 'PSI / Switche / VLAN a porty', url: 'https://app.notion.com/p/vlan', created: '2026-12-01', text: 'Trunk nese víc VLAN. '.repeat(20) },
  { title: 'DHCP', path: 'PSI / DHCP', url: 'https://app.notion.com/p/dhcp', created: '2026-10-01', text: 'DORA. '.repeat(40) },
];
const lesson = n => ({
  tahak: [{ nadpis: 'VLAN', body: ['Trunk nese víc VLAN.'], hlavicka: [], radky: [] }],
  otazky: Array.from({ length: n }, (_, i) => mc({ otazka: `Otázka ${i}?`, zdroj: 0 })),
  karticky: [{ predni: 'Trunk', zadni: 'víc VLAN' }, { predni: '', zadni: 'nic' }],
});
const answerAll = text => ({ odpovedi: [...text.matchAll(/\[(\d+)\][\s\S]*?([A-D])\) zdrojová MAC/g)].map(m => ({ id: Number(m[1]), odpoved: m[2] })) });

test('z plánu a zápisů sestaví témata; do generování jdou jen vybrané zápisy', async () => {
  const prompts = [];
  const answers = [() => ({ temata: [{ nazev: 'VLAN', podtitul: 'access a trunk', hlavni: true, zapisy: [0, 99] }] }), () => lesson(10), answerAll];
  const topics = await prepareTopics({ json: async p => { prompts.push(p); return answers.shift()(p); } },
    { test: { title: 'Písemka z PSI – VLANy', date: '2027-01-06' }, assignment: '', notes, since: '2026-11-30' });
  assert.equal(topics.length, 1);
  assert.deepEqual({ ...topics[0], sheet: 0, qs: topics[0].qs.length }, { id: 't1', title: 'VLAN', sub: 'access a trunk', main: 1, sheet: 0, qs: 10, cards: [['Trunk', 'víc VLAN']] });
  assert.ok(prompts[0].includes('Písemka z PSI – VLANy') && prompts[0].includes('2026-11-30'));
  assert.ok(prompts[1].includes('Trunk nese') && !prompts[1].includes('DORA'));
});

test('bez použitelných zápisů skončí NoNotesError a model se nevolá', async () => {
  const ai = { json: async () => assert.fail('nemá se volat') };
  await assert.rejects(prepareTopics(ai, { test: { title: 'Test z ELE', date: '2027-01-06' }, assignment: '', notes: usableNotes({ test: {}, assignment: '', notes: [{ ...notes[0], text: 'krátké' }] }), since: null }), NoNotesError);
});

test('když k tématu žádný zápis nesedí, skončí NoNotesError místo vymýšlení', async () => {
  await assert.rejects(prepareTopics({ json: async () => ({ temata: [] }) }, { test: { title: 'Test', date: '2027-01-06' }, assignment: '', notes, since: null }), NoNotesError);
});

test('podrobné zadání přímo ve stránce testu se použije jako zápis', async () => {
  const prompts = [];
  const answers = [() => ({ temata: [{ nazev: 'Flask', podtitul: '', hlavni: true, zapisy: [0] }] }), () => lesson(10), answerAll];
  const vwa = { title: 'Test z VWA', date: '2027-01-11', url: 'https://app.notion.com/p/vwa' };
  const assignment = 'Login v testu nebude. '.repeat(30);
  await prepareTopics({ json: async p => { prompts.push(p); return answers.shift()(p); } },
    { test: vwa, assignment, notes: usableNotes({ test: vwa, assignment, notes }), since: null });
  assert.ok(prompts[1].includes('Login v testu nebude.'));
});

test('téma s málo ověřenými otázkami vypadne', async () => {
  const answers = [() => ({ temata: [{ nazev: 'A', podtitul: '', hlavni: true, zapisy: [0] }, { nazev: 'B', podtitul: '', hlavni: false, zapisy: [1] }] }), () => lesson(10), () => lesson(2), answerAll];
  const topics = await prepareTopics({ json: async p => answers.shift()(p) }, { test: { title: 'Test', date: '2027-01-06' }, assignment: '', notes, since: null });
  assert.deepEqual(topics.map(t => t.title), ['A']);
});

const have = [{ id: 't1', title: 'VLAN', qs: [{ t: 'mc', q: 'Kolik VLAN nese <b>access</b> port?' }] }, { id: 't3', title: 'MAC', qs: [] }];
const added = { ...notes[0], marked: 'Trunk nese víc VLAN.\n[NOVÉ] - Uplink vede k dalšímu switchi.', fresh: '- Uplink vede k dalšímu switchi.' };
const update = async lesson => {
  const prompts = [];
  const answers = [
    () => ({ temata: [{ nazev: 'Uplink', podtitul: 'kam vede', hlavni: false, zapisy: [0] }] }),
    () => ({ tahak: [], karticky: [], ...lesson }),
    p => ({ odpovedi: [...p.matchAll(/\[(\d+)\][^\n]*\n(?:[A-D]\)[^\n]*\n)*?([A-D])\) nahoru/g)].map(m => ({ id: Number(m[1]), odpoved: m[2] })) }),
  ];
  const topics = await prepareTopics({ json: async p => { prompts.push(p); return answers.shift()(p); } }, { test: { title: 'Test', date: '2027-01-06' }, assignment: '', notes: [added], since: null, have });
  return { topics, prompts };
};

test('z nových řádků přidá téma s dalším číslem a neopakuje otázky, které už na stránce jsou', async () => {
  const { topics, prompts } = await update({ otazky: [
    mc({ otazka: 'Kam vede uplink?', spravne: 'nahoru', spatne: ['a', 'b', 'c'] }),
    mc({ otazka: 'Kolik VLAN nese **access** port?', spravne: 'nahoru', spatne: ['a', 'b', 'c'] }),
  ] });
  assert.deepEqual(topics.map(topic => [topic.id, topic.title, topic.qs.map(q => q.q)]), [['t4', 'Uplink', ['Kam vede uplink?']]]);
  assert.ok(prompts[0].includes('VLAN; MAC') && prompts[0].includes('– - Uplink vede'));
  assert.ok(prompts[1].includes('[NOVÉ] - Uplink') && prompts[1].includes('- Kolik VLAN nese access port?'));
  assert.ok(!prompts[2].includes('[NOVÉ]'));
});

test('když nové řádky nic nepřinesou, nepřidá nic a neskončí chybou', async () => {
  assert.deepEqual((await update({ otazky: [] })).topics, []);
  const nothing = { json: async () => ({ temata: [] }) };
  assert.deepEqual(await prepareTopics(nothing, { test: { title: 'Test', date: '2027-01-06' }, assignment: '', notes: [added], since: null, have }), []);
});
