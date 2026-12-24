/* 書櫃分類與分級設定檔（外掛層：不動 books/、videos/ 與 books/catalog.js）
   合併優先序：
   1. 本檔 BOOK_META 優先（可隨時覆蓋任何書本的年齡與風格，不用改書檔）
   2. 未列於本檔的書，自動讀取書檔內選填的 meta 屬性（例：meta: { age: ['5-8'], genre: ['life'] }）
   3. 兩者皆未設定的新書，仍會出現在「全部」與「未分類」中，不會漏顯示

   日後擴充提醒（階段二/三）：
   - 多排主題書架：可直接依 SHELF_TAXONOMY.genre 順序分排渲染
   - 分館/篩選連結：已支援網址參數 index.html?age=3-5 或 index.html?genre=fable
*/
window.SHELF_TAXONOMY = {
  age: [
    { id: '3-5', en: '3-5 yrs', zh: '3–5 歲' },
    { id: '5-8', en: '5-8 yrs', zh: '5–8 歲' },
    { id: '8+',  en: '8+ yrs',  zh: '8 歲以上' }
  ],
  genre: [
    { id: 'fable',   en: 'Fables',     zh: '成語寓言' },
    { id: 'classic', en: 'Fairytales', zh: '經典童話' },
    { id: 'life',    en: 'Daily Life', zh: '生活故事' }
  ]
};

window.BOOK_META = {
  // key 對應 books/<檔名>.js 去掉副檔名；age / genre 可填陣列或單一字串
  'tiger-fox':              { age: ['5-8'],        genre: ['fable'] },
  'farmer-and-hare':        { age: ['5-8'],        genre: ['fable'] },
  'six-blind-men':          { age: ['5-8'],        genre: ['fable'] },
  'three-little-pigs':      { age: ['3-5', '5-8'], genre: ['classic'] },
  'little-red-riding-hood': { age: ['3-5', '5-8'], genre: ['classic'] },
  'waiting-for-a-hare':     { age: ['5-8'],        genre: ['fable'] },
  'tortoise-hare':          { age: ['3-5', '5-8'], genre: ['fable'] }
};
