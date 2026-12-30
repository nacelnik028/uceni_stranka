/* Čtení z Notionu: seznam testů a zápisy předmětu včetně podstránek. Zapisuje jen odkazy na zápisy do stránky testu. */
import { pragueDate } from './vyber.mjs';
import { SetupError } from './chyby.mjs';

const BASE = 'https://api.notion.com/v1';
const VERSION = '2025-09-03';
const MAX_DEPTH = 8;

const plain = rich => (rich || []).map(part => part.plain_text ?? '').join('');

/* Bloky se staženými potomky (block.children) → prostý text pro model. */
export function blocksToText(blocks, indent = '') {
  const lines = [];
  for (const block of blocks || []) {
    const value = block[block.type] || {};
    const text = plain(value.rich_text).trim();
    const nested = childIndent => blocksToText(block.children, childIndent);
    switch (block.type) {
      case 'child_page':
      case 'child_database':
        continue; // samostatný zápis, ne součást textu
      case 'heading_1':
      case 'heading_2':
      case 'heading_3':
        if (text) lines.push(`${indent}${'#'.repeat(Number(block.type.at(-1)))} ${text}`);
        lines.push(nested(indent));
        break;
      case 'bulleted_list_item':
      case 'numbered_list_item':
      case 'to_do':
      case 'toggle':
        if (text) lines.push(`${indent}- ${text}`);
        lines.push(nested(`${indent}  `));
        break;
      case 'code':
        if (text) lines.push(`\`\`\`\n${text}\n\`\`\``);
        break;
      case 'table':
        for (const row of block.children || []) lines.push(indent + (row.table_row?.cells || []).map(plain).join(' | '));
        break;
      case 'equation':
        if (value.expression) lines.push(indent + value.expression);
        break;
      default:
        if (text) lines.push(indent + text);
        lines.push(nested(indent));
    }
  }
  return lines.filter(line => line.trim()).join('\n');
}

export class NotionClient {
  constructor({ token, fetch = globalThis.fetch, sleep = ms => new Promise(done => setTimeout(done, ms)) }) {
    this.token = token;
    this.fetch = fetch;
    this.sleep = sleep;
  }

  async request(method, path, body) {
    for (let attempt = 1; ; attempt += 1) {
      const response = await this.fetch(BASE + path, {
        method,
        headers: { Authorization: `Bearer ${this.token}`, 'Notion-Version': VERSION, 'Content-Type': 'application/json' },
        body: body ? JSON.stringify(body) : undefined,
      });
      if (response.ok) return response.json();
      if ((response.status === 429 || response.status >= 500) && attempt < 5) {
        await this.sleep((Number(response.headers.get('retry-after')) || 2 ** (attempt - 1)) * 1000);
        continue;
      }
      if (response.status === 401) throw new SetupError('Notion odmítl token. Zkontroluj secret NOTION_TOKEN.');
      if (response.status === 403 && method === 'PATCH') throw new SetupError('Notion integrace nesmí zapisovat. V jejím nastavení (Configuration → Capabilities) zapni Insert content.');
      if (response.status === 403) throw new SetupError('Notion integrace nesmí číst. V jejím nastavení (Configuration → Capabilities) zapni Read content.');
      if (response.status === 404) throw new SetupError('Notion integrace nemá přístup. V jejím nastavení (Content access) přidej „Testy & úkoly“ a „Zápisy 2.D“.');
      throw new Error(`Chyba Notion API (${response.status}).`);
    }
  }

  async query(dataSourceId, body = {}) {
    const results = [];
    let cursor;
    do {
      const page = await this.request('POST', `/data_sources/${dataSourceId}/query`, { ...body, page_size: 100, ...(cursor ? { start_cursor: cursor } : {}) });
      results.push(...page.results);
      cursor = page.has_more ? page.next_cursor : null;
    } while (cursor);
    return results;
  }

  async tests(dataSourceId, from, to) {
    const pages = await this.query(dataSourceId, {
      filter: { and: [{ property: 'Date', date: { on_or_after: from } }, { property: 'Date', date: { on_or_before: to } }] },
    });
    return pages.filter(page => page.properties?.Date?.date?.start).map(page => ({
      id: page.id,
      title: plain(page.properties.Name?.title),
      date: pragueDate(page.properties.Date.date.start),
      due: pragueDate(page.properties.Date.date.end ?? page.properties.Date.date.start),
      created: pragueDate(page.created_time),
      tags: (page.properties.Tags?.multi_select || []).map(tag => tag.name),
      done: page.properties.Hotovo?.checkbox === true,
      subjectPageIds: (page.properties['Předmět']?.relation || []).map(relation => relation.id),
    }));
  }

  async subjects(dataSourceId) {
    const pages = await this.query(dataSourceId);
    return pages.map(page => ({ id: page.id, name: plain(page.properties?.Name?.title).trim() }));
  }

  async children(blockId) {
    const results = [];
    let cursor;
    do {
      const page = await this.request('GET', `/blocks/${blockId}/children?page_size=100${cursor ? `&start_cursor=${encodeURIComponent(cursor)}` : ''}`);
      results.push(...page.results);
      cursor = page.has_more ? page.next_cursor : null;
    } while (cursor);
    return results;
  }

  /* Na konec stránky přidá odkazy na jiné stránky; co už na ní je (i jako odkaz v textu), podruhé nepřidá. Vrátí počet přidaných.
     Schválně bez nadpisu: ten by se četl jako zadání testu. */
  async linkNotes(pageId, ids) {
    const bare = id => id.replaceAll('-', '');
    const present = bare(JSON.stringify(await this.children(pageId)));
    const missing = [...new Set(ids)].filter(id => !present.includes(bare(id))).slice(0, 100);
    if (missing.length) {
      await this.request('PATCH', `/blocks/${pageId}/children`, { children: missing.map(id => ({ type: 'link_to_page', link_to_page: { type: 'page_id', page_id: id } })) });
    }
    return missing.length;
  }

  /* Vlastní text stránky + všechny podstránky jako samostatné zápisy. */
  async readTree(pageId, path) {
    const notes = [];
    const read = async (id, currentPath, depth) => {
      const blocks = await this.children(id);
      for (const block of blocks) {
        if (block.type === 'child_page') {
          const title = block.child_page.title;
          const note = {
            id: block.id, title, path: `${currentPath} / ${title}`, text: '',
            url: `https://app.notion.com/p/${block.id.replaceAll('-', '')}`,
            created: block.created_time ? pragueDate(block.created_time) : '',
          };
          notes.push(note);
          if (block.has_children && depth < MAX_DEPTH) note.text = blocksToText(await read(block.id, note.path, depth + 1));
        } else if (block.has_children && block.type !== 'child_database' && depth < MAX_DEPTH) {
          block.children = await read(block.id, currentPath, depth + 1);
        }
      }
      return blocks;
    };
    const text = blocksToText(await read(pageId, path, 0));
    return { text, notes };
  }
}
