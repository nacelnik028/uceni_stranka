import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { chyba, nastav, t, VYCHOZI } from '../texty.mjs';

test('bez úprav platí výchozí text a doplní se do něj hodnoty', () => {
  nastav({});
  assert.equal(t('pridej.ulozeno'), 'Uloženo do Notionu.');
  assert.equal(t('oznameni.nova', { pocet: 42 }), 'Mám pro tebe tahák a 42 otázek.');
});

test('úprava má přednost a hodnoty se vloží beze změny', () => {
  nastav({ 'smaz.smazano': 'Pryč je {nazev}, fakt {nazev}!' });
  assert.equal(t('smaz.smazano', { nazev: '$& {kdy}' }), 'Pryč je $& {kdy}, fakt $& {kdy}!');
});

test('špatnou úpravu bot přeskočí a napíše výchozí text', () => {
  nastav({ 'oznameni.nova': 'Máš {kolik} otázek', 'pridej.ulozit': '', 'pridej.ulozeno': 5 });
  assert.equal(t('oznameni.nova', { pocet: 3 }), 'Mám pro tebe tahák a 3 otázek.');
  assert.equal(t('pridej.ulozit'), 'Uložit');
  assert.equal(t('pridej.ulozeno'), 'Uloženo do Notionu.');
});

test('pozná prázdný, dlouhý i víceřádkový text a neznámou hodnotu', () => {
  assert.equal(chyba('pridej.ulozit', 'Ulož to'), null);
  assert.match(chyba('pridej.ulozit', '  '), /prázdný/);
  assert.match(chyba('pridej.ulozit', 'x'.repeat(81)), /81.*80/);
  assert.match(chyba('pridej.ulozit', 'a\nb'), /jednom řádku/);
  assert.equal(chyba('oznameni.den_predem', 'a\nb'), null);
  assert.match(chyba('oznameni.nova', 'Máš {kolik}'), /\{kolik\}.*\{pocet\}/);
  assert.match(chyba('oznameni.limit', 'Máš {kolik}'), /\{kolik\}/);
  assert.match(chyba('neco.jineho', 'a'), /neexistuje/);
});

test('výchozí texty samy projdou kontrolou', () => {
  for (const [klic, { popis, text }] of Object.entries(VYCHOZI)) {
    assert.ok(popis, klic);
    assert.equal(chyba(klic, text), null, klic);
  }
});

test('uložené úpravy projdou kontrolou', () => {
  const upravy = JSON.parse(readFileSync(new URL('../upravene.json', import.meta.url), 'utf8'));
  for (const [klic, text] of Object.entries(upravy)) assert.equal(chyba(klic, text), null, klic);
});
