const CACHE = 'story-shelf-v2';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || e.request.headers.has('range')) return;
  const url = new URL(e.request.url);
  if (url.origin !== self.location.origin) return;
  const videosPath = new URL('videos/', self.registration.scope).pathname;
  if (url.pathname.startsWith(videosPath)) return;

  let saveDone = Promise.resolve();
  const net = fetch(e.request).then((res) => {
    if (res.ok && res.status === 200 && res.type === 'basic') {
      const copy = res.clone();
      saveDone = caches.open(CACHE)
        .then((c) => c.put(e.request, copy))
        .catch(() => {});
    }
    return res;
  });

  e.waitUntil(net.then(() => saveDone).catch(() => {}));
  e.respondWith(
    net.catch(async () => {
      const hit = await caches.match(e.request);
      if (hit) return hit;
      if (e.request.mode === 'navigate') {
        const fallback = await caches.match(e.request, { ignoreSearch: true });
        if (fallback) return fallback;
      }
      return Response.error();
    })
  );
});
