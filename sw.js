// TOR: altijd de nieuwste versie van de app tonen.
// De pagina wordt telkens eerst vers van het internet gehaald (niet uit de cache van de browser).
// Zonder internet toont hij de laatst bewaarde versie.
const CACHE = 'tor-pagina';

self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  const isPage = req.mode === 'navigate' || (url.origin === location.origin && /\/(index\.html)?$/.test(url.pathname));
  if (!isPage) return;
  e.respondWith(
    fetch(req, { cache: 'no-store' })
      .then((res) => {
        if (res && res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put('pagina', copy)); }
        return res;
      })
      .catch(() => caches.open(CACHE).then((c) => c.match('pagina')).then((m) => m || Response.error()))
  );
});
