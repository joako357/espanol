const C = 'juego-202612171250';
self.addEventListener('install', (e) => (self.skipWaiting(), e.waitUntil(caches.open(C).then((c) => c.addAll(['./', 'sevilla/'])))));
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((x) => x.startsWith('juego-') && x !== C).map((x) => caches.delete(x)))).then(() => clients.claim())));
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    fetch(e.request)
      .then((r) => {
        const copy = r.clone();
        caches.open(C).then((c) => c.put(e.request, copy)).catch(() => {});
        return r;
      })
      .catch(() => caches.match(e.request, { ignoreSearch: true })),
  );
});
