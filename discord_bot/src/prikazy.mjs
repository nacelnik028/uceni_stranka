/* Seznam příkazů: podle něj je nasadit.mjs zapíše na Discord a /help je vypíše. */
const command = (name, description, example, required) => ({
  name, description, integration_types: [1], contexts: [0, 1, 2], // jen pro toho, kdo si bota přidal k účtu
  options: example ? [{ type: 3, name: 'co', description: `třeba: ${example}`, required, max_length: 300 }] : [],
});

export const COMMANDS = [
  command('zapis', 'Pošle odkaz na zápis z Notionu', 'PSI porty (jen předmět = celá jeho stránka)', true),
  command('pridej', 'Přidá test nebo úkol do Notionu', 'další hodinu PSI píšu test z DHCP', true),
  command('kdy', 'Řekne, kdy a na co píšeme', 'píšeme ze PSI (prázdné = všechno, co tě čeká)', false),
  {
    ...command('smaz', 'Smaže test nebo úkol z Notionu', 'test z MAT (prázdné = vybereš ze všeho)', false),
    // jen na serveru; kdo ho uvidí, určuje majitel v Nastavení serveru → Integrace, do té doby jen správci
    integration_types: [0], contexts: [0], default_member_permissions: '0',
  },
  command('help', 'Vypíše, co bot umí'),
];

export const help = () => ({
  embeds: [{
    color: 0x5865f2,
    title: 'Co umím',
    description: COMMANDS.map(({ name, description, options: [option] }) => `**/${name}** – ${description}${option ? `\n> ${option.description}` : ''}`).join('\n\n'),
  }],
});
