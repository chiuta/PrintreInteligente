/*
  ====================================================================
  Autor: Alexandru-Ionuț Chiuță (Alexio)
  LICENȚĂ: TRADE-FREE + MIT — fără troc (TROM · trom.tf)
  Vezi fișierul LICENSE.
  Sprijin: Buy Me a Coffee https://buymeacoffee.com/echo.of.the.strings
  ====================================================================
*/

/* Printre inteligențe — Service Worker v11
   DOCUMENT = network-first (o reîncărcare aduce mereu ultima versiune; evită „cache zombi").
   Restul asset-urilor = cache-first cu populare leneșă. Include kill-switch. */
const CACHE = 'pi-v27.u9552a7ad';
const ROOT = self.registration.scope;               // rădăcina aplicației (ex. …/PrintreInteligente/), nu rădăcina originii
const ROOT_PATH = new URL(ROOT).pathname;
const SHELL = [ROOT];

/*fff-upd*/self.addEventListener('message',function(e){if(e.data&&(e.data==='SKIP_WAITING'||e.data.type==='SKIP_WAITING'))self.skipWaiting();});
self.addEventListener('fetch',function(e){var u=new URL(e.request.url);if(e.request.method==='GET'&&u.origin===self.location.origin&&u.pathname.endsWith('/version.json')){e.stopImmediatePropagation();e.respondWith(fetch(e.request,{cache:'no-store'}));}});
self.addEventListener('install', e => {
  // dacă pagina nu se descarcă, instalarea eșuează și rămân worker-ul și cache-ul vechi
  e.waitUntil(
    caches.open(CACHE).then(c => c.addAll(SHELL.map(u => new Request(u,{cache:'reload'}))))
  );
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(ks => Promise.all(ks.filter(k => k.startsWith('pi-') && k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

/* kill-switch: pagina poate cere SW-ului să se autodistrugă */
self.addEventListener('message', e => {
  if (e.data === 'sw-unregister') {
    self.registration.unregister()
      .then(() => caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('pi-')).map(k => caches.delete(k)))));
  }
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  /* DOCUMENT (navigare sau index.html) → NETWORK-FIRST, fallback la cache doar offline. */
  if (req.mode === 'navigate' || url.pathname === ROOT_PATH || url.pathname.endsWith('/index.html')) {
    e.respondWith(
      fetch(req).then(res => {
        if (res && res.status === 200) {
          const copy = res.clone();
          caches.open(CACHE).then(c => c.put(ROOT, copy));
        }
        return res;
      }).catch(() => caches.match(ROOT).then(r => r || caches.match(req)))
    );
    return;
  }

  /* Restul (asset-uri proprii) → CACHE-FIRST cu populare leneșă. */
  e.respondWith(
    caches.match(req).then(cached => cached || fetch(req).then(res => {
      if (res && res.status === 200 && res.type !== 'opaque') {
        const copy = res.clone();
        caches.open(CACHE).then(c => c.put(req, copy));
      }
      return res;
    }).catch(() => caches.match(ROOT)))
  );
});
