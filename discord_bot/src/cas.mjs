/* Nástěnný pražský čas „2027-01-06T08:50“. Bez Intl, ten je na 10 ms výpočtu zbytečně drahý. */
const DAYS = ['ne', 'po', 'út', 'st', 'čt', 'pá', 'so'];

/* poslední neděle v měsíci v 1:00 UTC, kdy se v EU mění čas */
function change(year, month) {
  const last = new Date(Date.UTC(year, month, 31, 1));
  return last.setUTCDate(31 - last.getUTCDay());
}

export function pragueNow(ms) {
  const year = new Date(ms).getUTCFullYear();
  const summer = ms >= change(year, 2) && ms < change(year, 9);
  return new Date(ms + (summer ? 2 : 1) * 3600000).toISOString().slice(0, 16);
}

/* Date z Notionu (den, nebo čas s posunem) → pražský „2027-01-06“ nebo „2027-01-06T08:50“ */
export const wallTime = start => (start.length > 10 ? pragueNow(Date.parse(start)) : start);

/* Date z Notionu → „st 6. 1. v 8:50“, „za 2 dny“ a 2 */
export function describeDate(start, today) {
  const wall = wallTime(start);
  const date = new Date(`${wall.slice(0, 10)}T00:00:00Z`);
  const days = Math.round((date - new Date(`${today}T00:00:00Z`)) / 86400000);
  const time = wall.length > 10 ? ` v ${wall.slice(11).replace(/^0/, '')}` : '';
  return {
    days,
    when: `${DAYS[date.getUTCDay()]} ${date.getUTCDate()}. ${date.getUTCMonth() + 1}.${time}`,
    left: days === 0 ? 'dnes' : days === 1 ? 'zítra' : `za ${days} ${days < 5 ? 'dny' : 'dní'}`,
  };
}
