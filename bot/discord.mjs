/* Zpráva na Discord: jedna denně za všechny testy, bez označování lidí. */
import { SetupError } from './chyby.mjs';

const LIMIT = 2000;
const WEBHOOK = /^https:\/\/(?:\w+\.)?discord(?:app)?\.com\/api\/(?:v\d+\/)?webhooks\/\d+\/[\w-]+$/;

const days = count => (count === 1 ? 'zítra' : count < 5 ? `za ${count} dny` : `za ${count} dní`);
const escapeMarkdown = text => text.replace(/[\\*_~`|[\]()<>#]/g, '\\$&');

function describe(item, site) {
  const page = `${site}${item.file}`;
  const link = (label, hash) => `[${label}](<${page}#/${item.code?.toLowerCase()}${hash}>)`;
  switch (item.kind) {
    case 'nova': return `Mám pro tebe tahák a ${item.questions} otázek. ${link('Tahák', '/t/vse/sheet')} · ${link('Dnešní dávka', '/dnes')}`;
    case 'davka': return item.daysLeft === 1
      ? `Dneska už jen slabá místa. ${link('Moje chyby', '/chyby')} · ${link('Zkušební test', '/test')}`
      : link('Dnešní dávka (10 otázek)', '/dnes');
    case 'rucni': return `[Procvičit](<${page}>)`;
    case 'bezZapisu': return 'K tomuhle nemáš v Notionu zápisy, ze kterých by šly udělat otázky. Až je doplníš, zkusím to další den znovu.';
    case 'neznamy': return 'Nepoznám, co je to za předmět. V Notionu u testu doplň „Předmět“.';
    case 'limit': return 'Došel dnešní limit Gemini zdarma. Zítra to zkusím znovu.';
    default: return 'Otázky se dnes nepovedlo připravit. Zítra to zkusím znovu.';
  }
}

export const statusMessage = content => ({ content, allowed_mentions: { parse: [] } });

export function buildMessage(items, site) {
  if (!items.length) return null;
  let content = '';
  for (const item of items) {
    const entry = `**${item.code ?? 'Test'} ${days(item.daysLeft)}** – ${escapeMarkdown(item.title.slice(0, 150))}\n${describe(item, site)}`;
    if (content.length + entry.length + 2 > LIMIT) break;
    content += (content ? '\n\n' : '') + entry;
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
