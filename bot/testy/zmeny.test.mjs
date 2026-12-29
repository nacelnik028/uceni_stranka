import test from 'node:test';
import assert from 'node:assert/strict';
import { fingerprint, findNew } from '../zmeny.mjs';

const old = '## Porty\n- Access port patří do jedné VLAN.\n- Trunk nese víc VLAN.';

test('beze změny nehlásí nic, ani když se změní jen odsazení, odrážky a pořadí', () => {
  const seen = fingerprint([old]);
  assert.equal(findNew(old, seen), null);
  assert.equal(findNew('Trunk nese  víc VLAN.\n  - Access port patří do jedné VLAN.', seen), null);
});

test('označí jen řádky, které přibyly nebo se změnily', () => {
  assert.deepEqual(findNew(`${old}\n- Uplink vede k dalšímu switchi.`, fingerprint([old])), {
    marked: `${old}\n[NOVÉ] - Uplink vede k dalšímu switchi.`,
    fresh: '- Uplink vede k dalšímu switchi.',
  });
});

test('otisk neobsahuje text zápisu a opakované řádky ukládá jednou', () => {
  const print = fingerprint([old, old]);
  assert.match(print, /^([0-9a-f]{6}){3}$/);
});
