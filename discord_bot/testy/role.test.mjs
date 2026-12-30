import assert from 'node:assert/strict';
import { test } from 'node:test';
import worker from '../src/index.mjs';
import { nastav } from '../../texty/texty.mjs';

nastav({}); // výchozí texty, ať testy neshodí úprava z editoru

const CHYBY = 'https://discord.com/api/webhooks/6/klic';
const OWNER = '111', BOT = '9', GUILD = '500', START = Date.UTC(2027, 0, 4, 15), MINUTE = 60000;
const keys = await crypto.subtle.generateKey('Ed25519', true, ['sign', 'verify']);
const hex = bytes => Buffer.from(bytes).toString('hex');
const PUBLIC_KEY = hex(await crypto.subtle.exportKey('raw', keys.publicKey));

const SPRAVOVAT_ROLE = 1n << 28n, BANOVAT = 1n << 2n, ZMINIT_VSECHNY = 1n << 17n;
const role = (id, position, permissions = 0n, extra = {}) => ({ id, name: id, position, permissions: String(permissions), managed: false, ...extra });
const ROLES = [
  role(GUILD, 0), role('novacek', 1), role('zak', 2), role('skupina', 3), role('barva', 4), role('mega', 4, 0n, { mentionable: true }), role('moderator', 5, BANOVAT),
  role('bot', 10, SPRAVOVAT_ROLE, { managed: true }), role('reditel', 11),
];

