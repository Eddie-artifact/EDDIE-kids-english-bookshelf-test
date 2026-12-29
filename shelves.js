/* 書櫃分類與分級設定檔（外掛層：不動 books/、videos/ 與 books/catalog.js）
   合併優先序：
   1. 本檔 BOOK_META 優先（可隨時覆蓋任何書本的年齡與風格，不用改書檔）
   2. 未列於本檔的書，自動讀取書檔內選填的 meta 屬性（例：meta: { age: ['lv2'], genre: ['life'] }）
   3. 兩者皆未設定的新書，仍會出現在「全部」與「未分類」中，不會漏顯示

   系列（選填）：同系列的書會排在一起、照集數排，讀到最後一頁會出現「下一集」
   - 建議寫在書檔 meta：series: { id: 'princess-mina', title: 'Princess Mina', titleZh: '米娜公主', ep: 1 }
   - 也可以寫在本檔 BOOK_META（優先），例：'princess-ep1-ruby': { series: { id: 'princess-mina', title: 'Princess Mina', titleZh: '米娜公主', ep: 1 } }
   - 同系列每一集的 series.id 要完全相同，ep 填集數

   日後擴充提醒（階段二/三）：
   - 多排主題書架：可直接依 SHELF_TAXONOMY.genre 順序分排渲染
   - 分館/篩選連結：已支援網址參數 index.html?age=lv1 或 index.html?genre=fable
*/
window.SHELF_TAXONOMY = {
  // id 是分級代號（書檔 meta 的 age 填 lv1 / lv2 / lv3），畫面上只顯示 en / zh 的年齡
  // 之後要調整年齡切點，只改 en / zh，id 不用動
  age: [
    { id: 'lv1', en: '3-5 yrs', zh: '3–5 歲' },
    { id: 'lv2', en: '6-8 yrs', zh: '6–8 歲' },
    { id: 'lv3', en: '9+ yrs',  zh: '9 歲以上' }
  ],
  genre: [
    { id: 'fable',   en: 'Fables',     zh: '成語寓言' },
    { id: 'classic', en: 'Fairytales', zh: '經典童話' },
    { id: 'life',    en: 'Daily Life', zh: '生活故事' },
    { id: 'original', en: 'Original Stories', zh: '原創故事' }
  ]
};

window.BOOK_META = {
  // key 對應 books/<檔名>.js 去掉副檔名；age / genre 可填陣列或單一字串
  'tiger-fox':              { age: ['lv2'],        genre: ['fable'] },
  'farmer-and-hare':        { age: ['lv2'],        genre: ['fable'] },
  'six-blind-men':          { age: ['lv2', 'lv3'],  genre: ['fable'] },
  'three-little-pigs':      { age: ['lv1', 'lv2'], genre: ['classic'] },
  'little-red-riding-hood': { age: ['lv1', 'lv2'], genre: ['classic'] },
  'waiting-for-a-hare':     { age: ['lv2'],        genre: ['fable'] },
  'tortoise-hare':          { age: ['lv1', 'lv2'], genre: ['fable'] },
  'strawberry-vampire':     { age: ['lv1', 'lv2'], genre: ['original'] },
  'vampire-loose-fang':     { age: ['lv2', 'lv3'],  genre: ['original'] }
};
