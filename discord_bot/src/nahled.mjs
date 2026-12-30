/* Zpráva s návrhem. Bot si nikde nic neukládá: větu nese text zprávy, čas a dosavadní volby tlačítka. */
import { t } from '../../texty/texty.mjs';
import './rozbor.js';

const { rozborVety, predmetyVety } = globalThis;
const SUBJECT_OPTIONS = [...JSON.parse(predmetyVety).map(({ kod, nazev }) => ({ value: kod, label: `${kod} – ${nazev}` })), { value: '-', label: 'bez předmětu' }];

export const button = (label, custom_id, style) => ({ type: 2, style, label, custom_id });
export const row = (...components) => ({ type: 1, components });
export const cancel = () => button(t('spolecne.zrusit'), 'z', 2);

/* stav = { now: '2027-01-04T16:00', picks: [{ predmet, termin }] } ↔ „hr3k2p|PSI:1.:0“ */
export const pack = ({ now, picks }) => `${(Date.parse(`${now}Z`) / 60000).toString(36)}|${Array.from(picks, pick => `${pick?.predmet === '' ? '-' : pick?.predmet ?? ''}:${pick?.termin ?? ''}`).join('.')}`;
export function unpack(time, picks) {
  return {
    now: new Date(parseInt(time, 36) * 60000).toISOString().slice(0, 16),
    picks: picks.split('.').map(pick => {
      const [subject, term] = pick.split(':');
      return { ...(subject && { predmet: subject === '-' ? '' : subject }), ...(term && { termin: Number(term) }) };
    }),
  };
}

export const parse = (text, { now, picks }) => JSON.parse(rozborVety(text, now, JSON.stringify(picks)));

export const menu = (custom_id, placeholder, options) => row({ type: 3, custom_id, placeholder, options: options.slice(0, 25) });
const termMenu = (state, i, item, placeholder) => menu(`t|${state}|${i}`, placeholder, item.moznosti.map((label, value) => ({ value: String(value), label: label.slice(0, 100) })));

export function preview(text, stateObject) {
  const items = parse(text, stateObject).slice(0, 10);
  const state = pack(stateObject);
  // u ručně vybraného termínu už varování, že nesedí na rozvrh, k ničemu není
  const warnings = (item, i) => (stateObject.picks[i]?.termin === undefined ? item.upozorneni : []);
  const embeds = items.map((item, i) => ({
    title: item.nazev.slice(0, 200),
    description: [`${item.stitek} · ${item.termin?.popis ?? t('pridej.bez_terminu')}`, ...warnings(item, i)].join('\n'),
  }));
  const which = i => (items.length > 1 ? ` (${i + 1}.)` : '');

  const noSubject = items.findIndex(item => item.chybiPredmet);
  const noTerm = items.findIndex(item => !item.termin);
  let components;
  if (noSubject >= 0) {
    components = [menu(`p|${state}|${noSubject}`, t('pridej.jaky_predmet') + which(noSubject), SUBJECT_OPTIONS), row(cancel())];
  } else if (noTerm >= 0) {
    const item = items[noTerm];
    if (!item.moznosti.length) embeds[noTerm].description += `\n${t('pridej.chybi_datum')}`;
    components = [...(item.moznosti.length ? [termMenu(state, noTerm, item, t('pridej.jaky_termin') + which(noTerm))] : []), row(cancel())];
  } else {
    components = [row(button(t('pridej.ulozit'), `u|${state}`, 3), cancel())];
    if (items.length === 1 && items[0].moznosti.length > 1) components.push(termMenu(state, 0, items[0], t('pridej.jiny_termin')));
  }
  return { content: `> ${text}`, embeds, components };
}
