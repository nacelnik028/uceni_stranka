import test from 'node:test';
import assert from 'node:assert/strict';
import { GeminiClient } from '../gemini.mjs';
import { QuotaError, SetupError } from '../chyby.mjs';

const ok = value => new Response(JSON.stringify({ candidates: [{ finishReason: 'STOP', content: { parts: [{ text: 'úvaha', thought: true }, { text: JSON.stringify(value) }] } }] }));
const limit = (delay, perDay = false) => new Response(JSON.stringify({ error: { code: 429, details: [
  { '@type': 'type.googleapis.com/google.rpc.QuotaFailure', violations: [{ quotaId: perDay ? 'GenerateRequestsPerDayPerProjectPerModel-FreeTier' : 'GenerateRequestsPerMinutePerProjectPerModel-FreeTier' }] },
  { '@type': 'type.googleapis.com/google.rpc.RetryInfo', retryDelay: delay },
] } }), { status: 429 });

function setup(responses, options = {}) {
  const calls = [];
  const waits = [];
  let now = 0;
  const client = new GeminiClient({
    key: 'tajny-klic', models: ['a', 'b'], minGapMs: 0,
    now: () => now, sleep: async ms => { waits.push(ms); now += ms; },
    fetch: async (url, request) => { calls.push({ model: url.match(/models\/([^:]+):/)[1], url, request }); return responses.shift()(); },
    ...options,
  });
  return { client, calls, waits };
}

test('pošle schéma a vrátí JSON bez textu úvahy; klíč jde v hlavičce, ne v adrese', async () => {
  const { client, calls } = setup([() => ok({ x: 1 })]);
  assert.deepEqual(await client.json('Zadání', { type: 'object' }), { x: 1 });
  const body = JSON.parse(calls[0].request.body);
  assert.deepEqual(body.generationConfig, { responseMimeType: 'application/json', responseJsonSchema: { type: 'object' } });
  assert.equal(calls[0].request.headers['x-goog-api-key'], 'tajny-klic');
  assert.ok(!calls[0].url.includes('tajny-klic'));
});

test('minutový limit přečká a zopakuje na stejném modelu', async () => {
  const { client, calls, waits } = setup([() => limit('17s'), () => ok({})]);
  await client.json('x', {});
  assert.deepEqual(calls.map(c => c.model), ['a', 'a']);
  assert.ok(waits.some(ms => ms >= 17000));
});

test('po denním limitu přejde na záložní model a zůstane u něj', async () => {
  const { client, calls } = setup([() => limit('3600s', true), () => ok({}), () => ok({})]);
  await client.json('x', {});
  await client.json('y', {});
  assert.deepEqual(calls.map(c => c.model), ['a', 'b', 'b']);
});

test('když dojdou všechny modely, ohlásí vyčerpaný limit', async () => {
  const { client } = setup([() => limit('9s', true), () => limit('9s', true)]);
  await assert.rejects(client.json('x', {}), QuotaError);
});

test('poškozený nebo useknutý JSON zkusí ještě jednou', async () => {
  const broken = () => new Response(JSON.stringify({ candidates: [{ finishReason: 'MAX_TOKENS', content: { parts: [{ text: '{"x":' }] } }] }));
  const { client, calls } = setup([broken, () => ok({ x: 2 })]);
  assert.deepEqual(await client.json('x', {}), { x: 2 });
  assert.equal(calls.length, 2);
});

test('mezi požadavky drží rozestup', async () => {
  const { client, waits } = setup([() => ok({}), () => ok({})], { minGapMs: 13000 });
  await client.json('x', {});
  await client.json('y', {});
  assert.deepEqual(waits, [13000]);
});

test('neexistující modely nehlásí jako vyčerpaný limit, ale jako chybu nastavení', async () => {
  const gone = () => new Response('{}', { status: 404 });
  const { client } = setup([gone, gone]);
  await assert.rejects(client.json('x', {}), error => error instanceof SetupError && /nastaveni\.json/.test(error.message));
});

test('když model jen padá, není to ani limit, ani špatné nastavení', async () => {
  const down = () => new Response('{}', { status: 503 });
  const { client } = setup(Array.from({ length: 8 }, () => down));
  await assert.rejects(client.json('x', {}), error => !(error instanceof QuotaError) && !(error instanceof SetupError));
});

test('každý dotaz i čekání zapíše do výpisu, bez klíče a bez textu zadání', async () => {
  const lines = [];
  const { client } = setup([() => limit('17s'), () => ok({})], { log: line => lines.push(line) });
  await client.json('tajne zadani', {});
  assert.match(lines[0], /a: 429 .*PerMinute.*čekám 18 s/);
  assert.match(lines[1], /a: 200/);
  assert.ok(!lines.join().includes('tajny-klic') && !lines.join().includes('tajne zadani'));
});

test('když se spojení zasekne nebo spadne, zkusí to znovu', async () => {
  const lines = [];
  const { client, calls } = setup([() => { throw new DOMException('vypršel čas', 'TimeoutError'); }, () => ok({ x: 3 })], { log: line => lines.push(line) });
  assert.deepEqual(await client.json('x', {}), { x: 3 });
  assert.ok(calls[0].request.signal instanceof AbortSignal);
  assert.match(lines[0], /TimeoutError/);
});

test('odmítnutý klíč řekne i důvod od Googlu, ale klíč neprozradí', async () => {
  const { client } = setup([() => new Response(JSON.stringify({ error: { code: 403, status: 'PERMISSION_DENIED', message: 'Project of tajny-klic was denied access.', details: [{ '@type': 'type.googleapis.com/google.rpc.ErrorInfo', reason: 'ACCESS_DENIED' }] } }), { status: 403 })]);
  await assert.rejects(client.json('x', {}), error => error instanceof SetupError
    && /403/.test(error.message) && /ACCESS_DENIED/.test(error.message) && /was denied access/.test(error.message) && !error.message.includes('tajny-klic'));
});

test('špatný požadavek nesvede na klíč a ukáže důvod', async () => {
  const { client } = setup([() => new Response('{"error":{"status":"INVALID_ARGUMENT","message":"Unknown name x (tajny-klic)"}}', { status: 400 })]);
  await assert.rejects(client.json('x', {}), error => /Unknown name x/.test(error.message) && !/GEMINI_API_KEY|tajny-klic/.test(error.message));
});

test('neplatný klíč ohlásí srozumitelně a klíč neprozradí', async () => {
  const { client } = setup([() => new Response('{"error":{"message":"API key not valid: tajny-klic"}}', { status: 400 })]);
  await assert.rejects(client.json('x', {}), error => error instanceof SetupError && /GEMINI_API_KEY/.test(error.message) && !error.message.includes('tajny-klic'));
});
