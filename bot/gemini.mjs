/* Gemini API: jeden požadavek = jeden JSON podle schématu.
   Bezplatná verze má přísné limity, proto rozestupy, čekání a záložní model. */

import { QuotaError, SetupError } from './chyby.mjs';

const API = 'https://generativelanguage.googleapis.com/v1beta/models';
const MAX_TRIES = 4; // na jeden model
const TIMEOUT_MS = 290000; // jedna odpověď trvá běžně 2 až 3 minuty

export class GeminiClient {
  constructor({ key, models, minGapMs = 13000, fetch = globalThis.fetch, now = Date.now, log = () => {}, sleep = ms => new Promise(done => setTimeout(done, ms)) }) {
    Object.assign(this, { key, models: [...models], minGapMs, fetch, now, log, sleep, last: null, failures: [] });
  }

  async json(prompt, schema) {
    while (this.models.length) {
      const result = await this.tryModel(this.models[0], prompt, schema);
      if (!result.failure) return result.value;
      this.failures.push(result.failure);
      this.models.shift(); // do konce běhu už tenhle model nezkoušet
    }
    if (this.failures.every(failure => failure === 'neexistuje')) throw new SetupError('Gemini nezná žádný z nastavených modelů. Uprav „modely“ v bot/nastaveni.json.');
    if (!this.failures.includes('limit')) throw new Error('Gemini teď nevrací použitelné odpovědi.');
    throw new QuotaError('Gemini má pro dnešek vyčerpaný bezplatný limit. Zbytek se dodělá zítra.');
  }

  async tryModel(model, prompt, schema) {
    let limited = false;
    const say = text => this.log(`  ${model}: ${text} (${Math.round((this.now() - this.last) / 1000)} s)`);
    for (let attempt = 1; attempt <= MAX_TRIES; attempt += 1) {
      if (this.last !== null && this.now() - this.last < this.minGapMs) await this.sleep(this.minGapMs - (this.now() - this.last));
      this.last = this.now();
      let response;
      let body;
      try {
        response = await this.fetch(`${API}/${model}:generateContent`, {
          method: 'POST',
          signal: AbortSignal.timeout(TIMEOUT_MS),
          headers: { 'Content-Type': 'application/json', 'x-goog-api-key': this.key },
          body: JSON.stringify({
            contents: [{ role: 'user', parts: [{ text: prompt }] }],
            generationConfig: { responseMimeType: 'application/json', responseJsonSchema: schema },
          }),
        });
        body = await response.json().catch(error => { if (response.ok) throw error; return {}; });
      } catch (error) {
        say(`bez odpovědi, ${error.name}`);
        await this.sleep(5000 * attempt);
        continue;
      }
      if (response.ok) {
        const candidate = body.candidates?.[0];
        const usage = body.usageMetadata ?? {};
        const text = (candidate?.content?.parts || []).filter(part => !part.thought).map(part => part.text ?? '').join('');
        say(`200 ${candidate?.finishReason ?? 'bez odpovědi'}, tokeny: vstup ${usage.promptTokenCount ?? '?'}, úvaha ${usage.thoughtsTokenCount ?? 0}, výstup ${usage.candidatesTokenCount ?? '?'}`);
        try { return { value: JSON.parse(text) }; } catch { continue; }
      }
      if (response.status === 404) { say('404, model neexistuje'); return { failure: 'neexistuje' }; }
      if (response.status === 429) {
        const { quotas, perDay, delayMs } = readLimit(body);
        const stop = perDay || delayMs > 120000;
        say(`429 ${quotas.join(', ') || 'bez upřesnění'}, ${stop ? 'pro dnešek konec' : `čekám ${Math.round(delayMs / 1000) + 1} s`}`);
        if (stop) return { failure: 'limit' };
        limited = true;
        await this.sleep(delayMs + 1000);
        continue;
      }
      if (response.status >= 500) { say(`${response.status}, zkusím znovu`); await this.sleep(5000 * attempt); continue; }
      const error = body.error ?? {};
      const code = (error.details || []).find(detail => detail.reason)?.reason ?? error.status ?? 'bez důvodu';
      const reason = `${response.status} ${code}: ${error.message ?? ''}`.replaceAll(this.key, '…').slice(0, 300);
      if ([401, 403].includes(response.status) || /api.?key/i.test(reason)) throw new SetupError(`Gemini odmítl klíč (secret GEMINI_API_KEY). Důvod: ${reason}`);
      throw new Error(`Chyba Gemini API ${reason}`);
    }
    return { failure: limited ? 'limit' : 'porucha' };
  }
}

function readLimit(body) {
  const details = body.error?.details || [];
  const quotas = details.flatMap(detail => detail.violations || []).map(violation => violation.quotaId || '');
  const retry = details.find(detail => detail.retryDelay)?.retryDelay;
  return { quotas, perDay: quotas.some(id => /PerDay/i.test(id)), delayMs: (Number.parseFloat(retry) || 60) * 1000 };
}
