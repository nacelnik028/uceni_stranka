/* Role na serveru: jednu dostane každý, kdo se připojí, a /role ji vymění za jinou.
   V úložišti env.ROLE (Cloudflare KV): „novacek“ = role po připojení, „od“ = kdo přišel do té doby, je vyřízený,
   „role:ID“ = roli někdy dal bot, takže ji při výměně zase odebere. */

const bit = n => 1n << BigInt(n);
const ADMIN = bit(3), MANAGE_ROLES = bit(28);
/* vyhazovat, banovat, správce, kanály, server, mazat zprávy, role, webhooky, umlčovat */
const POWERFUL = [1, 2, 3, 4, 5, 13, 28, 29, 40].map(bit).reduce((all, one) => all | one);
const PAGE = 1000;
const UNKNOWN_MEMBER = 10007; // mezitím odešel

async function discord(env, method, route) {
  const response = await fetch(`https://discord.com/api/v10/guilds/${env.GUILD_ID}/${route}`, { method, headers: { Authorization: `Bot ${env.DISCORD_TOKEN}` } });
  if (response.ok) return response.status === 204 ? undefined : response.json();
  const { message = '', code } = await response.json().catch(() => ({}));
  throw Object.assign(new Error(`Discord odpověděl ${response.status}: ${message}`), { status: response.status, code });
}
const give = (env, member, role) => discord(env, 'PUT', `members/${member}/roles/${role}`);

/* Které z rolí už někdy dal bot. Čte jen je: výpisů celého úložiště je zdarma málo. */
async function fromBot(env, roles) {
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
  await give(env, id, added);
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

/* Ověří předem, že bot tuhle roli nováčkům opravdu dá. Až se někdo připojí, chyba by se nikomu neukázala. */
export async function checkNewcomer(env, role, bot) {
  const [roles, { roles: owned }] = await Promise.all([discord(env, 'GET', 'roles'), discord(env, 'GET', `members/${bot}`)]);
  const mine = roles.filter(({ id }) => id === env.GUILD_ID || owned.includes(id));
  const allowed = mine.reduce((all, { permissions }) => all | BigInt(permissions), 0n) & (ADMIN | MANAGE_ROLES);
  if (!allowed || Math.max(...mine.map(({ position }) => position)) <= role.position) throw noRight('role.bez_prava');
  await discord(env, 'GET', 'members?limit=1').catch(error => { throw error.status === 403 ? noRight('role.bez_clenu') : error; });
}

/* Nastaví roli po připojení, bez role ji vypne. Platí pro ty, kdo se připojí od teď. */
export async function setNewcomer(env, role) {
  if (!role) return env.ROLE.delete('novacek');
  await env.ROLE.put('od', String(Date.now()));
  await remember(env, role);
  return env.ROLE.put('novacek', role);
}

async function allMembers(env) {
  const members = [];
  for (let after = '0'; ;) {
    const page = await discord(env, 'GET', `members?limit=${PAGE}&after=${after}`);
    members.push(...page);
    if (page.length < PAGE) return members;
    after = page.at(-1).user.id;
  }
}

/* Každou minutu: o připojení se bot jinak nedozví, neběží pořád. */
export async function greetNewcomers(env) {
  try {
    const role = await env.ROLE.get('novacek');
    if (!role) return;
    const since = Number(await env.ROLE.get('od'));
    const fresh = (await allMembers(env)).map(member => ({ ...member, joined: Date.parse(member.joined_at) }))
      .filter(({ user, joined }) => !user.bot && joined > since).sort((a, b) => a.joined - b.joined);
    const known = await fromBot(env, [...new Set(fresh.flatMap(({ roles }) => roles))]);
    let done = since, waiting = false, failure;
    for (const { user, roles, pending, joined } of fresh) {
      if (pending) { waiting = true; continue; } // nejdřív musí potvrdit pravidla serveru, „od“ na něj počká
      try {
        if (!roles.some(one => known.includes(one))) await give(env, user.id, role); // jinak už má jinou z /role
      } catch (error) {
        if (error.code !== UNKNOWN_MEMBER) { failure = error; break; }
      }
      if (!waiting) done = joined;
    }
    if (done > since) await env.ROLE.put('od', String(done));
    if (failure) throw failure;
  } catch (error) {
    console.error(`Role po připojení: ${error.message}`); // za minutu se to zkusí znovu
  }
}
