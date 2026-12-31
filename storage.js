/* 獨立資料存取層：封裝 localStorage，預留未來對接雲端帳號 */
window.UserStore = (function () {
  const KEY = 'kids_bookshelf_v1';
  const def = () => ({
    version: 1,
    activeProfileId: 'p_default',
    profiles: { p_default: { id: 'p_default', name: '小讀者', avatar: '🐻', books: {} } }
  });
  const load = () => {
    try { return Object.assign(def(), JSON.parse(localStorage.getItem(KEY) || 'null')); }
    catch (e) { return def(); }
  };
  let data = load();
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(data)); } catch (e) {} };
  const cur = () => data.profiles[data.activeProfileId] || Object.values(data.profiles)[0];
  const has = (o, k) => Object.prototype.hasOwnProperty.call(o, k);
  const wordsOf = () => { const o = cur().words || {}; return { saved: o.saved || {}, miss: o.miss || {}, last: o.last || [] }; }; // 舊資料沒有這個欄位

  return {
    reload() { data = load(); window.dispatchEvent(new CustomEvent('profilechange')); }, // 別的頁面改過紀錄後重讀
    getProfiles: () => Object.values(data.profiles),
    getActiveProfile: () => cur(),
    switchProfile(id) {
      if (!data.profiles[id]) return;
      data.activeProfileId = id; save();
      window.dispatchEvent(new CustomEvent('profilechange'));
    },
    addProfile(name, avatar = '🦊') {
      const id = 'p_' + Date.now();
      data.profiles[id] = { id, name: name.trim() || '新讀者', avatar, books: {} };
      data.activeProfileId = id; save();
      window.dispatchEvent(new CustomEvent('profilechange'));
      return id;
    },
    updateProfile(id, name, avatar) {
      if (!data.profiles[id]) return;
      if (name && name.trim()) data.profiles[id].name = name.trim();
      if (avatar) data.profiles[id].avatar = avatar;
      save();
      window.dispatchEvent(new CustomEvent('profilechange'));
    },
    deleteProfile(id) {
      const ids = Object.keys(data.profiles);
      if (ids.length <= 1 || !data.profiles[id]) return false;
      delete data.profiles[id];
      if (data.activeProfileId === id) {
        data.activeProfileId = Object.keys(data.profiles)[0];
      }
      save();
      window.dispatchEvent(new CustomEvent('profilechange'));
      return true;
    },
    getBookState(bookId) {
      // 已讀完由使用者自己按；其他自動判斷：停在第 1 頁＝未讀，翻過第 1 頁＝閱讀中
      const b = { lastPage: 0, isFavorite: false, updatedAt: 0, ...cur().books[bookId] };
      return { ...b, status: b.status === 'finished' ? 'finished' : b.lastPage > 0 ? 'reading' : 'unread' };
    },
    saveProgress(bookId, pageIdx) {
      const b = this.getBookState(bookId);
      if (b.lastPage === pageIdx) return;
      const status = b.status === 'finished' ? 'finished' : pageIdx > 0 ? 'reading' : 'unread';
      cur().books[bookId] = { ...b, status, lastPage: pageIdx, updatedAt: Date.now() };
      save();
    },
    setStatus(bookId, status) {
      const b = this.getBookState(bookId);
      cur().books[bookId] = { ...b, status, lastPage: status === 'unread' ? 0 : b.lastPage, updatedAt: Date.now() };
      save();
    },
    toggleFinished(bookId) {
      const b = this.getBookState(bookId);
      const next = b.status === 'finished' ? (b.lastPage > 0 ? 'reading' : 'unread') : 'finished';
      cur().books[bookId] = { ...b, status: next, updatedAt: Date.now() };
      save();
      return next;
    },
    toggleFavorite(bookId) {
      const b = this.getBookState(bookId);
      cur().books[bookId] = { ...b, isFavorite: !b.isFavorite, updatedAt: Date.now() };
      save();
      return cur().books[bookId].isFavorite;
    },
    /* 單字：收藏、遊戲答錯的字，都存在各小讀者自己的資料裡（匯出／匯入會一起帶走） */
    countFinished(profileId, keys) {
      const p = data.profiles[profileId] || cur();
      return keys.filter((k) => (p.books[k] || {}).status === 'finished').length;
    },
    getSavedWords: () => Object.entries(wordsOf().saved).map(([w, v]) => ({ w, ...v })).sort((a, b) => b.at - a.at),
    isWordSaved: (w) => has(wordsOf().saved, w),
    toggleWord(w, book) {
      const o = wordsOf(), on = !has(o.saved, w);
      if (on) o.saved[w] = { book, at: Date.now() }; else delete o.saved[w];
      cur().words = o; save();
      return on;
    },
    getMissedWords: () => Object.keys(wordsOf().miss),
    getLastRound: () => wordsOf().last,
    startRound(list) { cur().words = { ...wordsOf(), last: list }; save(); },
    recordAnswer(w, ok) { // 第一次就答對：不用再補考；答錯：下一輪優先出現
      const o = wordsOf();
      if (ok) delete o.miss[w]; else o.miss[w] = 1;
      cur().words = o; save();
    },
    exportBackup: () => JSON.stringify(data),
    importBackup(jsonStr) {
      const parsed = JSON.parse(jsonStr);
      if (!parsed || !parsed.profiles) throw new Error('格式錯誤');
      data = parsed; save();
      window.dispatchEvent(new CustomEvent('profilechange'));
    }
  };
})();