/* Napodobený server: pamatuje si, kdo má jakou roli, a úložiště nastavení bota. */
function openGuild({ roles = ROLES, seesMembers = true } = {}) {
  const members = new Map(), store = new Map(), calls = [], messages = [];
  const guild = {
    calls, store, messages, asked: 0, reads: 0, writes: 0, now: START, broken: null, mute: null, // broken a mute = odpověď místo změny role a místo zprávy
    join: (id, { at = guild.now, roles: owned = [], bot = false, pending = false } = {}) => members.set(id, { user: { id, bot }, roles: owned, pending, joined_at: `${new Date(at).toISOString().slice(0, -1)}000+00:00` }),
    member: id => members.get(id),
    rolesOf: id => members.get(id).roles,
    env: {
      PUBLIC_KEY, OWNER_ID: OWNER, GUILD_ID: GUILD, DISCORD_TOKEN: 'token-bota', KALENDAR: 'https://discord.com/api/v10/webhooks/5/klic/messages/7', NOTION_TOKEN: 'n', CHYBY,
      ROLE: {
        async get(key) {
          guild.asked += 1;
          guild.reads += [key].flat().length;
          return Array.isArray(key) ? new Map(key.map(one => [one, store.get(one) ?? null])) : store.get(key) ?? null;
        },
        async put(key, value) { guild.asked += 1; guild.writes += 1; store.set(key, value); },
        async delete(key) { guild.writes += 1; store.delete(key); },
      },
    },
  };
  const highest = () => Math.max(...members.get(BOT).roles.map(id => roles.find(r => r.id === id).position));
  const denied = code => Response.json({ message: 'Missing Permissions', code }, { status: 403 });
  function answer(method, url, init) {
    const { pathname, searchParams } = new URL(url);
    if (pathname.endsWith('/@original') || pathname.includes('/webhooks/')) return Response.json({});
    assert.equal(init.headers.Authorization, 'Bot token-bota');
    if (pathname.includes('/channels/')) {
      if (guild.mute) return guild.mute();
      const channel = pathname.match(/\/channels\/(\w+)\/messages$/)[1], message = { channel, at: guild.now, ...JSON.parse(init.body) };
      if (channel === 'tajny') return Response.json({ message: 'Missing Access', code: 50001 }, { status: 403 });
      // stejnou značku Discord během pár minut podruhé nepošle
      if (!(message.enforce_nonce && messages.some(m => m.nonce === message.nonce && message.at - m.at < 3 * MINUTE))) messages.push(message);
      return Response.json({ id: '1' });
    }
    const [, id, change] = pathname.match(/\/guilds\/500\/members\/(\w+)(?:\/roles\/(\w+))?$/) ?? [];
    if (change) {
      if (guild.broken) return guild.broken(method, id, change);
      if (!members.has(id)) return Response.json({ message: 'Unknown Member', code: 10007 }, { status: 404 });
      if (highest() <= roles.find(r => r.id === change).position) return denied(50013);
      const member = members.get(id);
      member.roles = method === 'PUT' ? [...new Set([...member.roles, change])] : member.roles.filter(r => r !== change);
      return new Response(null, { status: 204 });
    }
    if (id) return Response.json(members.get(id));
    if (pathname.endsWith('/guilds/500/roles')) return Response.json(roles);
    assert.ok(pathname.endsWith('/guilds/500/members'), `nečekané ${method} ${url}`);
    if (!seesMembers) return denied(50001);
    const all = [...members.values()].sort((a, b) => (BigInt(a.user.id) < BigInt(b.user.id) ? -1 : 1)).filter(m => BigInt(m.user.id) > BigInt(searchParams.get('after') ?? 0));
    return Response.json(all.slice(0, Number(searchParams.get('limit') ?? 1)));
  }
  async function online(action) {
    const realFetch = globalThis.fetch, realNow = Date.now, realError = console.error, jobs = [], from = calls.length;
    guild.errors = [];
    Date.now = () => guild.now;
    console.error = message => guild.errors.push(message);
    globalThis.fetch = async (url, init = {}) => {
      const method = init.method ?? 'GET';
      calls.push({ method, url: String(url), body: init.body && JSON.parse(init.body) });
      return String(url).includes('discord.com') ? answer(method, String(url), init) : new Response('', { status: 500 });
    };
    try {
      const result = await action({ waitUntil: job => jobs.push(job) });
      await Promise.all(jobs);
      return { result, calls: calls.slice(from) };
    } finally { globalThis.fetch = realFetch; Date.now = realNow; console.error = realError; }
  }
  guild.command = async (name, options = {}, { by = OWNER, where = GUILD } = {}) => {
    const pick = kinds => Object.entries(options).filter(([key]) => kinds.includes(key)).map(([, id]) => id);
    const people = pick(['clovek']), picked = pick(['nova', 'stara', 'role', 'ping']);
    const body = JSON.stringify({
      type: 2, application_id: BOT, token: 'zeton', guild_id: where, member: { user: { id: by } },
      data: {
        name, options: Object.entries(options).map(([key, value]) => ({ name: key, value })),
        resolved: {
          users: Object.fromEntries(people.map(id => [id, { id }])),
          members: Object.fromEntries(people.filter(id => members.has(id)).map(id => [id, { roles: members.get(id).roles }])),
          roles: Object.fromEntries(picked.map(id => [id, roles.find(r => r.id === id)])),
        },
      },
    });
    const signature = hex(await crypto.subtle.sign('Ed25519', keys.privateKey, new TextEncoder().encode(`1${body}`)));
    const { result, calls: made } = await online(ctx => worker.fetch(new Request('https://bot.example/', { method: 'POST', body, headers: { 'X-Signature-Ed25519': signature, 'X-Signature-Timestamp': '1' } }), guild.env, ctx));
    const reply = await result.json(), edit = made.find(call => call.url.endsWith('/@original'))?.body;
    const errors = made.filter(call => call.url.startsWith(CHYBY)).map(call => call.body.content);
    return { reply, calls: made, edit, errors, says: edit?.content ?? reply.data?.content };
  };
  guild.said = channel => messages.filter(message => message.channel === channel).map(({ content }) => content);
  /* uběhne minuta a Cloudflare bota vzbudí */
  guild.tick = (cron = '* * * * *') => { guild.now += MINUTE; return online(ctx => worker.scheduled({ cron }, guild.env, ctx)); };
  guild.join(BOT, { at: START - MINUTE, roles: ['bot'], bot: true });
  guild.join('1', { at: START - MINUTE, roles: ['barva'] });
  return guild;
}

/* ---------- /role ---------- */

test('kdo se připojí, dostane do minuty roli a /role mu ji vymění za novou', async () => {
  const guild = openGuild();
  const { reply, says } = await guild.command('novacek', { role: 'novacek' });
  assert.equal(reply.type, 5);
  assert.match(says, /<@&novacek>/);
  guild.join('2', { at: guild.now + 1000 });
  await guild.tick();
  assert.deepEqual(guild.rolesOf('2'), ['novacek']);
  const swapped = await guild.command('role', { clovek: '2', nova: 'zak' });
  assert.deepEqual(guild.rolesOf('2'), ['zak']);
  assert.equal(swapped.says, '<@2> má teď roli <@&zak>. Odebráno: <@&novacek>.');
  assert.deepEqual(swapped.edit.allowed_mentions, { parse: [] });
});

