/* Databáze „Testy & úkoly“ a „Zápisy 2.D“, stejný zápis jako v aplikaci skolni_pomocnik. */
import { wallTime } from './cas.mjs';
import { bestMatches } from './hledani.mjs';

const TESTS = '27dbceb1-e413-8051-83ab-000bcbd409cc';
const SUBJECTS = '692bceb1-e413-838f-9884-0786552534d0';

export const titleOf = page => Object.values(page.properties ?? {}).find(p => p.type === 'title')?.title.map(t => t.plain_text).join('').trim() ?? '';
const MAX_LOOKUPS = 30; // Cloudflare zdarma dovolí 50 dotazů na jednu zprávu
const day = (iso, plus) => new Date(Date.parse(`${iso}T00:00:00Z`) + plus * 86400000).toISOString().slice(0, 10);

/* Téma testu z bloků stránky: řádek „Téma: …“, jinak první řádek textu. Odkaz nebo rámeček nahoře téma není.
   namedOnly = jen řádek „Téma: …“, nic jiného ze stránky. */
function topicOf(blocks, namedOnly) {
  const texts = blocks.map(({ type, [type]: { rich_text: parts = [] } = {} }) => ({
    text: parts.map(part => part.plain_text).join('').trim(),
    other: type === 'callout' || parts.some(part => part.type === 'mention'),
  })).filter(({ text }) => text);
  const named = texts.map(({ text }) => text.match(/^téma:[^\S\n]*(\S.*)/im)?.[1]).find(Boolean);
  return (named ?? (namedOnly || texts[0]?.other ? '' : texts[0]?.text.split('\n')[0]) ?? '').trim();
}

