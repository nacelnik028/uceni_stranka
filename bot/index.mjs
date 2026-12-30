/* Denní běh bota.
   node bot/index.mjs priprav  – přečte Notion, dodělá chybějící stránky, uloží zprávu do souboru ZPRAVA
   node bot/index.mjs posli    – počká, až jsou nové stránky na webu, a pošle zprávu na Discord */
import { createHash } from 'node:crypto';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { NotionClient } from './notion.mjs';
import { GeminiClient } from './gemini.mjs';
import { prepareTopics, toPlain, usableNotes } from './otazky.mjs';
import { buildPage, movePage, pageFileName, readPages, readTopics, writeAutoPages } from './stranka.mjs';
import { buildErrors, buildMessage, statusMessage, sendMessage } from './discord.mjs';
import { addDays, daysBetween, dueTomorrow, findExistingPage, pragueDate, previousTestDate, resolveSubject, upcomingTests } from './vyber.mjs';
import { findNew, fingerprint } from './zmeny.mjs';
import { t } from '../texty/texty.mjs';
import { NoNotesError, QuotaError, SetupError } from './chyby.mjs';

const notionUrl = id => `https://app.notion.com/p/${id.replaceAll('-', '')}`;
const sha256 = data => createHash('sha256').update(data).digest('hex');
const wait = ms => new Promise(done => setTimeout(done, ms));

export async function prepare({ root, today, notion, ai, settings, manual = false, log = console.log }) {
  const horizon = settings.dniPredem;
  const tests = await notion.tests(settings.testy, addDays(today, -120), addDays(today, 120));
  const subjectPages = await notion.subjects(settings.zapisy);
  const { auto } = readPages(root);
  moveChangedTests(root, auto, tests);
  const memory = openMemory(root);
  memory.keep(tests.filter(test => test.date > today).map(test => test.id));

  const items = dueTomorrow(tests, today).map(task => ({ kind: 'ukol', title: task.title, url: notionUrl(task.id) }));
  let quotaGone = false;
  for (const test of upcomingTests(tests, today, horizon)) {
    const subject = resolveSubject(test, subjectPages);
    const base = { code: subject?.code ?? null, title: test.title, date: test.date, daysLeft: test.daysLeft };
    // co chybí, to stačí připomenout na začátku, den předem a u čerstvě zapsaného testu
    const remind = manual || test.daysLeft === 1 || test.daysLeft === horizon || daysBetween(test.created, today) <= 1;
    if (!subject) {
      if (remind) items.push({ kind: 'neznamy', ...base });
      continue;
    }
    const existing = findExistingPage(readPages(root).all, test, subject);
    if (existing && !existing.notion) {
      items.push({ kind: 'rucni', ...base, file: existing.soubor, questions: existing.otazek });
      continue;
    }
    const job = { root, test, subject, notion, ai, auto, memory, today, log, since: previousTestDate(tests, test, subject.code, subjectPages) };
    if (existing) {
      const entry = auto.find(page => page.soubor === existing.soubor);
      const { quota, ...news } = await updatePage({ ...job, entry, ai: quotaGone ? null : ai }).catch(error => {
        log(`${subject.code} ${test.date}: ${error.message}`); // hotová stránka funguje dál
        return {};
      });
      quotaGone ||= Boolean(quota);
      items.push({ kind: 'davka', ...base, file: entry.soubor, questions: entry.otazek, ...news });
      continue;
    }
    if (quotaGone) {
      items.push({ kind: 'limit', ...base });
      continue;
    }
    try {
      const entry = await createPage(job);
      items.push({ kind: 'nova', ...base, file: entry.soubor, questions: entry.otazek });
    } catch (error) {
      if (error instanceof SetupError) throw error;
      if (error instanceof NoNotesError) {
        if (remind) items.push({ kind: 'bezZapisu', ...base });
        continue;
      }
      quotaGone = error instanceof QuotaError;
      if (!quotaGone) log(`${subject.code} ${test.date}: ${error.message}`);
      items.push({ kind: quotaGone ? 'limit' : 'chyba', ...base });
    }
  }
  return items;
}

function moveChangedTests(root, auto, tests) {
  let changed = false;
  for (const page of auto) {
    const test = tests.find(candidate => candidate.id === page.notion);
    const file = path.join(root, page.soubor);
    if (!test || test.date === page.datum || !existsSync(file)) continue;
    writeFileSync(file, movePage(readFileSync(file, 'utf8'), test.date));
    page.datum = test.date;
    changed = true;
  }
  if (changed) writeAutoPages(root, auto);
}