test('/role odebere i roli z minulého /role, ostatní role nechá být', async () => {
  const guild = openGuild();
  assert.equal((await guild.command('role', { clovek: '1', nova: 'zak' })).says, '<@1> má teď roli <@&zak>.');
  assert.deepEqual(guild.rolesOf('1'), ['barva', 'zak']);
  await guild.command('role', { clovek: '1', nova: 'skupina' });
  assert.deepEqual(guild.rolesOf('1'), ['barva', 'skupina']);
  await guild.command('role', { clovek: '1', nova: 'skupina' }); // podruhé totéž nic nepokazí
  assert.deepEqual(guild.rolesOf('1'), ['barva', 'skupina']);
});

test('/role umí odebrat i roli, kterou bot nedal', async () => {
  const guild = openGuild();
  await guild.command('role', { clovek: '1', nova: 'zak', stara: 'barva' });
  assert.deepEqual(guild.rolesOf('1'), ['zak']);
  await guild.command('role', { clovek: '1', nova: 'skupina' });
  guild.join('3', { roles: ['barva'] });
  await guild.command('role', { clovek: '3', nova: 'zak' });
  assert.deepEqual(guild.rolesOf('3'), ['barva', 'zak']); // „stara“ platí jen pro ten jeden příkaz
});

test('když bot novou roli dát nesmí, starou nechá a co nastavit, je jen v kanálu pro chyby', async () => {
  const guild = openGuild();
  await guild.command('role', { clovek: '1', nova: 'zak' });
  const denied = await guild.command('role', { clovek: '1', nova: 'reditel' });
  assert.equal(denied.says, 'Role se nezměnila.');
  assert.equal(denied.errors.length, 1);
  assert.match(denied.errors[0], /\/role.*Spravovat role.*nad/s);
  assert.deepEqual(guild.rolesOf('1'), ['barva', 'zak']);
  await guild.command('role', { clovek: '1', nova: 'skupina' });
  assert.deepEqual(guild.rolesOf('1'), ['barva', 'skupina']); // nepovedená role se nezačala počítat mezi ty od bota
  guild.broken = () => Response.json({ message: 'Chvíli počkej' }, { status: 429 });
  const busy = await guild.command('role', { clovek: '1', nova: 'zak' });
  assert.equal(busy.says, 'Role se nezměnila.');
  assert.match(busy.errors[0], /\/role.*429.*Chvíli počkej/);
});

test('když nejde odebrat stará role, přizná to', async () => {
  const guild = openGuild();
  guild.join('4', { roles: ['reditel'] });
  const { says, errors } = await guild.command('role', { clovek: '4', nova: 'zak', stara: 'reditel' });
  assert.deepEqual(guild.rolesOf('4'), ['reditel', 'zak']);
  assert.equal(says, '<@4> má teď roli <@&zak>. Starou roli <@&reditel> se odebrat nepovedlo.');
  assert.match(errors[0], /Spravovat role/);
});

test('/role odmítne roli, kterou nejde rozdávat, a člověka mimo server', async () => {
  const guild = openGuild();
  for (const nova of ['bot', GUILD]) {
    const { says, calls } = await guild.command('role', { clovek: '1', nova });
    assert.match(says, /nejde/);
    assert.ok(calls.every(call => call.method !== 'PUT' && call.method !== 'DELETE'));
  }
  assert.match((await guild.command('role', { clovek: '77', nova: 'zak' })).says, /<@77>.*není/);
});

/* ---------- kdo to smí ---------- */

test('role mění a nastavuje jen majitel a jen na svém serveru', async () => {
  const guild = openGuild();
  for (const [name, options] of [['role', { clovek: '1', nova: 'zak' }], ['novacek', { role: 'novacek' }], ['novacek', {}], ['prichod', { kanal: 'oznameni' }], ['prichod', {}]]) {
    const stranger = await guild.command(name, options, { by: '222' }); // i kdyby mu Discord příkaz ukázal
    assert.match(stranger.says, /majitel/);
    assert.deepEqual([stranger.reply.type, stranger.reply.data.flags, stranger.calls.length], [4, 64, 0]);
    const elsewhere = await guild.command(name, options, { where: '600' });
    assert.match(elsewhere.says, /na serveru/);
    assert.equal(elsewhere.calls.length, 0);
  }
  assert.deepEqual([guild.rolesOf('1'), guild.store.size], [['barva'], 0]);
});

/* ---------- role po připojení ---------- */

