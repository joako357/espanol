const C = 'juego-202612172221';
self.addEventListener('install', (e) => (self.skipWaiting(), e.waitUntil(caches.open(C).then((c) => c.addAll(['./', 'sevilla/'])))));
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((x) => x.startsWith('juego-') && x !== C).map((x) => caches.delete(x)))).then(() => clients.claim())));
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  // una voz grabada no cambia nunca: si ya está, no se baja otra vez
  if (e.request.url.endsWith('.mp3'))
    return e.respondWith(
      caches.open('voz').then((c) =>
        c.match(e.request).then((r) => r || fetch(e.request).then((n) => (n.status === 200 && c.put(e.request, n.clone()), n))),
      ),
    );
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
