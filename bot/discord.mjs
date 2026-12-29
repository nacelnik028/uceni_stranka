/* Zpráva na Discord: jedna denně za všechny testy, bez označování lidí. */
import { SetupError } from './chyby.mjs';

const LIMIT = 2000;
const MAX_TASKS = 8;
const MIX_SIZE = 15; // stejně jako MIX v bot/sablona.html
const WEBHOOK = /^https:\/\/(?:\w+\.)?discord(?:app)?\.com\/api\/(?:v\d+\/)?webhooks\/\d+\/[\w-]+$/;

const days = count => (count === 1 ? 'zítra' : count < 5 ? `za ${count} dny` : `za ${count} dní`);
const escapeMarkdown = text => text.replace(/[\\*_~`|[\]()<>#]/g, '\\$&');

function news({ added, topic, failed }, link) {
  if (failed) return 'Máš nové zápisy, ale otázky z nich se teď nepovedlo udělat. Zítra to zkusím znovu.\n';
  if (!added) return '';
  const count = added === 1 ? 'Přibyla 1 otázka' : added < 5 ? `Přibyly ${added} otázky` : `Přibylo ${added} otázek`;
  return `${count} z nových zápisů. ${link('Co je nové', `/t/${topic}/sheet`)}\n`;
}

const linkTo = (item, site) => (label, hash) => `[${label}](<${site}${item.file}#/${item.code?.toLowerCase()}${hash}>)`;

/* mixed = dávku ze všech testů už nabízí společný odkaz */
function describe(item, site, mixed) {
  const link = linkTo(item, site);
  switch (item.kind) {
    case 'nova': return `Mám pro tebe tahák a ${item.questions} otázek. ${link('Tahák', '/t/vse/sheet')}${mixed ? '' : ` · ${link('Dnešní dávka', '/dnes')}`}`;
    case 'davka': return news(item, link) + (item.daysLeft === 1
      ? `Dneska už jen slabá místa. ${link('Moje chyby', '/chyby')} · ${link('Zkušební test', '/test')}`
      : mixed ? link('Tahák', '/t/vse/sheet') : link('Dnešní dávka (10 otázek)', '/dnes'));
    case 'rucni': return `[Procvičit](<${site}${item.file}>)`;
    case 'bezZapisu': return 'K tomuhle nemáš v Notionu zápisy, ze kterých by šly udělat otázky. Až je doplníš, zkusím to další den znovu.';
    case 'neznamy': return 'Nepoznám, co je to za předmět. V Notionu u testu doplň „Předmět“.';
    case 'limit': return 'Došel dnešní limit Gemini zdarma. Zítra to zkusím znovu.';
    default: return 'Otázky se dnes nepovedlo připravit. Zítra to zkusím znovu.';
  }
}

export const statusMessage = content => ({ content, allowed_mentions: { parse: [] } });

const hasDaily = item => item.kind === 'nova' || item.kind === 'davka';

function describeMix([first, ...others], site) {
  const questions = [first, ...others].reduce((sum, item) => sum + item.questions, 0);
  const files = others.map(item => item.file.replace(/\.html$/, '')).join('+');
  return `**Společná dávka (${Math.min(MIX_SIZE, questions)} otázek)**\n${[...new Set([first, ...others].map(item => item.code))].join(', ')} – nejvíc z toho, co píšeš nejdřív. ${linkTo(first, site)('Začít', `/spolecna/${files}`)}`;
}

function describeTasks(tasks) {
  if (!tasks.length) return [];
  const lines = tasks.slice(0, MAX_TASKS).map(task => `- ${escapeMarkdown(task.title.slice(0, 80))} · [odškrtnout](<${task.url}>)`);
  if (tasks.length > MAX_TASKS) lines.push(`- a další ${tasks.length - MAX_TASKS}`);
  return [`**Na zítra nemáš odškrtnuto:**\n${lines.join('\n')}`];
}

export function buildMessage(items, site) {
  if (!items.length) return null;
  const tests = items.filter(item => item.kind !== 'ukol');
  const daily = tests.filter(hasDaily);
  const mixed = daily.length > 1;
  const blocks = [
    ...(mixed ? [describeMix(daily, site)] : []),
    ...describeTasks(items.filter(item => item.kind === 'ukol')),
    ...tests.map(item => `**${item.code ?? 'Test'} ${days(item.daysLeft)}** – ${escapeMarkdown(item.title.slice(0, 150))}\n${describe(item, site, mixed)}`),
  ];
  let content = '';
  for (const block of blocks) {
    if (content.length + block.length + 2 > LIMIT) break;
    content += (content ? '\n\n' : '') + block;
  }
  return statusMessage(content);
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
