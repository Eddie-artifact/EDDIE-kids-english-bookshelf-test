/* 自動檢查新版：打開或切回網站時，比對「現在畫面用的檔案」和「GitHub 上的檔案」內容。
   直接比內容，所以更新網站時不用改任何版本號，也不用改這個檔。
   - 書櫃、單字庫：沒在操作就自動更新
   - 正在看書、看影片、打字、已選篩選：不打斷，只在下方顯示更新按鈕
   只讀檔案，不會動到閱讀進度、最愛與小讀者資料。 */
(function () {
  const CHECK = { 'X-Update-Check': '1' }; // sw.js 看到這個標頭就不攔截
  const controlled = !!(navigator.serviceWorker && navigator.serviceWorker.controller);
  const ss = {
    get(k) { try { return sessionStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { sessionStorage.setItem(k, v); return true; } catch (e) { return false; } }
  };
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));

  async function getText(url, cache) {
    const res = await fetch(url, { cache, headers: CHECK });
    // 書檔不見＝書被刪掉，算有更新；其他錯誤（離線、部署中）一律當作查不到，下次再查
    if (res.status === 404 && new URL(url).pathname.includes('/books/') && !/\/catalog\.js$/.test(new URL(url).pathname)) return '(deleted)';
    if (!res.ok) throw new Error(res.status + ' ' + url);
    return res.text();
  }

  /* ---------- 記下目前畫面用的檔案內容 ---------- */
  async function loadedText(url) {
    if (controlled) {
      try { // sw.js 存的就是剛剛給這個畫面的那一份（.js 存檔時去掉 ?v=）
        const u = new URL(url), hit = await caches.match(u.pathname.endsWith('.js') ? u.origin + u.pathname : url);
        if (hit) return hit.text();
      } catch (e) {}
    }
    return getText(url, 'force-cache');
  }
  async function snapshot() {
    if (document.readyState !== 'complete') await new Promise((r) => window.addEventListener('load', r, { once: true }));
    await wait(1000); // 等書檔都載入
    const urls = [location.href.split('#')[0],
      ...[...document.scripts].map((s) => s.src),
      ...[...document.querySelectorAll('link[rel="stylesheet"]')].map((l) => l.href)
    ].filter((u) => u.startsWith(location.origin + '/'));
    return Promise.all([...new Set(urls)].map(async (url) => ({ url, text: await loadedText(url) })));
  }
  let base = null;
  const getBase = () => base || (base = snapshot().catch((e) => { base = null; throw e; }));

  /* ---------- 檢查 ---------- */
  let found = '', checking = false, last = 0;
  async function check() {
    if (found) return apply();
    if (checking || Date.now() - last < 10000) return;
    checking = true;
    try {
      const old = await getBase();
      const now = await Promise.all(old.map((f) => getText(f.url, 'no-cache')));
      last = Date.now();
      if (now.some((t, i) => t !== old[i].text)) { found = hash(now.join('\n')); apply(); }
    } catch (e) { /* 離線或網站正在部署：下次切回來再檢查 */ } finally { checking = false; }
  }
  function hash(s) { let h = 0; for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0; return String(h); }

  /* ---------- 更新 ---------- */
  let touched = false;
  ['pointerdown', 'keydown'].forEach((t) => window.addEventListener(t, () => { touched = true; }, true));
  function busy() {
    const a = document.activeElement, q = document.getElementById('wbQ');
    return document.body.dataset.page === 'reader' || touched
      || !!document.querySelector('dialog[open], .fsel.active') || !!(q && q.value)
      || !!(a && /^(INPUT|SELECT|TEXTAREA)$/.test(a.tagName));
  }
  // 防止重複載入：1 分鐘內不連續自動更新，同一版 10 分鐘內只自動試一次
  function allowed() {
    const [sig, t] = (ss.get('shelf-last-update') || '').split('|'), ago = Date.now() - (+t || 0);
    return ago > 60000 && !(sig === found && ago < 600000);
  }
  function reload() {
    ss.set('shelf-auto-reload', '1'); // extras.js 看到就不重複計人次
    location.reload();
  }
  function apply() {
    if (document.visibilityState !== 'visible') return;
    if (!busy() && allowed() && ss.set('shelf-last-update', found + '|' + Date.now())) reload();
    else showBar();
  }
  function showBar() {
    if (document.getElementById('updBar')) return;
    const bar = document.createElement('div');
    bar.id = 'updBar'; bar.setAttribute('role', 'status');
    bar.style.cssText = 'position:fixed;left:50%;bottom:calc(16px + env(safe-area-inset-bottom));transform:translateX(-50%);z-index:50;display:flex;width:max-content;max-width:calc(100vw - 24px);border-radius:999px;overflow:hidden;background:#17432c;border:2px solid #fff;box-shadow:0 4px 16px rgba(0,0,0,.3)';
    const mk = (text, label, fn) => {
      const b = document.createElement('button');
      b.type = 'button'; b.textContent = text; b.setAttribute('aria-label', label);
      b.style.cssText = 'min-height:48px;min-width:48px;padding:0 16px;border:0;background:none;color:#fff;font-family:inherit;font-size:16px;font-weight:700;cursor:pointer';
      b.onclick = fn; bar.appendChild(b);
    };
    mk('↻ Update 有新內容，點我更新', 'Update 更新', reload);
    mk('✕', 'Later 稍後', () => bar.remove());
    document.body.appendChild(bar);
  }

  /* ---------- 時機 ---------- */
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') { touched = false; check(); }
  });
  window.addEventListener('online', check);
  // 有 sw.js 時，打開網頁拿到的就是最新檔，只要記下內容；沒有時（第一次來、LINE 內建瀏覽器）開啟後補查一次
  if (controlled) getBase().catch(() => {}); else check();
})();
