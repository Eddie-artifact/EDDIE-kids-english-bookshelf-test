/* 測試版專用配色（藍色），方便一眼分辨測試版與正式版。
   只看網址：網站資料夾名稱以 -test 結尾才會套用。
   所以這個檔就算一起搬到正式版，正式版仍維持原本的綠色。 */
(function () {
  const repo = decodeURIComponent(location.pathname.split('/')[1] || '');
  if (!/-test$/i.test(repo)) return;
  document.documentElement.classList.add('test-site');
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.content = '#1b3f73';
  const css = document.createElement('style');
  css.textContent = `
:root.test-site{--forest:#1b3f73;--deep:#102a50;--bg:light-dark(#e9f1fb,#0f1a2b);--card:light-dark(#fff,#1a2a44);--line:light-dark(#c5d6ec,#2f466b);--ink:light-dark(#1b2433,#ecf0f7);--soft:light-dark(#55637a,#b5c0d2)}
.test-site :is(.cnbtn,.hero p,.band .zh,.seg button:not([aria-pressed=true]):not(.chip),.tg:not([aria-pressed=true]),.who,.fullbtn,.stnow:not(.reading)){color:#cfdcf0}
.test-site .band .pg .zh{color:var(--soft)}
.test-site .toolbtn{color:#cfdcf0!important}
.test-site .cnbtn:not([aria-pressed=true]) i,.test-site .dot:not(.on){background:#5b80b5}
.test-site .stnow:not(.reading){border-color:#5b80b5}
.test-site .card .m.cn,.test-site .wc .zhm{color:light-dark(#1b3f73,#ffd58a)}
.test-site .wc .zhm{background:light-dark(#fdeed8,#2f466b)}
.test-site .fsel.active,.test-site .tags .mtag-genre{background:light-dark(#dfeafa,#28406a);color:light-dark(#1b3f73,#cfe0fa)}
.test-site .fsel.active{border-color:var(--forest)}
.test-site .share-ico:hover{color:light-dark(#1b3f73,#cfe0fa)}
.test-site :is(.filterbar,.prof-dlg) .chip.on{background:#1b3f73;border-color:#1b3f73}
.test-site .av-opt.on{box-shadow:0 0 0 2px var(--card),0 0 0 5px #1b3f73}
.test-site :is(.news-tag:not(.memo),.prof-add button:not(.cancel),.tags .mtag-series){background:#1b3f73}
.test-site .av-opt.on::after{background:#1b3f73}
.test-site body>div[style*="rgb(23, 67, 44)"]{background:#1b3f73!important}
`;
  document.head.appendChild(css);
})();
