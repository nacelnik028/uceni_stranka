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
