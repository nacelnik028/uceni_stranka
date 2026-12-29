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
