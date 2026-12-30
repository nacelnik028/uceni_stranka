import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { request } from 'node:http';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { test } from 'node:test';
import { vytvorEditor } from '../editor.mjs';

const git = (cwd, ...args) => execFileSync('git', args, { cwd, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();
const SOUBOR = 'texty/upravene.json';

/* „GitHub“ (holý repozitář) a dvě kopie: moje a ta, do které mezitím píše bot */
function repozitare() {
  const dir = mkdtempSync(path.join(tmpdir(), 'editor-')), github = path.join(dir, 'github.git'), muj = path.join(dir, 'muj'), bot = path.join(dir, 'bot');
  git(dir, 'init', '-q', '--bare', '-b', 'main', github);
  const klon = kam => {
    git(dir, 'clone', '-q', '-c', 'core.autocrlf=false', github, kam);
    for (const [klic, hodnota] of [['user.name', 'Test'], ['user.email', 'test@example.com'], ['commit.gpgsign', 'false']]) git(kam, 'config', klic, hodnota);
  };
  klon(muj);
  git(muj, 'checkout', '-q', '-B', 'main');
  mkdirSync(path.join(muj, 'texty'));
  writeFileSync(path.join(muj, SOUBOR), '{}\n');
  writeFileSync(path.join(muj, 'jiny.txt'), 'a\n');
  git(muj, 'add', '.');
  git(muj, 'commit', '-qm', 'začátek');
  git(muj, 'push', '-q', '-u', 'origin', 'main');
  klon(bot);
  return { muj, bot, naGithubu: soubor => git(github, 'show', `main:${soubor}`), commity: () => git(github, 'log', '--format=%s', 'main').split('\n') };
}

async function spust(root, volby) {
  const editor = await vytvorEditor({ root, ...volby });
  await new Promise(hotovo => editor.listen(0, '127.0.0.1', hotovo));
  const { port } = editor.address(), adresa = `http://127.0.0.1:${port}`;
  const posli = async (cesta, telo, hlavicky) => {
    const odpoved = await fetch(adresa + cesta, { method: 'POST', headers: { 'Content-Type': 'application/json', Origin: adresa, ...hlavicky }, body: JSON.stringify(telo) });
    return { status: odpoved.status, ...await odpoved.json() };
  };
  return { adresa, port, posli, nacti: async cesta => (await fetch(adresa + cesta)).json(), zavri: () => new Promise(hotovo => { editor.close(hotovo); editor.closeAllConnections(); }) };
}
const ulozene = root => JSON.parse(readFileSync(path.join(root, SOUBOR), 'utf8'));

test('platnou úpravu hned uloží, špatnou vysvětlí a neuloží', async () => {
  const { muj } = repozitare(), editor = await spust(muj);
  try {
    assert.equal((await editor.nacti('/api/stav')).zmen, 0);
    const odpoved = await editor.posli('/api/upravy', { upravy: { 'pridej.ulozeno': 'Máš to tam.', 'pridej.ulozit': '', 'pridej.ukladam': 'Ukládám…' } });
    assert.deepEqual(ulozene(muj), { 'pridej.ulozeno': 'Máš to tam.' }); // text stejný jako výchozí není úprava
    assert.deepEqual(Object.keys(odpoved.chyby), ['pridej.ulozit']);
    assert.equal(odpoved.zmen, 1);
    assert.ok(JSON.stringify(odpoved.ukazky.find(scena => scena.id === 'pridej-ulozeno').zprava).includes('Máš to tam.'));
    await editor.posli('/api/upravy', { upravy: {} });
    assert.deepEqual(ulozene(muj), {});
  } finally { await editor.zavri(); }
});

test('rozepsaný chybný text nesmaže poslední dobrou verzi', async () => {
  const { muj } = repozitare(), editor = await spust(muj);
  try {
    await editor.posli('/api/upravy', { upravy: { 'oznameni.nova': 'Je tu {pocet} otázek.' } });
    const odpoved = await editor.posli('/api/upravy', { upravy: { 'oznameni.nova': 'Je tu {poc} otázek.' } });
    assert.deepEqual(ulozene(muj), { 'oznameni.nova': 'Je tu {pocet} otázek.' });
    assert.deepEqual(Object.keys(odpoved.chyby), ['oznameni.nova']);
  } finally { await editor.zavri(); }
});

test('nasazení pošle na GitHub jen texty, i když tam mezitím psal bot a mám rozdělanou jinou práci', async () => {
  const { muj, bot, naGithubu, commity } = repozitare();
  writeFileSync(path.join(bot, 'stranka.html'), 'nová');
  git(bot, 'add', '.');
  git(bot, 'commit', '-qm', 'stránka na test');
  git(bot, 'push', '-q');
  writeFileSync(path.join(muj, 'jiny.txt'), 'rozdělané\n');
  const editor = await spust(muj);
  try {
    await editor.posli('/api/upravy', { upravy: { 'pridej.ulozeno': 'Máš to tam.' } });
    const odpoved = await editor.posli('/api/nasadit', {});
    assert.equal(odpoved.chyba, undefined);
    assert.equal(odpoved.zmen, 0);
    assert.match(odpoved.sha, /^[0-9a-f]{40}$/);
    assert.deepEqual(JSON.parse(naGithubu(SOUBOR)), { 'pridej.ulozeno': 'Máš to tam.' });
    assert.deepEqual([naGithubu('jiny.txt'), naGithubu('stranka.html')], ['a', 'nová']);
    assert.equal(commity().length, 3);
    assert.equal(readFileSync(path.join(muj, 'jiny.txt'), 'utf8'), 'rozdělané\n');
    assert.match((await editor.posli('/api/nasadit', {})).chyba, /Není co nasadit/);
  } finally { await editor.zavri(); }
});

test('cizí nenahrané commity a jinou větev nenasadí', async () => {
  const { muj, commity } = repozitare(), editor = await spust(muj);
  try {
    await editor.posli('/api/upravy', { upravy: { 'pridej.ulozeno': 'Máš to tam.' } });
    writeFileSync(path.join(muj, 'jiny.txt'), 'b\n');
    git(muj, 'commit', '-qm', 'moje práce', '--', 'jiny.txt');
    assert.match((await editor.posli('/api/nasadit', {})).chyba, /nenahrané commity/);
    git(muj, 'checkout', '-q', '-b', 'pokus');
    assert.match((await editor.posli('/api/nasadit', {})).chyba, /větev pokus/);
    assert.equal(commity().length, 1);
  } finally { await editor.zavri(); }
});

test('když se nahrání nepovede, jde to zkusit znovu', async () => {
  const { muj, naGithubu } = repozitare(), editor = await spust(muj);
  try {
    await editor.posli('/api/upravy', { upravy: { 'pridej.ulozeno': 'Máš to tam.' } });
    const adresa = git(muj, 'remote', 'get-url', 'origin');
    git(muj, 'remote', 'set-url', '--push', 'origin', path.join(muj, 'neni'));
    assert.match((await editor.posli('/api/nasadit', {})).chyba, /GitHub/);
    git(muj, 'remote', 'set-url', '--push', 'origin', adresa);
    assert.equal((await editor.posli('/api/nasadit', {})).chyba, undefined);
    assert.ok(naGithubu(SOUBOR).includes('Máš to tam.'));
  } finally { await editor.zavri(); }
});

test('řekne, jak dopadlo nasazení na GitHubu', async () => {
  const { muj } = repozitare(), odpovedi = [[], [{ status: 'in_progress', conclusion: null, html_url: 'u' }], [{ status: 'completed', conclusion: 'success', html_url: 'u' }], [{ status: 'completed', conclusion: 'failure', html_url: 'u' }]];
  const adresy = [];
  const editor = await spust(muj, { repo: 'nekdo/web', fetch: async url => { adresy.push(String(url)); return Response.json({ workflow_runs: odpovedi.shift() }); } });
  try {
    const sha = 'a'.repeat(40), stavy = [];
    for (let i = 0; i < 4; i += 1) stavy.push((await editor.nacti(`/api/nasazeni?sha=${sha}`)).stav);
    assert.deepEqual(stavy, ['ceka', 'bezi', 'hotovo', 'chyba']);
    assert.ok(adresy[0].includes('/repos/nekdo/web/') && adresy[0].includes(sha));
    assert.equal((await fetch(`${editor.adresa}/api/nasazeni?sha=x/../y`)).status, 400);
  } finally { await editor.zavri(); }
});

test('jiná webová stránka editor ovládat nemůže', async () => {
  const { muj } = repozitare(), editor = await spust(muj);
  try {
    const telo = { upravy: { 'pridej.ulozeno': 'Zlo' } };
    assert.equal((await editor.posli('/api/upravy', telo, { Origin: 'https://zlo.cz' })).status, 403);
    assert.equal((await editor.posli('/api/upravy', telo, { 'Content-Type': 'text/plain' })).status, 403);
    // podvržené jméno počítače (DNS rebinding)
    const status = await new Promise(hotovo => request({ port: editor.port, host: '127.0.0.1', path: '/api/stav', headers: { Host: 'zlo.cz' } }, odpoved => { odpoved.resume(); hotovo(odpoved.statusCode); }).end());
    assert.equal(status, 403);
    assert.deepEqual(ulozene(muj), {});
    assert.equal((await fetch(`${editor.adresa}/../bot/index.mjs`)).status, 404);
  } finally { await editor.zavri(); }
});
