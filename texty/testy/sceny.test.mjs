import assert from 'node:assert/strict';
import { test } from 'node:test';
import { bezZnacek, SCENY, ukazky } from '../sceny.mjs';
import { nastav, t, VYCHOZI } from '../texty.mjs';

test('každý text jde v editoru najít aspoň v jedné ukázce', () => {
  const videt = new Set(ukazky({}).flatMap(scena => scena.klice));
  assert.deepEqual(Object.keys(VYCHOZI).filter(klic => !videt.has(klic)), []);
});

test('ukázky mají různá id a značky jdou odstranit beze zbytku', () => {
  assert.equal(new Set(SCENY.map(scena => scena.id)).size, SCENY.length);
  for (const { id, zprava } of ukazky({})) assert.doesNotMatch(bezZnacek(JSON.stringify(zprava)), /[\uE000-\uF8FF]/, id);
});

test('úprava je v náhledu vidět a boti pak dál píšou bez značek', () => {
  const nova = ukazky({ 'oznameni.nova': 'Je tu {pocet} otázek!' }).find(scena => scena.id === 'nova');
  assert.match(bezZnacek(nova.zprava.embeds[0].description), /^Je tu 60 otázek!/);
  nastav({});
  assert.equal(t('pridej.ulozeno'), 'Uloženo do Notionu.');
});
