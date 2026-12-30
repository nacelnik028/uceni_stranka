/* Editor zpráv bota: spouští ho upravit-texty.cmd. Běží jen na tomhle počítači, ukládá do upravene.json
   a na kliknutí změny nahraje na GitHub, odkud se bot nasadí. */
import { execFile, spawn } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';
import { createServer } from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { promisify } from 'node:util';
import { ukazky } from './sceny.mjs';
import { chyba, VYCHOZI } from './texty.mjs';

const TADY = path.dirname(fileURLToPath(import.meta.url));
const PORT = 8425;
const SOUBOR = 'texty/upravene.json';
const MAX_TELO = 200000;
const spustit = promisify(execFile);

class Potiz extends Error {}

/* Jen známé a platné texty, které se od výchozích liší, v pořadí jako ve vychozi.json.
   U rozepsaného chybného textu zůstane, co bylo uložené naposled. */
function rozdel(upravy, ulozene) {
  const platne = {}, chyby = {};
  for (const [klic, { text }] of Object.entries(VYCHOZI)) {
    if (!Object.hasOwn(upravy, klic) || upravy[klic] === text) continue;
    const proc = chyba(klic, upravy[klic]);
    if (proc) chyby[klic] = proc;
    const pouzit = proc ? ulozene[klic] : upravy[klic];
    if (pouzit !== undefined) platne[klic] = pouzit;
  }
  return { platne, chyby };
}

