import test from 'node:test';
import assert from 'node:assert/strict';
import { buildErrors, buildMessage, statusMessage, sendMessage } from '../discord.mjs';
import { SetupError } from '../chyby.mjs';
import { nastav } from '../../texty/texty.mjs';

nastav({}); // výchozí texty, ať testy neshodí úprava z editoru

const site = 'https://example.github.io/uceni_stranka/';
const item = extra => ({ kind: 'davka', code: 'PSI', title: 'Písemka z PSI – VLANy', date: '2027-01-06', daysLeft: 3, file: 'test-psi.html', questions: 60, ...extra });
/* celá zpráva jako text: nadpis a pod ním karty */
const build = (items, web = site) => {
  const message = buildMessage(items, web);
  const cards = message.embeds.map(card => [card.author?.name, card.title, card.description].filter(Boolean).join('\n'));
  return { ...message, cards, text: [message.content, ...cards].join('\n\n') };
};

test('zpráva vypadá jako oznámení: velký nadpis a pod ním karta testu', () => {
  assert.deepEqual(buildMessage([item({ kind: 'nova', daysLeft: 8, questions: 42 })], site), {
    content: '# 📢 Za 8 dní píšeš z PSI',
    embeds: [{
      color: 0x5865f2,
      author: { name: 'PSI · středa 6. 1.' },
      title: 'Písemka z PSI – VLANy',
      description: `Mám pro tebe tahák a 42 otázek.\n\n**[Tahák](${site}test-psi.html#/psi/t/vse/sheet)** · **[Dnešní dávka](${site}test-psi.html#/psi/dnes)**`,
    }],
    allowed_mentions: { parse: [] },
  });
});

test('nadpis mluví o nejbližším testu a karta zčervená, když se blíží', () => {
  const look = extra => { const { content, embeds } = build([item(extra)]); return [content, embeds[0].color]; };
  assert.deepEqual(look({ daysLeft: 1 }), ['# 📢 Zítra píšeš z PSI', 0xed4245]);
  assert.deepEqual(look({ daysLeft: 3 }), ['# 📢 Za 3 dny píšeš z PSI', 0xf0a030]);
  assert.deepEqual(look({ kind: 'neznamy', code: null }), ['# 📢 Za 3 dny píšeš test', 0x80848e]);
  assert.equal(build([item({ code: 'ZDB' })]).content, '# 📢 Za 3 dny píšeš ze ZDB');
});

test('běžný den pošle odkaz na dnešní dávku', () => {
  assert.ok(build([item()]).text.includes(`](${site}test-psi.html#/psi/dnes)`));
});

test('nová stránka oznámí, kolik toho je', () => {
  const { text } = build([item({ kind: 'nova', daysLeft: 5 })]);
  assert.match(text, /60 otázek/);
  assert.ok(text.includes('#/psi/t/vse/sheet)'));
});

test('den před testem pošle na chyby a zkušební test', () => {
  const { text } = build([item({ daysLeft: 1 })]);
  assert.ok(text.includes('#/psi/chyby)') && text.includes('#/psi/test)'));
  assert.ok(!text.includes('/dnes)'));
});

test('ručně dělaná stránka dostane odkaz beze změny', () => {
  assert.ok(build([item({ kind: 'rucni', file: 'test-hw-kyb.html#/osy' })]).text.includes(`(${site}test-hw-kyb.html#/osy)`));
});

test('co nejde připravit, řekne na rovinu', () => {
  const { cards } = build([item({ kind: 'bezZapisu', code: 'ELE' }), item({ kind: 'neznamy', code: null })]);
  assert.match(cards[0], /^ELE · středa 6\. 1\.[\s\S]*nemáš v Notionu zápisy/);
  assert.match(cards[1], /^středa 6\. 1\.[\s\S]*doplň[\s\S]*Předmět/i);
});

test('chyby jdou jen do vlastní zprávy, v oznámení zůstane test bez nich', () => {
  const items = [item({ kind: 'limit', code: 'HW' }), item({ kind: 'chyba', code: 'OSY' }), item({ failed: true }), item({ kind: 'bezZapisu', code: 'ELE' }), task()];
  const { content, embeds } = buildErrors(items);
  assert.match(content, /problém/);
  assert.deepEqual(embeds.map(card => card.author.name.split(' ')[0]), ['HW', 'OSY', 'PSI']);
  assert.match(embeds[0].description, /limit Gemini/);
  assert.match(embeds[1].description, /nepovedlo připravit/);
  assert.match(embeds[2].description, /nové zápisy[\s\S]*nepovedlo/i);

  const message = buildMessage(items, site);
  assert.equal(message.content, '# 📢 Za 3 dny píšeš z HW');
  assert.ok(message.embeds.some(card => card.author?.name.startsWith('OSY')), 'na test upozorní i tak');
  assert.doesNotMatch(JSON.stringify(message), /limit Gemini|nepovedlo/);
});

