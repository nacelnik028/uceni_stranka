/* Denní otázka z IT: jednou denně ji pošle do kanálu z /kviz, počítá správné odpovědi a z nich žebříček a série.
   Série oznamuje do kanálu ze /serie, žebříček posílá ráno po otázce do kanálu ze /zebricek_kanal.
   Body drží objekt Kviz (Durable Object). Úložiště ROLE na to nestačí: zápis v něm je vidět až za chvíli,
   takže by dvě rychlá kliknutí mohla dát dva body. */
import { pragueNow } from './cas.mjs';
import { QUESTIONS } from './otazky.mjs';
import { api, lasting } from './role.mjs';
import { boardPost, quizIntro, quizQuestion, streakReached, streaksIntro } from './zpravy.mjs';

export const HOUR = 7; // v kolik ráno otázka přijde
export const STREAK_STEP = 5; // po kolika správných odpovědích v řadě se série oznámí

const SUBJECTS = [...QUESTIONS.keys()];
const pick = count => Math.floor(Math.random() * count);

function shuffle(list) {
  const mixed = [...list];
  for (let i = mixed.length - 1; i > 0; i -= 1) {
    const j = pick(i + 1);
    [mixed[i], mixed[j]] = [mixed[j], mixed[i]];
  }
  return mixed;
}

/* Další otázka. Předměty se střídají a v každém se otázka zopakuje, až když dojdou všechny; used = co už bylo. */
function draw({ n, used }) {
  const subject = SUBJECTS[n % SUBJECTS.length], all = QUESTIONS.get(subject);
  let left = all.filter(({ id }) => !used[subject]?.includes(id));
  if (!left.length) { used[subject] = []; left = all; }
  const { answer, ...question } = left[pick(left.length)];
  (used[subject] ??= []).push(question.id);
  const choices = shuffle(question.choices);
  return { ...question, choices, right: choices.indexOf(answer) };
}

/* Série platí, dokud člověk nevynechal otázku. Na dnešní ještě odpovědět nemusel. */
const streakOf = ({ streak, last }, n) => (last >= n - 1 ? streak : 0);

/* „stav“ = { channel, n, day, open, waiting, used }: n = kolikátá otázka je open (ta poslední v kanálu), day = den,
   za který je hotovo, waiting = vybraná otázka, která v kanálu ještě není.
   K tomu streaks = kanál ze /serie, boards = kanál ze /zebricek_kanal a boardDay = den, za který je žebříček hotový.
   „hrac:ID“ = { name, right, total, streak, last, chosen }: last a chosen = na kterou otázku naposled odpověděl a co. */
export class Kviz {
  constructor({ storage }) { this.storage = storage; }

  async fetch(request) {
    const [action, ...values] = await request.json();
    return Response.json(await this[action](...values) ?? null);
  }

  async state() { return { n: 0, used: {}, ...await this.storage.get('stav') }; }

  async setChannel(channel) {
    const { day, ...state } = await this.state();
    await this.storage.put('stav', { ...state, channel, day: state.waiting ? undefined : day }); // co se dnes nepovedlo, zkusí se znovu
  }

  async set(values) { await this.storage.put('stav', { ...await this.state(), ...values }); }

  /* Co poslat, nebo nic, když je kvíz vypnutý nebo je pro dnešek hotovo. */
  async next(day) {
    const state = await this.state();
    if (!state.channel || state.day === day) return undefined;
    if (!state.waiting) {
      state.waiting = draw(state);
      await this.storage.put('stav', state);
    }
    return { channel: state.channel, n: state.n + 1, question: state.waiting };
  }

  /* Pro dnešek hotovo. Když se otázka neposlala, počká na zítra a nikomu kvůli ní série neskončí. */
  async done(day, sent) {
    const { waiting, ...state } = await this.state();
    await this.storage.put('stav', sent ? { ...state, day, n: state.n + 1, open: waiting } : { ...state, day, waiting });
  }

  /* Počítá se jen první odpověď na poslední otázku. */
  async answer(n, chosen, { id, name }) {
    const { n: current, open: question, streaks } = await this.state();
    if (n !== current) return { late: true };
    const player = await this.storage.get(`hrac:${id}`) ?? { right: 0, total: 0, streak: 0, last: 0 };
    const repeated = player.last === n;
    if (!repeated) {
      const correct = chosen === question.right;
      Object.assign(player, {
        name, last: n, chosen, total: player.total + 1, right: player.right + (correct ? 1 : 0), streak: correct ? streakOf(player, n) + 1 : 0,
      });
      await this.storage.put(`hrac:${id}`, player);
    }
    const { right, total, streak } = player;
    return { question, repeated, correct: player.chosen === question.right, right, total, streak, streaks };
  }

