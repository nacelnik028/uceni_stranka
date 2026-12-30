/* Seznam příkazů: podle něj je nasadit.mjs zapíše na Discord a /help je vypíše. Popisy jsou v texty/. */
import { t } from '../../texty/texty.mjs';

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
  { ...command('smaz', false), ...ownerOnly },
  { ...command('role'), ...ownerOnly, options: [option(6, 'clovek', 'help.role_clovek', true), option(8, 'nova', 'help.role_nova', true), option(8, 'stara', 'help.role_stara', false)] },
  { ...command('novacek'), ...ownerOnly, options: [option(8, 'role', 'help.novacek_role', false)] },
  { ...command('prichod'), ...ownerOnly, options: [{ ...option(7, 'kanal', 'help.prichod_kanal', false), channel_types: [0, 5] }, option(8, 'ping', 'help.prichod_ping', false)] }, // 0 a 5 = textový kanál a oznámení
  command('help'),
];

/* names = které příkazy ukázat, jinak všechny */
export const help = names => ({
  embeds: [{
    color: 0x5865f2,
    title: t('help.nadpis'),
    description: commands().filter(({ name }) => !names || names.includes(name)).map(({ name, description, options }) => `**/${name}** – ${description}${options.map(one => `\n> ${options.length > 1 ? `${one.name}: ` : ''}${one.description}`).join('')}`).join('\n\n'),
  }],
});
