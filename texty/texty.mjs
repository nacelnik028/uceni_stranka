/* Všechno, co boti píšou na Discord. vychozi.json = původní znění, upravene.json = co sis přepsal v editoru
   (upravit-texty.cmd). Používá ho bot na testy (bot/) i Discord bot (discord_bot/). */
import VYCHOZI from './vychozi.json' with { type: 'json' };
import UPRAVENE from './upravene.json' with { type: 'json' };

export { VYCHOZI, UPRAVENE };

const MAX = 400;
const HODNOTA = /\{([^{}\n]*)\}/g;
const poradi = new Map(Object.keys(VYCHOZI).map((klic, i) => [klic, i]));

/* Značky pro náhled v editoru: podle nich pozná, který kus zprávy je který text. */
export const ZACATEK = '\uE000', KONEC = '\uE001', PRVNI = 0xE100;

let upravy = UPRAVENE;
let znacky = false;

/* Jen pro editor a testy: jiné úpravy, než jsou uložené. */
export function nastav(nove, { znackovat = false } = {}) {
  upravy = nove;
  znacky = znackovat;
}

/* Proč text nejde použít, nebo null. */
export function chyba(klic, text) {
  const vychozi = VYCHOZI[klic];
  if (!vychozi) return 'Takový text neexistuje.';
  if (typeof text !== 'string' || !text.trim()) return 'Text nemůže být prázdný.';
  const max = vychozi.max ?? MAX;
  if (text.length > max) return `Text má ${text.length} znaků, vejde se jich ${max}.`;
  if (vychozi.max && text.includes('\n')) return 'Tenhle text musí být na jednom řádku.';
  const zname = Object.keys(vychozi.hodnoty ?? {});
  const neznama = [...text.matchAll(HODNOTA)].find(([, nazev]) => !zname.includes(nazev));
  if (neznama) return `${neznama[0]} bot nezná. ${zname.length ? `Doplnit umí ${zname.map(nazev => `{${nazev}}`).join(', ')}.` : 'Do tohohle textu nic nedoplňuje.'}`;
  return null;
}

/* Text podle klíče s doplněnými hodnotami. Úprava, která nejde použít, se přeskočí. */
export function t(klic, hodnoty = {}) {
  const uprava = upravy[klic];
  const vzor = uprava !== undefined && !chyba(klic, uprava) ? uprava : VYCHOZI[klic].text;
  const text = vzor.replace(HODNOTA, (_, nazev) => hodnoty[nazev] ?? '');
  return znacky ? `${ZACATEK}${String.fromCharCode(PRVNI + poradi.get(klic))}${text}${KONEC}` : text;
}
