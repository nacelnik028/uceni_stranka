/* Role na serveru: nastavení role pro nováčky (dává ji prichod.mjs) a /role, které ji vymění za jinou.
   V úložišti env.ROLE (Cloudflare KV): „role:ID“ = roli někdy dal bot, takže ji při výměně zase odebere. */

const bit = n => 1n << BigInt(n);
const ADMIN = bit(3), MANAGE_ROLES = bit(28);
/* vyhazovat, banovat, správce, kanály, server, mazat zprávy, role, webhooky, umlčovat */
const POWERFUL = [1, 2, 3, 4, 5, 13, 28, 29, 40].map(bit).reduce((all, one) => all | one);

export async function api(env, method, route, body) {
  const response = await fetch(`https://discord.com/api/v10/${route}`, {
    method, headers: { Authorization: `Bot ${env.DISCORD_TOKEN}`, ...(body && { 'Content-Type': 'application/json' }) }, body: body && JSON.stringify(body),
  });
  if (response.ok) return response.status === 204 ? undefined : response.json();
  const { message = '', code } = await response.json().catch(() => ({}));
  throw Object.assign(new Error(`Discord odpověděl ${response.status}: ${message}`), { status: response.status, code });
}
/* Chyba, která se sama nespraví: chybí právo nebo kanál. Opakovat ji nemá smysl. */
export const lasting = ({ status }) => status >= 400 && status < 500 && status !== 429;
export const discord = (env, method, route) => api(env, method, `guilds/${env.GUILD_ID}/${route}`);
export const giveRole = (env, member, role) => discord(env, 'PUT', `members/${member}/roles/${role}`);

/* Které z rolí už někdy dal bot. Čte jen je: výpisů celého úložiště je zdarma málo. */
export async function fromBot(env, roles) {
  if (!roles.length) return [];
  const known = await env.ROLE.get(roles.map(role => `role:${role}`));
  return roles.filter(role => known.get(`role:${role}`));
}
const remember = (env, role) => env.ROLE.put(`role:${role}`, '1');

/* @everyone a role, které patří botům nebo Discordu, rozdávat nejde. */
export const assignable = (env, { id, managed }) => !managed && id !== env.GUILD_ID;

/* Dá roli added a odebere ty dřívější od bota, případně i extra. Starou bere až nakonec, ať člověk nezůstane bez role.
   Vrátí { removed, kept, error }: kept = co se odebrat nepovedlo a proč. */
export async function swapRole(env, { id, roles }, added, extra) {
  const known = await fromBot(env, [...new Set([...roles, added])]);
  await giveRole(env, id, added);
  if (!known.includes(added)) await remember(env, added);
  const result = { removed: [], kept: [] };
  for (const role of roles.filter(one => one !== added && (one === extra || known.includes(one)))) {
    try {
      await discord(env, 'DELETE', `members/${id}/roles/${role}`);
      result.removed.push(role);
    } catch (error) {
      result.kept.push(role);
      result.error = error;
    }
  }
  return result;
}

export const powerful = ({ permissions }) => (BigInt(permissions) & POWERFUL) !== 0n;

/* text = klíč rady, co nastavit */
const noRight = text => Object.assign(new Error('Bot nemá právo.'), { status: 403, text });

/* Co bot na serveru smí a jak vysoko je jeho nejvyšší role */
export async function botRights(env, bot) {
  const [roles, { roles: owned }] = await Promise.all([discord(env, 'GET', 'roles'), discord(env, 'GET', `members/${bot}`)]);
  const mine = roles.filter(({ id }) => id === env.GUILD_ID || owned.includes(id));
  return { permissions: mine.reduce((all, { permissions }) => all | BigInt(permissions), 0n), position: Math.max(...mine.map(({ position }) => position)) };
}

/* Ověří předem, že bot tuhle roli nováčkům opravdu dá. Až se někdo připojí, chyba by se nikomu neukázala. */
export async function checkNewcomer(env, role, bot) {
  const { permissions, position } = await botRights(env, bot);
  if (!(permissions & (ADMIN | MANAGE_ROLES)) || position <= role.position) throw noRight('role.bez_prava');
  await discord(env, 'GET', 'members?limit=1').catch(error => { throw error.status === 403 ? noRight('role.bez_clenu') : error; });
}

/* Nastaví roli po připojení, bez role ji vypne. Platí pro ty, kdo se připojí od teď. */
export async function setNewcomer(env, role) {
  if (!role) return env.ROLE.delete('novacek');
  await remember(env, role);
  return env.ROLE.put('novacek', `${role} ${Date.now()}`);
}
