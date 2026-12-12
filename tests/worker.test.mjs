// Teste pentru claude-proxy.worker.js — rulare: node tests/worker.test.mjs (fără rețea; fetch-ul upstream e simulat)
import worker from '../claude-proxy.worker.js';
let pass = 0, fail = 0;
const ok = (c, n, i) => { if (c) { pass++; console.log('  ok   ' + n); } else { fail++; console.log('  FAIL ' + n + (i === undefined ? '' : ' ' + JSON.stringify(i))); } };
const kv = new Map();
const env = {ANTHROPIC_API_KEY: 'k', RATELIMIT_KV: {get: async k => kv.get(k) ?? null, put: async (k, v) => { kv.set(k, v); }}};
const ctx = {waitUntil: p => p};
let sent = null;
globalThis.fetch = async (u, o) => { sent = JSON.parse(o.body); return new Response('{"content":[]}', {status: 200}); };
const call = (body, headers = {}) => worker.fetch(new Request('https://x/api', {method: 'POST', headers: {Origin: 'https://alexio.tf', 'Content-Type': 'application/json', ...headers}, body}), env, ctx);
const good = {model: 'claude-sonnet-5-5', max_tokens: 100, messages: [{role: 'user', content: 'hi'}]};
for (const b of ['null', '[]', '"x"', '5']) { const r = await call(b); ok(r.status === 400, 'body ' + b + ' → 400', r.status); }
let r = await call(JSON.stringify({...good, max_tokens: -5})); ok(r.status === 200 && sent.max_tokens === 1000, 'max_tokens negativ → 1000', sent && sent.max_tokens);
r = await call(JSON.stringify({...good, max_tokens: 99999})); ok(sent.max_tokens === 1500, 'max_tokens peste plafon → 1500', sent.max_tokens);
r = await call(JSON.stringify({...good, tools: [{type: 'web_search_20250305', name: 'web_search'}], thinking: {type: 'enabled', budget_tokens: 5000}, stream: true}));
ok(!('tools' in sent) && !('thinking' in sent) && !('stream' in sent), 'câmpuri neprevăzute nu se retransmit', Object.keys(sent));
r = await worker.fetch(new Request('https://x/api', {method: 'POST', headers: {Origin: 'https://evil.example'}, body: JSON.stringify(good)}), env, ctx); ok(r.status === 403, 'origine străină → 403');
r = await worker.fetch(new Request('https://x/api', {method: 'OPTIONS', headers: {Origin: 'https://alexio.tf'}}), env, ctx); ok(/cf-turnstile-response/.test(r.headers.get('Access-Control-Allow-Headers')), 'preflight permite antetul Turnstile');
// ── audit 2026-12-13: plafonul de cost nu se mai ocolește ──
let up = 0; const f0 = globalThis.fetch; globalThis.fetch = async (u, o) => { if (/anthropic/.test(u)) up++; if (/siteverify/.test(u)) return new Response('{"success":false}'); return f0(u, o); };
r = await call(JSON.stringify({...good, system: [{type: 'text', text: 'A'.repeat(100000)}]})); ok(r.status === 400 && up === 0, 'system ca tablou de blocuri → 400, nimic retransmis', r.status);
r = await call(JSON.stringify({...good, system: 'A'.repeat(60001)})); ok(r.status === 413 && up === 0, 'system peste 60 000 de caractere → 413', r.status);
r = await call(JSON.stringify({...good, messages: [{role: 'user', content: [{type: 'document', source: {type: 'url', url: 'https://example.org/a.pdf'}}]}]})); ok(r.status === 400 && up === 0, 'bloc document/url → 400', r.status);
r = await call(JSON.stringify({...good, messages: [{role: 'user', content: [{type: 'image', source: {type: 'url', url: 'https://example.org/a.png'}}]}]})); ok(r.status === 400 && up === 0, 'bloc image/url → 400', r.status);
r = await call(JSON.stringify({...good, messages: [{role: 'system', content: 'x'}]})); ok(r.status === 400, 'rol necunoscut → 400', r.status);
r = await call(JSON.stringify({...good, messages: [{role: 'user', content: [{type: 'text', text: 'salut', cache_control: {type: 'ephemeral'}}]}]})); ok(r.status === 200 && JSON.stringify(sent.messages) === '[{"role":"user","content":[{"type":"text","text":"salut"}]}]', 'bloc text: se retransmit doar type și text', sent.messages);
r = await call(JSON.stringify({model: 'x', pad: 'A'.repeat(300000)})); ok(r.status === 413, 'corp peste 256 KiB → 413', r.status);
r = await call(JSON.stringify({...good, max_tokens: 10.7})); ok(sent.max_tokens === 10, 'max_tokens fracționar → întreg', sent.max_tokens);
{ // cererile respinse nu consumă plafonul global; Turnstile activ, fără token
  const kv2 = new Map(), env2 = {ANTHROPIC_API_KEY: 'k', TURNSTILE_SECRET: 's', RATELIMIT_KV: {get: async k => kv2.get(k) ?? null, put: async (k, v) => { kv2.set(k, v); }}};
  for (let i = 0; i < 5; i++) await worker.fetch(new Request('https://x/api', {method: 'POST', headers: {Origin: 'https://alexio.tf', 'CF-Connecting-IP': '198.51.100.' + i}, body: JSON.stringify(good)}), env2, ctx);
  ok(![...kv2.keys()].some(k => k.startsWith('rl:GLOBAL')), 'cereri fără token Turnstile: contorul global rămâne neatins', [...kv2.keys()]);
  delete env2.TURNSTILE_SECRET; let n200 = 0;
  for (let i = 0; i < 40; i++) { const q = await worker.fetch(new Request('https://x/api', {method: 'POST', headers: {Origin: 'https://alexio.tf', 'CF-Connecting-IP': '2001:db8:1:2::' + i.toString(16)}, body: JSON.stringify(good)}), env2, ctx); if (q.status === 200) n200++; }
  ok(n200 === 30, 'IPv6: adresele din același /64 împart limita per IP (30)', n200);
  ok([...kv2.keys()].some(k => k.startsWith('rl:2001:db8:1:2::/64:')), 'cheia KV pentru IPv6 este prefixul /64', [...kv2.keys()]);
  const q = await worker.fetch(new Request('https://x/api', {method: 'POST', headers: {Origin: 'https://alexio.tf', 'CF-Connecting-IP': '2001:db8:1:3::1'}, body: JSON.stringify(good)}), env2, ctx); ok(q.status === 200, 'alt /64 are limita lui', q.status);
}
r = await worker.fetch(new Request('https://x/api', {method: 'OPTIONS', headers: {Origin: 'null'}}), env, ctx); ok(r.headers.get('Access-Control-Allow-Origin') === null && r.status === 403, 'preflight de la origine nepermisă (inclusiv „null”): fără Access-Control-Allow-Origin', r.headers.get('Access-Control-Allow-Origin'));
r = await worker.fetch(new Request('https://x/api', {method: 'POST', headers: {Origin: 'https://evil.example'}, body: JSON.stringify(good)}), env, ctx); ok(r.headers.get('Access-Control-Allow-Origin') === null, 'răspunsul 403 nu poartă Access-Control-Allow-Origin');
console.log(`\n${pass} ok, ${fail} eșuate`); process.exit(fail ? 1 : 0);
