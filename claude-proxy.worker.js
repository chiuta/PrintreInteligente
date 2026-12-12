/*
  ====================================================================
  Autor: Alexandru-Ionuț Chiuță (Alexio)
  LICENȚĂ: TRADE-FREE + MIT — fără troc (TROM · trom.tf)
  Vezi fișierul LICENSE.
  Sprijin: Buy Me a Coffee https://buymeacoffee.com/echo.of.the.strings
  ====================================================================
*/

/**
 * Cloudflare Worker — proxy sigur către Anthropic API
 * ----------------------------------------------------
 * Pentru: "Printre inteligențe" (alexio.tf) — funcțiile GRM și MYE
 *
 * Rolul Worker-ului:
 *   1. Injectează x-api-key server-side (cheia NU ajunge în browser)
 *   2. Restrânge apelurile din browser la origini permise (CORS — vezi modelul de amenințare)
 *   3. Aplică rate-limit per IP (împotriva abuzului)
 *   4. Validează payload-ul (model permis, max_tokens limitat, doar text: fără blocuri image/document/tool, corp ≤ 256 KiB)
 *
 * Deploy rapid:
 *   1. Dashboard Cloudflare → Workers & Pages → Create → Hello World
 *   2. Lipește acest cod, click "Save and Deploy"
 *   3. Settings → Variables → Add "ANTHROPIC_API_KEY" ca "Secret"
 *      (obține cheia de pe platform.claude.com)
 *   4. Zonă alexio.tf → Rules → Routes → Add route:
 *        alexio.tf/api/claude  →  claude-proxy (worker-ul tău)
 *   5. Testează: deschide alexio.tf și încearcă "Recenzia ta"
 *
 * Cost estimativ: Workers Free = 100.000 requests/zi, suficient.
 * Cost API Anthropic: ~$0.003/apel Sonnet 4 (1000 tokens).
 *
 * MODEL DE AMENINȚARE (onest — fără iluzii):
 *   - CORS NU oprește abuzul. Verificarea `Origin` e impusă DOAR de browsere; un
 *     client curl/server poate trimite `Origin: https://alexio.tf` și trece de corsOk.
 *   - Protecția REALĂ e MĂRGINIREA COSTULUI prin plafoanele de mai jos: per-IP/oră +
 *     plafon global/zi + cap pe max_tokens/payload/mesaje. Acestea limitează dauna
 *     (ordin de mărime: câțiva $/zi în cel mai rău caz), nu o fac imposibilă.
 *   - Fără autentificare, un singur „griefer" poate epuiza ieftin plafonul global/zi
 *     și refuza serviciul utilizatorilor legitimi. De aceea: activează Cloudflare
 *     Turnstile (gratuit) setând TURNSTILE_SECRET — vezi pasul 3b mai jos.
 *   - Contoarele KV NU sunt atomice (read-then-write, eventual-consistent): sub rafale
 *     concurente pot subevalua → plafon „moale", nu dur. Pentru plafon DUR, mută
 *     contorul global pe un Durable Object (increment serializat).
 */

const ALLOWED_ORIGINS = new Set([
  'https://alexio.tf',
  'https://www.alexio.tf',
  // Adaugă aici dev local dacă e nevoie:
  // 'http://localhost:8080',
]);

const ALLOWED_MODELS = new Set([
  'claude-sonnet-5-5',
  'claude-haiku-5-5',
  'claude-haiku-4-5-20251001',   // activ, dar nu cel mai nou: păstrat pentru clienți cache-uiți
]);   // verificat în platform.claude.com/docs/en/about-claude/model-deprecations la 2026-11-03; claude-sonnet-4-20250514 a fost retras la 15.06.2026 și a fost scos
// Versiunea API și valorile de mai jos trebuie să rămână egale cu tools/fff-ai.js din hub (ANTHROPIC_VERSION); `tools/anthropic-audit.mjs` o verifică.

const MAX_TOKENS_LIMIT = 1500;          // hard cap, ignoră orice depășește
const RATE_LIMIT_PER_IP_PER_HOUR = 30;  // 30 apeluri/oră/IP
const GLOBAL_DAILY_LIMIT = 2000;        // plafon global/zi (plasă de siguranță)
const MAX_BODY_BYTES = 262144;          // corpul cererii: 256 KiB (60 000 de caractere UTF-8 + JSON încap lejer); peste → 413 fără a-l parsa
const MAX_INPUT_CHARS = 60000;          // text total (system + mesaje), numărat pe conținutul real, nu pe String(obiect)
// Turnstile: setează secret-ul `TURNSTILE_SECRET` în Worker → Variables ca să-l activezi.
// Cât timp NU e setat, pasul e sărit (comportament identic cu varianta anterioară).