test('roli po připojení nedostane, kdo už na serveru byl, ani bot', async () => {
  const guild = openGuild();
  await guild.tick(); // bez nastavení nedělá nic
  assert.equal(guild.calls.length, 0);
  await guild.command('novacek', { role: 'novacek' });
  guild.join('5', { at: guild.now + 1000, bot: true });
  await guild.tick();
  assert.deepEqual([guild.rolesOf('1'), guild.rolesOf('5')], [['barva'], []]);
});

test('roli po připojení dá jen jednou: odebranou nevrací a novější nepřebije', async () => {
  const guild = openGuild();
  await guild.command('novacek', { role: 'novacek' });
  guild.join('2', { at: guild.now + 1000 });
  guild.join('3', { at: guild.now + 2000 });
  await guild.command('role', { clovek: '3', nova: 'zak' }); // stihl jsem to dřív než bot
  await guild.tick();
  assert.deepEqual([guild.rolesOf('2'), guild.rolesOf('3')], [['novacek'], ['zak']]);
  guild.member('2').roles = []; // ručně v Discordu
  await guild.tick();
  assert.deepEqual(guild.rolesOf('2'), []);
});

test('kdo má nejdřív potvrdit pravidla serveru, dostane roli až pak', async () => {
  const guild = openGuild();
  await guild.command('novacek', { role: 'novacek' });
  guild.join('2', { at: guild.now + 1000, pending: true });
  guild.join('3', { at: guild.now + 2000 });
  await guild.tick();
  assert.deepEqual([guild.rolesOf('2'), guild.rolesOf('3')], [[], ['novacek']]);
  guild.member('2').pending = false;
  await guild.tick();
  assert.deepEqual(guild.rolesOf('2'), ['novacek']);
});

test('když Discord zrovna neodpovídá, zkusí to za minutu znovu', async () => {
  const guild = openGuild();
  await guild.command('novacek', { role: 'novacek' });
  guild.join('2', { at: guild.now + 1000 });
  guild.broken = () => Response.json({ message: 'Výpadek' }, { status: 500 });
  await guild.tick();
  assert.match(guild.errors.join(), /Výpadek/);
  guild.broken = (method, id) => (id === '2' ? Response.json({ message: 'Unknown Member', code: 10007 }, { status: 404 }) : new Response(null, { status: 204 }));
  await guild.tick(); // mezitím odešel, to chyba není
  assert.deepEqual(guild.errors, []);
  guild.join('3', { at: guild.now + 1000 });
  guild.broken = () => Response.json({ message: 'Unknown Role', code: 10011 }, { status: 404 });
  await guild.tick(); // smazaná role chyba je, nováček na opravu počká
  assert.match(guild.errors.join(), /Unknown Role/);
  guild.broken = null;
  await guild.tick();
  assert.deepEqual(guild.rolesOf('3'), ['novacek']);
});

test('nováčka najde i na serveru s víc než tisícem lidí', async () => {
  const guild = openGuild();
  await guild.command('novacek', { role: 'novacek' });
  for (let id = 1000; id < 2200; id += 1) guild.join(String(id), { at: START - MINUTE });
  guild.join('9999', { at: guild.now + 1000 });
  await guild.tick();
  assert.deepEqual(guild.rolesOf('9999'), ['novacek']);
});

test('prázdné /novacek roli po připojení vypne', async () => {
  const guild = openGuild();
  await guild.command('novacek', { role: 'novacek' });
  assert.match((await guild.command('novacek')).says, /žádnou roli/);
  guild.join('2', { at: guild.now + 1000 });
  await guild.tick();
  assert.deepEqual(guild.rolesOf('2'), []);
});

test('/novacek hned řekne, když by to nefungovalo, a nic nenastaví', async () => {
  for (const [picked, reason] of [['moderator', /správc/], ['bot', /nejde/]]) { // špatný výběr není chyba bota
    const guild = openGuild(), { says, errors } = await guild.command('novacek', { role: picked });
    assert.match(says, reason);
    assert.deepEqual([errors, guild.store.size], [[], 0]);
  }
  for (const [options, picked, reason] of [
    [{}, 'reditel', /Spravovat role.*nad/s],
    [{ roles: ROLES.map(r => (r.id === 'bot' ? { ...r, permissions: '0' } : r)) }, 'novacek', /Spravovat role/],
    [{ seesMembers: false }, 'novacek', /Server Members Intent/],
  ]) {
    const guild = openGuild(options), { says, errors } = await guild.command('novacek', { role: picked });
    assert.equal(says, 'Role se nezměnila.');
    assert.match(errors[0], reason);
    assert.match(errors[0], /\/novacek/);
    assert.equal(guild.store.size, 0);
  }
});

