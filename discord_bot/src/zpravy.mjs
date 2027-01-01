/* Podoba zpráv, kterými bot odpovídá na příkazy. Znění textů je v texty/. */
import { t } from '../../texty/texty.mjs';
import { describeDate } from './cas.mjs';
import { button, cancel, menu, row } from './nahled.mjs';
import { clip, escape, plain } from './text.mjs';

const quote = text => `> ${text}\n`; // první řádek nese větu, při dalším kliknutí se z něj čte
const retry = (id, style) => row(button(t('spolecne.znovu'), id, style), cancel());

export const notionDown = () => ({ content: t('spolecne.notion_nejde') });
/* Do kanálu pro chyby. bezPrava = text pro případ, že integrace v Notionu nemá na tuhle akci právo. */
export const commandFailed = (prikaz, error, bezPrava) => ({
  content: clip(t('chyby.prikaz', { prikaz, duvod: error.status === 403 && bezPrava ? t(bezPrava) : error.message }), 2000),
  allowed_mentions: { parse: [] },
});
export const ownerOnly = () => ({ content: t('spolecne.jen_majitel') });
export const serverOnly = () => ({ content: t('spolecne.jen_server') });
export const notYours = () => ({ content: t('spolecne.cizi_tlacitko') });
export const tooMany = () => ({ content: t('spolecne.moc_prikazu') });
export const canceled = () => ({ content: t('spolecne.zruseno'), embeds: [], components: [] });

/* ---------- /zapis ---------- */

export const MAX_NOTES = 5;
export const askForNote = () => ({ content: t('zapis.prazdny') });

/* found = [{ title, url, path }], o jeden víc než MAX_NOTES znamená, že jsou i další */
export function noteLinks({ subject, missing, found }) {
  if (missing) return { content: t('zapis.bez_predmetu', { predmet: subject }) };
  if (!found.length) return { content: subject ? t('zapis.nic_z_predmetu', { predmet: subject }) : t('zapis.nic') };
  const lines = found.slice(0, MAX_NOTES).map(({ title, url, path }) => `[${escape(clip(title, 100))}](<${url}>)${path.length ? ` – ${escape(clip(path.join(' › '), 120))}` : ''}`);
  if (found.length > MAX_NOTES) lines.push(t('zapis.vic'));
  return { content: clip(lines.join('\n'), 2000) };
}

/* ---------- /pridej ---------- */

export const saving = text => ({ content: quote(text) + t('pridej.ukladam'), components: [] });

export const askSimilar = (text, title, state) => ({
  content: quote(text) + t('pridej.podobne', { nazev: escape(title) }),
  components: [row(button(t('pridej.ulozit_i_tak'), `i|${state}`, 3), cancel())],
});

/* pages = [{ title, url }] */
export const savedMessage = (text, isNew, pages) => ({
  content: quote(text) + t(isNew ? 'pridej.ulozeno' : 'pridej.uz_je'),
  embeds: pages.map(({ title, url }) => ({ title: clip(title, 200), url })),
  components: [],
});

export const saveFailed = (text, action) => ({ content: quote(text) + t('pridej.selhalo'), components: [retry(action, 1)] });

/* ---------- /kdy ---------- */

/* question = { tags, subject, today } */
export function nothing({ tags, subject }) {
  const co = t(tags.length === 1 ? 'kdy.co_test' : tags.length === 2 ? 'kdy.co_ukol' : 'kdy.co_vse');
  return { content: subject ? t('kdy.nic_z_predmetu', { predmet: subject.predmet, co }) : t('kdy.nic', { co }) };
}

export function upcomingMessage(items, question) {
  if (!items.length) return nothing(question);
  const content = items.map(({ title, url, start, test, topic }) => {
    const { when, left } = describeDate(start, question.today);
    const tema = escape(clip(topic, 150));
    const note = topic ? (plain(title).includes(plain(topic)) ? '' : test ? t('kdy.tema', { tema }) : tema)
      : test && !/ [–-] /.test(title) ? t('kdy.bez_tematu') : '';
    return `**${when}** (${left}) – [${escape(title)}](<${url}>)${note && `\n> ${note}`}`;
  }).join('\n');
  return { content: clip(content, 2000) };
}

