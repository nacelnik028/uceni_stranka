/* Zpráva na Discord: jedna denně za všechny testy, bez označování lidí. Nahoře nadpis, pod ním karty (embeds).
   Co se nepovedlo, jde zvlášť do kanálu pro chyby (buildErrors), v oznámení to není. */
import { t } from '../texty/texty.mjs';
import { SetupError } from './chyby.mjs';

const MAX_CARDS = 10, MAX_CHARS = 6000; // limity Discordu na jednu zprávu
const MAX_TASKS = 8;
const MIX_SIZE = 15; // stejně jako MIX v bot/sablona.html
const WEBHOOK = /^https:\/\/(?:\w+\.)?discord(?:app)?\.com\/api\/(?:v\d+\/)?webhooks\/\d+\/[\w-]+$/;
const COLORS = { tomorrow: 0xed4245, soon: 0xf0a030, later: 0x5865f2, mix: 0x57f287, tasks: 0xfee75c, problem: 0x80848e };
const WEEKDAYS = ['neděle', 'pondělí', 'úterý', 'středa', 'čtvrtek', 'pátek', 'sobota'];

const days = count => (count === 1 ? 'zítra' : count < 5 ? `za ${count} dny` : `za ${count} dní`);
const capital = text => text.replace(/\p{L}/u, letter => letter.toUpperCase());
const fromSubject = code => `${/^[sz]/i.test(code) ? 'ze' : 'z'} ${code}`;
const escapeMarkdown = text => text.replace(/[\\*_~`|[\]()<>#]/g, '\\$&');
const longDate = iso => {
  const date = new Date(`${iso}T00:00:00Z`);
  return `${WEEKDAYS[date.getUTCDay()]} ${date.getUTCDate()}. ${date.getUTCMonth() + 1}.`;
};

const linkTo = (item, site) => (label, hash) => `[${label}](${site}${item.file}#/${item.code?.toLowerCase()}${hash})`;
const buttons = (...links) => `**${links.join('** · **')}**`;

function news({ added, topic }, link) {
  if (!added) return '';
  const count = t(added === 1 ? 'oznameni.pribylo_1' : added < 5 ? 'oznameni.pribylo_2' : 'oznameni.pribylo_5', { pocet: added });
  return `${count} ${link(t('oznameni.odkaz_nove'), `/t/${topic}/sheet`)}\n\n`;
}

/* mixed = dávku ze všech testů už nabízí společný odkaz */
function describe(item, site, mixed) {
  const link = linkTo(item, site);
  const sheet = link(t('oznameni.odkaz_tahak'), '/t/vse/sheet');
  switch (item.kind) {
    case 'nova': return `${t('oznameni.nova', { pocet: item.questions })}\n\n${mixed ? buttons(sheet) : buttons(sheet, link(t('oznameni.odkaz_davka'), '/dnes'))}`;
    case 'davka': return news(item, link) + (item.daysLeft === 1
      ? `${t('oznameni.den_predem')}\n\n${buttons(link(t('oznameni.odkaz_chyby'), '/chyby'), link(t('oznameni.odkaz_zkusebni'), '/test'))}`
      : buttons(mixed ? sheet : link(t('oznameni.odkaz_davka_10'), '/dnes')));
    case 'rucni': return buttons(`[${t('oznameni.odkaz_rucni')}](${site}${item.file})`);
    case 'bezZapisu': return t('oznameni.bez_zapisu');
    case 'neznamy': return t('oznameni.neznamy');
    default: return undefined; // otázky se nepovedly: na test upozorní, důvod je v kanálu pro chyby
  }
}

function failure({ kind, failed }) {
  if (failed) return t('oznameni.doplneni_selhalo');
  return { limit: t('oznameni.limit'), chyba: t('oznameni.chyba') }[kind];
}

export const statusMessage = content => ({ content, allowed_mentions: { parse: [] } });

const hasDaily = item => item.kind === 'nova' || item.kind === 'davka';

function mixCard([first, ...others], site) {
  const questions = [first, ...others].reduce((sum, item) => sum + item.questions, 0);
  const files = others.map(item => item.file.replace(/\.html$/, '')).join('+');
  const codes = [...new Set([first, ...others].map(item => item.code))].join(', ');
  return {
    color: COLORS.mix,
    title: t('spolecna.nadpis', { pocet: Math.min(MIX_SIZE, questions) }),
    description: `${t('spolecna.text', { predmety: codes })}\n\n${buttons(linkTo(first, site)(t('spolecna.odkaz'), `/spolecna/${files}`))}`,
  };
}

function tasksCard(tasks) {
  const lines = tasks.slice(0, MAX_TASKS).map(task => `- ${escapeMarkdown(task.title.slice(0, 80))} · [${t('ukoly.odkaz')}](${task.url})`);
  if (tasks.length > MAX_TASKS) lines.push(`- ${t('ukoly.dalsi', { pocet: tasks.length - MAX_TASKS })}`);
  return { color: COLORS.tasks, title: t('ukoly.nadpis'), description: lines.join('\n') };
}

const testLabel = item => ({
  author: { name: [item.code, longDate(item.date)].filter(Boolean).join(' · ') },
  title: escapeMarkdown(item.title.slice(0, 120)), // i se zpětnými lomítky pod 256 znaků
});

function testCard(item, site, mixed) {
  const incomplete = item.kind === 'bezZapisu' || item.kind === 'neznamy';
  return {
    color: incomplete ? COLORS.problem : item.daysLeft === 1 ? COLORS.tomorrow : item.daysLeft <= 3 ? COLORS.soon : COLORS.later,
    ...testLabel(item),
    description: describe(item, site, mixed),
  };
}

/* tests jsou seřazené, první je nejbližší */
function headline([test], tasks) {
  if (!test) return t(tasks.length === 1 ? 'oznameni.nadpis_ukol' : 'oznameni.nadpis_ukoly');
  const kdy = capital(days(test.daysLeft));
  return test.code ? t('oznameni.nadpis', { kdy, predmet: fromSubject(test.code) }) : t('oznameni.nadpis_neznamy', { kdy });
}

/* Kolik karet se vejde do limitů Discordu, tolik jich pošle. */
function fit(content, cards) {
  const embeds = [];
  let length = content.length;
  for (const card of cards.slice(0, MAX_CARDS)) {
    length += card.title.length + (card.description?.length ?? 0) + (card.author?.name.length ?? 0) + 10;
    if (length > MAX_CHARS) break;
    embeds.push(card);
  }
  return { ...statusMessage(content), embeds };
}

/* Zpráva do kanálu pro chyby, nebo null, když se všechno povedlo. */
export function buildErrors(items) {
  const cards = items.filter(failure).map(item => ({ color: COLORS.problem, ...testLabel(item), description: failure(item) }));
  return cards.length ? fit(t('chyby.nadpis'), cards) : null;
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
  return fit(headline(tests, tasks), cards);
}

/* secret = odkud adresa je, ať chyba řekne, co opravit */
export async function sendMessage(webhook, message, { secret = 'DISCORD_WEBHOOK', fetch = globalThis.fetch, sleep = ms => new Promise(done => setTimeout(done, ms)) } = {}) {
  const wrong = `Discord webhook nefunguje. Zkontroluj secret ${secret}.`;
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