export async function vytvorEditor({ root, repo, fetch = globalThis.fetch }) {
  const soubor = path.join(root, SOUBOR);
  const git = async (...args) => (await spustit('git', args, { cwd: root, encoding: 'utf8', windowsHide: true, env: { ...process.env, GIT_TERMINAL_PROMPT: '0' } })).stdout.trim();
  const nacti = () => JSON.parse(readFileSync(soubor, 'utf8'));
  repo ??= (await git('remote', 'get-url', 'origin').catch(() => '')).match(/github\.com[/:]([\w.-]+\/[\w.-]+?)(?:\.git)?$/)?.[1];

  let nasazene = {};
  const zjistiNasazene = async () => { nasazene = JSON.parse(await git('show', `origin/main:${SOUBOR}`).catch(() => '{}')); };
  await zjistiNasazene();

  function stav(chyby = {}) {
    const upravy = nacti();
    const zmen = Object.keys(VYCHOZI).filter(klic => upravy[klic] !== nasazene[klic]).length;
    return { upravy, nasazene, chyby, zmen, ukazky: ukazky(upravy) };
  }

  function uloz(upravy) {
    if (!upravy || typeof upravy !== 'object') throw new Potiz('Chybí úpravy.');
    const ulozene = nacti();
    const { platne, chyby } = rozdel(upravy, ulozene);
    if (JSON.stringify(platne) !== JSON.stringify(ulozene)) writeFileSync(soubor, `${JSON.stringify(platne, null, 2)}\n`);
    return stav(chyby);
  }

  async function nasad() {
    const vetev = await git('rev-parse', '--abbrev-ref', 'HEAD');
    if (vetev !== 'main') throw new Potiz(`V repozitáři je otevřená větev ${vetev}. Nasazuje se jen z main, přepni ji a zkus to znovu.`);
    await git('fetch', '-q', 'origin', 'main').catch(() => { throw new Potiz('GitHub neodpovídá. Zkontroluj internet a zkus to znovu.'); });
    const cizi = (await git('diff', '--name-only', 'origin/main...HEAD')).split('\n').filter(jmeno => jmeno && jmeno !== SOUBOR);
    if (cizi.length) throw new Potiz('V repozitáři jsou jiné nenahrané commity. Nejdřív je pushni, ať se s texty nenasadí i ony.');
    if (await git('status', '--porcelain', '--', SOUBOR)) {
      await git('add', '--', SOUBOR);
      await git('commit', '-q', '-m', 'feat(texty): úprava zpráv bota', '--', SOUBOR);
    }
    if (await git('rev-list', '--count', 'origin/main..HEAD') === '0') throw new Potiz('Není co nasadit, na GitHubu už je všechno.');
    if (await git('rev-list', '--count', 'HEAD..origin/main') !== '0') {
      await git('rebase', '-q', '--autostash', 'origin/main').catch(async error => {
        console.error(error.stderr); // do okna, ze kterého editor běží
        await git('rebase', '--abort').catch(() => {});
        throw new Potiz('Texty se mezitím změnily i na GitHubu a nejdou spojit. Srovnej repozitář ručně.');
      });
    }
    await git('push', '-q', 'origin', 'HEAD:main').catch(() => { throw new Potiz('Nahrání na GitHub se nepovedlo. Úpravy jsou uložené, zkus to znovu.'); });
    await zjistiNasazene();
    return { ...stav(), sha: await git('rev-parse', 'HEAD') };
  }

  async function nasazeni(sha) {
    if (!/^[0-9a-f]{40}$/.test(sha ?? '')) throw new Potiz('Neplatný commit.');
    if (!repo) return { stav: 'nevim' };
    const odpoved = await fetch(`https://api.github.com/repos/${repo}/actions/workflows/discord-bot.yml/runs?head_sha=${sha}`, { headers: { Accept: 'application/vnd.github+json' } });
    if (!odpoved.ok) return { stav: 'nevim', url: `https://github.com/${repo}/actions` };
    const [beh] = (await odpoved.json()).workflow_runs ?? [];
    if (!beh) return { stav: 'ceka' };
    return { stav: beh.status !== 'completed' ? 'bezi' : beh.conclusion === 'success' ? 'hotovo' : 'chyba', url: beh.html_url };
  }

  const cesty = {
    'GET /api/stav': () => ({ vychozi: VYCHOZI, ...stav() }),
    'GET /api/nasazeni': ({ dotaz }) => nasazeni(dotaz.get('sha')),
    'POST /api/upravy': ({ telo }) => uloz(telo.upravy),
    'POST /api/nasadit': () => nasad(),
  };

  async function precti(pozadavek) {
    let text = '';
    for await (const kus of pozadavek.setEncoding('utf8')) {
      text += kus;
      if (text.length > MAX_TELO) throw new Potiz('Moc dlouhé.');
    }
    return JSON.parse(text);
  }

  return createServer(async (pozadavek, odpoved) => {
    const posli = (status, telo, typ = 'application/json') => {
      odpoved.writeHead(status, {
        'Content-Type': `${typ}; charset=utf-8`, 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff',
        'Content-Security-Policy': "default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; connect-src 'self'; frame-ancestors 'none'; base-uri 'none'; form-action 'none'",
      });
      odpoved.end(typ === 'application/json' ? JSON.stringify(telo) : telo);
    };
    try {
      const { host, origin, 'content-type': typ } = pozadavek.headers;
      const { port } = pozadavek.socket.address();
      // ovládat ho smí jen vlastní stránka, ne jiný web otevřený ve stejném prohlížeči
      const domaci = [`127.0.0.1:${port}`, `localhost:${port}`].includes(host);
      const vlastni = pozadavek.method === 'GET' || (origin === `http://${host}` && typ === 'application/json');
      if (!domaci || !vlastni) return posli(403, { chyba: 'Odsud editor ovládat nejde.' });
      const { pathname, searchParams } = new URL(pozadavek.url, `http://${host}`);
      if (pozadavek.method === 'GET' && pathname === '/') return posli(200, readFileSync(path.join(TADY, 'editor.html')), 'text/html');
      const akce = cesty[`${pozadavek.method} ${pathname}`];
      if (!akce) return posli(404, { chyba: 'Tady nic není.' });
      return posli(200, await akce({ dotaz: searchParams, telo: pozadavek.method === 'POST' ? await precti(pozadavek) : null }));
    } catch (error) {
      if (!(error instanceof Potiz)) console.error(error.message);
      return posli(error instanceof Potiz ? 400 : 500, { chyba: error instanceof Potiz ? error.message : `Něco se pokazilo: ${error.message}` });
    }
  });
}

function otevri(adresa) {
  if (process.argv.includes('--bez-prohlizece')) return;
  const [program, ...args] = process.platform === 'win32' ? ['cmd', '/c', 'start', '', adresa] : [process.platform === 'darwin' ? 'open' : 'xdg-open', adresa];
  spawn(program, args, { stdio: 'ignore', detached: true }).on('error', () => {}).unref();
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const adresa = `http://127.0.0.1:${PORT}`;
  const editor = await vytvorEditor({ root: path.dirname(TADY) });
  editor.on('error', error => {
    if (error.code !== 'EADDRINUSE') throw error;
    console.log('Editor už běží v jiném okně, otevírám ho v prohlížeči.');
    otevri(adresa);
  });
  editor.listen(PORT, '127.0.0.1', () => {
    console.log(`\n  Editor zpráv bota:  ${adresa}\n\n  Tohle okno nech otevřené, dokud texty upravuješ.\n`);
    otevri(adresa);
  });
}
