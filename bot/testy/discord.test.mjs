import test from 'node:test';
import assert from 'node:assert/strict';
import { buildMessage, statusMessage, sendMessage } from '../discord.mjs';
import { SetupError } from '../chyby.mjs';

const site = 'https://example.github.io/uceni_stranka/';
const item = extra => ({ kind: 'davka', code: 'PSI', title: 'Písemka z PSI – VLANy', daysLeft: 3, file: 'test-psi.html', questions: 60, ...extra });

test('běžný den pošle odkaz na dnešní dávku', () => {
  const { content, allowed_mentions: mentions } = buildMessage([item()], site);
  assert.match(content, /\*\*PSI za 3 dny\*\*/);
  assert.ok(content.includes(`](<${site}test-psi.html#/psi/dnes>)`));
  assert.deepEqual(mentions, { parse: [] });
});

test('nová stránka oznámí, kolik toho je', () => {
  const { content } = buildMessage([item({ kind: 'nova', daysLeft: 5 })], site);
  assert.match(content, /PSI za 5 dní/);
  assert.match(content, /60 otázek/);
  assert.ok(content.includes('#/psi/t/vse/sheet>'));
});

test('den před testem pošle na chyby a zkušební test', () => {
  const { content } = buildMessage([item({ daysLeft: 1 })], site);
  assert.match(content, /PSI zítra/);
  assert.ok(content.includes('#/psi/chyby>') && content.includes('#/psi/test>'));
  assert.ok(!content.includes('/dnes>'));
});

test('ručně dělaná stránka dostane odkaz beze změny', () => {
  assert.ok(buildMessage([item({ kind: 'rucni', file: 'test-hw-kyb.html#/osy' })], site).content.includes(`(<${site}test-hw-kyb.html#/osy>)`));
});

test('co nejde připravit, řekne na rovinu', () => {
  const { content } = buildMessage([item({ kind: 'bezZapisu', code: 'ELE' }), item({ kind: 'neznamy', code: null }), item({ kind: 'limit' }), item({ kind: 'chyba' })], site);
  assert.match(content, /ELE za 3 dny[\s\S]*nemáš v Notionu zápisy/);
  assert.match(content, /doplň[\s\S]*Předmět/i);
  assert.match(content, /limit Gemini/);
});

test('název testu nemůže rozbít formátování ani překročit délku zprávy', () => {
  const { content } = buildMessage(Array.from({ length: 30 }, () => item({ kind: 'nova', title: '[x](http://zlo.cz) **@everyone**'.padEnd(150, 'a') })), site);
  assert.ok(content.length <= 2000);
  assert.ok(!content.includes('](http://zlo.cz)'));
});

test('bez testů není co posílat', () => {
  assert.equal(buildMessage([], site), null);
});

test('stavová zpráva nikoho neoznačí', () => {
  assert.deepEqual(statusMessage('Bot běží.'), { content: 'Bot běží.', allowed_mentions: { parse: [] } });
});

test('odešle zprávu a při omezení počká podle Discordu', async () => {
  const waits = [];
  const bodies = [];
  const replies = [new Response('{"retry_after":1.5}', { status: 429 }), new Response(null, { status: 204 })];
  await sendMessage('https://discord.com/api/webhooks/1/tajne', { content: 'ahoj' }, { sleep: async ms => { waits.push(ms); }, fetch: async (url, options) => { bodies.push(JSON.parse(options.body)); return replies.shift(); } });
  assert.deepEqual(bodies.map(body => body.content), ['ahoj', 'ahoj']);
  assert.deepEqual(waits, [1500]);
});

test('neplatný webhook odmítne a adresu neprozradí', async () => {
  const hides = error => error instanceof SetupError && /DISCORD_WEBHOOK/.test(error.message) && !error.message.includes('tajne');
  await assert.rejects(sendMessage('https://zlo.cz/tajne', {}, { fetch: async () => assert.fail('nemá se volat') }), hides);
  await assert.rejects(sendMessage('https://discord.com/api/webhooks/1/tajne', {}, { fetch: async () => new Response('', { status: 404 }) }), hides);
});

const task = extra => ({ kind: 'ukol', title: 'DÚ z NEJ – cv. 1', url: 'https://app.notion.com/p/ukol1', ...extra });

test('úkoly na zítra vypíše pohromadě a s odkazem na odškrtnutí', () => {
  const { content } = buildMessage([item(), task(), task({ title: 'Prezentace', url: 'https://app.notion.com/p/ukol2' })], site);
  assert.match(content, /\*\*Na zítra nemáš odškrtnuto:\*\*\n- DÚ z NEJ – cv\. 1 · \[odškrtnout\]\(<https:\/\/app\.notion\.com\/p\/ukol1>\)\n- Prezentace · /);
  assert.match(content, /PSI za 3 dny/);
});

test('úkoly přijdou, i když žádný test není, a hodně úkolů se nevypisuje celých', () => {
  const { content } = buildMessage(Array.from({ length: 12 }, () => task({ title: '*_'.repeat(200) })), site);
  assert.ok(content.length <= 2000);
  assert.match(content, /a další 4$/);
});

test('doplněné otázky oznámí se správným tvarem a odkazem na nové téma', () => {
  const text = added => buildMessage([item({ added, topic: 't3' })], site).content;
  assert.match(text(1), /Přibyla 1 otázka z nových zápisů/);
  assert.match(text(3), /Přibyly 3 otázky/);
  assert.match(text(6), /Přibylo 6 otázek/);
  assert.ok(text(3).includes('#/psi/t/t3/sheet>') && text(3).includes('#/psi/dnes>'));
  assert.match(buildMessage([item({ failed: true, daysLeft: 1 })], site).content, /nové zápisy[\s\S]*nepovedlo/i);
});

test('dva a víc testů dostane jednu společnou dávku, nejbližší test první', () => {
  const { content } = buildMessage([
    item({ daysLeft: 1, file: 'test-psi-2027-01-06.html' }),
    item({ code: 'HW', file: 'test-hw-kyb.html', kind: 'rucni' }),
    item({ code: 'VWA', daysLeft: 5, kind: 'nova', file: 'test-vwa-2027-01-11.html' }),
    item({ code: 'ELE', kind: 'bezZapisu' }),
    item({ code: 'ZDB', daysLeft: 5, file: 'test-zdb-2027-01-11.html' }),
  ], site);
  assert.ok(content.startsWith(`**Společná dávka (15 otázek)**\nPSI, VWA, ZDB – nejvíc z toho, co píšeš nejdřív. [Začít](<${site}test-psi-2027-01-06.html#/psi/spolecna/test-vwa-2027-01-11+test-zdb-2027-01-11>)`));
  assert.ok(!content.includes('/dnes>'), 'jednotlivé dávky už jsou navíc');
  assert.ok(content.includes('#/psi/chyby>') && content.includes('#/zdb/t/vse/sheet>'));
});

test('týden s osmi testy a úkoly se vejde do jedné zprávy', () => {
  const tests = Array.from({ length: 8 }, (_, i) => item({ title: 'Písemka na docela dlouhé téma', daysLeft: 1 + (i % 5), file: `test-psi-2027-01-0${i}.html` }));
  const { content } = buildMessage([task(), task(), ...tests], 'https://nacelnik028.github.io/uceni_stranka/');
  assert.ok(content.length <= 2000);
  assert.equal(content.match(/PSI z(a|ítra)/g).length, 8);
});
