/* Co v zápisech přibylo od minula. Pamatují se jen krátké otisky řádků, ne text:
   repozitář je veřejný. Otisk = prvních 6 znaků SHA-256, všechny za sebou v jednom řetězci. */
import { createHash } from 'node:crypto';

export const NEW = '[NOVÉ]';
const SIZE = 6;

// odsazení, odrážky a mezery nejsou změna učiva
const core = line => line.replace(/^[\s#>|-]+/, '').replace(/\s+/g, ' ').trim();
const print = line => createHash('sha256').update(core(line)).digest('hex').slice(0, SIZE);
const matters = line => core(line).length > 2;

export function fingerprint(texts) {
  return [...new Set(texts.flatMap(text => text.split('\n')).filter(matters).map(print))].join('');
}

/* Vrátí text s označenými novými řádky a zvlášť jen ty nové; null = nic nového. */
export function findNew(text, seenPrints) {
  const seen = new Set(seenPrints.match(new RegExp(`.{${SIZE}}`, 'g')));
  const isNew = line => matters(line) && !seen.has(print(line));
  const lines = text.split('\n');
  const fresh = lines.filter(isNew);
  if (!fresh.length) return null;
  return { marked: lines.map(line => (isNew(line) ? `${NEW} ${line}` : line)).join('\n'), fresh: fresh.join('\n') };
}
