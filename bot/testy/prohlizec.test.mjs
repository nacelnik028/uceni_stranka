/* Chování hotové stránky ve skutečném prohlížeči. Bez Playwrightu se přeskočí. */
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import http from 'node:http';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { buildPage } from '../stranka.mjs';

let chromium;
try { ({ chromium } = createRequire(import.meta.url)('playwright')); } catch { /* na GitHubu není potřeba */ }
const skip = chromium ? false : 'není nainstalovaný Playwright';

const topic = (id, title, main) => ({ id, title, sub: '', main, sheet: `<h3>${title}</h3>`, cards: [['a', 'b']],
  qs: Array.from({ length: 12 }, (_, i) => ({ t: 'mc', q: `${title} ${i}?`, a: 'ano', w: ['ne', 'snad', 'nikdy'], e: 'protože' })) });

async function open(t, hash) {
  const file = path.join(mkdtempSync(path.join(tmpdir(), 'bot-')), 'stranka.html');
  writeFileSync(file, buildPage({ test: { title: 'Test', date: '2027-01-06' }, subject: { code: 'PSI', name: 'Počítačové sítě' }, topics: [topic('t1', 'VLAN', 1), topic('t2', 'ARP', 0)], file: 'test-psi-2027-01-06.html' }));
  const browser = await chromium.launch();
  t.after(() => browser.close());
  const page = await browser.newPage();
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.route(/^https?:/, route => route.abort());
  await page.goto(pathToFileURL(file).href + hash);
  return { page, errors, base: pathToFileURL(file).href };
}

// Projde rozjetý kvíz; wrong = kolik prvních otázek schválně zkazí. Vrátí zadání v pořadí.
async function play(page, wrong) {
  const asked = [];
  for (;;) {
    asked.push(await page.locator('.qtext').innerText());
    await page.locator('.opt', { hasText: asked.length <= wrong ? 'nikdy' : 'ano' }).dispatchEvent('click'); // nečeká na animace
    const last = (await page.locator('#next').innerText()).includes('výsledek');
    await page.locator('#next').dispatchEvent('click');
    if (last) return asked;
  }
}

test('Dnešní dávka má 10 otázek a příště začne těmi zkaženými, pak novými', { skip }, async t => {
  const { page, errors, base } = await open(t, '#/psi/dnes');
  const first = await play(page, 3);
  assert.equal(first.length, 10);
  await page.goto(`${base}#/psi`);
  await page.goto(`${base}#/psi/dnes`);
  const second = await play(page, 0);
  assert.deepEqual(second.slice(0, 3).sort(), first.slice(0, 3).sort());
  assert.ok(second.slice(3).every(question => !first.includes(question)), 'zbytek mají být ještě neviděné otázky');
  assert.deepEqual(errors, []);
});

test('úvod ukáže datum, odkaz na dávku a kde je nejvíc chyb', { skip }, async t => {
  const { page, errors, base } = await open(t, '#/psi/t/t2/quiz');
  await play(page, 2);
  await page.goto(`${base}#/psi`);
  const text = await page.locator('main').innerText();
  assert.match(text, /ve středu 6\. 1\. 2027/i);
  assert.match(text, /Dnešní dávka · 10 otázek/);
  assert.match(text, /Nejvíc chyb: ARP \(2\)/);
  assert.match(text, /Zkušební test · 24 otázek/);
  assert.match(text, /2\s*témata/i);
  assert.match(text, /2\s*kartičky/i);
  assert.doesNotMatch(text, /2\s*témat(?!a)|2\s*kartiček/i);
  assert.deepEqual(errors, []);
});

