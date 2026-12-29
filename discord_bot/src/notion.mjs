/* Databáze „Testy & úkoly“ a „Zápisy 2.D“, stejný zápis jako v aplikaci skolni_pomocnik. */
const TESTS = '27dbceb1-e413-8051-83ab-000bcbd409cc';
const SUBJECTS = '692bceb1-e413-838f-9884-0786552534d0';

export const titleOf = page => Object.values(page.properties ?? {}).find(p => p.type === 'title')?.title.map(t => t.plain_text).join('').trim() ?? '';
const day = (iso, plus) => new Date(Date.parse(`${iso}T00:00:00Z`) + plus * 86400000).toISOString().slice(0, 10);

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

  /* název stránky předmětu → id */
  const subjectPages = async () => new Map((await query(SUBJECTS, { page_size: 100 })).map(page => [titleOf(page), page.id]));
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

  return {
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

    /* Nejbližší neodškrtnuté položky; subject = { predmet, strankaPredmetu }, nebo null = všechny. */
    async upcoming({ today, tags, subject }) {
      const names = subject && [...new Set([subject.predmet, subject.strankaPredmetu])].filter(Boolean);
      const subjectPage = subject && pageOf(await subjectPages(), subject);
      const found = await query(TESTS, {
        page_size: 8,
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
      return Promise.all(found.map(async page => ({
        title: titleOf(page),
        url: page.url,
        start: page.properties.Date.date.start,
        test: page.properties.Tags.multi_select.some(tag => tag.name === 'Test'),
        text: (await call('GET', `blocks/${page.id}/children?page_size=20`)).results
          .map(block => block[block.type]?.rich_text?.map(t => t.plain_text).join('').trim()).filter(Boolean).join(' '),
      })));
    },
  };
}
