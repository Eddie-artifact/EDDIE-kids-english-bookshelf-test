/* 網站設定：流量統計與意見回饋（只需要改這個檔）
   - 兩個網站各填各的，數據就會分開；程式會依網址自動判斷現在是哪一個站
   - 留空 '' ＝ 關閉：不送統計、不顯示回饋按鈕
   - 測試版與正式版可以放同一份 config.js

   goatcounter：在 goatcounter.com 註冊時取的代碼。
                例：網址是 https://abc-test.goatcounter.com，就填 'abc-test'
   feedback   ：Google 表單按「傳送 → 連結」拿到的網址（不是編輯畫面的網址）
                例：'https://forms.gle/xxxxxxxx'
*/
window.SITE_CONFIG = {
  // 測試版
  'EDDIE-kids-english-bookshelf-test': {
    goatcounter: 'storyshelf-test',
    feedback: 'https://docs.google.com/forms/d/e/1FAIpQLSdQ8cR4LD_P7oEMfTK_lyzzPg5QX23HZ8aFX7q3dZQBLibh3A/viewform'
  },
  // 正式版
  'EDDIE-kids-english-bookshelf': {
    goatcounter: '',
    feedback: ''
  }
};
