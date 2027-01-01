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
            <button class="chip ${p.id === cur ? 'on' : ''}" data-pid="${p.id}">${avHtml(p.avatar)} ${esc(p.name)}<span class="prof-n">🏅 ${UserStore.countFinished(p.id, shelfKeys())} <span class="cn">本讀完</span></span></button>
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
  const bookUrl = (file) => file + '?v=' + Math.floor(Date.now() / 60000); // 避開 GitHub Pages 約 10 分鐘的快取
  function loadOne(file, ok, miss) {
    const before = (window.BOOKS = window.BOOKS || []).length, s = document.createElement('script');
    s.src = bookUrl(file);
    s.onload = () => { const b = window.BOOKS[before]; if (b) { b.key = keyOf(file); ok(b); } else miss(); };
    s.onerror = miss;
    document.body.appendChild(s);
    return s;
  }
  function loadBooks(only, done) {
    window.BOOKS = window.BOOKS || [];
    if (only) return loadOne('books/' + only + '.js', () => done(window.BOOKS), () => done(window.BOOKS));
    // 所有書同時下載（一本一本排隊的話，書越多越慢）；async = false 讓瀏覽器仍照書單順序執行
    const files = window.BOOK_FILES || [];
    let left = files.length, n = window.BOOKS.length;
    if (!left) return done(window.BOOKS);
    const end = () => { if (!--left) done(window.BOOKS); };
    files.forEach((file) => {
      const s = document.createElement('script');
      s.async = false; s.src = bookUrl(file);
      s.onload = () => { const b = window.BOOKS[n]; if (b) b.key = keyOf(file); n = window.BOOKS.length; end(); }; // 執行完一本就觸發，才輪到下一本
      s.onerror = end;
      document.body.appendChild(s);
    });
  }
  // 目前書櫃上的書（已下架的書不算進「讀完幾本」）
  const shelfKeys = () => (window.BOOK_FILES || []).map(keyOf);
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
    books = groupSeries(books.filter(canShow).reverse()); // 書單是舊→新，書櫃改成新書排最前面、同系列照集數排（單字查詢仍照上架順序）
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

    // 🏅 讀完幾本：頂列的獎章按鈕（index.html），點開看貼紙（貼紙＝讀完那本書的封面）
    const achBtn = $('achBtn'), achDlg = $('achDlg');
    const doneBooks = () => books.filter((b) => UserStore.getBookState(b.key).status === 'finished');
    if (achBtn && achDlg) {
      achBtn.onclick = () => {
        const L = doneBooks(), left = books.length - L.length;
        achDlg.innerHTML = `<div class="news-top"><h3>🏅 ${esc(UserStore.getActiveProfile().name)} · ${L.length} / ${books.length} <span class="cn">已讀完 ${L.length} 本</span></h3><button class="close" id="achClose">Close <span class="cn">關閉</span></button></div>
          <div class="ach-body"><div class="stickers">${L.map((b) => `<a class="sticker" href="reader.html?book=${encodeURIComponent(b.key)}"><span class="stk-pic">${b.cover(artFor(b))}</span><b>${esc(b.title)}</b><span class="cn">${esc(b.titleZh || '')}</span></a>`).join('')}${left ? '<span class="sticker next"><span class="stk-pic">?</span><b>Next one</b><span class="cn">下一張</span></span>' : ''}</div>
          <p class="note">${left ? `${left} more to read. <span class="cn">還有 ${left} 本等你讀。</span><br>Tap “Mark as done” in the book to get its sticker. <span class="cn">讀完後在書裡按「標記已讀完」，就會得到貼紙。</span>` : 'You read them all! <span class="cn">全部讀完了，太厲害了！</span>'}</p></div>`;
        $('achClose').onclick = () => achDlg.close();
        achDlg.showModal();
      };
      achDlg.addEventListener('click', (e) => { if (e.target === achDlg) achDlg.close(); });
    }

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

  /* ---------- 單字共用：字典原形與圖示 ---------- */
  const own = (o, k) => !!o && Object.prototype.hasOwnProperty.call(o, k);
  function dictKey(b, w) {
    const k = w.toLowerCase(), d = b.dict || {};
    return [k, k.replace(/'s$/, ''), k.replace(/s$/, ''), k.replace(/ed$/, ''), k.replace(/ing$/, '')].find((t) => own(d, t)) || '';
  }
  function picIn(b, w) {
    const P = Object.assign({}, window.PICS || {}, (b && b.pics) || {}), k = w.toLowerCase();
    const t = [k, k.replace(/'s$/, ''), k.replace(/s$/, ''), k.replace(/es$/, ''), k.replace(/ed$/, ''), k.replace(/d$/, ''), k.replace(/ing$/, '')].find((x) => own(P, x));
    return t ? P[t] : '';
  }

  /* ---------- 單字遊戲頁（words.html）：小遊戲、我的單字、給爸媽查單字 ---------- */
  function words(books) {
    const ROUND = 4, CHOICES = 4; // 每題答對後還要拼字，所以一輪只出 4 題
    const byKey = Object.fromEntries(books.map((b) => [b.key, b]));
    const entry = (b, w) => ({ w, d: b.dict[w], pic: picIn(b, w), b });
    // 收藏的字：先用收藏時那本書的解釋；書下架了就找別本，都沒有仍保留這個字
    const resolve = (s) => {
      const b = [byKey[s.book], ...books].find((x) => x && own(x.dict, s.w));
      return b ? entry(b, s.w) : { w: s.w, d: {}, pic: picIn(null, s.w), b: null };
    };
    const allKeys = books.flatMap((b) => Object.keys(b.dict || {}).filter((w) => b.dict[w].k).map((w) => entry(b, w)));
    const shuffle = (a) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

    /* 題庫：這個小讀者讀過的書的重點字（還在讀的書只考讀到的那幾頁），加上收藏的字 */
    function pool() {
      const m = new Map();
      books.forEach((b) => {
        const st = UserStore.getBookState(b.key);
        if (st.status === 'unread') return;
        const pages = st.status === 'finished' ? null : (b.pages || []).slice(0, st.lastPage + 1);
        const met = pages && new Set(pages.flatMap((p) => [...p.e, ...p.c]).flatMap((s) => s[1].toLowerCase().match(/[a-z']+/g) || []));
        Object.keys(b.dict || {}).forEach((w) => { if (b.dict[w].k && (!met || met.has(w)) && !m.has(w)) m.set(w, entry(b, w)); });
      });
      UserStore.getSavedWords().forEach((s) => { if (!m.has(s.w)) m.set(s.w, resolve(s)); });
      return m;
    }
    /* 選項不能聽起來一樣，也不能只差字尾（smile / smiles） */
    const SAME_SOUND = ['sea see', 'hare hair', 'tail tale', 'wood would', 'one won', 'two to too', 'there their', 'no know', 'son sun', 'i eye', 'for four', 'be bee', 'blew blue', 'by bye buy', 'right write', 'here hear', 'which witch', 'red read', 'deer dear', 'night knight', 'wait weight', 'whole hole', 'road rode', 'flower flour', 'our hour', 'new knew', 'made maid', 'rose rows', 'ate eight', 'threw through'].map((x) => x.split(' '));
    const alike = (a, b) => a === b || (a.length > 2 && b.startsWith(a)) || (b.length > 2 && a.startsWith(b)) || (a.length > 3 && a.slice(0, 4) === b.slice(0, 4))
      || SAME_SOUND.some((g) => g.includes(a) && g.includes(b));

    function makeRound() {
      const P = pool(), last = UserStore.getLastRound();
      const inPool = (list) => shuffle(list.filter((w) => P.has(w)));
      const saved = UserStore.getSavedWords().map((s) => s.w), rest = [...P.keys()];
      const order = [...new Set([...inPool(UserStore.getMissedWords()).slice(0, 3), ...inPool(saved.filter((w) => !last.includes(w))).slice(0, 2),
        ...inPool(rest.filter((w) => !last.includes(w))), ...inPool(rest)])].slice(0, ROUND);
      UserStore.startRound(order);
      return shuffle(order).map((w) => {
        const t = P.get(w), opts = [t];
        for (const c of [...shuffle([...P.values()]), ...shuffle(allKeys)]) {
          if (opts.length >= CHOICES) break;
          if (!opts.some((o) => alike(o.w, c.w))) opts.push(c);
        }
        return { t, opts: shuffle(opts) };
      });
    }

    /* ---------- 小遊戲 ---------- */
    const box = $('gameBox');
    let R = [], at = 0, firstTry = [];
    const play = () => say(R[at].t.w, { rate: slow ? 0.6 : 0.85 });
    const starBtn = (w, book) => { const on = UserStore.isWordSaved(w); return `<button class="starbtn" data-star="${esc(w)}" data-book="${esc(book || '')}" aria-pressed="${on}" aria-label="Save ${esc(w)} 收藏">${on ? '★' : '☆'}</button>`; };

    function home() {
      R = [];
      const n = pool().size, again = UserStore.getMissedWords().length;
      box.innerHTML = n ? `<div class="gcard"><span class="gbig" aria-hidden="true">👂</span><h2>Listen, find, spell <span class="cn">聽一聽、選一選、拼一拼</span></h2>
          <p>${Math.min(ROUND, n)} questions, from the ${n} words you met. <span class="cn">一次 ${Math.min(ROUND, n)} 題，題目來自你讀過的 ${n} 個字。</span></p>
          ${again ? `<p class="gsub">${again} to try again <span class="cn">有 ${again} 個上次答錯的字會再出現</span></p>` : ''}
          <button class="gmain" id="gStart">▶ Play <span class="cn">開始玩</span></button></div>`
        : `<div class="gcard"><span class="gbig" aria-hidden="true">📖</span><h2>Read a book first <span class="cn">先讀一本書</span></h2>
          <p>The game uses words from your books. <span class="cn">讀過的書，單字就會變成題目。</span></p>
          <a class="gmain" href="index.html">Go to the shelf <span class="cn">去書櫃選書</span></a></div>`;
      if ($('gStart')) $('gStart').onclick = start;
    }
    function start() { R = makeRound(); at = 0; firstTry = []; ask(); }
    const dotsHtml = () => `<div class="gdots" role="img" aria-label="Question ${at + 1} of ${R.length}">${R.map((_, i) => `<i class="${i < at ? (firstTry[i] ? 'ok' : 'mid') : i === at ? 'now' : ''}"></i>`).join('')}</div>`;
    const nextHtml = () => `<div class="gnext"><button class="gmain" id="gNext" hidden>${at === R.length - 1 ? 'Finish <span class="cn">看結果</span>' : 'Next <span class="cn">下一題</span>'} →</button></div>`;
    const goNext = () => { at++; at < R.length ? ask() : finish(); };
    const showNext = () => { const n = $('gNext'); n.hidden = false; n.focus({ preventScroll: true }); n.scrollIntoView({ block: 'nearest' }); };
    const meaning = (t) => t.d.zh || t.d.en || '';

    /* 第一關：聽發音選單字。選對就拼這個字；選錯先看正確答案，下一輪再出現 */
    function ask() {
      const q = R[at], round = R; let done = false;
      box.innerHTML = `<div class="gcard">${dotsHtml()}
        <div class="gask"><button class="gmain" id="gPlay">🔊 Listen <span class="cn">再聽一次</span></button></div>
        <p class="gword" id="gWord" role="status"></p>
        <div class="gopts">${q.opts.map((o, i) => `<button data-o="${i}"><b>${esc(o.w)}</b><span class="glab"></span></button>`).join('')}</div>
        ${nextHtml()}</div>`;
      if (!synth) { $('gWord').textContent = '選出：' + meaning(q.t); $('gPlay').hidden = true; } // 不能朗讀的瀏覽器：改看中文選英文
      $('gPlay').onclick = play; $('gNext').onclick = goNext;
      box.querySelector('.gopts').onclick = (e) => {
        const b = e.target.closest('button'); if (!b || done) return;
        done = true;
        const ok = q.opts[+b.dataset.o] === q.t;
        firstTry[at] = ok; UserStore.recordAnswer(q.t.w, ok);
        if (!ok) b.classList.add('no');
        box.querySelector(`[data-o="${q.opts.indexOf(q.t)}"]`).classList.add('ok');
        // 標出每個字的中文（中文開關打開時才看得到）
        box.querySelectorAll('[data-o]').forEach((x) => { x.querySelector('.glab').innerHTML = `<span class="cn">${esc(q.opts[+x.dataset.o].d.zh || '')}</span>`; });
        $('gWord').innerHTML = `<b>${esc(q.t.w)}</b>${ok ? ' ✓' : ''}`;
        play();
        if (!ok || (q.t.w.match(/[a-z]/gi) || []).length < 2) return showNext(); // 只有一個字母的字（a、I）不用拼
        setTimeout(() => { if (R === round && R[at] === q) spell(q); }, 1500); // 先聽完、看一眼再拼；中途換讀者就不跳
      };
      play();
    }

    /* 第二關：把字母拼回來。點字母會飛進下一格，也可以拖到格子裡 */
    function spell(q) {
      const ch = [...q.t.w], isL = (c) => /[a-z]/i.test(c), L = ch.map((c, i) => i).filter((i) => isL(ch[i]));
      // 5 個字母以內全部要拼；更長的先填好一部分（第一個字母一定先給），只拼 4 個
      const blank = new Set(L.length <= 5 ? L : shuffle(L.slice(1)).slice(0, 4));
      const want = [...blank].sort((a, b) => a - b).map((i) => ch[i]);
      let mix = shuffle(want);
      for (let k = 0; k < 20 && mix.join('') === want.join(''); k++) mix = shuffle(want); // 不要剛好就是正確順序
      box.innerHTML = `<div class="gcard gspell">${dotsHtml()}
        <div class="gask"><button class="gmain" id="gPlay">🔊 Listen <span class="cn">再聽一次</span></button><button class="gskip" id="gSkip" aria-label="Skip 跳過" title="Skip 跳過">⏭</button></div>
        <p class="gword" id="gWord" role="status"><span class="${synth ? 'cn' : ''}">${esc(meaning(q.t))}</span></p>
        <div class="slots${ch.length > 8 ? ' long' : ''}" style="--n:${ch.length}">${ch.map((c, i) => `<span class="slot${blank.has(i) ? ' empty' : isL(c) ? '' : ' mark'}" data-i="${i}">${blank.has(i) ? '' : esc(c)}</span>`).join('')}</div>
        <div class="tiles">${mix.map((c) => `<button class="tile" data-c="${esc(c)}">${esc(c)}</button>`).join('')}</div>
        ${nextHtml()}</div>`;
      $('gPlay').hidden = !synth; $('gPlay').onclick = play;
      $('gSkip').onclick = goNext; $('gNext').onclick = goNext;
      const calm = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
      const move = (el, frames, ms) => { if (el.animate && !calm) el.animate(frames, { duration: ms, easing: 'ease-out' }); };
      const mid = (el) => { const r = el.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; };
      const shift = (x, y) => ({ transform: `translate(${x}px,${y}px)` });
      const empties = () => [...box.querySelectorAll('.slot.empty')];
      const tiles = () => [...box.querySelectorAll('.tile:not(.used)')];
      const miss = {};
      const mark = () => { const now = empties()[0]; box.querySelectorAll('.slot').forEach((s) => s.classList.toggle('now', s === now)); };

      // dx, dy：拖拉時字母目前離原位多遠（用點的就是 0）
      function put(tile, slot, dx, dy) {
        const i = +slot.dataset.i, [tx, ty] = mid(tile), [sx, sy] = mid(slot); // tile 此時已包含拖拉位移
        tile.style.transform = '';
        if (tile.dataset.c !== ch[i]) { // 放錯：輕輕彈回去，不扣分；同一格錯兩次，正確的字母會閃
          move(tile, dx || dy ? [shift(dx, dy), shift(0, 0)] : [shift(0, 0), shift((sx - tx) * 0.7, (sy - ty) * 0.7), shift(0, 0)], 380);
          miss[i] = (miss[i] || 0) + 1;
          if (miss[i] >= 2) { const h = tiles().find((t) => t.dataset.c === ch[i]); if (h) h.classList.add('hint'); }
          return;
        }
        tile.classList.add('used'); tile.disabled = true;
        box.querySelectorAll('.tile.hint').forEach((t) => t.classList.remove('hint'));
        slot.classList.remove('empty'); slot.classList.add('filled'); slot.textContent = ch[i];
        move(slot, [shift(tx - sx, ty - sy), shift(0, 0)], 260);
        mark();
        if (!empties().length) finished();
      }
      function finished() {
        $('gSkip').hidden = true;
        $('gWord').innerHTML = `<b>${esc(q.t.w)}</b> ✓ <span class="cn">${esc(q.t.d.zh || '')}</span>`;
        box.querySelector('.slots').classList.add('done');
        box.querySelector('.gcard').insertAdjacentHTML('beforeend', `<div class="burst" aria-hidden="true">${Array.from({ length: 14 }, (_, k) => `<i style="--a:${Math.round(k * 360 / 14)}deg;--d:${110 + (k % 3) * 45}px">${'⭐🌟✨'.match(/./gu)[k % 3]}</i>`).join('')}</div>`);
        play(); showNext();
      }

      // 手指和滑鼠在放開時就處理（觸控拖拉後，瀏覽器有時不送下一次的 click）；click 只留給鍵盤
      let upAt = -1e4;
      const tap = (t) => { const s = empties()[0]; if (s && !t.disabled) put(t, s, 0, 0); };
      box.querySelector('.tiles').onclick = (e) => {
        const t = e.target.closest('.tile'); if (t && performance.now() - upAt > 600) tap(t);
      };
      tiles().forEach((t) => {
        let id = null, x0 = 0, y0 = 0, on = false;
        t.onpointerdown = (e) => { if (e.button || t.disabled) return; id = e.pointerId; x0 = e.clientX; y0 = e.clientY; on = false; try { t.setPointerCapture(id); } catch (x) {} };
        t.onpointermove = (e) => {
          if (e.pointerId !== id) return;
          const dx = e.clientX - x0, dy = e.clientY - y0;
          if (!on && Math.hypot(dx, dy) < 10) return; // 手指微微滑動仍算點
          on = true; t.classList.add('drag'); t.style.transform = `translate(${dx}px,${dy}px)`;
        };
        const end = (e) => {
          if (e.pointerId !== id) return;
          id = null; upAt = performance.now();
          if (!on) { if (e.type === 'pointerup') tap(t); return; }
          const dx = e.clientX - x0, dy = e.clientY - y0, [cx, cy] = mid(t);
          t.classList.remove('drag');
          // 放在格子附近就算，不用對得很準；離太遠就回原位
          const near = e.type === 'pointerup' && empties().map((s) => { const [x, y] = mid(s); return { s, dx: Math.abs(x - cx), dy: Math.abs(y - cy) }; })
            .filter((o) => o.dy < 60 && o.dx < 50).sort((a, b) => a.dx - b.dx)[0];
          if (near) put(t, near.s, dx, dy);
          else { t.style.transform = ''; move(t, [shift(dx, dy), shift(0, 0)], 250); }
        };
        t.onpointerup = end; t.onpointercancel = end;
      });
      mark();
    }
    function finish() {
      const n = firstTry.filter(Boolean).length;
      box.innerHTML = `<div class="gcard"><div class="gstars" role="img" aria-label="${n} of ${R.length}">${R.map((_, i) => `<span class="${i < n ? 'on' : ''}">★</span>`).join('')}</div>
        <h2>${n === R.length ? 'Perfect!' : 'Good job!'} ${n} / ${R.length} <span class="cn">${n === R.length ? '全部一次答對！' : '答錯的字下次會再出現'}</span></h2>
        <ul class="gres">${R.map((q, i) => `<li><button class="gsay" data-say="${esc(q.t.w)}"><span aria-hidden="true">${q.t.pic || '🔊'}</span> <b>${esc(q.t.w)}</b> <span class="cn">${esc(q.t.d.zh || '')}</span></button><span class="${firstTry[i] ? 'yes' : 'again'}">${firstTry[i] ? '✓' : '↻ <span class="cn">再練</span>'}</span>${starBtn(q.t.w, q.t.b && q.t.b.key)}</li>`).join('')}</ul>
        <button class="gmain" id="gStart">▶ Play again <span class="cn">再玩一次</span></button></div>`;
      $('gStart').onclick = start;
      if (n === R.length) say('Perfect!'); else say('Good job!');
    }

    /* ---------- 我的單字 ---------- */
    const my = $('myBox');
    const syncCount = () => { const n = UserStore.getSavedWords().length; $('myCount').textContent = n ? n : ''; };
    const card = (e, star) => `<div class="wcard"><button class="card wb" data-say="${esc(e.w)}">${e.pic ? `<span class="pic" aria-hidden="true">${e.pic}</span>` : ''}<span class="word">${esc(e.w)}</span><span class="ipa">${esc(e.d.ipa || '')}</span><span class="m">${esc(e.d.en || '')}</span><span class="m cn">${esc(e.d.zh || '')}</span>${e.b ? `<span class="nb">${esc(e.b.title)}</span>` : ''}</button>${star ? starBtn(e.w, e.b && e.b.key) : ''}</div>`;
    function drawMy() {
      const L = UserStore.getSavedWords().map(resolve);
      my.innerHTML = L.length ? `<p class="note">Tap a word to hear it. Tap ★ to remove it. <span class="cn">點單字聽發音；學會了就點 ★ 取消收藏。</span></p><div class="cards">${L.map((e) => card(e, true)).join('')}</div>`
        : `<div class="gcard"><span class="gbig" aria-hidden="true">☆</span><h2>No saved words yet <span class="cn">還沒有收藏的字</span></h2>
          <p>In a book, tap a word, then tap “☆ Save word”. <span class="cn">看書時點不熟的字，再按「☆ 收藏這個字」，就會放到這裡。</span></p><a class="gmain" href="index.html">Go to the shelf <span class="cn">去書櫃選書</span></a></div>`;
    }
    document.querySelector('main').addEventListener('click', (e) => {
      const s = e.target.closest('[data-star]');
      if (s) { // 取消後卡片先留著，按錯可以馬上再按回來
        const on = UserStore.toggleWord(s.dataset.star, s.dataset.book);
        document.querySelectorAll('[data-star]').forEach((x) => { if (x.dataset.star === s.dataset.star) { x.setAttribute('aria-pressed', on); x.textContent = on ? '★' : '☆'; } });
        syncCount();
        if (!my.hidden && s.closest('.lookup')) drawMy(); // 從查單字收藏的，上面的清單要跟著出現
        return;
      }
      const c = e.target.closest('[data-say]'); if (c) say(c.dataset.say, { rate: slow ? 0.55 : 0.85 });
    });
    function show(tab) {
      const isMy = tab === 'my';
      if (synth) synth.cancel();
      $('tabGame').setAttribute('aria-pressed', !isMy); $('tabMy').setAttribute('aria-pressed', isMy);
      box.hidden = isMy; my.hidden = !isMy;
      if (isMy) drawMy(); else if (!R.length || at >= R.length) home(); // 玩到一半切去看單字，回來可以接著玩
    }
    $('tabGame').onclick = () => show('game'); $('tabMy').onclick = () => show('my');
    window.addEventListener('profilechange', () => { R = []; syncCount(); show(my.hidden ? 'game' : 'my'); });

    /* ---------- 給爸媽查單字 ---------- */
    const dictAll = new Map();
    books.forEach((b) => Object.keys(b.dict || {}).forEach((w) => { if (!dictAll.has(w)) dictAll.set(w, entry(b, w)); }));
    $('wbBook').innerHTML = '<option value="">All books 全部的書</option>' + books.map((b) => `<option value="${esc(b.key)}">${esc(b.title)} ${esc(b.titleZh || '')}</option>`).join('');
    const find = () => {
      const q = $('wbQ').value.trim().toLowerCase(), b = byKey[$('wbBook').value];
      const src = b ? Object.keys(b.dict || {}).map((w) => entry(b, w)) : [...dictAll.values()];
      const L = q || b ? src.filter((e) => !q || e.w.toLowerCase().includes(q) || (e.d.zh || '').includes(q)).sort((x, y) => (y.w === q) - (x.w === q) || x.w.localeCompare(y.w)) : [];
      $('wbNote').textContent = q || b ? `${L.length} 個字，點單字會念出來` : `輸入單字或選一本書，共 ${dictAll.size} 個字`;
      $('wbGrid').innerHTML = L.map((e) => card(e, true)).join('');
    };
    $('wbQ').oninput = find; $('wbBook').onchange = find;
    find(); syncCount(); show(location.hash === '#my' ? 'my' : 'game');
  }

  /* ---------- 閱讀器 ---------- */
  function reader(books) {
    const id = new URLSearchParams(location.search).get('book');
    const B = books.find((b) => b.key === id || b.id === id) || books[0];
    if (!B) { // 書已刪除，或離線且沒存過：只留說明和回書櫃按鈕
      document.title = $('title').textContent = $('titleTop').textContent = 'Book not found 找不到這本書';
      document.querySelectorAll('.band .wrap > :not(.rhead), #favBtn, body > section').forEach((el) => { el.style.display = 'none'; });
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
    $('titleTop').textContent = B.title; $('titleTopZh').textContent = B.titleZh || ''; // 手機：書名放在頂列
    const openVideo = initVideo(), A = artFor(B);
    let lv = +store.get('shelf-lv', '0'), cur = 0, auto = false;

    $('who').innerHTML = '<span>Plain text = narrator <span class="cn">一般字＝旁白</span></span>' +
      Object.values(B.cast || {}).map((c) => `<span><b style="color:${esc(c.color)}">${esc(c.en)}</b> <span class="cn">${esc(c.zh)}</span></span>`).join('');
    document.querySelector('style#cast').textContent = Object.entries(B.cast || {}).map(([k, c]) => `.sg.${k}{color:${c.color};font-weight:700}`).join('');

    const pages = $('pages'), dots = $('dots');
    pages.innerHTML = B.pages.map((p, i) => `<article class="pg" id="pg${i}" aria-label="Page ${i + 1}">
      <div class="art">${p.art(A)}</div>
      <div class="txt"><span class="num">${i + 1} / ${B.pages.length}</span><p class="en" id="en${i}"></p>
      <p class="zh cn" id="zh${i}">${esc(p.z)}</p><button class="rd" data-i="${i}">▶ Read this page <span class="cn">唸這一頁</span></button>${i === B.pages.length - 1 && window.UserStore ? '<button class="done" id="doneBtn" aria-pressed="false"></button>' : ''}</div></article>`).join('');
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
      const btn = $('doneBtn'); if (!btn) return; // 在最後一頁的「唸這一頁」下方
      const done = UserStore.getBookState(B.key).status === 'finished';
      btn.setAttribute('aria-pressed', done);
      btn.innerHTML = done ? '✓ Done <span class="cn">已讀完</span>' : '🏅 Mark as done <span class="cn">標記已讀完</span>';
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
    function showAuto(on) { // 手機只留 ▶／■ 圖示（.lbl 隱藏），所以名稱另外寫在 aria-label
      auto = on; const b = $('allBtn'); b.setAttribute('aria-pressed', on);
      b.setAttribute('aria-label', on ? 'Stop 停止' : 'Read the whole book 整本唸給我聽');
      b.innerHTML = on ? '■ <span class="lbl">Stop</span>' : '▶ <span class="lbl">Read the whole book <span class="cn">整本唸給我聽</span></span>';
    }
    function stopAuto() { showAuto(false); }
    function readPage(i) {
      say(text(i), { words: [...$('en' + i).querySelectorAll('.w')], done: () => {
        if (auto && i < B.pages.length - 1) { go(i + 1); setTimeout(() => auto && readPage(i + 1), 900); } else stopAuto();
      } });
    }

    const dlg = $('wordDlg');
    const picFor = (w) => picIn(B, w);
    let cardWord = ''; // 收藏用的字：字典裡的原形（例 Pigs → pig），查不到就用小寫
    const syncSave = () => {
      const b = $('wcSave'); if (!b || !window.UserStore) return;
      const on = UserStore.isWordSaved(cardWord);
      b.hidden = false; b.setAttribute('aria-pressed', on);
      b.innerHTML = on ? '★ Saved <span class="cn">已收藏</span>' : '☆ Save word <span class="cn">收藏這個字</span>';
    };
    function wordCard(w) {
      if (!w) return;
      const k = dictKey(B, w), d = k ? B.dict[k] : { ipa: '', en: 'Tap the speaker to hear it.', zh: '' };
      cardWord = k || w.toLowerCase(); syncSave();
      $('wcWord').textContent = w; $('wcIpa').textContent = d.ipa || '';
      $('wcEn').textContent = d.en || ''; $('wcZh').textContent = d.zh || '';
      $('wcZh').hidden = !d.zh;
      const pic = picFor(w); $('wcPic').textContent = pic; $('wcPic').hidden = !pic;
      if (!dlg.open) dlg.showModal();
      say(w, { rate: slow ? 0.55 : 0.85 });
    }
    $('wcSay').onclick = () => say($('wcWord').textContent, { rate: slow ? 0.55 : 0.85 });
    if ($('wcSave')) $('wcSave').onclick = () => { UserStore.toggleWord(cardWord, B.key); syncSave(); drawCards(); };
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
      showAuto(true); readPage(cur);
    };
    hasVideo(B, (ok) => { if (ok) { $('vidBtn').hidden = false; $('vidBtn').onclick = () => { stopAuto(); openVideo(B); };
      if (location.hash === '#video') { history.replaceState(null, '', location.pathname + location.search); openVideo(B); } } }); // 從 🔔 新影片點進來

    const keys = Object.entries(B.dict || {}).filter(([, d]) => d.k);
    const drawCards = () => { $('cards').innerHTML = keys.map(([w, d]) => `<button class="card" data-w="${esc(w)}">${picFor(w) ? `<span class="pic" aria-hidden="true">${picFor(w)}</span>` : ''}<span class="word">${esc(w)}</span><span class="ipa">${esc(d.ipa)}</span><span class="m">${esc(d.en)}</span><span class="m cn">${esc(d.zh)}</span>${window.UserStore && UserStore.isWordSaved(w) ? '<span class="star" role="img" aria-label="Saved 已收藏">★</span>' : ''}</button>`).join(''); };
    drawCards();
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
    if ($('doneBtn')) $('doneBtn').onclick = () => { 
      const st = UserStore.toggleFinished(B.key); syncSt();
      if (st === 'finished') { const n = UserStore.countFinished(UserStore.getActiveProfile().id, shelfKeys()); toast(`🏅 ${n} ${n > 1 ? 'books' : 'book'} done! 已讀完 ${n} 本`); }
    };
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
  const page = document.body.dataset.page, isReader = page === 'reader', want = new URLSearchParams(location.search).get('book');
  // 用瀏覽器「上一頁」回來時，重新讀取最新的閱讀狀態
  window.addEventListener('pageshow', (e) => { if (e.persisted) location.reload(); });
  // 「回書櫃」就是一般連結，不要用程式攔截改成退回上一頁：iOS 上曾經按了回不去
  initCn(); initFull(); initProfile();
  if ('serviceWorker' in navigator) navigator.serviceWorker.register('./sw.js').catch(() => {});
  loadBooks(isReader && /^[\w-]+$/.test(want || '') ? want : null, (books) => {
    if (!isReader) track(page === 'words' ? 'words' : 'shelf', page === 'words' ? '單字遊戲' : '書櫃首頁');
    if (isReader) reader(books); else if (page === 'words') words(books); else { shelf(books); initNews(books.filter(canShow)); }
  });
})();
