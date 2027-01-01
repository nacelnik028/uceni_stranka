/* Hotová stránka testu ze šablony a její zápis do sekce „Procvičování na testy“. */
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { examQuotas } from './otazky.mjs';

// Git na Windows stáhne šablonu s konci řádků CRLF, stránka má být všude stejná
const template = readFileSync(new URL('./sablona.html', import.meta.url), 'utf8').replaceAll('\r\n', '\n');
const MANUAL = 'data/test_prep.js';
const AUTO = 'data/test_prep_auto.js';

const DAYS = ['v neděli', 'v pondělí', 'v úterý', 've středu', 've čtvrtek', 'v pátek', 'v sobotu'];
const parts = iso => iso.split('-').map(Number);

export function whenText(iso) {
  const [year, month, day] = parts(iso);
  return `${DAYS[new Date(Date.UTC(year, month - 1, day)).getUTCDay()]} ${day}. ${month}. ${year}`;
}
function meta(id, iso) {
  const [, month, day] = parts(iso);
  return { id, date: iso, when: whenText(iso), whenShort: `${day}. ${month}.` };
}

const escapeHtml = text => String(text).replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
// JSON uvnitř <script>: „</script>“ v datech nesmí skript ukončit
const embed = value => JSON.stringify(value).replace(/</g, '\\u003c').replace(/\u2028/g, '\\u2028').replace(/\u2029/g, '\\u2029');

const sentence = text => text.trim().replace(/\.{2,}$/, '…').replace(/([^.!?…])$/, '$1.');

export function buildPage({ test, subject, topics, file }) {
  const key = subject.code.toLowerCase();
  const name = subject.name[0].toUpperCase() + subject.name.slice(1);
  const quotas = examQuotas(topics);
  const data = {
    [key]: {
      name: escapeHtml(name), subject: subject.name, short: escapeHtml(subject.code),
      heroPre: `Na test z ${escapeHtml(subject.code)}:`,
      heroWord: topics.slice(0, 3).map(topic => topic.title).join(', '),
      lead: `${escapeHtml(sentence(test.title))} Připravil bot ze zápisů v Notionu. U otázek je odkaz na zápis, kdyby se ti něco nezdálo.`,
      testInfo: `Náhodné otázky ze všech témat (celkem ${Object.values(quotas).reduce((sum, count) => sum + count, 0)}), nejvíc z hlavních témat testu.`,
      openInTest: 0, quotas, topics,
    },
  };
  return template
    .replace('/*META*/null', () => embed(meta(file.replace(/\.html$/, ''), test.date)))
    .replace('/*DATA*/null', () => embed(data));
}

/* Témata z hotové stránky. null = stránku nedělal bot nebo ji někdo přepsal ručně. */
export function readTopics(html) {
  try {
    const [subject, ...others] = Object.values(JSON.parse(html.match(/^var DATA = (\{.*\});$/m)[1]));
    return subject?.topics?.length && !others.length ? subject.topics : null;
  } catch {
    return null;
  }
}

export function movePage(html, date) {
  return html.replace(/var META = (\{.*?\});/, (_, json) => `var META = ${embed(meta(JSON.parse(json).id, date))};`);
}

export function pageFileName(code, date, exists) {
  const base = `test-${code.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${date}`;
  for (let n = 1; ; n += 1) {
    const name = `${base}${n > 1 ? `-${n}` : ''}.html`;
    if (!exists(name)) return name;
  }
}

function load(file) {
  if (!existsSync(file)) return [];
  const context = { window: {} };
  vm.runInNewContext(readFileSync(file, 'utf8'), context, { filename: file });
  return JSON.parse(JSON.stringify(context.window.TEST_PREP || []));
}

export function readPages(root) {
  const auto = load(path.join(root, AUTO));
  return { auto, all: [...load(path.join(root, MANUAL)), ...auto] };
}

export function writeAutoPages(root, pages) {
  writeFileSync(path.join(root, AUTO), `/* Stránky na testy, které vytvořil bot (složka bot/). Soubor přepisuje bot, ručně sem nic nepiš.
   Vlastní stránky patří do data/test_prep.js. */
window.TEST_PREP = (window.TEST_PREP || []).concat(${JSON.stringify(pages, null, 2)});
`);
}
