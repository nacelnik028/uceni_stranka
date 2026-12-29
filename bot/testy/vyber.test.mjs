import test from 'node:test';
import assert from 'node:assert/strict';
import { dueTomorrow } from '../vyber.mjs';
import { pragueDate, daysBetween, addDays, upcomingTests, resolveSubject, findExistingPage, previousTestDate } from '../vyber.mjs';

const make = extra => ({ id: 'a', title: 'Test z PSI', date: '2027-01-06', created: '2026-12-16', tags: ['Test'], done: false, subjectPageIds: [], ...extra });

test('pragueDate bere datum podle Prahy, ne podle UTC', () => {
  assert.equal(pragueDate('2027-01-05T23:30:00.000Z'), '2027-01-06');
  assert.equal(pragueDate('2027-01-06'), '2027-01-06');
});

test('daysBetween a addDays přežijí změnu času i přelom roku', () => {
  assert.equal(daysBetween('2026-12-29', '2027-01-06'), 8);
  assert.equal(daysBetween('2027-03-27', '2027-03-29'), 2);
  assert.equal(addDays('2026-12-30', 5), '2027-01-04');
});

test('vybere jen nehotové testy 1–5 dní dopředu, nejbližší první', () => {
  const tests = [
    make({ id: 'dnes', date: '2027-01-02' }),
    make({ id: 'za5', date: '2027-01-07' }),
    make({ id: 'zitra', date: '2027-01-03' }),
    make({ id: 'za6', date: '2027-01-08' }),
    make({ id: 'hotovy', date: '2027-01-04', done: true }),
    make({ id: 'ukol', date: '2027-01-04', tags: ['Úkol'] }),
  ];
  assert.deepEqual(upcomingTests(tests, '2027-01-02', 5).map(t => [t.id, t.daysLeft]), [['zitra', 1], ['za5', 5]]);
});

const subjects = [{ id: '3d6bceb1-e413', name: 'PSI' }, { id: 'cj', name: 'ČJL' }, { id: 'aj', name: 'AJ' }, { id: 'hw', name: 'HW' }];

test('předmět určí podle propojení i s jiným zápisem ID', () => {
  assert.deepEqual(resolveSubject(make({ title: 'Písemka', subjectPageIds: ['3d6bceb1e413'] }), subjects),
    { code: 'PSI', name: 'Počítačové sítě', pageId: '3d6bceb1-e413' });
});

test('bez propojení pozná předmět z názvu, i přes jinou zkratku', () => {
  assert.equal(resolveSubject(make({ title: 'Test z HW' }), subjects).pageId, 'hw');
  assert.equal(resolveSubject(make({ title: 'Test - ANJ slovíčka' }), subjects).pageId, 'aj');
  assert.equal(resolveSubject(make({ title: 'Písemka z CJL' }), subjects).name, 'Literatura');
});

test('předmět bez zápisů vrátí bez stránky, neznámý test jako null', () => {
  assert.deepEqual(resolveSubject(make({ title: 'Test z ELE' }), subjects), { code: 'ELE', name: 'elektrotechnika', pageId: null });
  assert.equal(resolveSubject(make({ title: 'Test – opakování' }), subjects), null);
});

test('najde stránku podle ID testu, jinak ručně vytvořenou podle data a předmětu', () => {
  const pages = [
    { soubor: 'test-hw-kyb.html', datum: '2027-01-06', predmety: ['Hardware', 'Kybernetická bezpečnost'] },
    { soubor: 'test-psi.html', datum: '2027-01-04', predmety: ['Počítačové sítě'], notion: 'a' },
  ];
  assert.equal(findExistingPage(pages, make(), { name: 'Počítačové sítě' }).soubor, 'test-psi.html');
  assert.equal(findExistingPage(pages, make({ id: 'b' }), { name: 'Hardware' }).soubor, 'test-hw-kyb.html');
  assert.equal(findExistingPage(pages, make({ id: 'b' }), { name: 'Počítačové sítě' }), null);
});

test('předchozí test stejného předmětu slouží jako hranice nové látky', () => {
  const all = [make({ id: 'x', date: '2026-12-09' }), make({ id: 'y', date: '2026-12-16' }), make({ id: 'z', title: 'Test z HW', date: '2026-12-20' }), make()];
  assert.equal(previousTestDate(all, make(), 'PSI', subjects), '2026-12-16');
  assert.equal(previousTestDate([make()], make(), 'PSI', subjects), null);
});

test('neznámý propojený předmět dostane zkratku použitelnou v adrese', () => {
  const pages = [{ id: 'x', name: 'Práce (dílny)' }];
  assert.deepEqual(resolveSubject(make({ subjectPageIds: ['x'] }), pages), { code: 'PRACEDILNY', name: 'Práce (dílny)', pageId: 'x' });
});

test('na zítra připomene jen neodškrtnuté úkoly a projekty', () => {
  const item = extra => ({ title: 'x', tags: ['Úkol'], done: false, due: '2027-01-06', ...extra });
  const tasks = dueTomorrow([
    item({ title: 'úkol' }), item({ title: 'projekt', tags: ['Projekt'] }),
    item({ title: 'hotový', done: true }), item({ title: 'pozdější', due: '2027-01-07' }), item({ title: 'dnešní', due: '2027-01-05' }),
    item({ title: 'test', tags: ['Test', 'Úkol'] }), item({ title: 'změna rozvrhu', tags: ['Změna rozvrhu'] }), item({ title: 'bez štítku', tags: [] }),
  ], '2027-01-05');
  assert.deepEqual(tasks.map(task => task.title), ['úkol', 'projekt']);
});
