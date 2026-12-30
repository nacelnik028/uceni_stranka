/* Seznam příkazů: podle něj je nasadit.mjs zapíše na Discord a /help je vypíše. Popisy jsou v texty/. */
import { t } from '../../texty/texty.mjs';

const command = (name, required) => ({
  name, description: t(`help.${name}`), integration_types: [0, 1], contexts: [0, 1, 2], // pro všechny na serveru a pro toho, kdo si bota přidal k účtu
  options: required === undefined ? [] : [{ type: 3, name: 'co', description: t(`help.${name}_priklad`), required, max_length: 300 }],
});

export const commands = () => [
  command('zapis', true),
  command('pridej', true),
  command('kdy', false),
  {
    ...command('smaz', false),
    // jen na serveru a vidí ho jen správci; provede ho jen majitel (index.mjs)
    integration_types: [0], contexts: [0], default_member_permissions: '0',
  },
  command('help'),
];

/* names = které příkazy ukázat, jinak všechny */
export const help = names => ({
  embeds: [{
    color: 0x5865f2,
    title: t('help.nadpis'),
    description: commands().filter(({ name }) => !names || names.includes(name)).map(({ name, description, options: [option] }) => `**/${name}** – ${description}${option ? `\n> ${option.description}` : ''}`).join('\n\n'),
  }],
});
