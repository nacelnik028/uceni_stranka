/* Kalendář: jedna zpráva ve vlastním kanálu, kterou bot pořád přepisuje. */
import { t } from '../../texty/texty.mjs';
import { describeDate, pragueNow, wallTime } from './cas.mjs';
import { openNotion } from './notion.mjs';
import { practiceFor, practicePages } from './procvicovna.mjs';
import { clip, escape } from './text.mjs';

const MONTHS = ['Leden', 'Únor', 'Březen', 'Duben', 'Květen', 'Červen', 'Červenec', 'Srpen', 'Září', 'Říjen', 'Listopad', 'Prosinec'];
const COLORS = { tomorrow: 0xed4245, soon: 0xf0a030, later: 0x5865f2 }; // jako ranní zpráva
const MAX_PARTS = 40, MAX_LENGTH = 3900; // Discord dovolí ve zprávě 40 dílů a 4000 znaků
const DAY = 86400000;
const dateOf = start => wallTime(start).slice(0, 10);
const time = date => Date.parse(`${date}T00:00:00Z`);
const monday = date => time(date) - ((new Date(time(date)).getUTCDay() + 6) % 7) * DAY;
const line = () => ({ type: 14 });
const text = content => ({ type: 10, content });

/* [ 6] = test, ( 8) = úkol, ‹ 4› = dnes */
function monthGrid(year, month, marks) {
  const first = new Date(Date.UTC(year, month, 1));
  const cells = Array((first.getUTCDay() + 6) % 7).fill('    ');
  for (const date = new Date(first); date.getUTCMonth() === first.getUTCMonth(); date.setUTCDate(date.getUTCDate() + 1)) {
    const [left, right] = marks.get(date.toISOString().slice(0, 10)) ?? '  ';
    cells.push(left + String(date.getUTCDate()).padStart(2) + right);
  }
  const rows = [' po  út  st  čt  pá  so  ne'];
  for (let i = 0; i < cells.length; i += 7) rows.push(cells.slice(i, i + 7).join('').trimEnd());
  return `**${MONTHS[first.getUTCMonth()]} ${first.getUTCFullYear()}**\n\`\`\`\n${rows.join('\n')}\n\`\`\``;
}

/* Tenhle a příští měsíc */
function grid(items, today) {
  const marks = new Map([[today, '‹›']]);
  for (const { start, test } of items) if (test || marks.get(dateOf(start)) !== '[]') marks.set(dateOf(start), test ? '[]' : '()');
  const [year, month] = today.split('-').map(Number);
  return `${monthGrid(year, month - 1, marks)}\n${monthGrid(year, month, marks)}\n${t('kalendar.legenda')}`;
}

function weekTitle(start, today) {
  const weeks = Math.round((start - monday(today)) / (7 * DAY));
  const date = new Date(start);
  return weeks === 0 ? t('kalendar.tento_tyden') : weeks === 1 ? t('kalendar.pristi_tyden') : t('kalendar.tyden_od', { datum: `${date.getUTCDate()}. ${date.getUTCMonth() + 1}.` });
}

/* items = [{ title, url, start, test, practice }] seřazené podle data */
export function calendarMessage(items, ms) {
  const today = pragueNow(ms).slice(0, 10);
  const box = [text(`${t('kalendar.nadpis')}\n${t('kalendar.aktualizovano', { kdy: describeDate(new Date(ms).toISOString(), today).when })}\n${grid(items, today)}`)];
  let parts = 2, length = box[0].content.length; // karta a nadpis
  const add = (part, count) => { box.push(part); parts += count; };
  /* text se přilepí k předchozímu textu, ať neubírá díly */
  function say(content) {
    length += content.length + 1;
    if (box.at(-1).type === 10) box.at(-1).content += `\n${content}`;
    else add(text(content), 1);
  }

  let week;
  for (const [i, { title, url, start, test, practice }] of items.entries()) {
    const { when, left } = describeDate(start, today);
    const from = monday(dateOf(start));
    const newWeek = from !== week;
    const entry = `${t(test ? 'kalendar.znacka_test' : 'kalendar.znacka_ukol')} **[${escape(clip(title, 100))}](${url})**\n${when} · ${left}`;
    const inline = practice ? ` · [${t('kalendar.procvicit')}](${practice})` : '';
    const free = MAX_PARTS - 1 - parts - (newWeek ? 2 : 0); // jeden díl zůstává na „a další“
    if (free < 1 || length + entry.length + inline.length + 40 > MAX_LENGTH) { say(t('kalendar.dalsi', { pocet: items.length - i })); break; }
    if (newWeek) { add(line(), 1); say(`### ${weekTitle(from, today)}`); }
    if (practice && free >= 3) {
      length += entry.length;
      add({ type: 9, components: [text(entry)], accessory: { type: 2, style: 5, label: t('kalendar.procvicit'), emoji: { name: '🎯' }, url: practice } }, 3);
    } else say(entry + inline);
    week = from;
  }
  if (!items.length) { add(line(), 1); say(t('kalendar.prazdny')); }

  const next = items.find(item => item.test);
  const days = next ? describeDate(next.start, today).days : Infinity;
  const accent_color = days <= 1 ? COLORS.tomorrow : days <= 3 ? COLORS.soon : COLORS.later;
  return { flags: 1 << 15, components: [{ type: 17, accent_color, components: box }] };
}

/* Přepíše kalendář a vrátí, jestli se to povedlo. Notion ukáže čerstvou změnu až za chvíli,
   proto se právě uložené a smazané předává zvlášť. */
export async function refreshCalendar(env, change) {
  if (!env.KALENDAR) return false;
  try {
    const now = Date.now(), today = pragueNow(now).slice(0, 10);
    const notion = openNotion(env.NOTION_TOKEN);
    const [items, subjects, pages] = await Promise.all([notion.calendar({ today, ...change }), notion.subjects(), practicePages()]);
    const shown = items.map(item => (item.test ? { ...item, practice: practiceFor(item, dateOf(item.start), pages, subjects) } : item));
    const response = await fetch(`${env.KALENDAR}?with_components=true`, {
      method: 'PATCH', headers: { 'Content-Type': 'application/json' },
      // content a embeds z dřívější podoby zprávy se s novým rozložením nesnesou
      body: JSON.stringify({ content: null, embeds: null, allowed_mentions: { parse: [] }, ...calendarMessage(shown, now) }),
    });
    if (response.ok) return true;
    const { message, errors } = await response.json().catch(() => ({}));
    console.error(`Discord: úprava kalendáře skončila ${response.status}: ${message ?? ''} ${JSON.stringify(errors ?? '').slice(0, 300)}`);
  } catch (error) {
    console.error(`Kalendář: ${error.message}`); // zůstane poslední podoba, za chvíli se to zkusí znovu
  }
  return false;
}