  /* Ranní žebříček, nebo nic: chodí jednou denně, až když je v kanálu dnešní otázka. */
  async nextBoard(day) {
    const { boards, boardDay, day: asked, waiting } = await this.state();
    return boards && boardDay !== day && asked === day && !waiting ? { channel: boards, players: await this.board() } : undefined;
  }

  /* Od nejlepšího: správné odpovědi, pak série, pak míň pokusů. */
  async board() {
    const [{ n }, players] = await Promise.all([this.state(), this.storage.list({ prefix: 'hrac:' })]);
    return [...players].map(([key, { name, right, total, ...rest }]) => ({ id: key.slice(5), name, right, total, streak: streakOf(rest, n) }))
      .sort((a, b) => b.right - a.right || b.streak - a.streak || a.total - b.total);
  }
}

async function call({ KVIZ }, ...request) {
  const response = await KVIZ.get(KVIZ.idFromName('kviz')).fetch('https://kviz/', { method: 'POST', body: JSON.stringify(request) });
  return response.json();
}
export const answerQuiz = (env, n, chosen, person) => call(env, 'answer', n, chosen, person);
export const quizPlayers = env => call(env, 'board');

const say = (env, channel, message) => api(env, 'POST', `channels/${channel}/messages`, message);

/* Zapne kvíz, bez kanálu ho vypne. Nejdřív do kanálu napíše, ať se hned ukáže, že tam smí. */
export async function setQuiz(env, channel) {
  if (channel) await say(env, channel, quizIntro(HOUR));
  return call(env, 'setChannel', channel);
}

const today = () => pragueNow(Date.now()).slice(0, 10);

/* Zapne oznamování sérií, bez kanálu ho vypne. */
export async function setStreaks(env, channel) {
  if (channel) await say(env, channel, streaksIntro(STREAK_STEP));
  return call(env, 'set', { streaks: channel ?? null });
}

/* Zapne ranní žebříček, bez kanálu ho vypne. Dnešní pošle hned. */
export async function setBoards(env, channel) {
  if (channel) await say(env, channel, boardPost(await quizPlayers(env)));
  return call(env, 'set', { boards: channel ?? null, boardDay: today() });
}

/* Po odpovědi: každou pátou správnou v řadě oznámí. result = výsledek z answerQuiz */
export async function announceStreak(env, report, id, { repeated, streak, streaks: channel }) {
  if (!channel || repeated || !streak || streak % STREAK_STEP) return;
  await say(env, channel, streakReached(id, streak)).catch(error => report(env, 'serie', error, 'prichod.bez_prava'));
}

/* Pošle zprávu a vrátí, jestli v kanálu je. Když se to samo nespraví, ohlásí proč; jiná chyba letí dál a zkusí se to znovu.
   Stejnou značku (nonce) Discord během pár minut nepošle podruhé. */
async function deliver(env, report, name, channel, message, nonce) {
  try {
    await say(env, channel, { ...message, nonce, enforce_nonce: true });
    return true;
  } catch (error) {
    if (!lasting(error)) throw error;
    await report(env, name, error, 'prichod.bez_prava');
    return false;
  }
}

async function postQuestion(env, report) {
  const day = today();
  const next = await call(env, 'next', day);
  if (next) await call(env, 'done', day, await deliver(env, report, 'kviz', next.channel, quizQuestion(next.n, next.question), `kviz-${next.n}`));
}

async function postBoard(env, report) {
  const day = today();
  const next = await call(env, 'nextBoard', day);
  if (!next) return;
  if (next.players.length) await deliver(env, report, 'zebricek_kanal', next.channel, boardPost(next.players), `zebricek-${day}`);
  await call(env, 'set', { boardDay: day });
}

/* Pošle dnešní otázku a po ní žebříček, pokud už je čas a v kanálu ještě nejsou. Co se nepovede, zkusí se za pět minut znovu. */
export async function dailyQuiz(env, report) {
  if (Number(pragueNow(Date.now()).slice(11, 13)) < HOUR) return;
  try {
    await postQuestion(env, report);
    await postBoard(env, report);
  } catch (error) {
    console.error(`Kvíz: ${error.message}`);
  }
}