/* ---------- /smaz ---------- */

export const confirmRemoval = (id, title, when) => ({
  content: t('smaz.otazka', { nazev: escape(title), kdy: when }), components: [row(button(t('smaz.smazat'), `s|${id}`, 4), cancel())],
});

/* items = [{ value, label, description }] */
export function offerMessage(items, question) {
  if (!items.length) return nothing(question);
  if (items.length === 1) return confirmRemoval(items[0].value, items[0].label, items[0].description);
  return { content: t('smaz.co'), components: [menu('v', t('smaz.nabidka'), items), row(cancel())] };
}

export const removing = () => ({ content: t('smaz.mazu'), components: [] });
export const removed = title => ({ content: t('smaz.smazano', { nazev: escape(title) }), components: [] });
export const removeFailed = id => ({ content: t('smaz.selhalo'), components: [retry(`s|${id}`, 4)] });

/* ---------- /role a /novacek ---------- */

const person = id => `<@${id}>`;
const names = roles => roles.map(id => `<@&${id}>`).join(', ');
const place = id => `<#${id}>`;

/* { removed, kept } ze swapRole */
export const roleChanged = (id, role, { removed, kept }) => ({
  content: clip([
    t('role.zmeneno', { clovek: person(id), nova: names([role]) }),
    ...(removed.length ? [t('role.odebrano', { stare: names(removed) })] : []),
    ...(kept.length ? [t('role.zustala', { stare: names(kept) })] : []),
  ].join(' '), 2000),
});
export const roleFailed = () => ({ content: t('role.selhalo') });
export const notHere = id => ({ content: t('role.neni_tu', { clovek: person(id) }) });
export const roleRefused = key => ({ content: t(key) });
export const newcomerSet = role => ({ content: role ? t('novacek.nastaveno', { role: names([role]) }) : t('novacek.vypnuto') });

/* ---------- /prichod ---------- */

/* Označí jen roli ping, nováčkovi samotnému to necinkne. role a name = co mu dá tlačítko; smí na něj jen majitel (index.mjs). */
export const arrived = (id, { ping, role, name }) => ({
  content: clip(t('prichod.zprava', { ping: ping ? names([ping]) : '', clovek: person(id) }).trim(), 2000),
  allowed_mentions: { parse: [], roles: ping ? [ping] : [] },
  components: role ? [row(button(clip(t('prichod.dat_roli', { role: name }), 80), `r|${id}|${role}`, 3))] : [],
});
/* Zpráva o příchodu po kliknutí: přibude, jak to dopadlo, a tlačítko zmizí. */
export const arrivalDone = (content, result) => ({ content: clip(`${content}\n${result.content}`, 2000), components: [] });
export const channelTest = () => ({ content: t('prichod.zkouska'), allowed_mentions: { parse: [] } });
/* loud = jestli bot roli ping smí označit, role = co dá tlačítko */
export function arrivalsSet(channel, { ping, loud, role } = {}) {
  if (!channel) return { content: t('prichod.vypnuto') };
  const set = ping ? t(loud ? 'prichod.nastaveno_ping' : 'prichod.bez_pingu', { kanal: place(channel), role: names([ping]) }) : t('prichod.nastaveno', { kanal: place(channel) });
  return { content: clip(role ? `${set} ${t('prichod.tlacitko', { role: names([role]) })}` : set, 2000) };
}
export const arrivalsFailed = () => ({ content: t('prichod.selhalo') });
export const arrivalsNeedChannel = () => ({ content: t('prichod.bez_kanalu') });

/* ---------- /kviz, /zebricek, /serie a /zebricek_kanal ---------- */

