/* Chování hotové stránky ve skutečném prohlížeči. Bez Playwrightu se přeskočí. */
import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, writeFileSync } from 'node:fs';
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
    await page.locator('.opt', { hasText: asked.length <= wrong ? 'nikdy' : 'ano' }).click();
    const last = (await page.locator('#next').innerText()).includes('výsledek');
    await page.locator('#next').click();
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
