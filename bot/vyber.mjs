/* Rozhodování bez sítě: které testy řešit, jaký je to předmět a jestli už na test stránka existuje. */

const PRAGUE = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Prague', year: 'numeric', month: '2-digit', day: '2-digit' });

export function pragueDate(value) {
  return /^\d{4}-\d{2}-\d{2}$/.test(value) ? value : PRAGUE.format(new Date(value));
}

const noon = iso => Date.parse(`${iso}T12:00:00Z`);
export const daysBetween = (from, to) => Math.round((noon(to) - noon(from)) / 864e5);
export const addDays = (iso, days) => new Date(noon(iso) + days * 864e5).toISOString().slice(0, 10);

export function upcomingTests(tests, today, horizon) {
  return tests
    .filter(test => test.tags.includes('Test') && !test.done)
    .map(test => ({ ...test, daysLeft: daysBetween(today, test.date) }))
    .filter(test => test.daysLeft >= 1 && test.daysLeft <= horizon)
    .sort((a, b) => a.daysLeft - b.daysLeft);
}

/* Neodškrtnuté úkoly a projekty, které mají termín zítra. */
export function dueTomorrow(items, today) {
  return items.filter(item => !item.done && item.due === addDays(today, 1) && !item.tags.includes('Test')
    && item.tags.some(tag => ['Úkol', 'Projekt'].includes(tag)));
}

/* Zkratka → název předmětu přesně jako v Procvičovně (určuje barvu karty).
   aliases = jak se předmět jmenuje v Notionu nebo v názvu testu. */
const SUBJECTS = [
  { code: 'PSI', name: 'Počítačové sítě' },
  { code: 'VWA', name: 'Vývoj webových aplikací' },
  { code: 'ZDB', name: 'Databáze' },
  { code: 'PRG', name: 'Programování' },
  { code: 'OSY', name: 'Operační systémy' },
  { code: 'HW', name: 'Hardware' },
  { code: 'KYB', name: 'Kybernetická bezpečnost' },
  { code: 'PGR', name: 'Počítačová grafika' },
  { code: 'CIT', name: 'Číslicová technika' },
  { code: 'ELE', name: 'elektrotechnika' },
  { code: 'NEJ', name: 'Němčina', aliases: ['NJ'] },
  { code: 'ANJ', name: 'Anglický jazyk', aliases: ['AJ'] },
  { code: 'EKO', name: 'Ekonomika' },
  { code: 'OBN', name: 'Občanská nauka' },
  { code: 'CJL', name: 'Literatura', aliases: ['CJ'] },
  { code: 'DEJ', name: 'Dějepis' },
  { code: 'FYZ', name: 'Fyzika' },
  { code: 'MAT', name: 'Matematika' },
];

const normalize = text => String(text).normalize('NFD').replace(/\p{M}+/gu, '').toUpperCase();
const sameId = (a, b) => a.replaceAll('-', '') === b.replaceAll('-', '');
const bySign = sign => SUBJECTS.find(subject => subject.code === sign || subject.aliases?.includes(sign));

export function resolveSubject(test, subjectPages) {
  const linked = subjectPages.find(page => test.subjectPageIds.some(id => sameId(id, page.id)));
  if (linked) {
    const known = bySign(normalize(linked.name));
    return { code: known?.code ?? normalize(linked.name).replace(/[^A-Z0-9]+/g, ''), name: known?.name ?? linked.name, pageId: linked.id };
  }
  const known = normalize(test.title).split(/[^A-Z0-9]+/).map(bySign).find(Boolean);
  if (!known) return null;
  const page = subjectPages.find(candidate => bySign(normalize(candidate.name)) === known);
  return { code: known.code, name: known.name, pageId: page?.id ?? null };
}

export function findExistingPage(pages, test, subject) {
  return pages.find(page => page.notion && sameId(page.notion, test.id))
    ?? pages.find(page => !page.notion && page.datum === test.date && page.predmety.includes(subject.name))
    ?? null;
}

export function previousTestDate(tests, test, code, subjectPages) {
  const dates = tests
    .filter(other => other.tags.includes('Test') && other.date < test.date && resolveSubject(other, subjectPages)?.code === code)
    .map(other => other.date)
    .sort();
  return dates.at(-1) ?? null;
}