/* ---------- zpráva o příchodu ---------- */

const HELLO = '<@&mega> Na server přišel někdo nový: <@2>';

test('když se někdo připojí, napíše to jednou do kanálu a označí jen vybranou roli', async () => {
  const guild = openGuild();
  const { says } = await guild.command('prichod', { kanal: 'oznameni', ping: 'mega' });
  assert.equal(says, 'Když se někdo připojí, do minuty to napíšu do <#oznameni> a označím <@&mega>.');
  assert.equal(guild.said('oznameni').length, 1); // zkouška, že tam bot smí psát
  assert.deepEqual(guild.messages[0].allowed_mentions, { parse: [] });
  guild.join('2', { at: guild.now + 1000 });
  guild.join('3', { at: guild.now + 1000, bot: true });
  for (let i = 0; i < 6; i += 1) await guild.tick();
  assert.deepEqual(guild.said('oznameni').slice(1), [HELLO]);
  assert.deepEqual(guild.messages[1].allowed_mentions, { parse: [], roles: ['mega'] });
  assert.deepEqual(guild.rolesOf('2'), []); // roli po připojení jsem nenastavil
});

test('zpráva o příchodu jde i bez pingu a prázdné /prichod ji vypne', async () => {
  const guild = openGuild();
  assert.equal((await guild.command('prichod', { kanal: 'oznameni' })).says, 'Když se někdo připojí, do minuty to napíšu do <#oznameni>.');
  guild.join('2', { at: guild.now + 1000 });
  await guild.tick();
  assert.deepEqual(guild.said('oznameni').slice(1), ['Na server přišel někdo nový: <@2>']);
  assert.match((await guild.command('prichod')).says, /nikam/);
  guild.join('3', { at: guild.now + 1000 });
  await guild.tick();
  assert.equal(guild.said('oznameni').length, 2);
  guild.now += 60 * MINUTE;
  await guild.command('prichod', { kanal: 'oznameni' }); // po zapnutí neohlásí ty, kdo přišli mezitím
  await guild.tick();
  assert.equal(guild.said('oznameni').length, 3);
  assert.match((await guild.command('prichod', { ping: 'mega' })).says, /kanál/);
});

test('zpráva a role na sobě nezávisí', async () => {
  const guild = openGuild();
  await guild.command('novacek', { role: 'novacek' });
  await guild.command('prichod', { kanal: 'oznameni', ping: 'mega' });
  guild.join('2', { at: guild.now + 1000 });
  guild.broken = guild.mute = () => Response.json({ message: 'Výpadek' }, { status: 500 });
  await guild.tick();
  guild.mute = null;
  for (let i = 0; i < 5; i += 1) await guild.tick(); // role pořád nejde
  assert.deepEqual([guild.said('oznameni').slice(1), guild.rolesOf('2')], [[HELLO], []]);
  guild.broken = null;
  guild.mute = () => Response.json({ message: 'Výpadek' }, { status: 500 });
  guild.join('3', { at: guild.now + 1000 });
  await guild.tick();
  assert.deepEqual([guild.rolesOf('2'), guild.rolesOf('3')], [['novacek'], ['novacek']]);
});

test('na potvrzení pravidel zpráva nečeká a neopakuje se, ani když je zápis v úložišti vidět pozdě', async () => {
  const guild = openGuild();
  await guild.command('novacek', { role: 'novacek' });
  await guild.command('prichod', { kanal: 'oznameni', ping: 'mega' });
  guild.join('2', { at: guild.now + 1000, pending: true });
  guild.join('3', { at: guild.now + 2000 });
  const before = new Map(guild.store);
  await guild.tick();
  guild.store.clear();
  for (const [key, value] of before) guild.store.set(key, value); // jiné místo na světě ještě vidí starý stav
  await guild.tick();
  guild.member('3').roles = []; // ručně v Discordu
  for (let i = 0; i < 5; i += 1) await guild.tick();
  assert.deepEqual(guild.said('oznameni').slice(1), [HELLO, HELLO.replace('2', '3')]);
  assert.deepEqual([guild.rolesOf('2'), guild.rolesOf('3')], [[], []]); // odebranou roli nevrací, ani když jiný člověk čeká
});