test('když se všechno povede, do kanálu pro chyby nic nejde', () => {
  assert.equal(buildErrors([item(), item({ kind: 'bezZapisu' }), item({ kind: 'neznamy', code: null }), task()]), null);
});

test('název testu nemůže rozbít formátování ani překročit délku zprávy', () => {
  const { text, embeds } = build(Array.from({ length: 30 }, () => item({ kind: 'nova', title: '[x](http://zlo.cz) **@everyone**'.padEnd(400, 'a') })));
  assert.ok(embeds.length <= 10 && text.length <= 6000); // limity Discordu
  for (const { title = '' } of embeds) assert.ok(title.length <= 256);
  assert.ok(!text.includes('](http://zlo.cz)'));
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
  await assert.rejects(sendMessage('https://zlo.cz/tajne', {}, { secret: 'DISCORD_WEBHOOK_CHYBY' }), /DISCORD_WEBHOOK_CHYBY/);
});

const task = extra => ({ kind: 'ukol', title: 'DÚ z NEJ – cv. 1', url: 'https://app.notion.com/p/ukol1', ...extra });

test('úkoly na zítra vypíše pohromadě a s odkazem na odškrtnutí', () => {
  const { cards, content } = build([item(), task(), task({ title: 'Prezentace', url: 'https://app.notion.com/p/ukol2' })]);
  assert.equal(cards[0], 'Na zítra nemáš odškrtnuto\n- DÚ z NEJ – cv. 1 · [odškrtnout](https://app.notion.com/p/ukol1)\n- Prezentace · [odškrtnout](https://app.notion.com/p/ukol2)');
  assert.equal(content, '# 📢 Za 3 dny píšeš z PSI');
});

test('úkoly přijdou, i když žádný test není, a hodně úkolů se nevypisuje celých', () => {
  const { content, text } = build(Array.from({ length: 12 }, () => task({ title: '*_'.repeat(200) })));
  assert.equal(content, '# 📌 Na zítra máš úkoly');
  assert.ok(text.length <= 6000);
  assert.match(text, /a další 4$/);
});

test('doplněné otázky oznámí se správným tvarem a odkazem na nové téma', () => {
  const text = added => build([item({ added, topic: 't3' })]).text;
  assert.match(text(1), /Přibyla 1 otázka z nových zápisů/);
  assert.match(text(3), /Přibyly 3 otázky/);
  assert.match(text(6), /Přibylo 6 otázek/);
  assert.ok(text(3).includes('#/psi/t/t3/sheet)') && text(3).includes('#/psi/dnes)'));
});

test('dva a víc testů dostane jednu společnou dávku, nejbližší test první', () => {
  const { text, cards } = build([
    item({ daysLeft: 1, file: 'test-psi-2027-01-06.html' }),
    item({ code: 'HW', file: 'test-hw-kyb.html', kind: 'rucni' }),
    item({ code: 'VWA', daysLeft: 5, kind: 'nova', file: 'test-vwa-2027-01-11.html' }),
    item({ code: 'ELE', kind: 'bezZapisu' }),
    item({ code: 'ZDB', daysLeft: 5, file: 'test-zdb-2027-01-11.html' }),
  ]);
  assert.equal(cards[0], `Společná dávka (15 otázek)\nPSI, VWA, ZDB – nejvíc z toho, co píšeš nejdřív.\n\n**[Začít](${site}test-psi-2027-01-06.html#/psi/spolecna/test-vwa-2027-01-11+test-zdb-2027-01-11)**`);
  assert.ok(!text.includes('/dnes)'), 'jednotlivé dávky už jsou navíc');
  assert.ok(text.includes('#/psi/chyby)') && text.includes('#/zdb/t/vse/sheet)'));
});

test('týden s osmi testy a úkoly se vejde do jedné zprávy', () => {
  const tests = Array.from({ length: 8 }, (_, i) => item({ title: 'Písemka na docela dlouhé téma', daysLeft: 1 + (i % 5), file: `test-psi-2027-01-0${i}.html` }));
  const { text, cards } = build([task(), task(), ...tests], 'https://nacelnik028.github.io/uceni_stranka/');
  assert.ok(text.length <= 6000);
  assert.equal(cards.length, 10); // společná dávka, úkoly a osm testů
});
