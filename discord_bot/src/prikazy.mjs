/* Seznam příkazů: podle něj je nasadit.mjs zapíše na Discord a /help je vypíše. Popisy jsou v texty/. */
import { t } from '../../texty/texty.mjs';
import { api } from './role.mjs';

/* jen na serveru a vidí ho jen správci; provede ho jen majitel (index.mjs) */
const ownerOnly = { integration_types: [0], contexts: [0], default_member_permissions: '0' };
const option = (type, name, text, required) => ({ type, name, description: t(text), required }); // 6 = člověk, 7 = kanál, 8 = role

const command = (name, required) => ({
  name, description: t(`help.${name}`), integration_types: [0, 1], contexts: [0, 1, 2], // pro všechny na serveru a pro toho, kdo si bota přidal k účtu
  options: required === undefined ? [] : [{ type: 3, name: 'co', description: t(`help.${name}_priklad`), required, max_length: 300 }],
});

export const commands = () => [
  command('zapis', true),
  command('pridej', true),
  command('kdy', false),
  command('zebricek'),
  { ...command('smaz', false), ...ownerOnly },
  { ...command('role'), ...ownerOnly, options: [option(6, 'clovek', 'help.role_clovek', true), option(8, 'nova', 'help.role_nova', true), option(8, 'stara', 'help.role_stara', false)] },
  { ...command('novacek'), ...ownerOnly, options: [option(8, 'role', 'help.novacek_role', false)] },
  { ...command('prichod'), ...ownerOnly, options: [{ ...option(7, 'kanal', 'help.prichod_kanal', false), channel_types: [0, 5] }, option(8, 'ping', 'help.prichod_ping', false), option(8, 'role', 'help.prichod_role', false)] }, // 0 a 5 = textový kanál a oznámení
  ...['kviz', 'serie', 'zebricek_kanal'].map(name => ({ ...command(name), ...ownerOnly, options: [{ ...option(7, 'kanal', `help.${name}_kanal`, false), channel_types: [0, 5] }] })),
  command('help'),
];

const CHANNEL = 3; // pravidlo pro kanál, ostatní jsou pro role a lidi
const THREADS = [10, 11, 12]; // vlákno se řídí kanálem, ve kterém je

/* Které příkazy jsou v kanálu povolené (na Discordu Nastavení serveru → Integrace). Přednost má nastavení příkazu
   před nastavením celého bota a kanál před „všemi kanály“; co nastavené není, jde všude. app = ID bota */
export async function allowedIn(env, app, { id, type, parent_id: parent }) {
  const [registered, rights] = await Promise.all([
    api(env, 'GET', `applications/${app}/commands`),
    api(env, 'GET', `applications/${app}/guilds/${env.GUILD_ID}/commands/permissions`),
  ]);
  const places = [THREADS.includes(type) ? parent : id, String(BigInt(env.GUILD_ID) - 1n)]; // ID serveru - 1 = všechny kanály
  const rule = owner => {
    const list = rights.find(one => one.id === owner)?.permissions ?? [];
    return places.map(place => list.find(one => one.type === CHANNEL && one.id === place)?.permission).find(one => one !== undefined);
  };
  return registered.filter(one => rule(one.id) ?? rule(app) ?? true).map(({ name }) => name);
}

/* names = co člověk smí, here = co jde v tomhle kanálu; bez nich všechno.
   Kde něco nejde, /help nevypisuje sám sebe, ať je vidět jen to, co se tam dá dělat. */
export function help(names, here) {
  const mine = commands().filter(({ name }) => !names || names.includes(name));
  const usable = mine.filter(({ name }) => !here || here.includes(name));
  const shown = usable.length === mine.length ? usable : usable.filter(({ name }) => name !== 'help');
  return {
    embeds: [{
      color: 0x5865f2,
      title: t('help.nadpis'),
      description: shown.map(({ name, description, options }) => `**/${name}** – ${description}${options.map(one => `\n> ${options.length > 1 ? `${one.name}: ` : ''}${one.description}`).join('')}`).join('\n\n') || t('help.nic'),
    }],
  };
}