export default {
  async fetch(request, env, ctx) {
    // ─── 1. CORS preflight ─────────────────────────────────────
    const origin = request.headers.get('Origin') || '';
    const corsOk = ALLOWED_ORIGINS.has(origin);

    if (request.method === 'OPTIONS') {
      return new Response(null, {
        status: corsOk ? 204 : 403,
        headers: corsHeaders(origin, corsOk),
      });
    }

    // ─── 2. Blocare origini neautorizate ───────────────────────
    if (!corsOk) {
      return jsonError(403, 'Origin not allowed', origin);
    }

    if (request.method !== 'POST') {
      return jsonError(405, 'Method not allowed', origin);
    }

    // ─── 3. Rate-limit per IP (KV storage) ─────────────────────
    const ip = request.headers.get('CF-Connecting-IP') || 'unknown';
    const hour = Math.floor(Date.now() / 3_600_000);
    // IPv6: un abonat primește de regulă un /64 întreg; cheia e prefixul /64, altfel limita per IP se ocolește schimbând ultimii 64 de biți
    const rlKey = `rl:${rateKey(ip)}:${hour}`;

    if (!env.RATELIMIT_KV) {
      // SECURITATE: fără KV nu există rate-limit -> proxy deschis. Refuzăm explicit.
      return jsonError(503, 'Rate limiting indisponibil (KV neconfigurat).', origin);
    }
    const current = parseInt(await env.RATELIMIT_KV.get(rlKey) || '0', 10);
    if (current >= RATE_LIMIT_PER_IP_PER_HOUR) {
      return jsonError(429, 'Rate limit exceeded. Încearcă într-o oră.', origin);
    }
    // Plafon global zilnic (plasă de siguranță peste limita per-IP)
    const dayKey = `rl:GLOBAL:${Math.floor(Date.now() / 86400000)}`;
    const dayCount = parseInt(await env.RATELIMIT_KV.get(dayKey) || '0', 10);
    if (dayCount >= GLOBAL_DAILY_LIMIT) {
      return jsonError(429, 'Limită globală zilnică atinsă.', origin);
    }
    // Contorul per IP crește la ORICE cerere (frânează și cererile invalide). Contorul GLOBAL crește abia când cererea
    // pleacă efectiv spre Anthropic (pasul 5): altfel cererile respinse (fără token Turnstile, JSON invalid, model nepermis)
    // ar epuiza gratuit plafonul zilnic al tuturor utilizatorilor.
    ctx.waitUntil(env.RATELIMIT_KV.put(rlKey, String(current + 1), { expirationTtl: 3700 }));

    // ─── 3b. Cloudflare Turnstile (opțional, recomandat contra DoS pe plafonul global) ───
    // Activează setând TURNSTILE_SECRET. Clientul trebuie să trimită token-ul în
    // header-ul 'cf-turnstile-response'. Cât timp secret-ul nu e setat, pasul e sărit.
    if (env.TURNSTILE_SECRET) {
      const tsToken = request.headers.get('cf-turnstile-response') || '';
      if (!tsToken) {
        return jsonError(403, 'Turnstile token lipsă.', origin);
      }
      let tsOk = false;
      try {
        const verify = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: new URLSearchParams({ secret: env.TURNSTILE_SECRET, response: tsToken, remoteip: ip }),
        });
        const vr = await verify.json();
        tsOk = !!(vr && vr.success);
      } catch {
        tsOk = false;
      }
      if (!tsOk) {
        return jsonError(403, 'Verificare Turnstile eșuată.', origin);
      }
    }

    // ─── 4. Validare payload ───────────────────────────────────
    const declared = Number(request.headers.get('Content-Length') || '0');
    if (declared > MAX_BODY_BYTES) {
      return jsonError(413, 'Payload prea mare', origin);
    }
    let body;
    try {
      const raw = await readLimited(request, MAX_BODY_BYTES);   // Content-Length poate lipsi sau minți (chunked): citirea se oprește la plafon
      if (raw === null) return jsonError(413, 'Payload prea mare', origin);
      body = JSON.parse(raw);
    } catch {
      return jsonError(400, 'Body nu e JSON valid', origin);
    }

    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      return jsonError(400, 'Body trebuie să fie un obiect JSON', origin);   // `null`, `[]`, `"x"` altfel dau TypeError → 500 fără CORS
    }
    if (!body.model || !ALLOWED_MODELS.has(body.model)) {
      return jsonError(400, 'Model nepermis', origin);
    }
    if (typeof body.max_tokens !== 'number' || !(body.max_tokens >= 1) || body.max_tokens > MAX_TOKENS_LIMIT) {
      body.max_tokens = typeof body.max_tokens === 'number' && body.max_tokens > MAX_TOKENS_LIMIT ? MAX_TOKENS_LIMIT : 1000;   // NaN/negativ/șir → 1000; peste plafon → plafon
    }
    body.max_tokens = Math.floor(body.max_tokens);
    if (!Array.isArray(body.messages) || body.messages.length === 0) {
      return jsonError(400, 'messages lipsă sau invalid', origin);
    }
    if (body.messages.length > 40) {
      return jsonError(400, 'Prea multe mesaje', origin);
    }
    // Doar TEXT: `system` șir (sau lipsă), iar fiecare mesaj {role: user|assistant, content: șir | [{type:'text', text}]}.
    // Blocurile image/document (mai ales cu sursă `url`, pe care o descarcă Anthropic și o facturează ca intrare), tool_use,
    // tool_result, cache_control etc. ocoleau plafonul de caractere; la fel `system` trimis ca tablou (String([{}]) are 15 caractere).
    if (body.system !== undefined && body.system !== null && typeof body.system !== 'string') {
      return jsonError(400, 'system trebuie să fie șir', origin);
    }
    const messages = [];
    let totalChars = body.system ? body.system.length : 0;
    for (const m of body.messages) {
      if (!m || typeof m !== 'object' || (m.role !== 'user' && m.role !== 'assistant')) {
        return jsonError(400, 'Mesaj invalid', origin);
      }
      let content;
      if (typeof m.content === 'string') {
        content = m.content;
        totalChars += content.length;
      } else if (Array.isArray(m.content) && m.content.length > 0 && m.content.length <= 20) {
        content = [];
        for (const b of m.content) {
          if (!b || typeof b !== 'object' || b.type !== 'text' || typeof b.text !== 'string') {
            return jsonError(400, 'Doar blocuri de text sunt permise', origin);
          }
          content.push({ type: 'text', text: b.text });
          totalChars += b.text.length;
        }
      } else {
        return jsonError(400, 'Mesaj invalid', origin);
      }
      if (totalChars > MAX_INPUT_CHARS) {
        return jsonError(413, 'Payload prea mare', origin);
      }
      messages.push({ role: m.role, content });
    }

    // ─── 5. Proxy către Anthropic ──────────────────────────────
    if (!env.ANTHROPIC_API_KEY) {
      return jsonError(500, 'API key nu e configurat pe Worker', origin);
    }

    // cererea e validă și pleacă: abia acum consumă din plafonul global zilnic
    ctx.waitUntil(env.RATELIMIT_KV.put(dayKey, String(dayCount + 1), { expirationTtl: 90000 }));

    try {
      const upstream = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-api-key': env.ANTHROPIC_API_KEY,
          'anthropic-version': '2026-10-21',   // 2026-10-21 elimină temperature/top_p/top_k (400); Worker-ul retransmite doar model, max_tokens, system și messages
        },
        // doar câmpurile folosite de aplicație: `tools` (ex. web_search facturat separat), `thinking`, `stream`, `metadata` etc. nu se retransmit
        body: JSON.stringify({ model: body.model, max_tokens: body.max_tokens, system: body.system || undefined, messages }),
      });

      const text = await upstream.text();
      return new Response(text, {
        status: upstream.status,
        headers: {
          'Content-Type': 'application/json',
          ...corsHeaders(origin, true),
        },
      });
    } catch (err) {
      return jsonError(502, 'Upstream error', origin);   // fără err.message: detaliile interne nu ajung la client
    }
  },
};

