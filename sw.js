/* 離線閱讀與「永遠拿最新檔」。
   網站檔案一律先向 GitHub 確認有沒有新版（沒變只回 304，幾乎不花流量），連不上才用離線存檔。
   所以改檔後不用再手動改 HTML 裡的 ?v= 版本號。
   CACHE 名稱請不要改：一改就會清掉使用者已存的離線書。 */
const CACHE = 'story-shelf-v3';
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
  if (e.request.headers.has('X-Update-Check')) return; // update.js 檢查新版用：直接連網，不碰離線存檔
  const videosPath = new URL('videos/', self.registration.scope).pathname;
  if (url.pathname.startsWith(videosPath)) return;

  // 網址可能帶 ?v=；離線存檔時去掉，同一個檔只存一份
  const key = url.pathname.endsWith('.js') ? url.origin + url.pathname : e.request;

  let saveDone = Promise.resolve();
  const net = fetch(url.href, { cache: 'no-cache', redirect: e.request.redirect }).then((res) => {
    if (res.ok && res.status === 200 && res.type === 'basic') {
      const copy = res.clone();
      saveDone = caches.open(CACHE)
        .then((c) => c.put(key, copy))
        .catch(() => {});
    } else if (res.status === 404 && url.pathname.startsWith(new URL('books/', self.registration.scope).pathname)) {
      saveDone = caches.open(CACHE).then((c) => c.delete(key)).catch(() => {}); // 書已刪除：離線存檔也拿掉
    }
    return res;
  });

  e.waitUntil(net.then(() => saveDone).catch(() => {}));
  e.respondWith(
    net.catch(async () => {
      const hit = await caches.match(key);
      if (hit) return hit;
      if (e.request.mode === 'navigate') {
        const fallback = await caches.match(e.request, { ignoreSearch: true });
        if (fallback) return fallback;
      }
      return Response.error();
    })
  );
});