/* Otisky zápisů, které už bot u nadcházejících testů viděl. */
function openMemory(root) {
  const file = path.join(root, 'bot/videno.json');
  const seen = existsSync(file) ? JSON.parse(readFileSync(file, 'utf8')) : {};
  const save = () => writeFileSync(file, `${JSON.stringify(seen, null, 2)}\n`);
  return {
    get: id => seen[id],
    set: (id, prints) => { if (seen[id] !== prints) { seen[id] = prints; save(); } },
    keep: ids => {
      const old = Object.keys(seen).filter(id => !ids.includes(id));
      old.forEach(id => { delete seen[id]; });
      if (old.length) save();
    },
  };
}

async function readMaterial({ test, subject, notion }) {
  const own = await notion.readTree(test.id, test.title);
  const { notes } = subject.pageId ? await notion.readTree(subject.pageId, subject.code) : { notes: [] };
  const all = [...own.notes, ...notes];
  const scope = `${test.title}\n${own.text}`;
  return {
    assignment: own.text, scope,
    notes: usableNotes({ test: { ...test, url: notionUrl(test.id) }, assignment: own.text, notes: all }),
    prints: fingerprint([scope, ...all.map(note => note.text)]),
  };
}

/* Zápisy s novými řádky. Když se změnilo zadání testu, i ty, které na stránce ještě vůbec nejsou. */
function freshNotes({ notes, scope }, seen, html) {
  const scopeChanged = findNew(scope, seen) !== null;
  return notes.flatMap(note => {
    const news = findNew(note.text, scopeChanged && !html.includes(note.url) ? '' : seen);
    return news ? [{ ...note, ...news }] : [];
  });
}

function describePage(subject, topics) {
  const count = field => topics.reduce((sum, topic) => sum + topic[field].length, 0);
  const plain = field => topics.map(topic => toPlain(topic[field])).filter(Boolean);
  return {
    nazev: `${subject.name[0].toUpperCase()}${subject.name.slice(1)} – ${plain('title').slice(0, 3).join(', ')}`,
    popis: `${plain('sub').join('; ')}. Připravil bot ze zápisů v Notionu.`,
    otazek: count('qs'), karticek: count('cards'),
  };
}

/* Vybrané zápisy odkáže ve stránce testu v Notionu. Když to nejde, procvičování vznikne i tak. */
const linkPicked = ({ test, subject, notion, log }) => async notes => {
  try {
    const added = await notion.linkNotes(test.id, notes.map(note => note.id).filter(Boolean));
    if (added) log(`${subject.code} ${test.date}: do stránky testu přibylo odkazů na zápisy: ${added}`);
  } catch (error) {
    log(`${subject.code} ${test.date}: odkazy na zápisy se nepřidaly. ${error.message}`);
  }
};

async function createPage({ root, test, subject, notion, ai, auto, memory, since, log }) {
  const material = await readMaterial({ test, subject, notion });
  log(`${subject.code} ${test.date}: ${material.notes.length} zápisů s textem, zadání ${material.assignment.length} znaků`);
  const topics = await prepareTopics(ai, { test, assignment: material.assignment, notes: material.notes, since, onPicked: linkPicked({ test, subject, notion, log }) });
  const file = pageFileName(subject.code, test.date, name => existsSync(path.join(root, name)));
  writeFileSync(path.join(root, file), buildPage({ test, subject, topics, file }));
  const { nazev, popis, otazek, karticek } = describePage(subject, topics);
  const entry = { soubor: file, nazev, datum: test.date, predmety: [subject.name], popis, otazek, karticek, notion: test.id };
  auto.push(entry);
  writeAutoPages(root, auto); // hned, ať hotová stránka přežije i pád u dalšího testu
  memory.set(test.id, material.prints);
  return entry;
}

/* Hotovou stránku převede na aktuální šablonu a z nových zápisů na ni přidá témata.
   Přidává vždycky na konec: uložené chyby se k otázkám hlásí podle jejich pořadí. */
async function updatePage({ root, entry, test, subject, notion, ai, auto, memory, since, today, log }) {
  const file = path.join(root, entry.soubor);
  const html = readFileSync(file, 'utf8');
  const have = readTopics(html);
  if (!have) return {};
  const save = topics => {
    const page = buildPage({ test, subject, topics, file: entry.soubor });
    if (page !== html) writeFileSync(file, page);
  };
  save(have);

  const material = await readMaterial({ test, subject, notion });
  const seen = memory.get(test.id);
  const notes = seen === undefined ? [] : freshNotes(material, seen, html);
  let topics = [];
  if (notes.length) {
    log(`${subject.code} ${test.date}: něco nového v ${notes.length} zápisech`);
    if (!ai) return { failed: true };
    try {
      topics = await prepareTopics(ai, { test, assignment: material.assignment, notes, since, have, onPicked: linkPicked({ test, subject, notion, log }) });
    } catch (error) {
      log(`${subject.code} ${test.date}: ${error.message}`);
      return { failed: true, quota: error instanceof QuotaError || error instanceof SetupError };
    }
  }
  if (topics.length) {
    const [, month, day] = today.split('-').map(Number);
    const all = [...have, ...topics.map(topic => ({ ...topic, added: `${day}. ${month}.` }))];
    save(all);
    Object.assign(entry, describePage(subject, all));
    writeAutoPages(root, auto);
  }
  memory.set(test.id, material.prints);
  return topics.length ? { added: topics.reduce((sum, topic) => sum + topic.qs.length, 0), topic: topics[0].id } : {};
}