test('když bot do kanálu psát nesmí, řekne to hned a nic nenastaví', async () => {
  const guild = openGuild(), { says, errors } = await guild.command('prichod', { kanal: 'tajny', ping: 'mega' });
  assert.equal(says, 'Nenastavilo se to.');
  assert.match(errors[0], /\/prichod.*Zobrazit kanál.*Posílat zprávy/s);
  assert.equal(guild.store.size, 0);
});

test('když kanál přestane fungovat, ohlásí to u nováčka jednou', async () => {
  const guild = openGuild();
  await guild.command('prichod', { kanal: 'oznameni', ping: 'mega' });
  guild.join('2', { at: guild.now + 1000 });
  guild.mute = () => Response.json({ message: 'Unknown Channel', code: 10003 }, { status: 404 });
  const errors = [];
  for (let i = 0; i < 3; i += 1) errors.push(...(await guild.tick()).calls.filter(call => call.url.startsWith(CHYBY)).map(call => call.body.content));
  assert.equal(errors.length, 1);
  assert.match(errors[0], /\/prichod.*Unknown Channel/);
});

test('upozorní, když roli označit nesmí', async () => {
  const guild = openGuild();
  assert.match((await guild.command('prichod', { kanal: 'oznameni', ping: 'zak' })).says, /<#oznameni>.*<@&zak>.*nesmím.*@everyone/s);
  const strong = openGuild({ roles: ROLES.map(r => (r.id === 'bot' ? { ...r, permissions: String(SPRAVOVAT_ROLE | ZMINIT_VSECHNY) } : r)) });
  assert.doesNotMatch((await strong.command('prichod', { kanal: 'oznameni', ping: 'zak' })).says, /nesmím/);
});

/* na jedno spuštění je zdarma 50 dotazů, počítá se do nich i úložiště */
test('když přijde hodně lidí najednou, zvládne je po částech', async () => {
  const guild = openGuild();
  await guild.command('novacek', { role: 'novacek' });
  await guild.command('prichod', { kanal: 'oznameni', ping: 'mega' });
  const people = Array.from({ length: 40 }, (_, i) => String(100 + i));
  for (const id of people) guild.join(id, { at: guild.now + 1000, roles: ['barva'] });
  for (let i = 0; i < 3; i += 1) {
    const { asked } = guild;
    const { calls } = await guild.tick();
    assert.ok(calls.length + guild.asked - asked <= 50, `${calls.length} dotazů a ${guild.asked - asked} do úložiště`);
  }
  assert.ok(people.every(id => guild.rolesOf(id).includes('novacek')));
  assert.equal(new Set(guild.said('oznameni').slice(1)).size, 40);
  assert.equal(guild.said('oznameni').length, 41);
});

test('nastavení uložené před zavedením zprávy o příchodu platí dál', async () => {
  const guild = openGuild();
  for (const [key, value] of [['novacek', 'novacek'], ['od', String(guild.now)], ['role:novacek', '1']]) guild.store.set(key, value);
  guild.join('2', { at: guild.now + 1000 });
  await guild.tick();
  assert.deepEqual([guild.rolesOf('2'), guild.rolesOf('1')], [['novacek'], ['barva']]);
});

/* zdarma je denně 100 000 čtení, ale jen 1000 zápisů a 1000 výpisů úložiště; minut má den 1440 */
test('minuta, kdy se nikdo nepřipojil, stojí čtyři čtení, jeden dotaz na Discord a žádný zápis', async () => {
  const guild = openGuild();
  await guild.command('novacek', { role: 'novacek' });
  await guild.command('prichod', { kanal: 'oznameni', ping: 'mega' });
  guild.join('2', { at: guild.now + 1000, pending: true }); // ani když někdo dlouho nepotvrzuje pravidla
  await guild.tick();
  const { reads, writes } = guild;
  assert.equal((await guild.tick()).calls.length, 1);
  assert.deepEqual([guild.reads - reads, guild.writes - writes], [4, 0]);
});

test('každou minutu hlídá nováčky, kalendář přepisuje dál jednou za pět minut', async () => {
  const guild = openGuild();
  await guild.command('novacek', { role: 'novacek' });
  const minute = await guild.tick(), five = await guild.tick('*/5 * * * *');
  assert.ok(minute.calls.length > 0 && minute.calls.every(call => call.url.includes('/guilds/500/')));
  assert.ok(five.calls.length > 0 && five.calls.every(call => !call.url.includes('/guilds/')));
});
