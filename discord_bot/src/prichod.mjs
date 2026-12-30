/* Když se někdo připojí: dá mu roli (/novacek) a napíše to do kanálu (/prichod). Obojí běží zvlášť, ať chyba
   v jednom nezastaví druhé. O připojení se bot jinak nedozví, neběží pořád, proto se každou minutu dívá na členy.
   V úložišti env.ROLE: „novacek“ = „role čas“ a „prichod“ = „kanál čas ping role název role“
   (role na tlačítko, může chybět i ping), čas = od kdy to platí.
   „od“ a „od_zprava“ = „čas člověk člověk…“: vyřízení jsou všichni, kdo přišli do té doby, a k nim tihle. */
import { api, botRights, discord, fromBot, giveRole } from './role.mjs';
import { arrived, channelTest } from './zpravy.mjs';

const PAGE = 1000;
const LIMIT = 15; // lidí na jedno spuštění: role i zpráva se musí vejít do 50 dotazů, co jsou zdarma
const UNKNOWN_MEMBER = 10007; // mezitím odešel
const ADMIN = 1n << 3n, MENTION_ALL = 1n << 17n;

async function allMembers(env) {
  const members = [];
  for (let after = '0'; ;) {
    const page = await discord(env, 'GET', `members?limit=${PAGE}&after=${after}`);
    members.push(...page);
    if (page.length < PAGE) return members;
    after = page.at(-1).user.id;
  }
}

/* Na každého, kdo od minula přišel, zavolá act a zapamatuje si, kdo je hotový. patient = počkat, až potvrdí pravidla serveru. */
async function eachNewcomer(env, { key, saved, from, members, patient, act }) {
  const [time = '0', ...done] = (saved ?? '').split(' ').filter(Boolean);
  const since = Math.max(Number(from ?? 0), Number(time));
  if (!since) return; // zápis v úložišti ještě není vidět; jinak by byl nováček každý
  const recent = members.filter(({ joined }) => joined > since);
  let failure;
  for (const member of recent.filter(({ user, pending }) => !done.includes(user.id) && !(patient && pending)).slice(0, LIMIT)) {
    try { await act(member); } catch (error) { failure = error; break; }
    done.push(member.user.id);
  }
  const first = recent.find(({ user }) => !done.includes(user.id)); // na koho se ještě čeká
  const until = first ? first.joined - 1 : recent.at(-1)?.joined ?? time;
  const state = [until, ...recent.filter(({ user, joined }) => joined > until && done.includes(user.id)).map(({ user }) => user.id)].join(' ');
  if (state !== (saved ?? '0')) await env.ROLE.put(key, state);
  if (failure) throw failure;
}

const say = (env, channel, message) => api(env, 'POST', `channels/${channel}/messages`, message);

/* report = ohlášení do kanálu pro chyby */
export async function greetNewcomers(env, report) {
  /* co se nepovede, zkusí se za minutu znovu */
  async function attempt(name, job) {
    try { await job(); } catch (error) { console.error(`${name}: ${error.message}`); }
  }
  await attempt('Příchody', async () => {
    const saved = await env.ROLE.get(['novacek', 'od', 'prichod', 'od_zprava']);
    const [role, roleFrom] = (saved.get('novacek') ?? '').split(' ');
    const [channel, channelFrom, ping, offered, ...name] = (saved.get('prichod') ?? '').split(' ');
    if (!role && !channel) return;
    const members = (await allMembers(env)).filter(({ user }) => !user.bot)
      .map(member => ({ ...member, joined: Date.parse(member.joined_at) })).sort((a, b) => a.joined - b.joined);

    if (role) await attempt('Role po připojení', () => eachNewcomer(env, {
      key: 'od', saved: saved.get('od'), from: roleFrom, members, patient: true,
      async act({ user, roles }) {
        if ((await fromBot(env, roles)).length) return; // už má jinou z /role
        await giveRole(env, user.id, role).catch(error => { if (error.code !== UNKNOWN_MEMBER) throw error; });
      },
    }));

    if (channel) await attempt('Zpráva o příchodu', () => eachNewcomer(env, {
      key: 'od_zprava', saved: saved.get('od_zprava'), from: channelFrom, members,
      async act({ user }) {
        try {
          // stejnou značku Discord během pár minut nepošle podruhé, kdyby zápis v úložišti nebyl hned vidět
          await say(env, channel, { ...arrived(user.id, { ping, role: offered, name: name.join(' ') }), nonce: user.id, enforce_nonce: true });
        } catch (error) {
          if (!(error.status >= 400 && error.status < 500) || error.status === 429) throw error;
          await report(env, 'prichod', error, 'prichod.bez_prava'); // samo se to nespraví, tak to neopakovat
        }
      },
    }));
  });
}

/* Smí bot tuhle roli označit, aby jí to opravdu cinklo? */
export const canPing = async (env, role, bot) => role.mentionable || ((await botRights(env, bot)).permissions & (ADMIN | MENTION_ALL)) !== 0n;

/* Nastaví zprávu o příchodu, bez kanálu ji vypne. Nejdřív do kanálu napíše, ať se hned ukáže, že tam smí. */
export async function setArrivals(env, channel, ping = '', role) {
  if (!channel) return env.ROLE.delete('prichod');
  await say(env, channel, channelTest());
  return env.ROLE.put('prichod', `${channel} ${Date.now()} ${ping} ${role ? `${role.id} ${role.name}` : ''}`.trimEnd());
}

/* Role člověka, nebo nic, když už na serveru není */
export async function memberRoles(env, id) {
  try {
    return (await discord(env, 'GET', `members/${id}`)).roles;
  } catch (error) {
    if (error.code === UNKNOWN_MEMBER) return undefined;
    throw error;
  }
}
