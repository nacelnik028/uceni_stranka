import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import { mkdtempSync, writeFileSync, mkdirSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { whenText, buildPage, movePage, pageFileName, readPages, readTopics, writeAutoPages } from '../stranka.mjs';

const topics = [{ id: 't1', title: 'VLAN', sub: 'access a trunk', main: 1, sheet: '<h3>VLAN</h3>', cards: [['Trunk', 'víc VLAN']],
  qs: Array.from({ length: 6 }, (_, i) => ({ t: 'mc', q: `Otázka ${i}?`, a: 'ano', w: ['ne', 'snad', 'nikdy'], e: '' })) }];
const subject = { code: 'PSI', name: 'Počítačové sítě' };
const page = (extra = {}) => buildPage({ test: { title: 'Písemka z PSI – VLANy', date: '2027-01-06' }, subject, topics, file: 'test-psi-2027-01-06.html', ...extra });

function dataOf(html) {
  const code = html.match(/var META = [\s\S]*?;\nvar DATA = [\s\S]*?;\n/)[0];
  const context = vm.createContext({});
  vm.runInContext(code, context);
  return JSON.parse(JSON.stringify({ META: context.META, DATA: context.DATA }));
}

test('datum napíše česky se správnou předložkou', () => {
  assert.equal(whenText('2027-01-06'), 've středu 6. 1. 2027');
  assert.equal(whenText('2027-01-11'), 'v pondělí 11. 1. 2027');
  assert.equal(whenText('2027-01-07'), 've čtvrtek 7. 1. 2027');
});

test('do šablony vloží údaje o testu i otázky', () => {
  const { META, DATA } = dataOf(page());
  assert.deepEqual(META, { id: 'test-psi-2027-01-06', date: '2027-01-06', when: 've středu 6. 1. 2027', whenShort: '6. 1.' });
  assert.equal(DATA.psi.subject, 'Počítačové sítě');
  assert.equal(DATA.psi.short, 'PSI');
  assert.deepEqual(DATA.psi.quotas, { t1: 6 });
  assert.equal(DATA.psi.topics[0].qs.length, 6);
});

test('název testu končící tečkami neudělá čtyři tečky', () => {
  const lead = title => dataOf(page({ test: { title, date: '2027-01-06' } })).DATA.psi.lead;
  assert.ok(lead('VLANy a něco...').startsWith('VLANy a něco… Připravil'));
  assert.ok(lead('Test z PSI').startsWith('Test z PSI. Připravil'));
});

test('text z Notionu nemůže ukončit skript stránky', () => {
  const html = page({ test: { title: '</script><script>alert(1)</script>', date: '2027-01-06' } });
  assert.ok(!html.includes('<script>alert(1)'));
  assert.equal((html.match(/<\/script>/g) || []).length, (page().match(/<\/script>/g) || []).length);
});

test('speciální znaky $& v zápisech se při vkládání nerozbijí', () => {
  const odd = [{ ...topics[0], sheet: 'cena $& a $1 a $\' konec' }];
  assert.equal(dataOf(page({ topics: odd })).DATA.psi.topics[0].sheet, 'cena $& a $1 a $\' konec');
});

test('přesunutý test změní na stránce jen datum, uložený postup zůstane', () => {
  const { META, DATA } = dataOf(movePage(page(), '2027-01-13'));
  assert.deepEqual(META, { id: 'test-psi-2027-01-06', date: '2027-01-13', when: 've středu 13. 1. 2027', whenShort: '13. 1.' });
  assert.equal(DATA.psi.topics[0].qs.length, 6);
});

test('z hotové stránky přečte témata zpátky, z cizí stránky nic', () => {
  const tricky = [{ ...topics[0], sheet: '</script>"};\nvar DATA = {}; $&' }];
  assert.deepEqual(readTopics(page({ topics: tricky })), tricky);
  assert.equal(readTopics('<script>var DATA = {};\nDATA.hw = { topics: [] };</script>'), null);
  assert.equal(readTopics('<h1>nic</h1>'), null);
});

test('nový soubor nikdy nepřepíše existující stránku', () => {
  assert.equal(pageFileName('PSI', '2027-01-06', () => false), 'test-psi-2027-01-06.html');
  const taken = new Set(['test-psi-2027-01-06.html', 'test-psi-2027-01-06-2.html']);
  assert.equal(pageFileName('PSI', '2027-01-06', name => taken.has(name)), 'test-psi-2027-01-06-3.html');
});

test('seznam od bota se přidá k ručnímu a ruční soubor zůstane beze změny', () => {
  const root = mkdtempSync(path.join(tmpdir(), 'bot-'));
  mkdirSync(path.join(root, 'data'));
  const manual = 'window.TEST_PREP = [\n  { soubor: "rucni.html", datum: "2026-12-16", predmety: ["Hardware"] }\n];\n';
  writeFileSync(path.join(root, 'data/test_prep.js'), manual);
  assert.deepEqual(readPages(root).auto, []);
  const entry = { soubor: 'test-psi.html', nazev: 'Sítě', datum: '2027-01-06', predmety: ['Počítačové sítě'], notion: 'a' };
  writeAutoPages(root, [entry]);
  assert.deepEqual(readPages(root).auto, [entry]);
  assert.deepEqual(readPages(root).all.map(p => p.soubor), ['rucni.html', 'test-psi.html']);
  assert.equal(readFileSync(path.join(root, 'data/test_prep.js'), 'utf8'), manual);
});
