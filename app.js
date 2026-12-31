/* 書櫃與閱讀器共用引擎。書本內容都在 books/*.js，這裡不用為新書修改。 */
(function () {
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v === null ? d : v; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  };

  // 最愛愛心：空心、實心是同一個圖形，只差填色（.hico，填色在 shelf-plus.css）
  const HEART = '<svg class="hico" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.5C5.2 15.4 2.5 12 2.5 8.4 2.5 5.6 4.700 3.500 7.300 3.500c1.900 0 3.700 1.100 4.700 2.900 1-1.800 2.800-2.900 4.700-2.900 2.600 0 4.800 2.100 4.800 4.900 0 3.600-2.700 7-9.500 12.100z"/></svg>';
  const SHARE = '<svg class="hico" viewBox="0 0 24 24" aria-hidden="true"><circle cx="18" cy="5" r="2.8"/><circle cx="6" cy="12" r="2.8"/><circle cx="18" cy="19" r="2.8"/><path d="M8.5 10.6l7-4.2M8.5 13.4l7 4.2"/></svg>';

  // 流量統計（extras.js；沒設定時什麼都不做）
  const track = (...a) => { if (window.SiteExtras) SiteExtras.track(...a); };

  /* ---------- 中文輔助切換（整站共用，會記住） ---------- */
  function initCn() {
    const btn = $('cnBtn');
    const apply = (on) => { document.body.classList.toggle('cn', on); btn.setAttribute('aria-pressed', on); };
    apply(store.get('shelf-cn', '0') === '1');
    btn.onclick = () => { const on = !document.body.classList.contains('cn'); apply(on); store.set('shelf-cn', on ? '1' : '0'); };
  }

  /* ---------- 全螢幕（右上角按鈕；瀏覽器不支援就隱藏） ---------- */
  function initFull() {
    const btn = $('fullBtn'), d = document, el = d.documentElement;
    const req = el.requestFullscreen || el.webkitRequestFullscreen, exit = d.exitFullscreen || d.webkitExitFullscreen;
    if (!btn) return;
    if (!req) { btn.hidden = true; return; }
    const isFull = () => !!(d.fullscreenElement || d.webkitFullscreenElement);
    const sync = () => { btn.setAttribute('aria-pressed', isFull()); btn.querySelector('b').textContent = isFull() ? 'Exit' : 'Full'; };
    btn.onclick = () => { try { isFull() ? exit.call(d) : req.call(el); } catch (e) {} };
    d.addEventListener('fullscreenchange', sync); d.addEventListener('webkitfullscreenchange', sync); sync();
  }

  /* ---------- 多 Profile 切換、編輯、頭像自選、刪除與備份 ---------- */
  function initProfile() {
    const btn = $('profBtn'), dlg = $('profDlg');
    if (!btn || !window.UserStore) return;
    // 頭像圖在 avatars.js；檔案沒載入時退回原本的 emoji
    const AV = window.Avatars, AVATARS = AV ? AV.keys : ['🐻', '🐰', '🦊', '🐼', '🦁', '🐸', '🦄', '🐱', '🐶', '🦕'];
    const avHtml = (a) => AV ? AV.html(a) : esc(a);
    const avLabel = (a) => esc(AV ? AV.label(a) : a);
    const syncBtn = () => { const p = UserStore.getActiveProfile(); btn.innerHTML = `${avHtml(p.avatar)} <b>${esc(p.name)}</b>`; };

    let editId = null, pickedAv = AVATARS[0];
    const renderDlg = () => {
      if (!dlg) return;
      const list = UserStore.getProfiles();
      const cur = UserStore.getActiveProfile().id;
      const editing = editId ? list.find((p) => p.id === editId) : null;
      if (!editing) editId = null;

      dlg.innerHTML = `<div class="wc">
        <h3>Choose Reader <span class="cn">選擇小讀者</span></h3>
        <div class="prof-list">${list.map((p) => `
          <div class="prof-row">
            <button class="chip ${p.id === cur ? 'on' : ''}" data-pid="${p.id}">${avHtml(p.avatar)} ${esc(p.name)}</button>
            <button class="prof-act" data-edit="${p.id}" title="Edit 編輯" aria-label="Edit">✎</button>
            ${list.length > 1 ? `<button class="prof-act del" data-del="${p.id}" title="Delete 刪除" aria-label="Delete">✕</button>` : ''}
          </div>`).join('')}
        </div>
        <div class="sub-hd">${editing ? `Edit "${esc(editing.name)}" <span class="cn">編輯</span>` : 'Add Reader <span class="cn">新增小讀者</span>'}</div>
        <div class="av-pick">${(AVATARS.includes(pickedAv) ? AVATARS : [...AVATARS, pickedAv]).map((a) =>
          `<button type="button" class="av-opt ${a === pickedAv ? 'on' : ''}" data-av="${esc(a)}" aria-pressed="${a === pickedAv}" aria-label="${avLabel(a)}" title="${avLabel(a)}">${avHtml(a)}</button>`
        ).join('')}</div>
        <div class="prof-add">
          <input id="profNameInput" value="${editing ? esc(editing.name) : ''}" placeholder="Name (e.g. Mia / 妹妹)">
          <button id="saveProfBtn">${editing ? 'Save <span class="cn">儲存</span>' : '＋ Add <span class="cn">新增</span>'}</button>
          ${editing ? '<button id="cancelEditBtn" class="cancel">Cancel <span class="cn">取消</span></button>' : ''}
        </div>
        <div class="prof-bk">
          <button id="expBtn">Export <span class="cn">匯出紀錄</span></button>
          <button id="impBtn">Import <span class="cn">匯入紀錄</span></button>
        </div>
        <button class="close" id="profClose">Close <span class="cn">關閉</span></button>
      </div>`;

      dlg.querySelectorAll('[data-pid]').forEach((b) => b.onclick = () => { UserStore.switchProfile(b.dataset.pid); dlg.close(); });
      dlg.querySelectorAll('[data-edit]').forEach((b) => b.onclick = () => {
        const p = list.find((x) => x.id === b.dataset.edit);
        if (!p) return;
        editId = p.id; pickedAv = p.avatar || AVATARS[0];
        renderDlg();
        $('profNameInput').focus();
      });
      dlg.querySelectorAll('[data-del]').forEach((b) => b.onclick = () => {
        const p = list.find((x) => x.id === b.dataset.del);
        if (!p) return;
        if (confirm(`Delete "${p.name}" and all reading records?\n確定要刪除「${p.name}」和所有閱讀紀錄嗎？`)) {
          if (editId === p.id) editId = null;
          UserStore.deleteProfile(p.id);
          renderDlg();
        }
      });
      dlg.querySelectorAll('[data-av]').forEach((b) => b.onclick = () => {
        pickedAv = b.dataset.av;
        dlg.querySelectorAll('[data-av]').forEach((x) => { x.classList.toggle('on', x === b); x.setAttribute('aria-pressed', x === b); });
      });
      $('saveProfBtn').onclick = () => {
        const name = $('profNameInput').value.trim(); if (!name) return;
        if (editId) {
          UserStore.updateProfile(editId, name, pickedAv);
          editId = null; pickedAv = AVATARS[UserStore.getProfiles().length % AVATARS.length];
          renderDlg();
        } else {
          UserStore.addProfile(name, pickedAv);
          dlg.close();
        }
      };
      if ($('cancelEditBtn')) $('cancelEditBtn').onclick = () => {
        editId = null; pickedAv = AVATARS[UserStore.getProfiles().length % AVATARS.length];
        renderDlg();
      };
      $('expBtn').onclick = () => navigator.clipboard.writeText(UserStore.exportBackup()).then(() => alert('Backup copied! 已複製備份碼！'));
      $('impBtn').onclick = () => { const s = prompt('Paste backup code / 請貼上備份碼：'); if (s) try { UserStore.importBackup(s); alert('Imported! 匯入成功！'); dlg.close(); } catch (e) { alert('Invalid backup code / 備份碼格式錯誤'); } };
      $('profClose').onclick = () => dlg.close();
    };

    btn.onclick = () => {
      if (!dlg) return;
      editId = null;
      pickedAv = AVATARS[UserStore.getProfiles().length % AVATARS.length];
      renderDlg();
      dlg.showModal();
    };
    if (dlg) dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });
    window.addEventListener('profilechange', syncBtn);
    syncBtn();
  }

  /* ---------- 朗讀（瀏覽器內建語音，單一聲音） ---------- */
  const synth = window.speechSynthesis;
  let voice = null;
  function pickVoice() {
    try {
      const v = synth.getVoices();
      voice = v.find((x) => /en[-_]US/i.test(x.lang) && /Samantha|Google|Female|Aria|Jenny/i.test(x.name)) || v.find((x) => /^en/i.test(x.lang)) || null;
    } catch (e) {}
  }
  if (synth) { pickVoice(); synth.onvoiceschanged = pickVoice; }
  let slow = store.get('shelf-slow', '1') === '1';
  function clearHL() { document.querySelectorAll('.w.on').forEach((e) => e.classList.remove('on')); }
  function say(text, opt) {
    opt = opt || {};
    if (!synth) { const n = document.querySelector('.note'); if (n) n.textContent = '這個瀏覽器不支援朗讀，請改用 Chrome、Edge 或 Safari。'; return; }
    try {
      synth.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = 'en-US'; u.rate = opt.rate || (slow ? 0.6 : 0.95); if (voice) u.voice = voice;
      if (opt.words) {
        u.onboundary = (e) => {
          if (e.name && e.name !== 'word') return;
          clearHL(); let hit = null;
          opt.words.forEach((w) => { if (+w.dataset.s <= e.charIndex) hit = w; });
          if (hit) hit.classList.add('on');
        };
      }
      u.onend = () => { clearHL(); if (opt.done) opt.done(); };
      synth.speak(u);
    } catch (e) {}
  }

  /* ---------- 載入書本資料：books/catalog.js 由 GitHub Actions 自動產生（依上架時間排序）---------- */
  const keyOf = (f) => f.split('/').pop().replace(/\.js$/, '');
  function loadOne(file, ok, miss) {
    const before = (window.BOOKS = window.BOOKS || []).length, s = document.createElement('script');
    s.src = file + '?v=' + Math.floor(Date.now() / 60000); // 避開 GitHub Pages 約 10 分鐘的快取
    s.onload = () => { const b = window.BOOKS[before]; if (b) { b.key = keyOf(file); ok(b); } else miss(); };
    s.onerror = miss;
    document.body.appendChild(s);
    return s;
  }
  function loadBooks(only, done) {
    window.BOOKS = window.BOOKS || [];
    if (only) return loadOne('books/' + only + '.js', () => done(window.BOOKS), () => done(window.BOOKS));
    const files = window.BOOK_FILES || [];
    let i = 0;
    const next = () => { if (i >= files.length) return done(window.BOOKS); loadOne(files[i++], next, next); };
    next();
  }
  const artFor = (b) => Object.assign({}, window.ART, b.art || {});
  function hasVideo(b, cb) {
    const url = b.video || 'videos/' + b.key + '.mp4';
    const v = document.createElement('video'); let done = false;
    const end = (ok) => { if (done) return; done = true; v.removeAttribute('src'); v.load(); if (ok) b.video = url; cb(ok); };
    v.preload = 'metadata'; v.muted = true;
    v.onloadedmetadata = () => end(true); v.onerror = () => end(false);
    setTimeout(() => end(false), 8000);
    v.src = url;
  }

  /* ---------- 影片對話框 ---------- */
  function initVideo() {
    const dlg = $('vidDlg'); if (!dlg) return () => {};
    const vid = $('vid'), miss = $('miss');
    const shut = () => { vid.pause(); vid.removeAttribute('src'); vid.load(); dlg.close(); };
    $('vidClose').onclick = shut;
    dlg.addEventListener('cancel', (e) => { e.preventDefault(); shut(); });
    return (book) => {
      if (synth) synth.cancel();
      track('video/' + book.key, '影片：' + (book.titleZh || book.title), true);
      $('vidTitle').textContent = book.title;
      miss.hidden = true; vid.hidden = false;
      vid.src = book.video;
      vid.onerror = () => { vid.hidden = true; miss.hidden = false; };
      dlg.showModal();
      vid.play().catch(() => {});
    };
  }

  /* ---------- 系列（選填）：書檔 meta.series，或 shelves.js 的 BOOK_META 優先 ----------
     series: { id: 'princess-mina', title: 'Princess Mina', titleZh: '米娜公主', ep: 1 } */
  function seriesOf(b) {
    const M = window.BOOK_META || {}, over = M[b.key] || M[b.id] || {};
    const s = over.series !== undefined ? over.series : (b.meta || {}).series;
    const id = s && s.id ? String(s.id).trim().toLowerCase() : '';
    if (!id) return null;
    const ep = parseInt(String(s.ep).replace(/^\D+/, ''), 10); // 2、'2'、'EP2' 都可以
    return { id, title: s.title || s.id, titleZh: s.titleZh || s.title || s.id, ep: isNaN(ep) ? null : ep };
  }
  // 傳入新→舊的書；同系列排在一起、照集數由小到大，位置是該系列最新上架那本的位置
  function groupSeries(books) {
    const groups = new Map();
    books.forEach((b) => {
      const s = seriesOf(b), k = s ? 's:' + s.id : b;
      groups.has(k) ? groups.get(k).push(b) : groups.set(k, [b]);
    });
    const epOf = (b) => { const s = seriesOf(b); return s && s.ep !== null ? s.ep : 1e9; }; // 沒寫集數的排系列最後
    return [...groups.values()].flatMap((g) => g.length > 1 ? g.reverse().sort((a, b) => epOf(a) - epOf(b)) : g);
  }
  // 閱讀器平常只載入一本書；這本屬於系列時，才在背景找下一集（檔名相近的先找，找到就停）
  function findNextEp(B, books, done) {
    const me = seriesOf(B);
    if (!me || me.ep === null) return;
    const near = (f) => { const k = keyOf(f); let n = 0; while (n < k.length && k[n] === B.key[n]) n++; return n; };
    const files = (window.BOOK_FILES || []).filter((f) => keyOf(f) !== B.key).sort((a, b) => near(b) - near(a));
    let best = null, bestEp = Infinity, i = 0;
    const see = (b) => {
      const s = seriesOf(b);
      if (s && s.id === me.id && s.ep !== null && s.ep > me.ep && s.ep < bestEp && canShow(b)) { best = b; bestEp = s.ep; }
    };
    const next = () => {
      if (bestEp === me.ep + 1 || i >= files.length) { if (best) done(best, bestEp); return; }
      const f = files[i++], had = books.find((b) => b.key === keyOf(f));
      if (had) { see(had); return next(); }
      const el = loadOne(f, (b) => { el.remove(); see(b); next(); }, () => { el.remove(); next(); }); // 移除標籤：update.js 只需比對正在看的書
    };
    next();
  }

  /* ---------- 書櫃頁 ---------- */
  // 封面畫不出來或格式不對的書只跳過那一本，不影響其他書
  function canShow(b) {
    try {
      if (typeof b.cover(artFor(b)) !== 'string') throw new Error('cover 沒有回傳圖');
      if (b.tags && !Array.isArray(b.tags)) throw new Error('tags 要是陣列');
      return true;
    } catch (e) { console.warn('[書櫃] 跳過 books/' + b.key + '.js：' + e.message); return false; }
  }
  function shelf(books) {
    books = groupSeries(books.filter(canShow).reverse()); // 書單是舊→新，書櫃改成新書排最前面、同系列照集數排（單字庫仍照上架順序）
    const openVideo = initVideo();
    const total = new Set();
    books.forEach((b) => Object.keys(b.dict || {}).forEach((w) => total.add(w)));
    $('wordCount').textContent = total.size;

    // 頁數標籤（如 11 pages）用來顯示頁數
    const isPageTag = (t) => /^\d+\s*pages?$/i.test(String(t).trim());
    const allTags = []; // 不顯示標籤選單和書卡標籤
    const toArr = (v) => Array.isArray(v) ? v : (v ? [v] : []);
    const metaOf = (b) => {
      const base = b.meta || {}, over = (window.BOOK_META || {})[b.key] || (window.BOOK_META || {})[b.id] || {};
      return {
        age: toArr(over.age !== undefined ? over.age : base.age),
        genre: toArr(over.genre !== undefined ? over.genre : base.genre)
      };
    };
    const tax = window.SHELF_TAXONOMY || {};
    const labelMap = (k) => Object.fromEntries((tax[k] || []).map((x) => [x.id, x]));
    const ageLabels = labelMap('age'), genreLabels = labelMap('genre');
    const isCn = () => document.body.classList.contains('cn');
    const fmtOpt = (id, lm) => lm[id] ? `${esc(lm[id].en)} <span class="cn">${esc(lm[id].zh)}</span>` : esc(id);
    const fmtPlain = (id, lm) => lm[id] ? (isCn() ? lm[id].zh : lm[id].en) : String(id);
    const allAges = [...new Set([...(tax.age || []).map((x) => x.id), ...books.flatMap((b) => metaOf(b).age)])]
      .filter((id) => books.some((b) => metaOf(b).age.includes(id)));
    const allGenres = [...new Set([...(tax.genre || []).map((x) => x.id), ...books.flatMap((b) => metaOf(b).genre)])]
      .filter((id) => books.some((b) => metaOf(b).genre.includes(id)));
    const hasNoAge = books.some((b) => !metaOf(b).age.length);
    const hasNoGenre = books.some((b) => !metaOf(b).genre.length);
    const qs = new URLSearchParams(location.search);
    let stFilter = 'all', ageFilter = qs.get('age') || 'all', genreFilter = qs.get('genre') || 'all', tagFilter = 'all';
    const resetFilters = () => { stFilter = 'all'; ageFilter = 'all'; genreFilter = 'all'; tagFilter = 'all'; };
    const selHtml = (labelEn, labelZh, dataKey, curVal, ids, lm, hasNone) => {
      if (!ids.length && !hasNone) return '';
      const cn = isCn();
      const opts = `<option value="all"${curVal === 'all' ? ' selected' : ''}>${cn ? '全部' : 'All'}</option>`
        + ids.map((id) => `<option value="${esc(id)}"${curVal === id ? ' selected' : ''}>${esc(lm ? fmtPlain(id, lm) : id)}</option>`).join('')
        + (hasNone ? `<option value="__none__"${curVal === '__none__' ? ' selected' : ''}>${cn ? '未分類' : 'Other'}</option>` : '');
      return `<label class="fsel ${curVal !== 'all' ? 'active' : ''}"><span class="fsel-lbl">${esc(labelEn)} <span class="cn">${esc(labelZh)}</span></span>`
        + `<select data-filter="${dataKey}" aria-label="${esc(labelEn)}">${opts}</select></label>`;
    };
    const stItems = {
      unread:   { id: 'unread',   en: 'Unread',      zh: '未讀' },
      reading:  { id: 'reading',  en: 'Reading',     zh: '閱讀中' },
      finished: { id: 'finished', en: 'Done',        zh: '已讀完' },
      fav:      { id: 'fav',      en: '♥ Favorites', zh: '♥ 最愛' }
    };
    // 標籤選單：「閱讀中」由翻頁自動判斷，只在目前是閱讀中、或取消已讀完會回到閱讀中時才列出
    const stOpts = (st) => [['unread', '○ Unread', '未讀'], ['reading', 'Reading', '閱讀中'], ['finished', '✓ Done', '已讀完']]
      .filter(([v]) => v !== 'reading' || st.lastPage > 0)
      .map(([v, en, zh]) => `<option value="${v}"${v === st.status ? ' selected' : ''}>${en}${isCn() ? ' ' + zh : ''}</option>`).join('');

    const draw = () => {
      const fb = $('filterBar');
      const hasActive = stFilter !== 'all' || ageFilter !== 'all' || genreFilter !== 'all' || tagFilter !== 'all';
      if (fb) {
        fb.classList.add('fbar-1row');
        fb.innerHTML = `<div class="fselects">`
          + selHtml('Status', '狀態', 'st', stFilter, Object.keys(stItems), stItems, false)
          + selHtml('Age', '年齡', 'age', ageFilter, allAges, ageLabels, hasNoAge)
          + selHtml('Genre', '風格', 'genre', genreFilter, allGenres, genreLabels, hasNoGenre)
          + (allTags.length ? selHtml('Tag', '標籤', 'tg', tagFilter, allTags, null, false) : '')
          + (hasActive ? `<button type="button" class="freset" data-reset="1">↺ Reset <span class="cn">重設</span></button>` : '')
          + `</div>`;
      }

      const list = books.filter((b) => {
        const s = UserStore.getBookState(b.key);
        const m = metaOf(b);
        if (stFilter === 'fav' && !s.isFavorite) return false;
        if (['unread', 'reading', 'finished'].includes(stFilter) && s.status !== stFilter) return false;
        if (ageFilter === '__none__' && m.age.length) return false;
        if (ageFilter !== 'all' && ageFilter !== '__none__' && !m.age.includes(ageFilter)) return false;
        if (genreFilter === '__none__' && m.genre.length) return false;
        if (genreFilter !== 'all' && genreFilter !== '__none__' && !m.genre.includes(genreFilter)) return false;
        if (tagFilter !== 'all' && !(b.tags || []).includes(tagFilter)) return false;
        return true;
      });
      $('shelf').innerHTML = list.length ? list.map((b) => {
        const i = books.indexOf(b), s = UserStore.getBookState(b.key), m = metaOf(b);
        const metaHtml = m.age.map((id) => `<span class="mtag mtag-age">${fmtOpt(id, ageLabels)}</span>`).join('')
          + m.genre.map((id) => `<span class="mtag mtag-genre">${fmtOpt(id, genreLabels)}</span>`).join('');
        const se = seriesOf(b), seZh = se && se.ep !== null ? ` 第 ${se.ep} 集` : '';
        const seriesHtml = se ? `<span class="mtag mtag-series">${esc(se.title)}${se.ep !== null ? ' · EP ' + se.ep : ''} <span class="cn">${esc(se.titleZh)}${seZh}</span></span>` : '';
        const extraTags = (b.tags || []).filter((t) => allTags.includes(t))
          .map((t) => `<span>${esc(t)}</span>`).join('');
        const pageTag = (b.tags || []).find((t) => isPageTag(t));
        const pageNum = pageTag ? pageTag.match(/\d+/)[0] : (b.pages || []).length;
        const wordNum = Object.keys(b.dict || {}).length;
        const metaLine = [pageNum ? `${pageNum} pages` : '', `${wordNum} words`].filter(Boolean).join(' · ');
        return `<article class="bk">
          <div class="cov">${b.cover(artFor(b))}<select class="st-badge ${s.status}" data-status="${esc(b.key)}" aria-label="Reading status 閱讀狀態">${stOpts(s)}</select></div>
          <div class="info">
            <div class="trow"><h2 class="btitle">${esc(b.title)}</h2><button class="share-ico" data-share="${esc(b.key)}" aria-label="Share 分享">${SHARE}</button><button class="fav-ico ${s.isFavorite ? 'on' : ''}" data-fav="${esc(b.key)}" aria-pressed="${!!s.isFavorite}" aria-label="Favorite 最愛">${HEART}</button></div><p class="zh cn">${esc(b.titleZh)}</p>
            ${(seriesHtml || metaHtml || extraTags) ? `<div class="tags">${seriesHtml}${metaHtml}${extraTags}</div>` : ''}
            <p class="meta-line">${esc(metaLine)}</p>
            <div class="acts"><a class="read" href="reader.html?book=${encodeURIComponent(b.key)}">${s.status === 'reading' ? 'Continue <span class="cn">繼續讀</span>' : 'Read <span class="cn">讀繪本</span>'}</a>
            <button class="watch" data-i="${i}" ${b.video ? '' : 'hidden'}>Watch <span class="cn">看影片</span></button></div>
          </div></article>`;
      }).join('') : '<p class="empty">No books in this category yet. <span class="cn">這個分類目前沒有繪本。</span> <button type="button" class="freset" data-reset="1">↺ Reset <span class="cn">重設篩選</span></button></p>';
    };

    if ($('filterBar')) {
      $('filterBar').onclick = (e) => {
        if (e.target.closest('[data-reset]')) { resetFilters(); draw(); }
      };
      $('filterBar').onchange = (e) => {
        const sel = e.target.closest('select[data-filter]'); if (!sel) return;
        const k = sel.dataset.filter;
        if (k === 'st') stFilter = sel.value;
        if (k === 'age') ageFilter = sel.value;
        if (k === 'genre') genreFilter = sel.value;
        if (k === 'tg') tagFilter = sel.value;
        draw();
      };
    }
    $('shelf').onclick = (e) => {
      if (e.target.closest('[data-reset]')) { resetFilters(); draw(); return; }
      const f = e.target.closest('.fav-ico'); if (f) { UserStore.toggleFavorite(f.dataset.fav); draw(); return; }
      const sh = e.target.closest('.share-ico'); if (sh) { shareBook(books.find((b) => b.key === sh.dataset.share)); return; }
      const w = e.target.closest('.watch'); if (w) openVideo(books[+w.dataset.i]);
    };
    $('shelf').onchange = (e) => {
      const d = e.target.closest('.st-badge'); if (d) { d.value === 'reading' ? UserStore.toggleFinished(d.dataset.status) : UserStore.setStatus(d.dataset.status, d.value); draw(); }
    };
    let lastCn = isCn();
    if (window.MutationObserver) {
      new MutationObserver(() => {
        const now = isCn();
        if (now !== lastCn) { lastCn = now; draw(); }
      }).observe(document.body, { attributes: true, attributeFilter: ['class'] });
    }
    window.addEventListener('profilechange', draw);
    draw();
    books.forEach((b, i) => hasVideo(b, (ok) => { if (ok) { const btn = document.querySelector(`.watch[data-i="${i}"]`); if (btn) btn.hidden = false; } }));
  }

  // 分享單本書的連結：手機、平板開系統分享選單；電腦（含觸控筆電）直接複製連結，因為 Windows 的分享面板常打不開
  const IS_MOBILE = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent) || (/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1); // iPad 會自稱 Mac
  function shareBook(b) {
    const url = new URL('reader.html?book=' + encodeURIComponent(b.key), location.href).href;
    if (IS_MOBILE && navigator.share) navigator.share({ title: b.title, url }).catch((e) => { if (e.name !== 'AbortError') copyLink(url); });
    else copyLink(url);
  }
  async function copyLink(url) {
    try { await navigator.clipboard.writeText(url); toast('✓ Link copied 已複製連結，可直接貼上'); }
    catch (e) { prompt('Copy this link 請複製連結', url); }
  }
  let toastTimer;
  function toast(text) {
    let t = $('toast');
    if (!t) {
      t = document.createElement('div');
      t.id = 'toast'; t.setAttribute('role', 'status');
      t.style.cssText = 'position:fixed;left:50%;bottom:calc(84px + env(safe-area-inset-bottom));transform:translateX(-50%);z-index:60;width:max-content;max-width:calc(100vw - 24px);padding:12px 20px;border-radius:999px;background:#17432c;color:#fff;border:2px solid #fff;box-shadow:0 4px 16px rgba(0,0,0,.3);font-size:16px;font-weight:700;pointer-events:none';
      document.body.appendChild(t);
    }
    t.textContent = text; t.hidden = false;
    clearTimeout(toastTimer); toastTimer = setTimeout(() => { t.hidden = true; }, 2500);
  }

  /* ---------- 🔔 最新消息：news.js 由 GitHub Actions 自動產生，公告寫在 news-notes.txt ---------- */
  function initNews(books) {
    const btn = $('newsBtn'), dot = $('newsDot'), dlg = $('newsDlg');
    if (!btn || !dlg) return;
    const byKey = Object.fromEntries(books.map((b) => [b.key, b]));
    const list = (window.SITE_NEWS || []).filter((n) => n.text || byKey[n.book]);
    // 看過的紀錄單獨存，不碰小讀者資料。since：第一次來的那天，更早的消息不亮紅點
    let seen = null;
    try { seen = JSON.parse(store.get('shelf-news', 'null')); } catch (e) {}
    if (!seen || !Array.isArray(seen.ids)) seen = null;
    const markSeen = () => {
      const ids = [...new Set([...list.map((n) => n.id), ...(seen ? seen.ids : [])])].slice(0, 60);
      seen = { since: seen ? seen.since : (list[0] ? list[0].date : ''), ids };
      store.set('shelf-news', JSON.stringify(seen));
    };
    if (!seen) markSeen();
    const isNew = (n) => n.date >= seen.since && !seen.ids.includes(n.id);
    const sync = () => {
      const c = list.filter(isNew).length;
      dot.hidden = !c;
      btn.setAttribute('aria-label', c ? `News 最新消息（${c} 則未讀）` : 'News 最新消息');
    };
    const label = (k) => k.includes('book') ? (k.includes('video') ? 'New book + video 新書＋影片' : 'New book 新書')
      : k.includes('video') ? 'New video 新影片' : k.includes('update') ? 'Updated 內容更新' : 'Video updated 影片更新';
    const row = (n) => {
      const [y, m, d] = n.date.split('-'), b = byKey[n.book], k = n.kinds || [];
      const day = (+y === new Date().getFullYear() ? '' : y + '/') + +m + '/' + +d;
      const head = `<span class="news-hd"><span class="news-tag${n.text ? ' memo' : ''}">${n.text ? 'Notice 公告' : label(k)}</span><time datetime="${esc(n.date)}">${day}</time>${isNew(n) ? '<i class="news-new" role="img" aria-label="Unread 未讀"></i>' : ''}</span>`;
      if (n.text) return `<li><div class="news-it">${head}<span class="news-tx">${esc(n.text)}</span></div></li>`;
      const video = !k.includes('book') && !k.includes('update'); // 只有影片的消息：直接開影片
      return `<li><a class="news-it" href="reader.html?book=${encodeURIComponent(n.book)}${video ? '#video' : ''}">${head}<span class="news-tx"><b>${esc(b.title)}</b><br>${esc(b.titleZh || '')}</span></a></li>`;
    };
    btn.onclick = () => {
      dlg.innerHTML = `<div class="news-top"><h3>🔔 News 最新消息</h3><button class="close" id="newsClose">Close 關閉</button></div>`
        + (list.length ? `<ul class="news-list">${list.map(row).join('')}</ul>` : '<p class="news-none">No news yet. 目前沒有新消息。</p>');
      $('newsClose').onclick = () => dlg.close();
      dlg.showModal();
      markSeen(); sync();
    };
    dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });
    sync();
  }

  /* ---------- 單字庫頁（words.html） ---------- */
  function words(books) {
    const pics = Object.assign({}, window.PICS || {}), all = {}, seen = new Set();
    books.forEach((b) => Object.assign(pics, b.pics || {}));
    const picOf = (w) => { for (const t of [w, w.replace(/'s$/, ''), w.replace(/s$/, ''), w.replace(/es$/, ''), w.replace(/ed$/, ''), w.replace(/d$/, ''), w.replace(/ing$/, '')]) if (pics[t]) return pics[t]; return ''; };
    const rows = books.map((b, i) => {
      const ks = Object.keys(b.dict || {}).map((w) => w.toLowerCase()); let nw = 0;
      ks.forEach((k) => { const d = b.dict[Object.keys(b.dict).find((x) => x.toLowerCase() === k)];
        const e = all[k] || (all[k] = { w: k, d, books: [], first: i, key: false }); if (!e.books.includes(i)) e.books.push(i); if (d.k) e.key = true;
        if (!seen.has(k)) { seen.add(k); nw++; } });
      return { b, pages: (b.pages || []).length, uniq: ks.length, nw, rep: ks.length - nw };
    });
    const list = Object.values(all);
    $('stWords').textContent = list.length; $('stBooks').textContent = books.length; $('stShared').textContent = list.filter((e) => e.books.length > 1).length;
    $('wbBook').innerHTML = '<option value="-1">All books 全部書（' + list.length + ' 字）</option>' + rows.map((r, i) => `<option value="${i}">${esc(r.b.title)} ${esc(r.b.titleZh)}（${r.uniq} 字・新 ${r.nw}）</option>`).join('');
    let book = -1, mode = 'all', sort = 'az', q = '', slow = true;
    const draw = () => {
      let L = list.filter((e) => book < 0 || e.books.includes(book));
      if (mode === 'new') L = L.filter((e) => book < 0 ? e.books.length === 1 : e.first === book);
      if (mode === 'shared') L = L.filter((e) => e.books.length > 1);
      if (mode === 'icons') L = L.filter((e) => picOf(e.w));
      if (mode === 'key') L = L.filter((e) => e.key);
      if (q) L = L.filter((e) => e.w.includes(q) || (e.d.zh || '').includes(q));
      L.sort(sort === 'za' ? (a, b) => b.w.localeCompare(a.w) : sort === 'shared' ? (a, b) => b.books.length - a.books.length || a.w.localeCompare(b.w) : sort === 'book' ? (a, b) => a.first - b.first || a.w.localeCompare(b.w) : (a, b) => a.w.localeCompare(b.w));
      $('wbCount').textContent = L.length;
      $('wbGrid').innerHTML = L.map((e) => { const pic = picOf(e.w); return `<button class="card wb" data-w="${esc(e.w)}">${pic ? `<span class="pic" aria-hidden="true">${pic}</span>` : '<span class="pic none" aria-hidden="true"></span>'}<span class="word">${esc(e.w)}</span><span class="ipa">${esc(e.d.ipa || '')}</span><span class="m">${esc(e.d.en || '')}</span><span class="m cn">${esc(e.d.zh || '')}</span><span class="nb">${e.books.length} ${e.books.length > 1 ? 'books' : 'book'}</span>${e.key ? '<span class="star" title="Key word">★</span>' : ''}</button>`; }).join('');
    };
    $('wbBook').onchange = (e) => { book = +e.target.value; draw(); };
    $('wbSort').onchange = (e) => { sort = e.target.value; draw(); };
    $('wbModes').onclick = (e) => { const c = e.target.closest('.chip'); if (!c) return; mode = c.dataset.m; $('wbModes').querySelectorAll('.chip').forEach((x) => x.classList.toggle('on', x === c)); draw(); };
    $('wbSpeed').onclick = (e) => { const c = e.target.closest('.chip'); if (!c) return; slow = c.dataset.s === 'slow'; $('wbSpeed').querySelectorAll('.chip').forEach((x) => x.classList.toggle('on', x === c)); };
    $('wbQ').oninput = (e) => { q = e.target.value.trim().toLowerCase(); draw(); };
    $('wbGrid').onclick = (e) => { const c = e.target.closest('.card'); if (!c) return; say(c.dataset.w, { rate: slow ? 0.55 : 0.85 }); c.classList.add('said'); setTimeout(() => c.classList.remove('said'), 700); };
    draw();
  }

  /* ---------- 閱讀器 ---------- */
  function reader(books) {
    const id = new URLSearchParams(location.search).get('book');
    const B = books.find((b) => b.key === id || b.id === id) || books[0];
    if (!B) { // 書已刪除，或離線且沒存過：只留說明和回書櫃按鈕
      document.title = $('title').textContent = 'Book not found 找不到這本書';
      document.querySelectorAll('.band .wrap > :not(.rhead), #stBar, #favBtn, body > section').forEach((el) => { el.style.display = 'none'; });
      const p = document.createElement('p');
      p.style.cssText = 'margin:16px 0 24px;color:#fff';
      p.innerHTML = 'It may have been removed, or you are offline.<br>這本書可能已下架，或目前沒有網路。<br><br><a class="toolbtn" style="display:inline-flex;min-height:48px;text-decoration:none" href="index.html">← Back to shelf 回書櫃</a>';
      document.querySelector('.rhead').after(p);
      return;
    }
    document.title = B.title;
    track('book/' + B.key, '繪本：' + (B.titleZh || B.title));
    $('title').textContent = B.title;
    $('titleZh').textContent = B.titleZh;
    const openVideo = initVideo(), A = artFor(B);
    let lv = +store.get('shelf-lv', '0'), cur = 0, auto = false;

    $('who').innerHTML = '<span>Plain text = narrator <span class="cn">一般字＝旁白</span></span>' +
      Object.values(B.cast || {}).map((c) => `<span><b style="color:${esc(c.color)}">${esc(c.en)}</b> <span class="cn">${esc(c.zh)}</span></span>`).join('');
    document.querySelector('style#cast').textContent = Object.entries(B.cast || {}).map(([k, c]) => `.sg.${k}{color:${c.color};font-weight:700}`).join('');

    const pages = $('pages'), dots = $('dots');
    pages.innerHTML = B.pages.map((p, i) => `<article class="pg" id="pg${i}" aria-label="Page ${i + 1}">
      <div class="art">${p.art(A)}</div>
      <div class="txt"><span class="num">${i + 1} / ${B.pages.length}</span><p class="en" id="en${i}"></p>
      <p class="zh cn" id="zh${i}">${esc(p.z)}</p><button class="rd" data-i="${i}">▶ Read this page <span class="cn">唸這一頁</span></button></div></article>`).join('');
    dots.innerHTML = B.pages.map(() => '<span class="dot"></span>').join('');
    const segs = (i) => (lv ? B.pages[i].c : B.pages[i].e);
    const text = (i) => segs(i).map((s) => s[1]).join(' ');
    function renderText() {
      B.pages.forEach((_, i) => {
        let pos = 0;
        $('en' + i).innerHTML = segs(i).map(([sp, t]) => {
          const q = sp !== 'n';
          const ws = t.split(' ').map((w, k, arr) => {
            const shown = (q && k === 0 ? '\u201C' : '') + w + (q && k === arr.length - 1 ? '\u201D' : '');
            const h = `<span class="w" data-s="${pos}" data-w="${esc(w.replace(/^[^A-Za-z']+|[^A-Za-z']+$/g, ''))}">${esc(shown)}</span>`;
            pos += w.length + 1; return h;
          }).join(' ');
          return `<span class="sg ${esc(sp)}">${ws}</span>`;
        }).join(' ');
      });
      B.pages.forEach((p, i) => { $('zh' + i).textContent = (!lv && p.ze) || p.z; }); // 中文跟著模式：ze＝Easy，z＝Challenge；沒有 ze 的舊書照用 z
      $('lv0').setAttribute('aria-pressed', !lv); $('lv1').setAttribute('aria-pressed', !!lv);
      $('slowBtn').setAttribute('aria-pressed', slow);
    }
    function go(i) { i = Math.max(0, Math.min(B.pages.length - 1, i)); $('pg' + i).scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'start' }); }
    function jump(i) { const p = $('pg' + i); pages.scrollTo({ left: pages.scrollLeft + p.getBoundingClientRect().left - pages.getBoundingClientRect().left, behavior: 'instant' }); mark(i); }
    function syncSt() {
      const now = $('stNow'), btn = $('doneBtn'); if (!now || !btn) return;
      const st = UserStore.getBookState(B.key).status, done = st === 'finished';
      now.hidden = done; now.className = 'stnow ' + st;
      now.innerHTML = st === 'reading' ? 'Reading <span class="cn">閱讀中</span>' : '○ Unread <span class="cn">未讀</span>';
      btn.setAttribute('aria-pressed', done);
      btn.innerHTML = done ? '✓ Done <span class="cn">已讀完</span>' : 'Mark as done <span class="cn">標記已讀完</span>';
    }
    // 下一集按鈕：有下一集、而且翻到最後一頁才出現
    let nextEp = null;
    const syncNext = () => { const a = $('nextEp'); if (a) a.hidden = !nextEp || cur !== B.pages.length - 1; };
    function mark(i) {
      cur = i; syncNext();
      dots.querySelectorAll('.dot').forEach((d, k) => d.classList.toggle('on', k === i));
      if ($('first')) $('first').disabled = i === 0;
      $('prev').disabled = i === 0; $('next').disabled = i === B.pages.length - 1;
      if (window.UserStore) { UserStore.saveProgress(B.key, i); syncSt(); }
    }
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) mark(+e.target.id.slice(2)); }), { root: pages, threshold: 0.6 });
    B.pages.forEach((_, i) => io.observe($('pg' + i)));
    function stopAuto() { auto = false; $('allBtn').setAttribute('aria-pressed', false); $('allBtn').innerHTML = '▶ Read the whole book <span class="cn">整本唸給我聽</span>'; }
    function readPage(i) {
      say(text(i), { words: [...$('en' + i).querySelectorAll('.w')], done: () => {
        if (auto && i < B.pages.length - 1) { go(i + 1); setTimeout(() => auto && readPage(i + 1), 900); } else stopAuto();
      } });
    }

    const dlg = $('wordDlg');
    function lookup(w) {
      const k = w.toLowerCase(), d = B.dict || {};
      if (d[k]) return d[k];
      for (const t of [k.replace(/'s$/, ''), k.replace(/s$/, ''), k.replace(/ed$/, ''), k.replace(/ing$/, '')]) if (d[t]) return d[t];
      return null;
    }
    function picFor(w) {
      const P = Object.assign({}, window.PICS || {}, B.pics || {}), k = w.toLowerCase();
      for (const t of [k, k.replace(/'s$/, ''), k.replace(/s$/, ''), k.replace(/es$/, ''), k.replace(/ed$/, ''), k.replace(/d$/, ''), k.replace(/ing$/, '')]) if (P[t]) return P[t];
      return '';
    }
    function wordCard(w) {
      if (!w) return;
      const d = lookup(w) || { ipa: '', en: 'Tap the speaker to hear it.', zh: '' };
      $('wcWord').textContent = w; $('wcIpa').textContent = d.ipa || '';
      $('wcEn').textContent = d.en || ''; $('wcZh').textContent = d.zh || '';
      $('wcZh').hidden = !d.zh;
      const pic = picFor(w); $('wcPic').textContent = pic; $('wcPic').hidden = !pic;
      if (!dlg.open) dlg.showModal();
      say(w, { rate: slow ? 0.55 : 0.85 });
    }
    $('wcSay').onclick = () => say($('wcWord').textContent, { rate: slow ? 0.55 : 0.85 });
    $('wcClose').onclick = () => dlg.close();
    dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });

    pages.addEventListener('click', (e) => {
      const w = e.target.closest('.w');
      if (w && w.dataset.w) { stopAuto(); clearHL(); w.classList.add('on'); wordCard(w.dataset.w); return; }
      const b = e.target.closest('.rd'); if (b) { stopAuto(); readPage(+b.dataset.i); }
    });
    pages.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') { e.preventDefault(); go(cur + 1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); go(cur - 1); }
    });
    if ($('first')) $('first').onclick = () => { stopAuto(); if (synth) synth.cancel(); jump(0); };
    $('prev').onclick = () => go(cur - 1); $('next').onclick = () => go(cur + 1);
    $('lv0').onclick = () => { lv = 0; store.set('shelf-lv', '0'); renderText(); };
    $('lv1').onclick = () => { lv = 1; store.set('shelf-lv', '1'); renderText(); };
    $('slowBtn').onclick = () => { slow = !slow; store.set('shelf-slow', slow ? '1' : '0'); renderText(); };
    $('allBtn').onclick = () => {
      if (auto) { stopAuto(); if (synth) synth.cancel(); return; }
      auto = true; $('allBtn').setAttribute('aria-pressed', true); $('allBtn').textContent = '■ Stop'; readPage(cur);
    };
    hasVideo(B, (ok) => { if (ok) { $('vidBtn').hidden = false; $('vidBtn').onclick = () => { stopAuto(); openVideo(B); };
      if (location.hash === '#video') { history.replaceState(null, '', location.pathname + location.search); openVideo(B); } } }); // 從 🔔 新影片點進來

    const keys = Object.entries(B.dict || {}).filter(([, d]) => d.k);
    $('cards').innerHTML = keys.map(([w, d]) => `<button class="card" data-w="${esc(w)}">${picFor(w) ? `<span class="pic" aria-hidden="true">${picFor(w)}</span>` : ''}<span class="word">${esc(w)}</span><span class="ipa">${esc(d.ipa)}</span><span class="m">${esc(d.en)}</span><span class="m cn">${esc(d.zh)}</span></button>`).join('');
    $('cards').onclick = (e) => { const c = e.target.closest('.card'); if (c) wordCard(c.dataset.w); };

    const right = new Set();
    $('qs').innerHTML = (B.quiz || []).map((q, i) => `<div class="q"><p>${i + 1}. ${esc(q[0])}<span class="cn">${esc(q[1])}</span></p><div class="opts">${q[2].map((o, k) => `<button data-q="${i}" data-k="${k}">${esc(o[0])}<span class="cn">${esc(o[1])}</span></button>`).join('')}</div></div>`).join('');
    $('qs').onclick = (e) => {
      const b = e.target.closest('button'); if (!b) return;
      const q = +b.dataset.q, k = +b.dataset.k;
      if (k === B.quiz[q][3]) { b.classList.add('ok'); right.add(q); say('Great job!'); } else { b.classList.add('no'); say('Try again!'); }
      $('score').textContent = right.size === B.quiz.length ? 'All correct! 全部答對！' : `${right.size} / ${B.quiz.length}`;
    };

    $('plan').innerHTML = (B.plan || []).map((d) => `<div class="step"><b>${esc(d[0])}</b><p>${esc(d[1])}</p></div>`).join('');

    const favBtn = $('favBtn');
    if ($('doneBtn')) $('doneBtn').onclick = () => { UserStore.toggleFinished(B.key); syncSt(); };
    if (favBtn && window.UserStore) {
      const syncFav = (on) => { favBtn.setAttribute('aria-pressed', on); favBtn.innerHTML = `${HEART} <b>Fav</b> <span class="cn">最愛</span>`; };
      syncFav(UserStore.getBookState(B.key).isFavorite);
      favBtn.onclick = () => syncFav(UserStore.toggleFavorite(B.key));
    }

    renderText();
    const st = window.UserStore ? UserStore.getBookState(B.key) : null;
    if (st && st.status === 'reading' && st.lastPage > 0 && st.lastPage < B.pages.length) jump(st.lastPage);
    else mark(0);

    findNextEp(B, books, (b, ep) => {
      const a = $('nextEp'); if (!a) return;
      nextEp = b;
      a.href = 'reader.html?book=' + encodeURIComponent(b.key);
      a.innerHTML = `<span><b>Next story: EP ${ep}</b> <span class="cn">下一集</span><br>${esc(b.title)} <span class="cn">${esc(b.titleZh || '')}</span></span><i aria-hidden="true">→</i>`;
      a.onclick = () => { stopAuto(); if (synth) synth.cancel(); };
      syncNext();
    });
  }

  /* ---------- 啟動 ---------- */
  // 用瀏覽器「上一頁」回來時，重新讀取最新的閱讀狀態
  window.addEventListener('pageshow', (e) => { if (e.persisted) location.reload(); });
  initCn(); initFull(); initProfile();
  if ('serviceWorker' in navigator) navigator.serviceWorker.register('./sw.js').catch(() => {});
  const page = document.body.dataset.page, isReader = page === 'reader', want = new URLSearchParams(location.search).get('book');
  loadBooks(isReader && /^[\w-]+$/.test(want || '') ? want : null, (books) => {
    if (!isReader) track(page === 'words' ? 'words' : 'shelf', page === 'words' ? '單字庫' : '書櫃首頁');
    if (isReader) reader(books); else if (page === 'words') words(books); else { shelf(books); initNews(books.filter(canShow)); }
  });
})();
