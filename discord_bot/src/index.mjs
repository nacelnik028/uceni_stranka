/* Discord bot na Cloudflare Workers: /zapis uloží test nebo úkol do Notionu, /kdy řekne, kdy a na co se píše. */
import { describeDate, pragueNow } from './cas.mjs';
import { button, cancel, pack, parse, preview, PRIVATE, row, unpack } from './nahled.mjs';
import { openNotion, titleOf } from './notion.mjs';

export { pragueNow };

const plain = text => text.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '');
const escape = text => text.replace(/[\\[\]*_~`|<>]/g, '\\$&');
const clip = (text, max) => (text.length > max ? `${text.slice(0, max - 1)}…` : text);

async function signed(request, body, publicKey) {
  const signature = request.headers.get('X-Signature-Ed25519'), timestamp = request.headers.get('X-Signature-Timestamp');
  if (!timestamp || !/^[0-9a-f]{128}$/i.test(signature ?? '')) return false;
  const bytes = hex => Uint8Array.from(hex.match(/../g), pair => parseInt(pair, 16));
  const key = await crypto.subtle.importKey('raw', bytes(publicKey), 'Ed25519', false, ['verify']);
  return crypto.subtle.verify('Ed25519', key, bytes(signature), new TextEncoder().encode(timestamp + body));
}

/* Doplní už odeslanou odpověď. Kdyby byl Discord pozadu, zkusí to za vteřinu znovu. */
async function edit({ application_id, token }, message) {
  for (let attempt = 1; attempt <= 3; attempt += 1) {
    const response = await fetch(`https://discord.com/api/v10/webhooks/${application_id}/${token}/messages/@original`, {
      method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ allowed_mentions: { parse: [] }, ...message }),
    });
    if (response.ok) return;
    console.error(`Discord: úprava zprávy skončila ${response.status}`);
    await new Promise(resolve => setTimeout(resolve, 1000));
  }
}

/* ---------- /zapis ---------- */

async function save(interaction, env, text, state, force) {
  const content = `> ${text}\n`;
  try {
    const { similar, saved, existing } = await openNotion(env.NOTION_TOKEN).save(parse(text, state), force);
    if (similar !== undefined) {
      return await edit(interaction, { content: `${content}Na ten den už máš „${escape(similar)}“. Uložit i tak?`, components: [row(button('Uložit i tak', `i|${pack(state)}`, 3), cancel)] });
    }
    return await edit(interaction, {
      content: content + (saved.length ? 'Uloženo do Notionu.' : 'Tohle už v Notionu je, podruhé to neukládám.'),
      embeds: [...saved, ...existing].map(page => ({ title: clip(titleOf(page), 200), url: page.url })),
      components: [],
    });
  } catch (error) {
    const reason = error.status === 403 ? 'Bot nemá v Notionu právo zapisovat. U integrace „Bot na uceni“ zapni Insert content.' : error.message;
    return edit(interaction, { content: `${content}Neuložilo se to. ${reason}`, components: [row(button('Zkusit znovu', `${force ? 'i' : 'u'}|${pack(state)}`, 1), cancel)] });
  }
}

/* ---------- /kdy ---------- */

function questionFor(text, now) {
  const words = plain(text);
  const tags = /\b(pis|test|zkous|ctvrtlet|prover)/.test(words) ? ['Test'] : /\b(ukol|du\b|odevzd|projekt|referat)/.test(words) ? ['Úkol', 'Projekt'] : ['Test', 'Úkol', 'Projekt'];
  const subject = text ? parse(text, { now, picks: [] }).find(item => item.predmet) : null;
  return { tags, subject, today: now.slice(0, 10) };
}

async function answer(interaction, env, text, now) {
  const { tags, subject, today } = questionFor(text, now);
  let content;
  try {
    const items = await openNotion(env.NOTION_TOKEN).upcoming({ tags, subject, today });
    content = items.map(({ title, url, start, test, text: body }) => {
      const { when, left } = describeDate(start, today);
      const topic = body.replace(/^Téma:\s*/, '');
      const note = topic ? (plain(title).includes(plain(topic)) ? '' : clip(topic, 150)) : test && !/ [–-] /.test(title) ? 'Téma v Notionu napsané není.' : '';
      return `**${when}** (${left}) – [${escape(title)}](<${url}>)${note && `\n> ${escape(note)}`}`;
    }).join('\n');
    if (!content) {
      const what = tags.length === 1 ? 'žádný nadcházející test' : tags.length === 2 ? 'žádný nadcházející úkol' : 'nic nadcházejícího';
      content = subject ? `${subject.predmet}: v Notionu nemáš ${what}.` : `V Notionu nemáš ${what}.`;
    }
  } catch (error) {
    content = `Notion teď neodpovídá, zkus to za chvíli. (${error.message})`;
  }
  return edit(interaction, { content: clip(content, 2000) });
}

/* ---------- příjem zpráv z Discordu ---------- */

function command(interaction, env, ctx) {
  const text = (interaction.data.options?.[0]?.value ?? '').replace(/\s+/g, ' ').trim();
  const now = pragueNow(Date.now());
  if (interaction.data.name === 'kdy' || /^kdy\b/i.test(text)) {
    ctx.waitUntil(answer(interaction, env, text, now));
    return { type: 5 }; // odpověď vidí všichni v kanálu
  }
  return { type: 4, data: preview(text, { now, picks: [] }) };
}

function component(interaction, env, ctx) {
  const { data, message } = interaction;
  const [action, time, picks = '', index] = data.custom_id.split('|');
  if (action === 'z') return { type: 7, data: { content: 'Zrušeno, nic se neuložilo.', embeds: [], components: [] } };
  const text = message.content.split('\n')[0].slice(2);
  const state = unpack(time, picks);
  if (action === 'u' || action === 'i') {
    ctx.waitUntil(save(interaction, env, text, state, action === 'i'));
    return { type: 7, data: { content: `> ${text}\nUkládám…`, components: [] } };
  }
  const value = data.values[0];
  state.picks[index] = action === 'p' ? { predmet: value === '-' ? '' : value } : { ...state.picks[index], termin: Number(value) };
  return { type: 7, data: preview(text, state) };
}

export default {
  async fetch(request, env, ctx) {
    if (request.method !== 'POST') return new Response('Bot běží.');
    const body = await request.text();
    if (!await signed(request, body, env.PUBLIC_KEY)) return new Response('Neplatný podpis.', { status: 401 });
    const interaction = JSON.parse(body);
    if (interaction.type === 1) return Response.json({ type: 1 });
    if ((interaction.member?.user ?? interaction.user)?.id !== env.OWNER_ID) {
      return Response.json({ type: 4, data: { content: 'Tenhle bot zapisuje jen do Notionu svého majitele.', flags: PRIVATE } });
    }
    return Response.json(interaction.type === 3 ? component(interaction, env, ctx) : command(interaction, env, ctx));
  },
};
