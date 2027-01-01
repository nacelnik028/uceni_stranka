/* Denní otázka z IT: jednou denně ji pošle do kanálu z /kviz, počítá správné odpovědi a z nich žebříček a série.
   Body drží objekt Kviz (Durable Object). Úložiště ROLE na to nestačí: zápis v něm je vidět až za chvíli,
   takže by dvě rychlá kliknutí mohla dát dva body. */
import { pragueNow } from './cas.mjs';
import { QUESTIONS } from './otazky.mjs';
import { api, lasting } from './role.mjs';
import { quizIntro, quizQuestion } from './zpravy.mjs';

export const HOUR = 7; // v kolik ráno otázka přijde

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
    const { n: current, open: question } = await this.state();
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
    return { question, repeated, correct: player.chosen === question.right, right, total, streak };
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

/* Pošle dnešní otázku, pokud už je čas a v kanálu ještě není. Co se nepovede, zkusí se za pět minut znovu. */
export async function postQuestion(env, report) {
  try {
    const now = pragueNow(Date.now()), day = now.slice(0, 10);
    if (Number(now.slice(11, 13)) < HOUR) return;
    const next = await call(env, 'next', day);
    if (!next) return;
    try {
      // stejnou značku Discord během pár minut nepošle podruhé
      await say(env, next.channel, { ...quizQuestion(next.n, next.question), nonce: `kviz-${next.n}`, enforce_nonce: true });
    } catch (error) {
      if (!lasting(error)) throw error;
      await call(env, 'done', day, false);
      await report(env, 'kviz', error, 'prichod.bez_prava');
      return;
    }
    await call(env, 'done', day, true);
  } catch (error) {
    console.error(`Kvíz: ${error.message}`);
  }
}
