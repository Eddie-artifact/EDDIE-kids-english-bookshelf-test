/* 流量統計與意見回饋。設定在 config.js，這裡不用改。
   只送出：開了哪一頁、哪一本書、看了哪支影片。不送小讀者名字、頭像、閱讀進度。 */
window.SiteExtras = (function () {
  // 依網址第一層資料夾（GitHub repo 名稱）找設定；找不到就全部關閉
  const repo = decodeURIComponent(location.pathname.split('/')[1] || '').toLowerCase();
  const all = window.SITE_CONFIG || {};
  const cfg = all[Object.keys(all).find((k) => k.toLowerCase() === repo)] || {};
  const warn = (m) => console.warn('[config.js] ' + m);

  /* ---------- 流量統計（GoatCounter，不用 cookie） ---------- */
  const code = String(cfg.goatcounter || '').trim().replace(/^https?:\/\//, '').replace(/\.goatcounter\.com.*$/, '');
  const statsOn = /^[a-z0-9-]+$/i.test(code);
  if (code && !statsOn) warn('goatcounter 代碼格式不對，統計未啟用：' + code);

  // 自動更新造成的重新載入（update.js 留的記號）：不重複計人次，看影片仍照算
  let autoReload = false;
  try { autoReload = sessionStorage.getItem('shelf-auto-reload') === '1'; sessionStorage.removeItem('shelf-auto-reload'); } catch (e) {}

  let queue = [];
  const send = (v) => { try { window.goatcounter.count(v); } catch (e) {} };
  function track(path, title, event) {
    if (!statsOn || (autoReload && !path.startsWith('video/'))) return;
    const v = { path, title, event: !!event };
    queue ? queue.push(v) : send(v);
  }
  if (statsOn) {
    window.goatcounter = { no_onload: true };
    const s = document.createElement('script');
    s.async = true;
    s.src = 'https://gc.zgo.at/count.js';
    s.dataset.goatcounter = 'https://' + code + '.goatcounter.com/count';
    s.onload = () => { const q = queue; queue = null; q.forEach(send); };
    s.onerror = () => { queue = null; }; // 離線或被擋廣告程式擋下：不影響看書
    document.head.appendChild(s);
    track('all-visits', '全站人次', true); // 同一人 8 小時內不管開幾頁都只算 1 次
  }

  /* ---------- 意見回饋按鈕 ---------- */
  const url = String(cfg.feedback || '').trim();
  const isForm = /^https:\/\/(forms\.gle\/|docs\.google\.com\/forms\/)\S+$/.test(url) && !/\/edit([?#]|$)/.test(url);
  if (url && !isForm) warn('feedback 要填 Google 表單「傳送 → 連結」的網址，按鈕未顯示：' + url);

  const foot = document.querySelector('[data-extras]');
  if (foot && (isForm || statsOn)) {
    if (isForm) {
      const a = document.createElement('a');
      a.className = 'toolbtn';
      a.style.cssText = 'display:inline-flex;min-height:44px;font-size:15px;text-decoration:none';
      a.href = url; a.target = '_blank'; a.rel = 'noopener noreferrer';
      a.textContent = '💬 Feedback 意見回饋（請家長填寫）';
      foot.appendChild(a);
    }
    if (statsOn) {
      const p = document.createElement('p');
      p.innerHTML = 'We count visits anonymously, without cookies. <span class="cn">本站只統計匿名瀏覽次數，不使用 cookie，也不會送出小讀者的名字。</span>';
      foot.appendChild(p);
    }
    foot.hidden = false;
  }
  return { track };
})();