const WEB = 'https://nacelnik028.github.io/uceni_stranka/';
const MAX_ROWS = 10;
const letter = i => 'ABCDE'[i];
/* Text otázky z webu: `kód` zůstane kódem, ostatní znaky nemají nic formátovat. */
const rich = text => text.split(/(`[^`\n]+`)/).map((part, i) => (i % 2 ? part : escape(part))).join('');

export const quizIntro = hodina => ({ content: t('kviz.uvod', { hodina: `${hodina}:00` }), allowed_mentions: { parse: [] } });
/* Otázka je prostý text, na kartu (embed) by bot v kanálu potřeboval další právo. n = kolikátá je, podle toho se pozná stará. */
export const quizQuestion = (n, { subject, scenario, text, choices }) => ({
  content: [
    t('kviz.nadpis', { predmet: subject }), ...(scenario ? [rich(scenario)] : []), `**${rich(text)}**`, '',
    ...choices.map((choice, i) => `**${letter(i)})** ${rich(choice)}`),
  ].join('\n'),
  flags: 1 << 2, // odkaz v otázce neukáže náhled stránky
  allowed_mentions: { parse: [] },
  components: [
    row(...choices.map((_, i) => button(letter(i), `k|${n}|${i}`, 1))),
    row(button(t('kviz.zebricek'), 'b', 2), { type: 2, style: 5, label: t('kviz.web'), url: WEB }),
  ],
});
/* Vidí ho jen ten, kdo klikl. */
export function quizResult({ late, repeated, correct, question, streak, right, total }) {
  if (late) return { content: t('kviz.skoncila') };
  return {
    content: [
      ...(repeated ? [t('kviz.uz_mas')] : []),
      correct ? t('kviz.spravne') : t('kviz.spatne', { odpoved: `**${letter(question.right)})** ${rich(question.choices[question.right])}` }),
      rich(question.why), '', t('kviz.stav', { serie: streak, spravne: right, celkem: total }),
    ].join('\n'),
  };
}
/* players od nejlepšího; me = kdo se ptá, ten se ukáže, i když mezi nejlepšími není */
function boardRows(players, me) {
  const rows = players.map(({ id, name, right, total, streak }, i) => ({
    id, text: [t('zebricek.radek', { misto: ['🥇', '🥈', '🥉'][i] ?? `${i + 1}\\.`, jmeno: escape(name), spravne: right, celkem: total }), ...(streak ? [t('zebricek.serie', { serie: streak })] : [])].join(' · '),
  }));
  return rows.filter(({ id }, i) => i < MAX_ROWS || id === me).map(({ text }) => text).join('\n') || t('zebricek.prazdny');
}
export const quizBoard = (players, me) => ({ embeds: [{ color: 0xfee75c, title: t('zebricek.nadpis'), description: boardRows(players, me) }] });
/* Do kanálu jde jako prostý text, ze stejného důvodu jako otázka. */
export const boardPost = players => ({ content: clip(`## ${t('zebricek.nadpis')}\n${boardRows(players)}`, 2000), allowed_mentions: { parse: [] } });
export const boardsSet = (channel, hodina) => ({ content: channel ? t('zebricek.nastaveno', { kanal: place(channel), hodina: `${hodina}:00` }) : t('zebricek.vypnuto') });

/* „5, 10, 15“ */
const steps = step => [1, 2, 3].map(i => i * step).join(', ');
export const streaksIntro = step => ({ content: t('serie.uvod', { serie: steps(step) }), allowed_mentions: { parse: [] } });
export const streakReached = (id, serie) => ({ content: t('serie.zprava', { clovek: person(id), serie }), allowed_mentions: { parse: [] } });
export const streaksSet = (channel, step) => ({ content: channel ? t('serie.nastaveno', { kanal: place(channel), serie: steps(step) }) : t('serie.vypnuto') });
export const quizSet = (channel, hodina) => ({ content: channel ? t('kviz.nastaveno', { kanal: place(channel), hodina: `${hodina}:00` }) : t('kviz.vypnuto') });
export const quizNotSet = () => ({ content: t('kviz.nenastaveno') });
export const quizDown = () => ({ content: t('kviz.selhalo') });
