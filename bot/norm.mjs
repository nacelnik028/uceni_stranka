/* Stejná kontrola psaných odpovědí jako na stránce testu: načte se přímo ze šablony, ať se nerozejdou. */
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const template = readFileSync(new URL('./sablona.html', import.meta.url), 'utf8');
const source = template.match(/var Norm = \(function \(\) \{[\s\S]*?\n\}\)\(\);/)[0];
export const Norm = vm.runInNewContext(`${source}; Norm`);
