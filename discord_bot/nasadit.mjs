/* Nasazení Discord bota z GitHub Actions: `priprav` před `wrangler deploy`, `zapni` po něm. */
import { randomBytes } from 'node:crypto';
import { appendFileSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { refreshCalendar } from './src/kalendar.mjs';
import { commands } from './src/prikazy.mjs';

const NAME = 'skolni-bot'; // stejně jako ve wrangler.jsonc
const CHANNEL = 'kalendář';
const PERMISSIONS = '805506064'; // vidět, psát a zakládat kanály, číst historii, označit kteroukoliv roli, spravovat webhooky a role
/* K čemu má aplikace na Discordu přístup. Přes API jdou měnit jen tyhle tři: stav lidí, seznam členů a obsah zpráv. */
const MEMBERS = 1 << 15, INTENTS = 1 << 13 | MEMBERS | 1 << 19;
const wait = ms => new Promise(resolve => setTimeout(resolve, ms));

async function call(fetch, service, url, { method, token, body }) {
  const response = await fetch(url, {
    method, headers: { Authorization: token, 'Content-Type': 'application/json' }, body: body && JSON.stringify(body),
  });
  const data = await response.json().catch(() => ({}));
  if (response.ok) return data;
  const reason = data.message ?? data.errors?.map(error => error.message).join(', ') ?? '';
  throw Object.assign(new Error(`${service} odpověděl ${response.status}: ${reason} ${data.errors && data.message ? JSON.stringify(data.errors) : ''}`.trim()), { code: data.errors?.[0]?.code });
}
const discord = (fetch, env, method, route, body) => call(fetch, 'Discord', `https://discord.com/api/v10/${route}`, { method, token: `Bot ${env.DISCORD_TOKEN}`, body });
const cloudflare = async (fetch, env, method, route, body) => (await call(fetch, 'Cloudflare', `https://api.cloudflare.com/client/v4/accounts${route}`, { method, token: `Bearer ${env.CLOUDFLARE_API_TOKEN}`, body })).result;

/* Kanál, do kterého píše jen bot, a v něm jedna zpráva. Vrátí adresu, přes kterou ji Worker přepisuje. */
async function openCalendar(discordCall, app, guild) {
  const channel = (await discordCall('GET', `guilds/${guild}/channels`)).find(({ type, name }) => type === 0 && name === CHANNEL)
    ?? await discordCall('POST', `guilds/${guild}/channels`, {
      name: CHANNEL, type: 0, topic: 'Kdy co píšeme a co máme za úkol. Přepisuje se samo z Notionu.',
      permission_overwrites: [{ id: guild, type: 0, deny: '2048' }], // 2048 = psát zprávy
    });
  const hook = (await discordCall('GET', `channels/${channel.id}/webhooks`)).find(({ application_id: owner, token }) => owner === app.id && token)
    ?? await discordCall('POST', `channels/${channel.id}/webhooks`, { name: 'Kalendář' });
  const address = `webhooks/${hook.id}/${hook.token}`;
  const message = (await discordCall('GET', `channels/${channel.id}/messages?limit=100`)).find(({ webhook_id: author }) => author === hook.id)
    ?? await discordCall('POST', `${address}?wait=true`, {
      content: 'Kalendář se za pár minut načte.', username: app.name,
      ...(app.icon && { avatar_url: `https://cdn.discordapp.com/app-icons/${app.id}/${app.icon}.png` }),
    });
  return `https://discord.com/api/v10/${address}/messages/${message.id}`;
}

/* Server majitele bota: jen tam bota smí používat i ostatní a tam je kalendář. note jde do veřejného protokolu. */
async function openServer(discordCall, app, owner) {
  let server;
  for (const { id } of await discordCall('GET', 'users/@me/guilds')) {
    server = await discordCall('GET', `guilds/${id}`);
    if (server.owner_id === owner) break;
    server = undefined;
  }
  if (!server) return { note: 'Kalendář: bot není na tvém serveru.' };
  try {
    return { GUILD_ID: server.id, KALENDAR: await openCalendar(discordCall, app, server.id), note: 'Kalendář je připravený.' };
  } catch (error) {
    return { GUILD_ID: server.id, note: `Kalendář nejde založit. ${error.message}` };
  }
}

export async function prepare({ env, fetch }) {
  for (const name of ['DISCORD_TOKEN', 'CLOUDFLARE_API_TOKEN', 'NOTION_TOKEN']) if (!env[name]) throw new Error(`Chybí ${name} v GitHub secrets.`);
  const app = await discord(fetch, env, 'GET', 'applications/@me');
  const [account] = await cloudflare(fetch, env, 'GET', '');
  if (!account) throw new Error('CLOUDFLARE_API_TOKEN nevidí žádný účet. Vytvoř ho ze šablony Edit Cloudflare Workers.');

  const route = `/${account.id}/workers/subdomain`;
  let subdomain;
  try {
    ({ subdomain } = await cloudflare(fetch, env, 'GET', route));
  } catch (error) {
    if (error.code !== 10007) throw error; // 10007 = účet zatím adresu nemá
    subdomain = `uceni-${randomBytes(4).toString('hex')}`;
    await cloudflare(fetch, env, 'PUT', route, { subdomain });
  }
  const owner = app.team?.owner_user_id ?? app.owner.id;
  const { note, ...server } = await openServer((...args) => discord(fetch, env, ...args), app, owner);
  return {
    note,
    account: account.id,
    url: `https://${NAME}.${subdomain}.workers.dev`,
    secrets: { PUBLIC_KEY: app.verify_key, OWNER_ID: owner, NOTION_TOKEN: env.NOTION_TOKEN, DISCORD_TOKEN: env.DISCORD_TOKEN, ...(env.GEMINI_API_KEY && { GEMINI_API_KEY: env.GEMINI_API_KEY }), ...(env.DISCORD_WEBHOOK_CHYBY && { CHYBY: env.DISCORD_WEBHOOK_CHYBY.trim() }), ...server },
  };
}

/* Bez seznamu členů se bot nedozví, že se někdo připojil. Zbytek bota běží i bez něj, proto se jen vrátí upozornění. */
async function openMembers(discordCall, flags = 0) {
  if (flags & MEMBERS) return '';
  try {
    await discordCall('PATCH', 'applications/@me', { flags: flags & INTENTS | MEMBERS });
    return '';
  } catch (error) {
    return `Role a zpráva po připojení nepůjdou: na discord.com/developers zapni aplikaci v části Bot Server Members Intent. ${error.message}`;
  }
}

export async function enable({ env, url, fetch, sleep = wait }) {
  /* nová adresa se rozbíhá až pár minut */
  async function retry(action) {
    for (let attempt = 1; ; attempt += 1) {
      try { return await action(); } catch (error) {
        if (attempt === 20) throw error;
        await sleep(15000);
      }
    }
  }
  await retry(async () => {
    const response = await fetch(url);
    if (await response.text() !== 'Bot běží.') throw new Error(`Bot na Cloudflare neodpovídá (${response.status}).`);
  });
  const { id, flags } = await discord(fetch, env, 'GET', 'applications/@me');
  await discord(fetch, env, 'PUT', `applications/${id}/commands`, commands());
  // Discord si při tom sám ověří, že bot odmítá zprávy bez platného podpisu
  await retry(() => discord(fetch, env, 'PATCH', 'applications/@me', {
    interactions_endpoint_url: url,
    integration_types_config: {
      0: { oauth2_install_params: { scopes: ['bot', 'applications.commands'], permissions: PERMISSIONS } }, // server: příkazy pro všechny, kalendář a role
      1: { oauth2_install_params: { scopes: ['applications.commands'], permissions: '0' } }, // účet: příkazy majitele kdekoliv
    },
  }));
  const note = await openMembers((...args) => discord(fetch, env, ...args), flags);
  const link = `https://discord.com/oauth2/authorize?client_id=${id}`;
  return { note, ucet: `${link}&integration_type=1&scope=applications.commands`, server: `${link}&integration_type=0&scope=bot+applications.commands&permissions=${PERMISSIONS}` };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const { env } = process;
  try {
    if (process.argv[2] === 'priprav') {
      const { account, url, secrets, note } = await prepare({ env, fetch });
      // protokol veřejného repozitáře vidí kdokoliv
      for (const value of [account, new URL(url).hostname.split('.')[1], secrets.OWNER_ID, secrets.GUILD_ID, secrets.KALENDAR, secrets.KALENDAR?.split('/')[7]]) if (value) console.log(`::add-mask::${value}`);
      console.log(note);
      if (!secrets.CHYBY) console.log('::warning::Chybí secret DISCORD_WEBHOOK_CHYBY, proč se příkaz nepovedl, bude jen v protokolu na Cloudflare.');
      writeFileSync(env.TAJNE, JSON.stringify(secrets), { mode: 0o600 });
      appendFileSync(env.GITHUB_ENV, `CLOUDFLARE_ACCOUNT_ID=${account}\nBOT_URL=${url}\n`);
    } else {
      const { ucet, server, note } = await enable({ env, url: env.BOT_URL, fetch });
      if (note) console.log(`::warning::${note}`);
      const secrets = JSON.parse(readFileSync(env.TAJNE, 'utf8'));
      if (secrets.KALENDAR) console.log(await refreshCalendar(secrets) ? 'Kalendář je přepsaný.' : '::warning::Kalendář se nepřepsal, důvod je výš.');
      console.log(`Hotovo. Přidej si bota na Discord: ${ucet}\nA na svůj server (mazání, kalendář a role): ${server}`);
    }
  } catch (error) {
    console.error(`::error::${error.message}`);
    process.exitCode = 1;
  }
}
