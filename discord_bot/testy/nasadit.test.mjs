import assert from 'node:assert/strict';
import { test } from 'node:test';
import { enable, prepare } from '../nasadit.mjs';

const env = { DISCORD_TOKEN: 'd', CLOUDFLARE_API_TOKEN: 'c', NOTION_TOKEN: 'n' };
const app = { id: '9', verify_key: 'ab12', owner: { id: '111' }, team: null };

function network(answers) {
  const calls = [];
  const fetch = async (url, init = {}) => {
    const key = `${init.method ?? 'GET'} ${String(url).replace('https://', '')}`;
    calls.push({ key, headers: init.headers, body: init.body && JSON.parse(init.body) });
    const answer = answers[key];
    const value = Array.isArray(answer) ? answer.shift() : answer;
    if (!value) return Response.json({ message: `nečekané ${key}` }, { status: 404 });
    return value instanceof Response ? value : Response.json(value);
  };
  return { calls, fetch, sleep: async () => {} };
}
const cf = result => ({ success: true, result });

test('příprava zjistí klíč a majitele z Discordu a najde účet i adresu na Cloudflare', async () => {
  const net = network({
    'GET discord.com/api/v10/applications/@me': app,
    'GET api.cloudflare.com/client/v4/accounts': cf([{ id: 'ucet' }]),
    'GET api.cloudflare.com/client/v4/accounts/ucet/workers/subdomain': cf({ subdomain: 'vit' }),
  });
  assert.deepEqual(await prepare({ env, ...net }), {
    account: 'ucet', url: 'https://skolni-bot.vit.workers.dev', secrets: { PUBLIC_KEY: 'ab12', OWNER_ID: '111', NOTION_TOKEN: 'n' },
  });
  assert.equal(net.calls[0].headers.Authorization, 'Bot d');
  assert.equal(net.calls[1].headers.Authorization, 'Bearer c');
});

test('nový účet bez adresy ji dostane a u týmové aplikace platí majitel týmu', async () => {
  const net = network({
    'GET discord.com/api/v10/applications/@me': { ...app, team: { owner_user_id: '777' } },
    'GET api.cloudflare.com/client/v4/accounts': cf([{ id: 'ucet' }]),
    'GET api.cloudflare.com/client/v4/accounts/ucet/workers/subdomain': Response.json({ success: false, errors: [{ code: 10007, message: 'no subdomain' }] }, { status: 404 }),
    'PUT api.cloudflare.com/client/v4/accounts/ucet/workers/subdomain': cf({}),
  });
  const { url, secrets } = await prepare({ env, ...net });
  assert.match(url, /^https:\/\/skolni-bot\.uceni-[0-9a-f]{8}\.workers\.dev$/);
  assert.equal(`https://skolni-bot.${net.calls.at(-1).body.subdomain}.workers.dev`, url);
  assert.equal(secrets.OWNER_ID, '777');
});

test('špatný nebo chybějící klíč pojmenuje, hodnotu nikdy nevypíše', async () => {
  await assert.rejects(prepare({ env: { ...env, DISCORD_TOKEN: '' }, ...network({}) }), /Chybí DISCORD_TOKEN/);
  await assert.rejects(prepare({ env: { ...env, DISCORD_TOKEN: 'supertajny' }, ...network({ 'GET discord.com/api/v10/applications/@me': Response.json({ message: '401: Unauthorized' }, { status: 401 }) }) }),
    error => /Discord.*401/.test(error.message) && !error.message.includes('supertajny'));
  await assert.rejects(prepare({ env, ...network({ 'GET discord.com/api/v10/applications/@me': app, 'GET api.cloudflare.com/client/v4/accounts': cf([]) }) }), /CLOUDFLARE_API_TOKEN.*účet/);
});

test('když token na Cloudflare nemá práva, adresu nezakládá a řekne to', async () => {
  const net = network({
    'GET discord.com/api/v10/applications/@me': app,
    'GET api.cloudflare.com/client/v4/accounts': cf([{ id: 'ucet' }]),
    'GET api.cloudflare.com/client/v4/accounts/ucet/workers/subdomain': Response.json({ success: false, errors: [{ code: 10000, message: 'Authentication error' }] }, { status: 403 }),
  });
  await assert.rejects(prepare({ env, ...net }), /Cloudflare.*403.*Authentication error/);
  assert.equal(net.calls.length, 3);
});

test('zapnutí počká na web, zapíše příkazy, nastaví adresu a vrátí odkazy na přidání', async () => {
  const net = network({
    'GET discord.com/api/v10/applications/@me': app,
    'GET skolni-bot.vit.workers.dev': [new Response('ještě ne', { status: 404 }), new Response('Bot běží.')],
    'PUT discord.com/api/v10/applications/9/commands': [],
    'PATCH discord.com/api/v10/applications/@me': [Response.json({ message: 'Invalid Form Body' }, { status: 400 }), Response.json({})],
  });
  net.fetch = (real => async (url, init) => (init?.method === 'PUT' ? (await real(url, init), Response.json([])) : real(url, init)))(net.fetch);
  assert.deepEqual(await enable({ env, url: 'https://skolni-bot.vit.workers.dev', ...net }), {
    ucet: 'https://discord.com/oauth2/authorize?client_id=9&integration_type=1&scope=applications.commands',
    server: 'https://discord.com/oauth2/authorize?client_id=9&integration_type=0&scope=bot&permissions=0',
  });
  const commands = net.calls.find(c => c.key.startsWith('PUT')).body;
  assert.deepEqual(commands.map(c => [c.name, c.options[0].name, c.options[0].required]), [['zapis', 'co', true], ['kdy', 'co', false]]);
  for (const command of commands) {
    assert.deepEqual([command.integration_types, command.contexts], [[1], [0, 1, 2]]);
    for (const { description } of [command, ...command.options]) assert.ok(description.length <= 100);
  }
  const patches = net.calls.filter(c => c.key.startsWith('PATCH'));
  assert.equal(patches.length, 2); // první ověření nestihlo novou adresu
  assert.equal(patches[1].body.interactions_endpoint_url, 'https://skolni-bot.vit.workers.dev');
  assert.deepEqual(patches[1].body.integration_types_config, {
    0: { oauth2_install_params: { scopes: ['bot'], permissions: '0' } }, // na serveru je jen v seznamu členů
    1: { oauth2_install_params: { scopes: ['applications.commands'], permissions: '0' } },
  });
});
