import assert from 'node:assert/strict';
import { test } from 'node:test';
import { enable, prepare } from '../nasadit.mjs';
import { nastav } from '../../texty/texty.mjs';

nastav({}); // výchozí texty, ať testy neshodí úprava z editoru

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
    return value instanceof Response ? value.clone() : Response.json(value);
  };
  return { calls, fetch, sleep: async () => {} };
}
const PERMISSIONS = '805506064'; // vidět, psát a zakládat kanály, číst historii, označit kteroukoliv roli, spravovat webhooky a role
const MEMBERS = 1 << 15; // přístup k seznamu členů
const cf = result => ({ success: true, result });

test('příprava zjistí klíč a majitele z Discordu a najde účet i adresu na Cloudflare', async () => {
  const net = network({
    'GET discord.com/api/v10/applications/@me': app,
    'GET api.cloudflare.com/client/v4/accounts': cf([{ id: 'ucet' }]),
    'GET api.cloudflare.com/client/v4/accounts/ucet/workers/subdomain': cf({ subdomain: 'vit' }),
    'GET discord.com/api/v10/users/@me/guilds': Response.json([]),
  });
  const { note, ...result } = await prepare({ env, ...net });
  assert.deepEqual(result, {
    account: 'ucet', url: 'https://skolni-bot.vit.workers.dev', secrets: { PUBLIC_KEY: 'ab12', OWNER_ID: '111', NOTION_TOKEN: 'n', DISCORD_TOKEN: 'd' }, // bez tokenu bot nesmí měnit role
  });
  assert.match(note, /není na tvém serveru/);
  assert.equal(net.calls[0].headers.Authorization, 'Bot d');
  assert.equal(net.calls[1].headers.Authorization, 'Bearer c');
  assert.equal((await prepare({ env: { ...env, GEMINI_API_KEY: 'g' }, ...net })).secrets.GEMINI_API_KEY, 'g');
  assert.equal((await prepare({ env: { ...env, DISCORD_WEBHOOK_CHYBY: ' https://discord.com/api/webhooks/6/klic\n' }, ...net })).secrets.CHYBY, 'https://discord.com/api/webhooks/6/klic');
});

test('nový účet bez adresy ji dostane a u týmové aplikace platí majitel týmu', async () => {
  const net = network({
    'GET discord.com/api/v10/applications/@me': { ...app, team: { owner_user_id: '777' } },
    'GET api.cloudflare.com/client/v4/accounts': cf([{ id: 'ucet' }]),
    'GET api.cloudflare.com/client/v4/accounts/ucet/workers/subdomain': Response.json({ success: false, errors: [{ code: 10007, message: 'no subdomain' }] }, { status: 404 }),
    'PUT api.cloudflare.com/client/v4/accounts/ucet/workers/subdomain': cf({}),
    'GET discord.com/api/v10/users/@me/guilds': Response.json([]),
  });
  const { url, secrets } = await prepare({ env, ...net });
  assert.match(url, /^https:\/\/skolni-bot\.uceni-[0-9a-f]{8}\.workers\.dev$/);
  assert.equal(`https://skolni-bot.${net.calls.find(c => c.key.startsWith('PUT')).body.subdomain}.workers.dev`, url);
  assert.equal(secrets.OWNER_ID, '777');
  assert.ok(!('GEMINI_API_KEY' in secrets)); // bez něj /zapis hledá podle názvů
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
    'PATCH discord.com/api/v10/applications/@me': [Response.json({ message: 'Invalid Form Body' }, { status: 400 }), Response.json({}), Response.json({})],
  });
  net.fetch = (real => async (url, init) => (init?.method === 'PUT' ? (await real(url, init), Response.json([])) : real(url, init)))(net.fetch);
  assert.deepEqual(await enable({ env, url: 'https://skolni-bot.vit.workers.dev', ...net }), {
    ucet: 'https://discord.com/oauth2/authorize?client_id=9&integration_type=1&scope=applications.commands',
    server: `https://discord.com/oauth2/authorize?client_id=9&integration_type=0&scope=bot+applications.commands&permissions=${PERMISSIONS}`,
    note: '',
  });
  const commands = net.calls.find(c => c.key.startsWith('PUT')).body;
  assert.deepEqual(commands.map(c => [c.name, c.options[0]?.name, c.options[0]?.required]), [['zapis', 'co', true], ['pridej', 'co', true], ['kdy', 'co', false], ['zebricek', undefined, undefined], ['smaz', 'co', false], ['role', 'clovek', true], ['novacek', 'role', false], ['prichod', 'kanal', false], ['kviz', 'kanal', false], ['serie', 'kanal', false], ['zebricek_kanal', 'kanal', false], ['help', undefined, undefined]]);
  for (const command of commands) {
    // na serveru je mají všichni, mazání a role vidí jen správci (a provede je jen majitel)
    assert.deepEqual([command.integration_types, command.contexts, command.default_member_permissions], ['smaz', 'role', 'novacek', 'prichod', 'kviz', 'serie', 'zebricek_kanal'].includes(command.name) ? [[0], [0], '0'] : [[0, 1], [0, 1, 2], undefined]);
    for (const { description } of [command, ...command.options]) assert.ok(description.length <= 100);
  }
  const patches = net.calls.filter(c => c.key.startsWith('PATCH'));
  assert.equal(patches.length, 3); // první ověření nestihlo novou adresu
  assert.equal(patches[1].body.interactions_endpoint_url, 'https://skolni-bot.vit.workers.dev');
  assert.deepEqual(patches[1].body.integration_types_config, {
    0: { oauth2_install_params: { scopes: ['bot', 'applications.commands'], permissions: PERMISSIONS } },
    1: { oauth2_install_params: { scopes: ['applications.commands'], permissions: '0' } },
  });
  assert.deepEqual(patches[2].body, { flags: MEMBERS }); // bez toho Discord botovi neřekne, kdo se připojil
});

