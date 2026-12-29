/* Zpráva na Discord: jedna denně za všechny testy, bez označování lidí. Nahoře nadpis, pod ním karty (embeds). */
import { SetupError } from './chyby.mjs';

const MAX_CARDS = 10, MAX_CHARS = 6000; // limity Discordu na jednu zprávu
const MAX_TASKS = 8;
const MIX_SIZE = 15; // stejně jako MIX v bot/sablona.html
const WEBHOOK = /^https:\/\/(?:\w+\.)?discord(?:app)?\.com\/api\/(?:v\d+\/)?webhooks\/\d+\/[\w-]+$/;
const COLORS = { tomorrow: 0xed4245, soon: 0xf0a030, later: 0x5865f2, mix: 0x57f287, tasks: 0xfee75c, problem: 0x80848e };
const WEEKDAYS = ['neděle', 'pondělí', 'úterý', 'středa', 'čtvrtek', 'pátek', 'sobota'];

const days = count => (count === 1 ? 'zítra' : count < 5 ? `za ${count} dny` : `za ${count} dní`);
const capital = text => text[0].toUpperCase() + text.slice(1);
const fromSubject = code => `${/^[sz]/i.test(code) ? 'ze' : 'z'} ${code}`;
const escapeMarkdown = text => text.replace(/[\\*_~`|[\]()<>#]/g, '\\$&');
const longDate = iso => {
  const date = new Date(`${iso}T00:00:00Z`);
  return `${WEEKDAYS[date.getUTCDay()]} ${date.getUTCDate()}. ${date.getUTCMonth() + 1}.`;
};

const linkTo = (item, site) => (label, hash) => `[${label}](${site}${item.file}#/${item.code?.toLowerCase()}${hash})`;
const buttons = (...links) => `**${links.join('** · **')}**`;

function news({ added, topic, failed }, link) {
  if (failed) return 'Máš nové zápisy, ale otázky z nich se teď nepovedlo udělat. Zítra to zkusím znovu.\n\n';
  if (!added) return '';
  const count = added === 1 ? 'Přibyla 1 otázka' : added < 5 ? `Přibyly ${added} otázky` : `Přibylo ${added} otázek`;
  return `${count} z nových zápisů. ${link('Co je nové', `/t/${topic}/sheet`)}\n\n`;
}

/* mixed = dávku ze všech testů už nabízí společný odkaz */
function describe(item, site, mixed) {
  const link = linkTo(item, site);
  const sheet = link('Tahák', '/t/vse/sheet');
  switch (item.kind) {
    case 'nova': return `Mám pro tebe tahák a ${item.questions} otázek.\n\n${mixed ? buttons(sheet) : buttons(sheet, link('Dnešní dávka', '/dnes'))}`;
    case 'davka': return news(item, link) + (item.daysLeft === 1
      ? `Dneska už jen slabá místa.\n\n${buttons(link('Moje chyby', '/chyby'), link('Zkušební test', '/test'))}`
      : buttons(mixed ? sheet : link('Dnešní dávka (10 otázek)', '/dnes')));
    case 'rucni': return buttons(`[Procvičit](${site}${item.file})`);
    case 'bezZapisu': return 'K tomuhle nemáš v Notionu zápisy, ze kterých by šly udělat otázky. Až je doplníš, zkusím to další den znovu.';
    case 'neznamy': return 'Nepoznám, co je to za předmět. V Notionu u testu doplň „Předmět“.';
    case 'limit': return 'Došel dnešní limit Gemini zdarma. Zítra to zkusím znovu.';
    default: return 'Otázky se dnes nepovedlo připravit. Zítra to zkusím znovu.';
  }
}

export const statusMessage = content => ({ content, allowed_mentions: { parse: [] } });

const hasDaily = item => item.kind === 'nova' || item.kind === 'davka';

function mixCard([first, ...others], site) {
  const questions = [first, ...others].reduce((sum, item) => sum + item.questions, 0);
  const files = others.map(item => item.file.replace(/\.html$/, '')).join('+');
  const codes = [...new Set([first, ...others].map(item => item.code))].join(', ');
  return {
    color: COLORS.mix,
    title: `Společná dávka (${Math.min(MIX_SIZE, questions)} otázek)`,
    description: `${codes} – nejvíc z toho, co píšeš nejdřív.\n\n${buttons(linkTo(first, site)('Začít', `/spolecna/${files}`))}`,
  };
}

function tasksCard(tasks) {
  const lines = tasks.slice(0, MAX_TASKS).map(task => `- ${escapeMarkdown(task.title.slice(0, 80))} · [odškrtnout](${task.url})`);
  if (tasks.length > MAX_TASKS) lines.push(`- a další ${tasks.length - MAX_TASKS}`);
  return { color: COLORS.tasks, title: 'Na zítra nemáš odškrtnuto', description: lines.join('\n') };
}

function testCard(item, site, mixed) {
  const ready = hasDaily(item) || item.kind === 'rucni';
  return {
    color: !ready ? COLORS.problem : item.daysLeft === 1 ? COLORS.tomorrow : item.daysLeft <= 3 ? COLORS.soon : COLORS.later,
    author: { name: [item.code, longDate(item.date)].filter(Boolean).join(' · ') },
    title: escapeMarkdown(item.title.slice(0, 120)), // i se zpětnými lomítky pod 256 znaků
    description: describe(item, site, mixed),
  };
}

/* tests jsou seřazené, první je nejbližší */
function headline([test], tasks) {
  if (!test) return `# 📌 Na zítra máš ${tasks.length === 1 ? 'úkol' : 'úkoly'}`;
  return `# 📢 ${capital(days(test.daysLeft))} píšeš ${test.code ? fromSubject(test.code) : 'test'}`;
}

export function buildMessage(items, site) {
  if (!items.length) return null;
  const tests = items.filter(item => item.kind !== 'ukol');
  const tasks = items.filter(item => item.kind === 'ukol');
  const daily = tests.filter(hasDaily);
  const mixed = daily.length > 1;
  const cards = [
    ...(mixed ? [mixCard(daily, site)] : []),
    ...(tasks.length ? [tasksCard(tasks)] : []),
    ...tests.map(item => testCard(item, site, mixed)),
  ];
  const content = headline(tests, tasks);
  const embeds = [];
  let length = content.length;
  for (const card of cards.slice(0, MAX_CARDS)) {
    length += card.title.length + card.description.length + (card.author?.name.length ?? 0) + 10;
    if (length > MAX_CHARS) break;
    embeds.push(card);
  }
  return { ...statusMessage(content), embeds };
}

export async function sendMessage(webhook, message, { fetch = globalThis.fetch, sleep = ms => new Promise(done => setTimeout(done, ms)) } = {}) {
  const wrong = 'Discord webhook nefunguje. Zkontroluj secret DISCORD_WEBHOOK.';
  if (!WEBHOOK.test(webhook)) throw new SetupError(wrong);
  for (let attempt = 1; ; attempt += 1) {
    const response = await fetch(`${webhook}?wait=true`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(message) });
    if (response.ok) return;
    if ([401, 403, 404].includes(response.status)) throw new SetupError(wrong);
    if ((response.status !== 429 && response.status < 500) || attempt === 4) throw new Error(`Discord zprávu nepřijal (${response.status}).`);
    const { retry_after: wait } = await response.json().catch(() => ({}));
    await sleep((wait ?? 5) * 1000);
  }
}