function corsHeaders(origin, allowed) {
  // Origine nepermisă: NICIUN Access-Control-Allow-Origin. Valoarea 'null' se potrivea cu originea opacă „null”
  // (iframe sandbox, data:, file://), căreia îi valida preflight-ul și îi făcea lizibile răspunsurile de eroare.
  if (!allowed) return { 'Vary': 'Origin' };
  return {
    'Access-Control-Allow-Origin': origin,
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, cf-turnstile-response',
    'Access-Control-Max-Age': '86400',
    'Vary': 'Origin',
  };
}

/** Cheia de limitare: IPv4 întreg; IPv6 → prefixul /64 (primele 4 grupuri, după expandarea „::”). Doar [0-9a-f:.] ajung în cheia KV. */
function rateKey(ip) {
  const s = String(ip).toLowerCase().replace(/[^0-9a-f:.]/g, '').slice(0, 45);
  if (!s) return 'unknown';
  if (s.indexOf(':') < 0) return s;
  const halves = s.split('::');
  const head = halves[0] ? halves[0].split(':') : [];
  const tail = halves.length > 1 && halves[1] ? halves[1].split(':') : [];
  const groups = halves.length > 1 ? head.concat(new Array(Math.max(0, 8 - head.length - tail.length)).fill('0'), tail) : head;
  return groups.slice(0, 4).map((g) => g.replace(/^0+(?=.)/, '')).join(':') + '::/64';
}

/** Citește corpul cererii ca text, cel mult `max` octeți; întoarce null dacă îl depășește (fără a-l ține întreg în memorie). */
async function readLimited(request, max) {
  if (!request.body) return '';
  const reader = request.body.getReader();
  const chunks = [];
  let size = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > max) {
      try { await reader.cancel(); } catch { /* ignorat */ }
      return null;
    }
    chunks.push(value);
  }
  const all = new Uint8Array(size);
  let off = 0;
  for (const c of chunks) { all.set(c, off); off += c.byteLength; }
  return new TextDecoder('utf-8', { fatal: true }).decode(all);
}

function jsonError(status, message, origin) {
  return new Response(JSON.stringify({ error: { message } }), {
    status,
    headers: {
      'Content-Type': 'application/json',
      ...corsHeaders(origin, ALLOWED_ORIGINS.has(origin)),
    },
  });
}
