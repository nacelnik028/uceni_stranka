/* Kalendář: jedna zpráva ve vlastním kanálu, kterou bot pořád přepisuje. */
import { describeDate, pragueNow, wallTime } from './cas.mjs';
import { openNotion } from './notion.mjs';
import { clip, escape } from './text.mjs';

const MONTHS = ['Leden', 'Únor', 'Březen', 'Duben', 'Květen', 'Červen', 'Červenec', 'Srpen', 'Září', 'Říjen', 'Listopad', 'Prosinec'];
const MAX_MONTHS = 3, MAX_LENGTH = 4000; // Discord dovolí v kartě 4096 znaků
const DAY = 86400000;
const time = date => Date.parse(`${date}T00:00:00Z`);
const monday = date => time(date) - ((new Date(time(date)).getUTCDay() + 6) % 7) * DAY;

/* [ 6] = test, ( 8) = úkol */
function monthGrid(month, marks) {
  const [year, number] = month.split('-').map(Number);
  const first = (new Date(Date.UTC(year, number - 1, 1)).getUTCDay() + 6) % 7;
  const cells = Array(first).fill('    ');
  for (let day = 1; day <= new Date(Date.UTC(year, number, 0)).getUTCDate(); day += 1) {
    const [left, right] = marks.get(`${month}-${String(day).padStart(2, '0')}`) ?? '  ';
    cells.push(left + String(day).padStart(2) + right);
  }
  const lines = [`${MONTHS[number - 1]} ${year}`, ' po  út  st  čt  pá  so  ne'];
  for (let i = 0; i < cells.length; i += 7) lines.push(cells.slice(i, i + 7).join('').trimEnd());
  return lines.join('\n');
}

function weekTitle(start, today) {
  const weeks = Math.round((start - monday(today)) / (7 * DAY));
  const date = new Date(start);
  return weeks === 0 ? 'Tento týden' : weeks === 1 ? 'Příští týden' : `Týden od ${date.getUTCDate()}. ${date.getUTCMonth() + 1}.`;
}

/* items = [{ title, url, start, test }] seřazené podle data */
export function calendarMessage(items, now) {
  const today = now.slice(0, 10);
  const marks = new Map();
  for (const { start, test } of items) {
    const date = wallTime(start).slice(0, 10);
    if (test || !marks.has(date)) marks.set(date, test ? '[]' : '()');
  }
  const months = [...new Set([today, ...marks.keys()].map(date => date.slice(0, 7)))].slice(0, MAX_MONTHS);
  let text = `\`\`\`\n${months.map(month => monthGrid(month, marks)).join('\n\n')}\n\`\`\`\n`;
  if (!items.length) text += 'Nic tě nečeká.';
  else text += '[ ] test   ( ) úkol';

  let week;
  for (const [i, { title, url, start, test }] of items.entries()) {
    const from = monday(wallTime(start).slice(0, 10));
    const line = `${from === week ? '' : `\n### ${weekTitle(from, today)}`}\n${test ? '📝' : '📌'} **${describeDate(start, today).when}** – [${escape(clip(title, 100))}](${url})`;
    if (text.length + line.length > MAX_LENGTH) { text += `\na další ${items.length - i}`; break; }
    text += line;
    week = from;
  }
  const { when } = describeDate(today, today);
  return { embeds: [{ color: 0x5865f2, title: 'Kdy co píšeme a co máme za úkol', description: text, footer: { text: `Načteno z Notionu ${when} v ${now.slice(11).replace(/^0/, '')}` } }] };
}

/* Notion ukáže čerstvou změnu až za chvíli, proto se právě uložené a smazané předává zvlášť. */
export async function refreshCalendar(env, change) {
  if (!env.KALENDAR) return;
  try {
    const now = pragueNow(Date.now());
    const items = await openNotion(env.NOTION_TOKEN).calendar({ today: now.slice(0, 10), ...change });
    const response = await fetch(env.KALENDAR, {
      method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ allowed_mentions: { parse: [] }, content: '', ...calendarMessage(items, now) }),
    });
    if (!response.ok) console.error(`Discord: úprava kalendáře skončila ${response.status}`);
  } catch (error) {
    console.error(`Kalendář: ${error.message}`); // zůstane poslední podoba, za chvíli se to zkusí znovu
  }
}
