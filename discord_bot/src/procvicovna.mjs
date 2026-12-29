/* Které testy mají na webu stránku k procvičení. Pravidla jsou stejná jako u bota na testy (složka bot/). */
import { findExistingPage, resolveSubject } from '../../bot/vyber.mjs';

const SITE = 'https://nacelnik028.github.io/uceni_stranka/';
const LISTS = ['data/test_prep.js', 'data/test_prep_auto.js']; // ruční stránky a stránky od bota

/* Seznam je JavaScript a ten Worker spustit nesmí, proto se klíče bez uvozovek převedou na JSON. */
export function parsePages(source) {
  const start = source.search(/\[\s*\{/);
  if (start < 0) return [];
  const list = source.slice(start, source.lastIndexOf(']') + 1);
  return JSON.parse(list.replace(/^(\s*)(\w+):/gm, '$1"$2":').replace(/,(\s*[\]}])/g, '$1'));
}

export async function practicePages() {
  const lists = await Promise.all(LISTS.map(async list => {
    try {
      const response = await fetch(SITE + list);
      if (!response.ok) throw new Error(`web vrátil ${response.status}`);
      return parsePages(await response.text());
    } catch (error) {
      console.error(`Procvičovna: ${list}: ${error.message}`); // kalendář se obejde bez tlačítek
      return [];
    }
  }));
  return lists.flat();
}

/* Adresa stránky k testu, nebo undefined. */
export function practiceFor(test, date, pages, subjects) {
  const page = findExistingPage(pages, { id: test.id, date }, resolveSubject(test, subjects) ?? {});
  return page ? SITE + page.soubor : undefined;
}
