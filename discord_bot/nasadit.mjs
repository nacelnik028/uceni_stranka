/* Nasazení Discord bota z GitHub Actions: `priprav` před `wrangler deploy`, `zapni` po něm. */
import { randomBytes } from 'node:crypto';
import { appendFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const NAME = 'skolni-bot'; // stejně jako ve wrangler.jsonc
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
const discord = (fetch, env, method, route, body) => call(fetch, 'Discord', `https://discord.com/api/v10/applications/${route}`, { method, token: `Bot ${env.DISCORD_TOKEN}`, body });
const cloudflare = async (fetch, env, method, route, body) => (await call(fetch, 'Cloudflare', `https://api.cloudflare.com/client/v4/accounts${route}`, { method, token: `Bearer ${env.CLOUDFLARE_API_TOKEN}`, body })).result;

export async function prepare({ env, fetch }) {
  for (const name of ['DISCORD_TOKEN', 'CLOUDFLARE_API_TOKEN', 'NOTION_TOKEN']) if (!env[name]) throw new Error(`Chybí ${name} v GitHub secrets.`);
  const app = await discord(fetch, env, 'GET', '@me');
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
  return {
    account: account.id,
    url: `https://${NAME}.${subdomain}.workers.dev`,
    secrets: { PUBLIC_KEY: app.verify_key, OWNER_ID: app.team?.owner_user_id ?? app.owner.id, NOTION_TOKEN: env.NOTION_TOKEN },
  };
}

/* Příkazy jen pro toho, kdo si bota přidal k sobě; fungují na serverech i v soukromých zprávách. */
const command = (name, description, option, required) => ({
  name, description, integration_types: [1], contexts: [0, 1, 2],
  options: [{ type: 3, name: 'co', description: option, required, max_length: 300 }],
});
const COMMANDS = [
  command('zapis', 'Zapíše test nebo úkol do Notionu', 'třeba: další hodinu PSI píšu test z DHCP', true),
  command('kdy', 'Řekne, kdy a na co píšeme', 'třeba: píšeme ze PSI (prázdné = všechno, co tě čeká)', false),
];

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
  const { id } = await discord(fetch, env, 'GET', '@me');
  await discord(fetch, env, 'PUT', `${id}/commands`, COMMANDS);
  // Discord si při tom sám ověří, že bot odmítá zprávy bez platného podpisu
  await retry(() => discord(fetch, env, 'PATCH', '@me', {
    interactions_endpoint_url: url,
    integration_types_config: {
      0: { oauth2_install_params: { scopes: ['bot'], permissions: '0' } }, // server: jen aby byl vidět v seznamu členů
      1: { oauth2_install_params: { scopes: ['applications.commands'], permissions: '0' } }, // účet: příkazy
    },
  }));
  const link = `https://discord.com/oauth2/authorize?client_id=${id}`;
  return { ucet: `${link}&integration_type=1&scope=applications.commands`, server: `${link}&integration_type=0&scope=bot&permissions=0` };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const { env } = process;
  try {
    if (process.argv[2] === 'priprav') {
      const { account, url, secrets } = await prepare({ env, fetch });
      // protokol veřejného repozitáře vidí kdokoliv
      for (const value of [account, new URL(url).hostname.split('.')[1], secrets.OWNER_ID]) console.log(`::add-mask::${value}`);
      writeFileSync(env.TAJNE, JSON.stringify(secrets), { mode: 0o600 });
      appendFileSync(env.GITHUB_ENV, `CLOUDFLARE_ACCOUNT_ID=${account}\nBOT_URL=${url}\n`);
    } else {
      const { ucet, server } = await enable({ env, url: env.BOT_URL, fetch });
      console.log(`Hotovo. Přidej si bota na Discord: ${ucet}\nAby byl vidět i v seznamu členů serveru: ${server}`);
    }
  } catch (error) {
    console.error(`::error::${error.message}`);
    process.exitCode = 1;
  }
}