/* Společná dávka čte i stránky ostatních testů, proto potřebuje opravdový web, ne jen soubor. */
async function openSite(t, now, tests) {
  const dir = mkdtempSync(path.join(tmpdir(), 'bot-'));
  for (const { code, date } of tests) {
    const file = `test-${code.toLowerCase()}-${date}.html`;
    writeFileSync(path.join(dir, file), buildPage({ test: { title: 'Test', date }, subject: { code, name: code }, topics: [topic('t1', `${code}a`, 1), topic('t2', `${code}b`, 0)], file }));
  }
  const server = http.createServer((request, response) => {
    const file = path.join(dir, path.basename(new URL(request.url, 'http://x').pathname));
    response.writeHead(existsSync(file) ? 200 : 404, { 'Content-Type': 'text/html; charset=utf-8' });
    response.end(existsSync(file) ? readFileSync(file) : '');
  });
  await new Promise(done => server.listen(0, '127.0.0.1', done));
  const browser = await chromium.launch();
  t.after(async () => { await browser.close(); server.close(); });
  const page = await browser.newPage();
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.clock.setFixedTime(new Date(now));
  const base = `http://127.0.0.1:${server.address().port}/`;
  await page.route(url => !url.href.startsWith(base), route => route.abort());
  return { page, errors, base };
}
const share = (asked, code) => asked.filter(question => question.startsWith(code)).length;
const PSI = 'test-psi-2027-01-06';
const VWA = 'test-vwa-2027-01-11';
const two = [{ code: 'PSI', date: '2027-01-06' }, { code: 'VWA', date: '2027-01-11' }];

test('Společná dávka smíchá testy, bližší má víc otázek a chyby se uloží ke svému testu', { skip }, async t => {
  const { page, errors, base } = await openSite(t, '2027-01-05T17:00:00', two);
  await page.goto(`${base}${PSI}.html#/psi/spolecna/${VWA}`);
  await page.locator('.qtext').waitFor();
  assert.match(await page.locator('main').innerText(), /15 otázek[\s\S]*PSI, VWA/);
  assert.match(await page.locator('.badges').innerText(), /PSI · PSIa|PSI · PSIb|VWA · VWAa|VWA · VWAb/i);
  const first = await play(page, 15);
  assert.equal(first.length, 15);
  assert.deepEqual([share(first, 'PSI'), share(first, 'VWA')], [11, 4]); // váhy 1/2 a 1/7
  await page.goto(`${base}${VWA}.html#/vwa/chyby`);
  assert.match(await page.locator('main').innerText(), /naposledy chyba \(4\)/);
  await page.goto(`${base}${PSI}.html#/psi/spolecna/${VWA}`);
  await page.locator('.qtext').waitFor();
  const second = await play(page, 0);
  assert.equal(second.filter(question => first.includes(question)).length, 7 + 3, 'chyby tvoří nejvýš 60 % z každého testu');
  assert.ok(second.slice(0, 10).every(question => first.includes(question)), 'chyby jdou první');
  assert.deepEqual(errors, []);
});

test('Společná dávka vynechá test, který už proběhl, a cizí adresu nenačte', { skip }, async t => {
  const { page, errors, base } = await openSite(t, '2027-01-07T17:00:00', two);
  const asked = [];
  page.on('request', request => asked.push(request.url()));
  await page.goto(`${base}${PSI}.html#/psi/spolecna/${VWA}+https:%2F%2Fzlo.cz%2Fx+..%2Ftajne`);
  await page.locator('.qtext').waitFor();
  assert.equal(share(await play(page, 0), 'VWA'), 15);
  assert.ok(!asked.some(url => /zlo|tajne/.test(url.replace(/#.*/, ''))));
  assert.deepEqual(errors, []);
});

test('když se druhý test nenačte, dávka jede dál a řekne to', { skip }, async t => {
  const { page, errors, base } = await openSite(t, '2027-01-05T17:00:00', two.slice(0, 1));
  await page.goto(`${base}${PSI}.html#/psi/spolecna/${VWA}`);
  await page.locator('.qtext').waitFor();
  assert.match(await page.locator('main').innerText(), /nepodařilo načíst/i);
  assert.equal((await play(page, 0)).length, 15);
  assert.deepEqual(errors, []);
});

test('po všech testech už společná dávka nic nenabízí', { skip }, async t => {
  const { page, errors, base } = await openSite(t, '2027-01-12T17:00:00', two);
  await page.goto(`${base}${PSI}.html#/psi/spolecna/${VWA}`);
  await page.getByText('máš za sebou').waitFor();
  assert.deepEqual(errors, []);
});