test('přístup k seznamu členů zapne jen jednou, ostatní přístupy nechá a neúspěch jen ohlásí', async () => {
  const run = async (flags, answer = {}) => {
    const net = network({
      'GET discord.com/api/v10/applications/@me': { ...app, flags }, 'GET skolni-bot.vit.workers.dev': new Response('Bot běží.'),
      'PUT discord.com/api/v10/applications/9/commands': Response.json([]), 'PATCH discord.com/api/v10/applications/@me': [Response.json({}), Response.json(answer, { status: answer.message ? 400 : 200 })],
    });
    const { note } = await enable({ env, url: 'https://skolni-bot.vit.workers.dev', ...net });
    return { note, sent: net.calls.filter(c => c.key.startsWith('PATCH')).slice(1).map(c => c.body) };
  };
  const MESSAGES = 1 << 19, BADGE = 1 << 23;
  assert.deepEqual(await run(MEMBERS), { note: '', sent: [] });
  assert.deepEqual((await run(MESSAGES | BADGE)).sent, [{ flags: MESSAGES | MEMBERS }]); // odznak se přes API měnit nedá
  assert.match((await run(0, { message: 'Invalid flags' })).note, /Server Members Intent.*Invalid flags/);
});

const base = {
  'GET discord.com/api/v10/applications/@me': { ...app, name: 'Pán', icon: 'i1' },
  'GET api.cloudflare.com/client/v4/accounts': cf([{ id: 'ucet' }]),
  'GET api.cloudflare.com/client/v4/accounts/ucet/workers/subdomain': cf({ subdomain: 'vit' }),
  'GET discord.com/api/v10/users/@me/guilds': [Response.json([{ id: '400' }, { id: '500' }])],
  'GET discord.com/api/v10/guilds/400': { id: '400', owner_id: '666' }, // cizí server, kam si bota někdo přidal
  'GET discord.com/api/v10/guilds/500': { id: '500', owner_id: '111' },
};
const again = answers => Object.fromEntries(Object.entries({ ...base, 'GET discord.com/api/v10/users/@me/guilds': [Response.json([{ id: '400' }, { id: '500' }])], ...answers }));

test('na serveru majitele založí kanál s kalendářem, kam píše jen bot', async () => {
  const net = network(again({
    'GET discord.com/api/v10/guilds/500/channels': [Response.json([{ id: '1', type: 0, name: 'obecné' }])],
    'POST discord.com/api/v10/guilds/500/channels': { id: '6' },
    'GET discord.com/api/v10/channels/6/webhooks': [Response.json([])],
    'POST discord.com/api/v10/channels/6/webhooks': { id: '5', token: 'klic' },
    'GET discord.com/api/v10/channels/6/messages?limit=100': [Response.json([])],
    'POST discord.com/api/v10/webhooks/5/klic?wait=true': { id: '7' },
  }));
  const { secrets, note } = await prepare({ env, ...net });
  assert.deepEqual([secrets.GUILD_ID, secrets.KALENDAR], ['500', 'https://discord.com/api/v10/webhooks/5/klic/messages/7']);
  assert.ok(!note.includes('klic'));
  const channel = net.calls.find(c => c.key === 'POST discord.com/api/v10/guilds/500/channels').body;
  assert.equal(channel.name, 'kalendář');
  assert.deepEqual(channel.permission_overwrites, [{ id: '500', type: 0, deny: '2048' }]); // ostatní jen čtou
  const message = net.calls.at(-1).body;
  assert.deepEqual([message.username, message.avatar_url], ['Pán', 'https://cdn.discordapp.com/app-icons/9/i1.png']);
});

test('při dalším nasazení použije stejný kanál i zprávu', async () => {
  const net = network(again({
    'GET discord.com/api/v10/guilds/500/channels': [Response.json([{ id: '6', type: 0, name: 'kalendář' }])],
    'GET discord.com/api/v10/channels/6/webhooks': [Response.json([{ id: '4', application_id: '8' }, { id: '5', token: 'klic', application_id: '9' }])],
    'GET discord.com/api/v10/channels/6/messages?limit=100': [Response.json([{ id: '3' }, { id: '7', webhook_id: '5' }])],
  }));
  assert.equal((await prepare({ env, ...net })).secrets.KALENDAR, 'https://discord.com/api/v10/webhooks/5/klic/messages/7');
  assert.ok(net.calls.every(c => c.key.startsWith('GET')));
});

test('bez práv na serveru se bot nasadí i tak, jen bez kalendáře', async () => {
  const net = network(again({
    'GET discord.com/api/v10/guilds/500/channels': [Response.json([])],
    'POST discord.com/api/v10/guilds/500/channels': Response.json({ message: 'Missing Permissions' }, { status: 403 }),
  }));
  const { secrets, note } = await prepare({ env, ...net });
  assert.deepEqual([secrets.GUILD_ID, 'KALENDAR' in secrets], ['500', false]);
  assert.match(note, /Kalendář.*Missing Permissions/);
});