export function openNotion(token) {
  async function call(method, path, body) {
    const response = await fetch(`https://api.notion.com/v1/${path}`, {
      method,
      headers: { Authorization: `Bearer ${token}`, 'Notion-Version': '2025-09-03', 'Content-Type': 'application/json' },
      body: body && JSON.stringify(body),
    });
    if (response.ok) return response.json();
    throw Object.assign(new Error(`Notion vrátil chybu ${response.status}.`), { status: response.status });
  }
  const query = async (source, body) => (await call('POST', `data_sources/${source}/query`, body)).results;

  const subjectRows = () => query(SUBJECTS, { page_size: 100 });
  /* název stránky předmětu → id */
  const subjectPages = async () => new Map((await subjectRows()).map(page => [titleOf(page), page.id]));
  const pageOf = (pages, item) => pages.get(item.strankaPredmetu) ?? pages.get(item.predmet);

  function sameDay({ termin, stitek }) {
    return query(TESTS, { page_size: 50, filter: { and: [
      { property: 'Date', date: { on_or_after: termin.datum } },
      { property: 'Date', date: { before: day(termin.datum, 1) } },
      { property: 'Tags', multi_select: { contains: stitek } },
    ] } });
  }

  const create = (item, subjectPage) => call('POST', 'pages', {
    parent: { type: 'data_source_id', data_source_id: TESTS },
    properties: {
      Name: { title: [{ text: { content: item.nazev.slice(0, 200) } }] },
      Date: { date: item.termin.od ? { start: item.termin.od, end: item.termin.do } : { start: item.termin.datum } },
      Tags: { multi_select: [{ name: item.stitek }] },
      Hotovo: { checkbox: false },
      ...(subjectPage && { Předmět: { relation: [{ id: subjectPage }] } }),
    },
    ...(item.tema && { children: [{ object: 'block', type: 'paragraph', paragraph: { rich_text: [{ text: { content: `Téma: ${item.tema}` } }] } }] }),
  });

  const toItem = page => ({
    id: page.id,
    title: titleOf(page),
    url: page.url,
    start: page.properties.Date.date.start,
    test: page.properties.Tags.multi_select.some(tag => tag.name === 'Test'),
    subjectPageIds: (page.properties['Předmět']?.relation ?? []).map(relation => relation.id),
  });

  /* Nejbližší neodškrtnuté položky; subject = { predmet, strankaPredmetu }, nebo nic = všechny. */
  async function find({ today, tags, subject, limit }) {
    const names = subject && [...new Set([subject.predmet, subject.strankaPredmetu])].filter(Boolean);
    const subjectPage = subject && pageOf(await subjectPages(), subject);
    const found = await query(TESTS, {
      page_size: limit,
      sorts: [{ property: 'Date', direction: 'ascending' }],
      filter: { and: [
        { property: 'Hotovo', checkbox: { equals: false } },
        { property: 'Date', date: { on_or_after: today } },
        { or: tags.map(tag => ({ property: 'Tags', multi_select: { contains: tag } })) },
        ...(subject ? [{ or: [
          ...names.map(name => ({ property: 'Name', title: { contains: name } })),
          ...(subjectPage ? [{ property: 'Předmět', relation: { contains: subjectPage } }] : []),
        ] }] : []),
      ] },
    });
    return found.map(toItem);
  }

  /* Všechny stránky, které integrace vidí, od naposledy upravených. */
  async function allPages() {
    const pages = [];
    let cursor;
    for (let request = 0; request < 10; request += 1) {
      const part = await call('POST', 'search?filter_properties=title', {
        page_size: 100, filter: { property: 'object', value: 'page' }, sort: { timestamp: 'last_edited_time', direction: 'descending' },
        ...(cursor && { start_cursor: cursor }),
      });
      pages.push(...part.results);
      if (!part.has_more) break;
      cursor = part.next_cursor;
    }
    return pages;
  }

  /* Zápisy, kterým nejlíp sedí hledaná slova: { found: [{ title, url, path }] }, path = předmět a nadřazené zápisy.
     Bez slov vrátí stránku předmětu. choose = výběr ze všech zápisů přes Gemini; když selže nebo nic nevybere,
     rozhodnou názvy. missing = předmět v zápisech není. */
  async function notes({ subject, words, limit, choose }) {
    const [rows, pages] = await Promise.all([subjectRows(), words.length ? allPages() : []]);
    const roots = new Map(rows.map(page => [page.id, page]));
    const rootId = subject && pageOf(new Map(rows.map(page => [titleOf(page), page.id])), subject);
    if (subject && !rootId) return { missing: true, found: [] };
    if (!words.length) return { found: [{ title: titleOf(roots.get(rootId)), url: roots.get(rootId).url, path: [] }] };

    const known = new Map(pages.map(page => [page.id, page]));
    let lookups = 0;
    /* předmět a zápisy nad stránkou, nebo null, když nepatří do Zápisů 2.D */
    async function pathOf(page) {
      const path = [];
      for (let current = page; !roots.has(current.id);) {
        const { type } = current.parent ?? {}, id = current.parent?.[type];
        if (type !== 'page_id' && type !== 'block_id') return null;
        if (!roots.has(id) && !known.has(id)) {
          if (lookups === MAX_LOOKUPS) return null;
          lookups += 1;
          known.set(id, { id, ...await call('GET', `${type === 'page_id' ? 'pages' : 'blocks'}/${id}`) });
        }
        current = roots.get(id) ?? known.get(id);
        if (type === 'page_id') path.unshift(current);
      }
      return path;
    }

    /* zápis i s cestou, nebo null, když do hledání nepatří */
    async function describe(page) {
      const path = await pathOf(page);
      if (!path || (rootId && (path[0] ?? page).id !== rootId)) return null;
      return { title: titleOf(page), url: page.url, path: path.map(titleOf) };
    }

    const matches = bestMatches(pages.map(page => ({ page, title: titleOf(page) })), words);
    const found = [];
    let hits;
    for (const match of matches) {
      if (found.length === limit || match.hits < hits) break;
      const note = await describe(match.page);
      if (!note) continue;
      hits = match.hits;
      found.push(note);
    }
    if (!choose) return { found };

    const all = [];
    for (const page of new Set([...matches.map(match => match.page), ...pages])) {
      const note = roots.has(page.id) ? null : await describe(page);
      if (note) all.push(note);
    }
    try {
      const chosen = all.length ? await choose(all) : [];
      if (chosen.length) return { found: chosen };
    } catch (error) {
      console.error(`/zapis: vybírám podle názvů, ${error.message}`);
    }
    return { found };
  }

  return {
    notes,

    /* Vrátí { saved, existing } (stránky z Notionu), nebo { similar } a neuloží nic. */
    async save(items, force) {
      const [pages, ...days] = await Promise.all([subjectPages(), ...items.map(sameDay)]);
      const saved = [], existing = [], missing = [];
      for (const [i, item] of items.entries()) {
        const subjectPage = pageOf(pages, item);
        const same = days[i].find(page => titleOf(page) === item.nazev);
        if (same) { existing.push(same); continue; }
        const similar = subjectPage && days[i].find(page => page.properties['Předmět']?.relation?.some(r => r.id === subjectPage));
        if (similar && !force) return { similar: titleOf(similar) };
        missing.push([item, subjectPage]);
      }
      for (const args of missing) saved.push(await create(...args));
      return { saved, existing };
    },

    find,

    subjects: async () => Array.from(await subjectPages(), ([name, id]) => ({ id, name })),

    /* Totéž i s tématem ze stránky; topicOnly = nic jiného ze stránky neprozradit. */
    async upcoming({ topicOnly, ...what }) {
      return Promise.all((await find({ ...what, limit: 8 })).map(async item => ({
        ...item,
        topic: topicOf((await call('GET', `blocks/${item.id}/children?page_size=20`)).results, topicOnly),
      })));
    },

    /* Všechno, co čeká; added = právě uložené stránky, removed = id právě smazané. */
    async calendar({ today, added = [], removed }) {
      const items = new Map((await find({ today, tags: ['Test', 'Úkol', 'Projekt'], limit: 100 })).map(item => [item.id, item]));
      for (const page of added) if (page.properties.Date?.date && wallTime(page.properties.Date.date.start) >= today) items.set(page.id, toItem(page));
      items.delete(removed);
      const key = item => wallTime(item.start);
      return [...items.values()].sort((a, b) => (key(a) < key(b) ? -1 : key(a) > key(b) ? 1 : 0));
    },

    /* Přesune test nebo úkol do koše a vrátí jeho název. Jinou stránku nechá být. */
    async trash(id) {
      const page = await call('GET', `pages/${id}`);
      if (page.parent?.data_source_id !== TESTS) throw new Error('Tohle není test ani úkol.');
      await call('PATCH', `pages/${id}`, { in_trash: true });
      return titleOf(page);
    },
  };
}