/* Chyby patří jen do svého kanálu. Když do něj poslat nejdou, zůstanou ve výpisu běhu a jinam se nepíšou. */
async function report(env, message, fetch) {
  const secret = 'DISCORD_WEBHOOK_CHYBY';
  try {
    if (!env[secret]) throw new SetupError(`Chybí secret ${secret}, na Discord se chyby neposlaly.`);
    await sendMessage(env[secret].trim(), message, { secret, fetch });
  } catch (error) {
    console.log(`::warning::${error.message}`);
  }
}

export async function runPrepare({ root, env, settings, fetch = globalThis.fetch, today = pragueDate(new Date().toISOString()) }) {
  try {
    for (const name of ['DISCORD_WEBHOOK', 'NOTION_TOKEN', 'GEMINI_API_KEY']) {
      if (!env[name]) throw new SetupError(`Chybí secret ${name}. Přidej ho na GitHubu: Settings → Secrets and variables → Actions.`);
    }
    const manual = env.RUCNE === 'true';
    const dniPredem = Math.min(Math.max(Number.parseInt(env.DNI, 10) || settings.dniPredem, 1), 30);
    const items = await prepare({
      root, today, manual, settings: { ...settings, dniPredem },
      notion: new NotionClient({ token: env.NOTION_TOKEN.trim(), fetch }),
      ai: new GeminiClient({ key: env.GEMINI_API_KEY.trim(), models: settings.modely, fetch, log: console.log }),
    });
    const message = buildMessage(items, settings.web)
      ?? (manual ? statusMessage(t('stav.bezi', { pocet: dniPredem })) : null);
    const waitFor = items.filter(item => item.kind === 'nova' || item.kind === 'davka')
      .map(item => ({ url: `${settings.web}${item.file}`, otisk: sha256(readFileSync(path.join(root, item.file))) }));
    writeFileSync(env.ZPRAVA, JSON.stringify({ message, waitFor }));
    // výpis běhu je veřejný, názvy úkolů do něj nepatří
    const tasks = items.filter(item => item.kind === 'ukol').length;
    if (tasks) console.log(`Úkoly a projekty na zítra: ${tasks}`);
    console.log(items.filter(item => item.kind !== 'ukol').map(item => `${item.code ?? '?'} za ${item.daysLeft} d: ${item.kind}`).join('\n') || 'Žádný test v dohledu.');
    const errors = buildErrors(items);
    if (errors) await report(env, errors, fetch);
  } catch (error) {
    if (error instanceof SetupError) await report(env, statusMessage(t('stav.zastavil', { duvod: error.message })), fetch);
    throw error;
  }
}

export async function runSend({ env, fetch = globalThis.fetch, sleep = wait }) {
  const { message, waitFor } = JSON.parse(readFileSync(env.ZPRAVA, 'utf8'));
  if (!message) return;
  let attempt = 1; // dohromady nejvýš 10 minut na všechny stránky
  for (const { url, otisk } of waitFor) {
    for (;;) {
      // pokaždé jiná adresa, jinak by si server mohl pamatovat první „nenalezeno“
      const response = await fetch(`${url}?pokus=${attempt}-${Date.now()}`);
      if (response.ok && sha256(await response.text()) === otisk) break;
      if (attempt >= 40) {
        if (response.ok) break; // starší verze stránky je pořád lepší než žádná zpráva
        throw new Error(`Stránka se do 10 minut neobjevila na webu: ${url}`);
      }
      attempt += 1;
      await sleep(15000);
    }
  }
  await sendMessage(env.DISCORD_WEBHOOK.trim(), message, { fetch, sleep });
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const here = path.dirname(fileURLToPath(import.meta.url));
  const settings = JSON.parse(readFileSync(path.join(here, 'nastaveni.json'), 'utf8'));
  const run = { priprav: runPrepare, posli: runSend }[process.argv[2]];
  if (!run) throw new Error('Použití: node bot/index.mjs priprav | posli');
  run({ root: path.dirname(here), env: process.env, settings }).catch(error => {
    console.error(error.message);
    process.exitCode = 1;
  });
}
