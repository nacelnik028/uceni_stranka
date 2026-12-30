/* Které zápisy odpovídají hledaným slovům. Rozhodují jen názvy; platí, když nevybírá Gemini. */
import { plain } from './text.mjs';

const FILLER = new Set('a i k ke ku o od do na pro s se u v ve z ze zapis zapisy zapisu zapisky poznamky'.split(' '));
const words = text => plain(text).replace(/\bwi-fi\b/g, 'wifi').match(/[a-z0-9]+/g) ?? [];
/* „portech“, „porty“ i „portů“ → „port“ */
const stem = word => (word.length < 4 ? word : word.replace(/(?<=...)(ech|ach|ich|ami|emi|um|em|am|ou|[aeiouy])$/, ''));

export const searchWords = text => words(text).filter(word => !FILLER.has(word));

/* [{ title, … }] seřazené podle počtu sedících slov (hits); napřed přesná slova, pak kratší názvy. */
export function bestMatches(notes, wanted) {
  const stems = wanted.map(stem);
  const rated = notes.map(note => {
    const title = words(note.title);
    return {
      ...note,
      hits: stems.filter(part => title.some(word => word.startsWith(part))).length,
      exact: wanted.filter(word => title.includes(word)).length,
      length: title.length,
    };
  }).filter(({ hits }) => hits);
  return rated.sort((a, b) => b.hits - a.hits || b.exact - a.exact || a.length - b.length);
}
