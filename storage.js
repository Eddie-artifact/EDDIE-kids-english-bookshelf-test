/* 獨立資料存取層：封裝 localStorage，預留未來對接雲端帳號 */
window.UserStore = (function () {
  const KEY = 'kids_bookshelf_v1';
  const def = () => ({
    version: 1,
    activeProfileId: 'p_default',
    profiles: { p_default: { id: 'p_default', name: '小讀者', avatar: '🐻', books: {} } }
  });
  let data = (() => {
    try { return Object.assign(def(), JSON.parse(localStorage.getItem(KEY) || 'null')); }
    catch (e) { return def(); }
  })();
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(data)); } catch (e) {} };
  const cur = () => data.profiles[data.activeProfileId] || Object.values(data.profiles)[0];

  return {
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
    getBookState(bookId) {
      return cur().books[bookId] || { status: 'unread', lastPage: 0, isFavorite: false, updatedAt: 0 };
    },
    saveProgress(bookId, pageIdx, totalPages) {
      const b = this.getBookState(bookId);
      const isEnd = totalPages > 0 && pageIdx >= totalPages - 1;
      const status = (b.status === 'finished' || isEnd) ? 'finished' : 'reading';
      cur().books[bookId] = { ...b, status, lastPage: pageIdx, updatedAt: Date.now() };
      save();
    },
    setStatus(bookId, status) {
      const b = this.getBookState(bookId);
      cur().books[bookId] = { ...b, status, updatedAt: Date.now() };
      save();
    },
    toggleFavorite(bookId) {
      const b = this.getBookState(bookId);
      cur().books[bookId] = { ...b, isFavorite: !b.isFavorite, updatedAt: Date.now() };
      save();
      return cur().books[bookId].isFavorite;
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
