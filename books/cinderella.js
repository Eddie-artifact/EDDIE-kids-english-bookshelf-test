/* 書本資料：Cinderella（灰姑娘，改編自歐洲傳統童話，公有領域；文字與插圖為原創）
   插圖：Q 版人物。角色與背景都在本檔自己的 art，共用 art.js 不動。 */
window.BOOKS = window.BOOKS || [];
(function () {
  window.BOOKS.push({
    id: 'cinderella',
    title: 'Cinderella',
    titleZh: '灰姑娘',
    tags: ['12 pages', 'Easy / Challenge'],
    meta: { age: ['lv2'], genre: ['classic'] },
    art: (function () {
      const INK = '#33292e';
      let uid = 0;
      const G = (t, b) => { const id = 'cd' + (++uid); return [`<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${t}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs>`, `url(#${id})`]; };
      const svg = (...g) => `<svg viewBox="0 0 400 260" role="img" aria-hidden="true">${g.join('')}</svg>`;
      const star = (x, y, r = 5, c = '#fff3c4') => `<path d="M${x} ${y - r} Q${x} ${y} ${x + r} ${y} Q${x} ${y} ${x} ${y + r} Q${x} ${y} ${x - r} ${y} Q${x} ${y} ${x} ${y - r}Z" fill="${c}"/>`;
      /* 魔法光點：沿弧線撒開 */
      const magic = (x, y, r = 50, n = 10) => Array.from({ length: n }, (_, i) => { const a = i / n * Math.PI * 2; return star(+(x + Math.cos(a) * r).toFixed(1), +(y + Math.sin(a) * r * .8).toFixed(1), i % 2 ? 4 : 8, i % 3 ? '#fff3c4' : '#ffc9dd'); }).join('');
      const glow = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff1b8" opacity=".22"/><circle cx="${x}" cy="${y}" r="${r * .7}" fill="#fff1b8" opacity=".25"/>`;
      const tree = (x, y, s = 1, c = '#3f6f6a') => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-5" y="-34" width="10" height="34" fill="#6d5148"/><circle cx="0" cy="-58" r="30" fill="${c}"/><circle cx="-20" cy="-44" r="18" fill="${c}"/><circle cx="20" cy="-44" r="18" fill="${c}"/></g>`;

      /* ── 背景 ── */
      const kitchen = (...g) => { const [d, f] = G('#f9e3c4', '#f1cfa6'); return svg(d, `<rect width="400" height="260" fill="${f}"/><rect y="186" width="400" height="74" fill="#c99a72"/><path d="M0 206H400M0 232H400" stroke="#b7875f" stroke-width="2"/>
<rect x="24" y="36" width="70" height="66" rx="6" fill="#bfe3ee" stroke="#a5744f" stroke-width="6"/><path d="M59 36V102M24 69H94" stroke="#a5744f" stroke-width="4"/>
<path d="M288 186 V92 H392 V186Z" fill="#b98a78"/><rect x="280" y="82" width="120" height="13" rx="3" fill="#94675a"/><path d="M306 186 V136 Q340 106 374 136 V186Z" fill="#55383a"/><path d="M326 184 Q318 160 338 144 Q338 160 350 158 Q360 172 352 184Z" fill="#f28b45"/><path d="M333 184 Q331 170 341 162 Q349 174 344 184Z" fill="#ffd466"/>`, ...g); };
      const hall = (...g) => { const [d, f] = G('#e9dcef', '#dccbe6'); return svg(d, `<rect width="400" height="260" fill="${f}"/>${[20, 100, 180, 260, 340].map((x) => `<rect x="${x}" width="22" height="186" fill="#f3eaf6" opacity=".55"/>`).join('')}<rect y="186" width="400" height="74" fill="#b98b72"/><ellipse cx="200" cy="226" rx="170" ry="26" fill="#d9808a"/><ellipse cx="200" cy="226" rx="152" ry="20" fill="#e79aa1"/>
<path d="M326 186 V92 Q352 66 378 92 V186Z" fill="#94675a"/><circle cx="336" cy="142" r="3.5" fill="#f3c74f"/>`, ...g); };
      const garden = (...g) => { const [d, f] = G('#2f3568', '#8a78b4'); return svg(d, `<rect width="400" height="260" fill="${f}"/><circle cx="346" cy="44" r="32" fill="#ffeeb5" opacity=".2"/><circle cx="346" cy="44" r="20" fill="#ffefb8"/>${[[30, 26, 5], [96, 48, 4], [170, 22, 5], [236, 50, 4], [290, 24, 4], [380, 96, 4]].map((a) => star(...a)).join('')}
<path d="M0 176 Q90 146 200 172 T400 164 V260H0Z" fill="#4b6484"/><path d="M0 200 Q120 180 250 196 T400 192 V260H0Z" fill="#4f7f73"/><path d="M0 232 Q160 218 400 234 V260H0Z" fill="#437064"/>`, ...g); };
      const house = (x, y, s = 1, c = '#f4dfc4') => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-42" y="-66" width="84" height="66" fill="${c}"/><path d="M-52 -64 L0 -106 L52 -64Z" fill="#b8605f"/><path d="M-11 0V-28Q0 -40 11 -28V0Z" fill="#8a5a45"/><rect x="-34" y="-48" width="16" height="16" fill="#ffd98a"/><rect x="18" y="-48" width="16" height="16" fill="#ffd98a"/></g>`;
      const stairs = (...g) => { const [d, f] = G('#2f3568', '#8a78b4'); let s = ''; for (let i = 0; i < 6; i++) { const y = 150 + i * 18, l = 170 - i * 24, w = 160 + i * 30; s += `<rect x="${l}" y="${y}" width="${w}" height="21" fill="${i % 2 ? '#e9ddf0' : '#f3eaf6'}"/><rect x="${l}" y="${y + 14}" width="${w}" height="4" fill="#cdbbdc"/>`; }
        return svg(d, `<rect width="400" height="260" fill="${f}"/><circle cx="52" cy="92" r="30" fill="#ffeeb5" opacity=".2"/><circle cx="52" cy="92" r="19" fill="#ffefb8"/>${[[20, 140, 5], [140, 80, 5], [106, 118, 4], [160, 120, 4]].map((a) => star(...a)).join('')}<path d="M0 205 Q70 165 170 200 V260H0Z" fill="#54598c"/><path d="M0 232 Q90 205 200 230 H400 V260H0Z" fill="#444a7c"/>
<rect x="180" y="60" width="220" height="92" fill="#cbb7dd"/><rect x="330" y="150" width="70" height="110" fill="#6b6399"/><path d="M172 62H400V52H180Z" fill="#b39ac9"/><rect x="252" y="8" width="62" height="60" fill="#d8c7e6"/><path d="M244 10 L283 -26 L322 10Z" fill="#c9637a"/><circle cx="283" cy="36" r="22" fill="#fffaf0" stroke="#e3b34f" stroke-width="4"/>${[0, 90, 180, 270].map((a) => `<path d="M283 19v4" stroke="${INK}" stroke-width="2" transform="rotate(${a} 283 36)"/>`).join('')}<path d="M281.8 36V25M284.2 36V21" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/>
<path d="M252 152V104Q283 70 314 104V152Z" fill="#ffe3a1"/>${[205, 350].map((x) => `<path d="M${x - 13} 134V100Q${x} 82 ${x + 13} 100V134Z" fill="#ffd98a"/><path d="M${x} 90V134M${x - 13} 112h26" stroke="#b39ac9" stroke-width="2.5"/>`).join('')}${s}`, ...g); };
      const ballroom = (...g) => { const [d, f] = G('#f7d9b8', '#fbe9cf'); return svg(d, `<rect width="400" height="260" fill="${f}"/>${[60, 200, 340].map((x) => `<path d="M${x - 32} 164V74Q${x} 34 ${x + 32} 74V164Z" fill="#4a4f86"/>${star(x - 12, 88, 5)}${star(x + 12, 112, 4)}<path d="M${x} 54V164M${x - 32} 110h64" stroke="#e6b98c" stroke-width="3"/>`).join('')}${[0, 118, 258, 378].map((x) => `<rect x="${x}" width="22" height="180" fill="#fff6e6"/><rect x="${x - 3}" y="172" width="28" height="8" fill="#ecd3ad"/>`).join('')}
<path d="M200 0V20" stroke="#d8a53f" stroke-width="3"/><path d="M160 24Q200 52 240 24" stroke="#d8a53f" stroke-width="4" fill="none"/>${[160, 200, 240].map((x, i) => `<circle cx="${x}" cy="${i === 1 ? 30 : 18}" r="9" fill="#fff3b0" opacity=".6"/><circle cx="${x}" cy="${i === 1 ? 30 : 18}" r="4.5" fill="#ffd75e"/>`).join('')}
<rect y="180" width="400" height="80" fill="#e3b98d"/><ellipse cx="200" cy="224" rx="180" ry="28" fill="#f0cfa6"/>`, ...g); };
      const street = (...g) => { const [d, f] = G('#bfe3ee', '#fbf1da'); return svg(d, `<rect width="400" height="260" fill="${f}"/><circle cx="352" cy="40" r="20" fill="#ffe08a"/><path d="M0 176Q100 150 210 170T400 162V260H0Z" fill="#a9d08e"/>${house(238, 184, .8)}${house(330, 188, .95, '#e6dbf0')}${tree(284, 190, .5, '#6fae6a')}${tree(386, 192, .6, '#6fae6a')}<path d="M0 204Q200 184 400 202V260H0Z" fill="#8fc078"/><path d="M0 238Q200 212 400 230V260H0Z" fill="#ecd9b0"/>`, ...g); };

      /* ── 人物：腳底中心在 (x,y)，dir=1 面向右。fa／ba＝前後手角度（度，0＝前方水平，90＝向上） ── */
      const limb = (sx, sy, a, L, c, sk) => { const r = a * Math.PI / 180, ex = +(sx + Math.cos(r) * L).toFixed(1), ey = +(sy - Math.sin(r) * L).toFixed(1); return `<path d="M${sx} ${sy}L${ex} ${ey}" stroke="${c}" stroke-width="6.5" stroke-linecap="round"/><circle cx="${ex}" cy="${ey}" r="4.2" fill="${sk}"/>`; };
      const face = (m) => {
        const dot = (x) => `<ellipse cx="${x}" cy="-79" rx="3.4" ry="4.4" fill="${INK}"/><circle cx="${x + 1.2}" cy="-80.6" r="1.3" fill="#fff"/>`;
        const shut = `<path d="M-10 -79q4 -5 8 0M6 -79q4 -5 8 0" stroke="${INK}" stroke-width="2" fill="none" stroke-linecap="round"/>`;
        const down = `<path d="M-10 -80q4 4 8 0M6 -80q4 4 8 0" stroke="${INK}" stroke-width="2" fill="none" stroke-linecap="round"/>`;
        const E = { happy: dot(-6) + dot(10), joy: shut, sing: shut, sad: down, shout: dot(-6) + dot(10), wow: dot(-6) + dot(10), mean: dot(-6) + dot(10) }[m];
        const M = { happy: `<path d="M-3 -69q5 5 10 0" stroke="#a8464a" stroke-width="2" fill="none" stroke-linecap="round"/>`, joy: `<path d="M-4 -70h12q-1 8 -6 8t-6 -8z" fill="#a8464a"/>`, sing: `<ellipse cx="2" cy="-67" rx="3.5" ry="4" fill="#a8464a"/>`, sad: `<path d="M-3 -65q5 -5 10 0" stroke="#a8464a" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M-9 -75q-5 8 0 9q5 -1 0 -9z" fill="#7cc7ee"/>`, shout: `<ellipse cx="2" cy="-66" rx="4.5" ry="5" fill="#a8464a"/>`, wow: `<ellipse cx="2" cy="-67" rx="3" ry="3.8" fill="#a8464a"/>`, mean: `<path d="M-3 -67q6 -3 10 1" stroke="#a8464a" stroke-width="2" fill="none" stroke-linecap="round"/>` }[m];
        const B = m === 'mean' || m === 'shout' ? `<path d="M-11 -89l7 3M15 -89l-7 3" stroke="${INK}" stroke-width="1.8" stroke-linecap="round"/>` : m === 'sad' || m === 'wow' ? `<path d="M-11 -87l7 -3M15 -87l-7 -3" stroke="${INK}" stroke-width="1.6" stroke-linecap="round"/>` : '';
        return `${E}${M}${B}<ellipse cx="-12" cy="-72" rx="4" ry="2.5" fill="#f0919b" opacity=".6"/><ellipse cx="16" cy="-72" rx="4" ry="2.5" fill="#f0919b" opacity=".6"/>`;
      };
      const FRINGE = (c) => `<path d="M-22 -76Q-26 -104 1 -104Q27 -103 24 -75Q19 -84 13 -92Q-4 -84 -14 -90Q-20 -86 -22 -76Z" fill="${c}"/>`;
      const LOOK = {
        cin: { sk: '#f7d0ae', hair: '#a3532f', back: (h) => `<path d="M-14 -98Q-42 -98 -38 -72Q-42 -60 -32 -52Q-28 -66 -14 -66Z" fill="${h}"/>` },
        mother: { sk: '#f0c9a8', hair: '#77717c', back: (h) => `<circle cx="-2" cy="-108" r="11" fill="${h}"/>`, dress: ['#6d4a80', '#83609a', '#e3b34f'] },
        sisA: { sk: '#f5d2b2', hair: '#3f302e', back: (h) => `<circle cx="-22" cy="-92" r="9" fill="${h}"/><circle cx="22" cy="-94" r="9" fill="${h}"/>`, dress: ['#5b9a62', '#7fb87c', '#f3e3a6'] },
        sisB: { sk: '#f5d2b2', hair: '#d9963c', back: (h) => `<path d="M-16 -96Q-38 -84 -30 -52Q-20 -48 -14 -64ZM16 -96Q38 -84 32 -52Q22 -48 16 -64Z" fill="${h}"/>`, dress: ['#d9708c', '#eb95aa', '#fff0d6'] },
        fairy: { sk: '#e9bd98', hair: '#f4f0f7', back: (h) => `<path d="M-6 -46Q-52 -92 -46 -46Q-44 -26 -8 -36Z" fill="#dff3fb" opacity=".8"/><path d="M6 -46Q-20 -100 -34 -84Q-40 -60 2 -40Z" fill="#fff" opacity=".45"/><circle cx="-16" cy="-100" r="11" fill="${h}"/>`, dress: ['#5fa8a6', '#8fcbc4', '#fff0b8'] },
      };
      const lady = (who, x, y, s = 1, dir = 1, mood = 'happy', fa = -45, ba = -125, o = {}) => {
        const L = LOOK[who], old = who === 'cin' && !o.gown;
        const D = L.dress || (old ? ['#8f9bb0', '#a9b4c6', '#f3ead9'] : ['#f2a65a', '#ffd08a', '#d9624f']);
        const w = old ? 0 : 6;
        const skirt = o.sit ? `<path d="M-11 -58H12L13 -40Q46 -34 44 -16Q24 -8 1 -11Q-24 -8 -42 -16Q-44 -34 -12 -40Z" fill="${D[0]}"/><path d="M-12 -40H13Q42 -36 42 -24Q22 -30 1 -28Q-20 -30 -40 -24Q-40 -36 -12 -40Z" fill="${D[1]}"/><path d="M-12 -41H13" stroke="${D[2]}" stroke-width="4"/>` : `<path d="M-10 -58H11L13 -40Q${26 + w} -24 ${24 + w} -7Q14 -2 1 -5Q-12 -2 ${-22 - w} -7Q${-24 - w} -24 -12 -40Z" fill="${D[0]}"/><path d="M-12 -40H13Q${24 + w} -26 ${25 + w} -14Q10 -24 1 -22Q-10 -24 ${-23 - w} -14Q${-22 - w} -26 -12 -40Z" fill="${D[1]}"/><path d="M-12 -41H13" stroke="${D[2]}" stroke-width="4"/>`;
        const apron = old ? `<path d="M-7 -40H9L13 -11Q1 -7 -12 -11Z" fill="#fbf5e8"/><path d="M12 -20l7 -2l1 7l-7 1z" fill="#c98a6a"/>` : '';
        const shoeC = o.gown ? '#c9f0fb' : '#7b5647';
        const feet = o.sit ? '' : `<ellipse cx="-6" cy="-2" rx="7" ry="4" fill="${o.one ? L.sk : shoeC}"/><ellipse cx="9" cy="-2" rx="7" ry="4" fill="${shoeC}"/>`;
        const deco = who === 'cin' ? (o.gown ? `<path d="M-15 -97Q1 -109 16 -97" stroke="#e3b34f" stroke-width="3.5" fill="none"/><circle cx="1" cy="-104" r="3.4" fill="#d9624f"/>` : `<path d="M-19 -93Q1 -108 21 -92L18 -87Q1 -101 -16 -88Z" fill="#d9808a"/>`) : who === 'mother' ? `<circle cx="-13" cy="-62" r="2.5" fill="#e3b34f"/><circle cx="17" cy="-62" r="2.5" fill="#e3b34f"/>` : who === 'fairy' ? star(14, -100, 8, '#ffd75e') : who === 'sisA' ? `<path d="M1 -103l-9 -6v11zM1 -103l9 -6v11z" fill="#f3e3a6"/>` : `<path d="M1 -103l-9 -6v11zM1 -103l9 -6v11z" fill="#d9708c"/>`;
        return `<g transform="translate(${x} ${y}) scale(${s * dir} ${s})">${L.back(L.hair)}${feet}${limb(-7, -52, ba, 23, old ? D[0] : L.sk, L.sk)}${skirt}${apron}<ellipse cx="1" cy="-79" rx="22.5" ry="20.5" fill="${L.sk}"/>${FRINGE(L.hair)}${face(mood)}${deco}${o.hold ? o.hold : ''}${limb(8, -52, fa, 23, old ? D[0] : L.sk, L.sk)}</g>`;
      };
      const cin = (...a) => lady('cin', ...a);
      const prince = (x, y, s = 1, dir = 1, mood = 'happy', fa = -45, ba = -125, hold = '') => { const sk = '#f0c49c', c = '#3f9a8a';
        return `<g transform="translate(${x} ${y}) scale(${s * dir} ${s})">${limb(-8, -51, ba, 23, '#347f73', sk)}<rect x="-10" y="-20" width="8" height="18" rx="3" fill="#f7f1e4"/><rect x="4" y="-20" width="8" height="18" rx="3" fill="#f7f1e4"/><path d="M-12 0H1V-3L-2 -7H-11ZM2 0H15V-3L12 -7H3Z" fill="#6b4a3a"/><path d="M-13 -17L-11 -58H12L15 -17Z" fill="${c}"/><path d="M1 -58V-18" stroke="#f3cf73" stroke-width="2.5"/><path d="M-12.5 -30H14" stroke="#f3cf73" stroke-width="4"/><ellipse cx="1" cy="-79" rx="22.5" ry="20.5" fill="${sk}"/><path d="M-22 -76Q-25 -103 1 -103Q27 -102 24 -78Q18 -90 6 -93Q-6 -84 -16 -90Q-20 -84 -22 -76Z" fill="#3d302c"/>${face(mood)}<path d="M-11 -98L-13 -112L-5 -105L1 -115L7 -105L15 -112L13 -98Z" fill="#f3c74f"/>${hold}${limb(9, -51, fa, 23, c, sk)}</g>`; };

      /* ── 動物與道具 ── */
      const mouse = (x, y, s = 1, dir = 1, sing = 0) => `<g transform="translate(${x} ${y}) scale(${s * dir} ${s})"><path d="M-12 -6Q-30 -2 -28 -18" stroke="#d79a9c" stroke-width="2.5" fill="none" stroke-linecap="round"/><ellipse cx="0" cy="-12" rx="12" ry="12" fill="#b9aeb6"/><ellipse cx="2" cy="-9" rx="7" ry="8" fill="#efe7ea"/><circle cx="-9" cy="-37" r="8" fill="#b9aeb6"/><circle cx="-9" cy="-37" r="4.5" fill="#f0b9c0"/><circle cx="13" cy="-37" r="8" fill="#b9aeb6"/><circle cx="13" cy="-37" r="4.5" fill="#f0b9c0"/><ellipse cx="3" cy="-27" rx="13" ry="11" fill="#b9aeb6"/><circle cx="-1" cy="-29" r="2" fill="${INK}"/><circle cx="9" cy="-29" r="2" fill="${INK}"/><circle cx="4.5" cy="-25" r="2" fill="#d9737c"/>${sing ? `<ellipse cx="4.5" cy="-20.5" rx="2" ry="2.3" fill="#a8464a"/>` : `<path d="M1.5 -22q3 2.5 6 0" stroke="#8c5a62" stroke-width="1.3" fill="none"/>`}<ellipse cx="-4" cy="-1" rx="5" ry="2.5" fill="#d79a9c"/><ellipse cx="7" cy="-1" rx="5" ry="2.5" fill="#d79a9c"/></g>`;
      const pumpkin = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-2 -40Q-4 -54 8 -56" stroke="#5f8a4a" stroke-width="6" fill="none" stroke-linecap="round"/><ellipse cx="-20" cy="-20" rx="17" ry="20" fill="#e98a35"/><ellipse cx="20" cy="-20" rx="17" ry="20" fill="#e98a35"/><ellipse cx="0" cy="-21" rx="18" ry="22" fill="#f5a14b"/></g>`;
      /* 馬車：dir=1 面向右 */
      const wheel = (x, r) => `<circle cx="${x}" cy="${-r}" r="${r - 2}" fill="none" stroke="#b9822e" stroke-width="4"/>${[0, 45, 90, 135].map((a) => `<path d="M${x - r + 3} ${-r}H${x + r - 3}" stroke="#b9822e" stroke-width="2" transform="rotate(${a} ${x} ${-r})"/>`).join('')}<circle cx="${x}" cy="${-r}" r="3.5" fill="#f3c74f"/>`;
      const carriage = (x, y, s = 1, dir = 1, inside = '') => `<g transform="translate(${x} ${y}) scale(${s * dir} ${s})"><path d="M-44 -26Q0 -8 62 -28" stroke="#b9822e" stroke-width="5" fill="none"/><path d="M-3 -106Q-6 -120 8 -122" stroke="#5f8a4a" stroke-width="6" fill="none" stroke-linecap="round"/><ellipse cx="-24" cy="-66" rx="28" ry="38" fill="#f0a23e"/><ellipse cx="24" cy="-66" rx="28" ry="38" fill="#f0a23e"/><ellipse cx="0" cy="-66" rx="27" ry="41" fill="#ffc766"/><path d="M-17 -56V-76Q0 -98 17 -76V-56Z" fill="#5a5f98" stroke="#fff0c4" stroke-width="3"/>${inside}${wheel(-34, 19)}${wheel(36, 16)}</g>`;
      const horse = (x, y, s = 1, dir = 1) => `<g transform="translate(${x} ${y}) scale(${s * dir} ${s})"><path d="M-30 -44Q-50 -40 -44 -14Q-38 -24 -28 -32Z" fill="#e6c9a8"/>${[-22, -10, 14, 24].map((l, i) => `<path d="M${l} -28L${l + (i % 2 ? 5 : -3)} -4" stroke="${i % 2 ? '#e9e1ea' : '#fbf7fb'}" stroke-width="8" stroke-linecap="round"/><path d="M${l + (i % 2 ? 5 : -3) - 4} -3h9" stroke="#8d7a86" stroke-width="5" stroke-linecap="round"/>`).join('')}<ellipse cx="0" cy="-39" rx="33" ry="17" fill="#fbf7fb"/><path d="M14 -46L30 -78L46 -70L30 -34Z" fill="#fbf7fb"/><ellipse cx="42" cy="-78" rx="17" ry="11" fill="#fbf7fb" transform="rotate(22 42 -78)"/><path d="M28 -86L27 -100L37 -90Z" fill="#fbf7fb"/><path d="M29 -92Q12 -84 14 -50Q22 -56 28 -74Z" fill="#e6c9a8"/><circle cx="40" cy="-81" r="2.4" fill="${INK}"/><circle cx="54" cy="-74" r="1.3" fill="#a98f9c"/><path d="M34 -66Q42 -62 46 -84" stroke="#d9624f" stroke-width="2.5" fill="none"/><path d="M-6 -56q10 -5 20 1l-2 16q-8 -4 -16 0z" fill="#d9624f"/><path d="M34 -98q8 -14 2 -20q-10 8 -2 20z" fill="#f3c74f"/></g>`;
      const slipper = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><circle cx="0" cy="-5" r="17" fill="#fff" opacity=".28"/><path d="M-12 -10Q-7 -2 3 -2Q12 -2 12 3Q4 5 -5 1L-9 0V5H-12Z" fill="#c9f0fb" stroke="#4fa3c4" stroke-width="1.5" stroke-linejoin="round"/></g>`;
      const broom = `<path d="M28 -88L24 -14" stroke="#a5744f" stroke-width="4" stroke-linecap="round"/><path d="M18 -18H31L36 2H12Z" fill="#e3b863"/><path d="M19 -16V1M25 -16V1M30 -14V1" stroke="#c4953f" stroke-width="1.5"/>`;
      const wand = `<path d="M22 -66L40 -92" stroke="#fff6dc" stroke-width="3.5" stroke-linecap="round"/><path d="M42 -108l3.5 8l8.5 1l-6 6l1.5 8.5l-7.5 -4l-7.5 4l1.5 -8.5l-6 -6l8.5 -1z" fill="#ffd75e"/>`;
      const letter = (x, y, s = 1, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><rect x="-26" y="-18" width="52" height="36" rx="3" fill="#fffaf0" stroke="#d8b98a" stroke-width="2"/><path d="M-25 -16L0 5L25 -16" stroke="#d8b98a" stroke-width="2" fill="none"/><circle cx="0" cy="5" r="6.5" fill="#d9624f"/></g>`;
      const note = (x, y, c = '#8a63b0') => `<g transform="translate(${x} ${y})"><ellipse cx="0" cy="0" rx="5" ry="4" fill="${c}"/><path d="M4 -1V-18L13 -14" stroke="${c}" stroke-width="2.5" fill="none" stroke-linecap="round"/></g>`;
      /* 伸出一隻腳，穿上玻璃鞋 */
      const leg = (x1, y1, x2, y2) => `<path d="M${x1} ${y1}L${x2} ${y2}" stroke="#f7d0ae" stroke-width="9" stroke-linecap="round"/>`;
      const rope = (x1, y1, x2, y2) => `<path d="M${x1} ${y1}Q${(x1 + x2) / 2} ${Math.max(y1, y2) + 8} ${x2} ${y2}" stroke="#b9822e" stroke-width="3" fill="none"/>`;
      const stool = (x, y) => `<ellipse cx="${x}" cy="${y - 20}" rx="24" ry="6" fill="#b8605f"/><path d="M${x - 17} ${y - 17}V${y}M${x + 17} ${y - 17}V${y}" stroke="#8a5a45" stroke-width="5" stroke-linecap="round"/>`;
      const word = (x, y, t, r = 0, c = '#ffd75e') => `<text x="${x}" y="${y}" transform="rotate(${r} ${x} ${y})" text-anchor="middle" font-family="Andika,sans-serif" font-weight="700" font-size="24" fill="${c}" stroke="#3a3563" stroke-width="5" paint-order="stroke" stroke-linejoin="round">${t}</text>`;
      return { kitchen, hall, garden, stairs, ballroom, street, lady, cin, prince, mouse, pumpkin, carriage, horse, slipper, broom, wand, letter, note, stool, leg, rope, word, magic, glow, star, tree, house };
    })(),
    pics: {
      kind: '💗', sweep: '🧹', mice: '🐁', ball: '🪩', dress: '👗', gown: '👗', fairy: '🧚', pumpkin: '🎃', horses: '🐎',
      slipper: '👠', midnight: '🕛', dance: '💃', prince: '🤴',
      letter: '✉️', palace: '🏰', wand: '🪄', magic: '✨', clock: '🕰️', bread: '🍞', music: '🎵', sang: '🎤', garden: '🌷',
      dishes: '🍽️', wash: '🧽', cook: '🍳', stairs: '🪜', hearts: '💕', eyes: '👀', foot: '🦶', feet: '👣', girl: '👧',
      tired: '😪', cry: '😢', cried: '😢', happy: '😊', smiled: '😊', laughed: '😄', sorry: '🙏', shared: '🤲', light: '💡', twelve: '🕛', white: '⚪', shine: '🌟', shone: '🌟'
    },
    cover: A => A.stairs(A.slipper(222, 206, 1.7), A.star(250, 184, 8), A.star(196, 180, 5), A.prince(284, 172, .72, -1, 'wow', 20, -110), A.cin(104, 250, 1.6, 1, 'happy', 20, 150, { gown: 1, one: 1 }), A.mouse(300, 250, 1, -1), A.mouse(344, 254, 1, -1)),
    cast: {
      c: { en: 'Cinderella', zh: '灰姑娘', color: 'light-dark(#a8560f,#f5b773)' },
      m: { en: 'Stepmother', zh: '繼母', color: 'light-dark(#6d4a80,#cdaee0)' },
      s: { en: 'Stepsisters', zh: '姊姊們', color: 'light-dark(#b03c5e,#f2a0b6)' },
      f: { en: 'Fairy', zh: '仙女', color: 'light-dark(#1f7371,#8fd6d0)' },
      p: { en: 'Prince', zh: '王子', color: 'light-dark(#2b6b3f,#9ad6a8)' },
      l: { en: 'Letter', zh: '信', color: 'light-dark(#3b5fa0,#a5c1f2)' }
    },
    pages: [
      { art: A => A.kitchen(A.mouse(150, 236, .8, 1), A.cin(212, 240, 1.45, 1, 'happy', -20, -60, { hold: A.broom }), A.star(120, 130, 5, '#fff'), A.star(270, 70, 5, '#fff')),
        e: [['n', 'Once upon a time, there was a kind girl. Her name was Cinderella. She worked all day.']],
        c: [['n', 'Once upon a time, a kind girl named Cinderella lived with her stepmother and two stepsisters. They made her cook, clean and sweep all day long.']],
        z: "很久很久以前，有個善良的女孩叫灰姑娘，她和繼母、兩個姊姊住在一起。她們要她從早到晚煮飯、打掃、掃地。", ze: "很久很久以前，有個善良的女孩，她叫灰姑娘。她整天都在工作。" },
      { art: A => A.kitchen(A.lady('sisB', 40, 238, 1.05, 1, 'mean', 12), A.lady('sisA', 100, 242, 1.05, 1, 'shout', 22), A.cin(234, 242, 1.2, 1, 'sing', -20, -60, { hold: A.broom }), A.mouse(300, 240, .85, -1, 1), A.mouse(338, 246, .85, -1, 1), A.mouse(374, 240, .85, -1, 1), A.note(272, 118), A.note(300, 176, '#d9624f'), A.note(196, 124, '#3f9a8a'), A.bubble(104, 14, 'Sweep, sweep!')),
        e: [['s', 'Sweep, sweep, sweep!'], ['n', 'said her stepsisters. But Cinderella sang, and the little mice sang too.']],
        c: [['s', 'Sweep the floor! Wash the dishes!'], ['n', 'shouted her stepsisters. Cinderella was tired, but she always sang softly and shared her bread with the little mice.']],
        z: "「快掃地！快洗碗！」姊姊們大喊。灰姑娘好累，可是她總是輕輕唱著歌，還把麵包分給小老鼠吃。", ze: "「掃呀掃，快點掃！」姊姊們說。灰姑娘卻唱起歌來，小老鼠也跟著唱。" },
      { art: A => A.hall(A.lady('mother', 66, 240, 1.15, 1, 'happy', 25), A.letter(106, 158, .9, -8), A.lady('sisA', 158, 244, 1.05, -1, 'joy', 22, 158), A.lady('sisB', 222, 244, 1.05, -1, 'joy', 22, 158), A.cin(306, 242, 1.1, -1, 'wow', 60, -110), A.bubble(108, 20, 'Come to the ball!')),
        e: [['n', 'One day, a letter came.'], ['l', 'Come to the ball!'], ['n', 'it said. Everyone was happy.']],
        c: [['n', 'One day, a letter came from the palace.'], ['l', 'The prince is giving a grand ball tonight. Everyone may come!'], ['n', "Cinderella's eyes began to shine."]],
        z: "有一天，皇宮寄來一封信：「王子今晚要舉辦盛大的舞會，每個人都可以來！」灰姑娘的眼睛亮了起來。", ze: "有一天，來了一封信，上面寫著：「來參加舞會吧！」大家都好開心。" },
      { art: A => A.garden(A.tree(30, 206, 1), A.cin(124, 254, 1.2, 1, 'sad', -60, -120, { sit: 1 }), A.mouse(48, 250, .8, 1), A.lady('mother', 300, 232, 1.1, -1, 'mean', 14), A.lady('sisB', 364, 230, .95, -1, 'happy'), A.bubble(222, 28, "You can't go!")),
        e: [['m', "You can't go,"], ['n', 'said her stepmother.'], ['m', 'Your dress is old.'], ['n', 'Cinderella sat down and cried.']],
        c: [['m', 'You? At the ball?'], ['n', 'laughed her stepmother.'], ['m', 'Your dress is old and dusty!'], ['n', 'The carriage rolled away, and Cinderella sat in the garden and cried.']],
        z: "「你？去舞會？」繼母大笑，「你的裙子又舊又髒！」馬車走遠了，灰姑娘坐在花園裡哭了起來。", ze: "「你不能去，」繼母說，「你的裙子太舊了。」灰姑娘坐下來哭了。" },
      { art: A => A.garden(A.tree(24, 204, 1), A.cin(112, 240, 1.15, 1, 'wow', 40, -120), A.glow(270, 160, 92), A.magic(270, 162, 78, 14), A.lady('fairy', 272, 236, 1.25, -1, 'happy', 50, -110, { hold: A.wand }), A.word(80, 90, 'Poof!', -10), A.mouse(170, 246, .75, 1)),
        e: [['n', 'Poof! A fairy came.'], ['f', "Don't cry,"], ['n', 'said the fairy.'], ['f', 'You will go to the ball!']],
        c: [['n', 'Poof! A warm light filled the garden, and a fairy godmother stepped out.'], ['f', "Don't cry, my dear,"], ['n', 'she said.'], ['f', 'Kind hearts need a little magic too.']],
        z: "噗！溫暖的光照滿花園，一位仙女教母走了出來。「別哭，親愛的，」她說，「善良的心，也需要一點點魔法。」", ze: "噗！仙女來了。「別哭，」仙女說，「你一定可以去舞會！」" },
      { art: A => A.garden(A.glow(176, 166, 84), A.carriage(164, 236, 1.1, 1), A.magic(164, 160, 84, 16), A.rope(232, 206, 268, 200), A.horse(286, 238, .95), A.rope(232, 208, 318, 206), A.horse(336, 246, .95), A.lady('fairy', 44, 240, 1.02, 1, 'joy', 50, -110, { hold: A.wand }), A.word(178, 58, 'Swish, swish, poof!', -4)),
        e: [['n', 'Swish, swish, poof! The pumpkin was a carriage! Swish, swish, poof! The mice were horses!']],
        c: [['n', 'Swish, swish, poof! She waved her wand. The round pumpkin grew into a golden carriage, and the little mice turned into fine white horses.']],
        z: "咻、咻、噗！仙女揮揮魔杖，圓圓的南瓜變大，成了一輛金色馬車，小老鼠也變成漂亮的白馬。", ze: "咻、咻、噗！南瓜變成馬車了！咻、咻、噗！小老鼠變成馬了！" },
      { art: A => A.garden(A.carriage(352, 226, .6, 1), A.glow(222, 164, 92), A.magic(222, 164, 88, 16), A.cin(222, 242, 1.4, -1, 'joy', 10, 170, { gown: 1 }), A.lady('fairy', 74, 240, 1.15, 1, 'happy', 50, -110, { hold: A.wand }), A.bubble(76, 14, 'Be home by midnight!')),
        e: [['n', 'Swish, swish, poof! A new dress! Glass slippers!'], ['f', 'Be home by midnight,'], ['n', 'said the fairy.']],
        c: [['n', 'Swish, swish, poof! Her old dress became a beautiful gown, and two glass slippers shone on her feet.'], ['f', 'Remember,'], ['n', 'said the fairy,'], ['f', 'the magic ends at midnight!']],
        z: "咻、咻、噗！舊裙子變成美麗的禮服，兩隻玻璃鞋在她腳上閃閃發亮。「記住，」仙女說，「魔法到午夜就會消失！」", ze: "咻、咻、噗！新裙子！玻璃鞋！「午夜以前要回家喔，」仙女說。" },
      { art: A => A.ballroom(A.lady('sisA', 40, 214, .8, 1, 'wow'), A.lady('sisB', 362, 214, .8, -1, 'wow'), A.prince(164, 242, 1.3, 1, 'happy', 14, 150), A.cin(236, 242, 1.3, -1, 'joy', 14, 150, { gown: 1 }), A.note(104, 92, '#d9624f'), A.note(296, 84, '#8a63b0'), A.note(290, 150, '#3f9a8a')),
        e: [['n', 'At the ball, the prince smiled.'], ['p', 'Will you dance with me?'], ['n', 'They danced and danced.']],
        c: [['n', 'At the ball, the prince smiled at her.'], ['p', 'Will you dance with me?'], ['n', 'he asked. They danced, talked and laughed, and Cinderella forgot the time.']],
        z: "舞會上，王子對她微笑。「可以和我跳舞嗎？」他問。他們跳舞、聊天、大笑，灰姑娘都忘了時間。", ze: "舞會上，王子微笑著說：「可以和我跳舞嗎？」他們跳呀跳，跳個不停。" },
      { art: A => A.stairs(A.prince(284, 172, .72, -1, 'shout', 20, -110), A.slipper(204, 202, 1.2), A.star(224, 184, 6), A.cin(108, 248, 1.15, -1, 'shout', 10, 160, { gown: 1, one: 1 }), A.word(178, 40, 'Ding, dong!', -6), A.word(352, 28, 'Ding!', 8)),
        e: [['n', 'Ding, dong! Ding, dong! It was midnight!'], ['c', 'I must go!'], ['n', 'said Cinderella. She ran and ran.']],
        c: [['n', 'Ding, dong! Ding, dong! The big clock struck twelve.'], ['c', 'I must go!'], ['n', 'cried Cinderella. She ran down the stairs, and one glass slipper fell off.']],
        z: "叮咚！叮咚！大鐘敲了十二下。「我得走了！」灰姑娘大喊。她跑下樓梯，掉了一隻玻璃鞋。", ze: "叮咚！叮咚！午夜到了！「我得走了！」灰姑娘說。她跑呀跑，跑呀跑。" },
      { art: A => A.street(A.prince(116, 244, 1.35, 1, 'wow', -8, -110), A.slipper(172, 172, 1.4), A.star(196, 156, 6, '#fff'), A.bubble(138, 26, 'Whose slipper?')),
        e: [['n', 'The prince found the slipper.'], ['p', 'Whose slipper is this?'], ['n', 'he asked.'], ['p', 'I will find her!']],
        c: [['n', 'The prince picked up the tiny glass slipper.'], ['p', 'Whose slipper is this?'], ['n', 'he asked. The next day, he went from house to house to find her.']],
        z: "王子撿起小小的玻璃鞋。「這是誰的鞋子呢？」他問。第二天，他一家一家地去找她。", ze: "王子撿到玻璃鞋。「這是誰的鞋子呢？」他問，「我一定要找到她！」" },
      { art: A => A.hall(A.lady('sisA', 40, 238, 1, 1, 'sad'), A.lady('sisB', 98, 242, 1, 1, 'wow', 30), A.prince(326, 242, 1.15, -1, 'wow', 22, 158), A.stool(210, 240), A.glow(256, 228, 26), A.cin(210, 238, 1.2, 1, 'joy', 22, 158), A.leg(224, 231, 252, 228), A.slipper(260, 230, 1.25), A.magic(212, 160, 74, 10), A.bubble(196, 16, 'It fits!')),
        e: [['n', 'The stepsisters tried the slipper. Too small! Too small! Then Cinderella tried it. It fit!']],
        c: [['n', 'The stepsisters pushed and pulled, but the slipper was too small.'], ['c', 'May I try?'], ['n', 'asked Cinderella. She put in her foot, and it fit just right!']],
        z: "姊姊們又推又拉，可是玻璃鞋太小了。「我可以試試看嗎？」灰姑娘問。她把腳放進去，剛剛好！", ze: "姊姊們試穿玻璃鞋。太小了！太小了！換灰姑娘試試看。剛剛好！" },
      { art: A => A.ballroom(A.lady('sisA', 44, 232, 1, 1, 'joy', 22, 158), A.lady('sisB', 100, 224, .92, 1, 'joy', 22, 158), A.lady('fairy', 354, 226, 1, -1, 'joy', 50, -110, { hold: A.wand }), A.mouse(300, 246, .8, -1, 1), A.mouse(332, 252, .8, -1, 1), A.prince(172, 244, 1.25, 1, 'joy', 14, 150), A.cin(242, 244, 1.25, -1, 'joy', 14, 150, { gown: 1 }), A.note(140, 80, '#d9624f'), A.note(268, 70, '#8a63b0'), A.word(200, 74, 'The end', 0)),
        e: [['p', "It's you!"], ['n', 'said the prince. Cinderella smiled. They danced again, and everyone was happy. The end.']],
        c: [['p', "It's you!"], ['n', 'said the prince.'], ['s', 'We are sorry,'], ['n', 'said her stepsisters, and Cinderella forgave them. The palace was full of music, and they all lived happily ever after. The end.']],
        z: "「就是你！」王子說。「對不起。」姊姊們說，灰姑娘原諒了她們。皇宮裡充滿音樂，大家從此過著幸福快樂的日子。故事說完了。", ze: "「就是你！」王子說。灰姑娘笑了。他們又一起跳舞，大家都好開心。故事說完了。" }
    ],
    dict: {
      'a': { ipa: '/ə/', en: 'one', zh: '一個' },
      'after': { ipa: '/ˈæftər/', en: 'later than', zh: '在……之後' },
      'again': { ipa: '/əˈɡen/', en: 'one more time', zh: '再一次' },
      'all': { ipa: '/ɔːl/', en: 'every one; every part', zh: '全部、整個' },
      'always': { ipa: '/ˈɔːlweɪz/', en: 'every time', zh: '總是' },
      'and': { ipa: '/ænd/', en: 'also; plus', zh: '和' },
      'are': { ipa: '/ɑːr/', en: 'a form of be', zh: '是' },
      'asked': { ipa: '/æskt/', en: 'said a question', zh: '問' },
      'at': { ipa: '/æt/', en: 'in a place or time', zh: '在' },
      'away': { ipa: '/əˈweɪ/', en: 'to another place', zh: '離開' },
      'ball': { ipa: '/bɔːl/', en: 'a big party where people dance', zh: '舞會', k: 1 },
      'be': { ipa: '/biː/', en: 'to live, stay, or feel', zh: '是、在' },
      'beautiful': { ipa: '/ˈbjuːtɪfl/', en: 'very pretty', zh: '美麗的' },
      'became': { ipa: '/bɪˈkeɪm/', en: 'turned into (past of become)', zh: '變成了' },
      'began': { ipa: '/bɪˈɡæn/', en: 'started (past of begin)', zh: '開始了' },
      'big': { ipa: '/bɪɡ/', en: 'not small', zh: '大的' },
      'bread': { ipa: '/bred/', en: 'food made from flour', zh: '麵包' },
      'but': { ipa: '/bʌt/', en: 'a word that shows a change', zh: '但是' },
      'by': { ipa: '/baɪ/', en: 'not later than', zh: '在……之前' },
      'came': { ipa: '/keɪm/', en: 'past of come', zh: '來了' },
      'can\'t': { ipa: '/kænt/', en: 'can not', zh: '不能' },
      'carriage': { ipa: '/ˈkærɪdʒ/', en: 'a car that horses pull', zh: '馬車' },
      'cinderella': { ipa: '/ˌsɪndəˈrelə/', en: 'the girl in this story', zh: '灰姑娘' },
      'cinderella\'s': { ipa: '/ˌsɪndəˈreləz/', en: 'of Cinderella', zh: '灰姑娘的' },
      'clean': { ipa: '/kliːn/', en: 'take away dirt', zh: '打掃' },
      'clock': { ipa: '/klɑːk/', en: 'a thing that shows the time', zh: '時鐘' },
      'come': { ipa: '/kʌm/', en: 'move to here', zh: '來' },
      'cook': { ipa: '/kʊk/', en: 'make food', zh: '煮飯' },
      'cried': { ipa: '/kraɪd/', en: 'had tears; said loudly (past of cry)', zh: '哭了；大聲說' },
      'cry': { ipa: '/kraɪ/', en: 'have tears in your eyes', zh: '哭' },
      'dance': { ipa: '/dæns/', en: 'move your body to music', zh: '跳舞', k: 1 },
      'danced': { ipa: '/dænst/', en: 'past of dance', zh: '跳舞（過去式）' },
      'day': { ipa: '/deɪ/', en: '24 hours; not night', zh: '一天、白天' },
      'dear': { ipa: '/dɪr/', en: 'a kind name for a person you love', zh: '親愛的' },
      'ding': { ipa: '/dɪŋ/', en: 'the sound of a bell', zh: '叮' },
      'dishes': { ipa: '/ˈdɪʃɪz/', en: 'plates and bowls', zh: '碗盤' },
      'don\'t': { ipa: '/doʊnt/', en: 'do not', zh: '不要' },
      'dong': { ipa: '/dɔːŋ/', en: 'the sound of a big bell', zh: '咚' },
      'down': { ipa: '/daʊn/', en: 'to a lower place', zh: '向下' },
      'dress': { ipa: '/dres/', en: 'pretty clothes with a skirt', zh: '裙子、洋裝', k: 1 },
      'dusty': { ipa: '/ˈdʌsti/', en: 'covered with dust', zh: '滿是灰塵的' },
      'end': { ipa: '/end/', en: 'the last part', zh: '結束' },
      'ends': { ipa: '/endz/', en: 'stops', zh: '結束' },
      'ever': { ipa: '/ˈevər/', en: 'at any time; always', zh: '永遠、曾經' },
      'everyone': { ipa: '/ˈevriwʌn/', en: 'all the people', zh: '每個人、大家' },
      'eyes': { ipa: '/aɪz/', en: 'you see with them', zh: '眼睛' },
      'fairy': { ipa: '/ˈferi/', en: 'a small magic person with wings', zh: '仙女', k: 1 },
      'feet': { ipa: '/fiːt/', en: 'more than one foot', zh: '雙腳' },
      'fell': { ipa: '/fel/', en: 'went down (past of fall)', zh: '掉落了' },
      'filled': { ipa: '/fɪld/', en: 'made full', zh: '充滿了' },
      'find': { ipa: '/faɪnd/', en: 'look for and see', zh: '找到' },
      'fine': { ipa: '/faɪn/', en: 'very good', zh: '很棒的' },
      'fit': { ipa: '/fɪt/', en: 'was the right size', zh: '剛好合腳' },
      'floor': { ipa: '/flɔːr/', en: 'the ground in a room', zh: '地板' },
      'foot': { ipa: '/fʊt/', en: 'the part of your leg you stand on', zh: '腳' },
      'forgave': { ipa: '/fərˈɡeɪv/', en: 'stopped being angry (past of forgive)', zh: '原諒了' },
      'forgot': { ipa: '/fərˈɡɑːt/', en: 'did not remember (past of forget)', zh: '忘記了' },
      'found': { ipa: '/faʊnd/', en: 'past of find', zh: '找到了' },
      'from': { ipa: '/frʌm/', en: 'starting at', zh: '從' },
      'full': { ipa: '/fʊl/', en: 'with no space left', zh: '充滿的' },
      'garden': { ipa: '/ˈɡɑːrdn/', en: 'a place with plants and flowers', zh: '花園' },
      'girl': { ipa: '/ɡɜːrl/', en: 'a young woman or child', zh: '女孩' },
      'giving': { ipa: '/ˈɡɪvɪŋ/', en: 'having or making for others', zh: '舉辦、給' },
      'glass': { ipa: '/ɡlæs/', en: 'a hard thing you can see through', zh: '玻璃' },
      'go': { ipa: '/ɡoʊ/', en: 'move to a place', zh: '去、走' },
      'godmother': { ipa: '/ˈɡɑːdmʌðər/', en: 'a woman who takes care of a child', zh: '教母' },
      'golden': { ipa: '/ˈɡoʊldən/', en: 'the color of gold', zh: '金色的' },
      'gown': { ipa: '/ɡaʊn/', en: 'a long, beautiful dress', zh: '禮服' },
      'grand': { ipa: '/ɡrænd/', en: 'big and wonderful', zh: '盛大的' },
      'grew': { ipa: '/ɡruː/', en: 'got bigger (past of grow)', zh: '長大、變大了' },
      'happily': { ipa: '/ˈhæpɪli/', en: 'in a happy way', zh: '快樂地' },
      'happy': { ipa: '/ˈhæpi/', en: 'feeling good', zh: '開心的' },
      'he': { ipa: '/hiː/', en: 'that boy or man', zh: '他' },
      'hearts': { ipa: '/hɑːrts/', en: 'the part of us that loves', zh: '心' },
      'her': { ipa: '/hɜːr/', en: 'of that girl; that girl', zh: '她的、她' },
      'home': { ipa: '/hoʊm/', en: 'the place where you live', zh: '家' },
      'horses': { ipa: '/ˈhɔːrsɪz/', en: 'big animals that people ride', zh: '馬', k: 1 },
      'house': { ipa: '/haʊs/', en: 'a building to live in', zh: '房子' },
      'i': { ipa: '/aɪ/', en: 'me', zh: '我' },
      'in': { ipa: '/ɪn/', en: 'inside', zh: '在……裡面' },
      'into': { ipa: '/ˈɪntuː/', en: 'to the inside; to a new form', zh: '進入；變成' },
      'is': { ipa: '/ɪz/', en: 'a form of be', zh: '是' },
      'it': { ipa: '/ɪt/', en: 'that thing', zh: '它' },
      'it\'s': { ipa: '/ɪts/', en: 'it is', zh: '它是、就是' },
      'just': { ipa: '/dʒʌst/', en: 'exactly', zh: '剛好' },
      'kind': { ipa: '/kaɪnd/', en: 'nice to others', zh: '善良的', k: 1 },
      'laughed': { ipa: '/læft/', en: 'made a happy sound', zh: '笑了' },
      'letter': { ipa: '/ˈletər/', en: 'a message on paper', zh: '信' },
      'light': { ipa: '/laɪt/', en: 'it helps us see', zh: '光' },
      'little': { ipa: '/ˈlɪtl/', en: 'small', zh: '小小的' },
      'lived': { ipa: '/lɪvd/', en: 'had a home; was alive', zh: '住、生活' },
      'long': { ipa: '/lɔːŋ/', en: 'not short', zh: '長的、整整的' },
      'made': { ipa: '/meɪd/', en: 'past of make', zh: '使、叫' },
      'magic': { ipa: '/ˈmædʒɪk/', en: 'special power in stories', zh: '魔法' },
      'may': { ipa: '/meɪ/', en: 'can; it is OK to', zh: '可以' },
      'me': { ipa: '/miː/', en: 'the person who is talking', zh: '我' },
      'mice': { ipa: '/maɪs/', en: 'more than one mouse', zh: '老鼠（複數）', k: 1 },
      'midnight': { ipa: '/ˈmɪdnaɪt/', en: '12 o\'clock at night', zh: '午夜', k: 1 },
      'music': { ipa: '/ˈmjuːzɪk/', en: 'nice sounds and songs', zh: '音樂' },
      'must': { ipa: '/mʌst/', en: 'have to', zh: '必須' },
      'my': { ipa: '/maɪ/', en: 'of me', zh: '我的' },
      'name': { ipa: '/neɪm/', en: 'what we call a person', zh: '名字' },
      'named': { ipa: '/neɪmd/', en: 'with the name', zh: '名叫' },
      'need': { ipa: '/niːd/', en: 'must have', zh: '需要' },
      'new': { ipa: '/nuː/', en: 'not old', zh: '新的' },
      'next': { ipa: '/nekst/', en: 'the one after this', zh: '下一個' },
      'of': { ipa: '/ʌv/', en: 'a word that joins two things', zh: '……的' },
      'off': { ipa: '/ɔːf/', en: 'away from', zh: '脫落、離開' },
      'old': { ipa: '/oʊld/', en: 'not new', zh: '舊的' },
      'on': { ipa: '/ɑːn/', en: 'touching the top of', zh: '在……上面' },
      'once': { ipa: '/wʌns/', en: 'one time, long ago', zh: '從前、一次' },
      'one': { ipa: '/wʌn/', en: 'the number 1', zh: '一' },
      'out': { ipa: '/aʊt/', en: 'not in', zh: '出來' },
      'palace': { ipa: '/ˈpæləs/', en: 'a king\'s big home', zh: '皇宮' },
      'picked': { ipa: '/pɪkt/', en: 'took with a hand', zh: '撿起' },
      'poof': { ipa: '/puːf/', en: 'the sound of magic', zh: '噗（變魔法的聲音）' },
      'prince': { ipa: '/prɪns/', en: 'a king\'s son', zh: '王子', k: 1 },
      'pulled': { ipa: '/pʊld/', en: 'moved toward you', zh: '拉' },
      'pumpkin': { ipa: '/ˈpʌmpkɪn/', en: 'a big, round, orange vegetable', zh: '南瓜', k: 1 },
      'pushed': { ipa: '/pʊʃt/', en: 'moved away from you', zh: '推' },
      'put': { ipa: '/pʊt/', en: 'move to a place', zh: '放' },
      'ran': { ipa: '/ræn/', en: 'past of run', zh: '跑了' },
      'remember': { ipa: '/rɪˈmembər/', en: 'keep in your mind', zh: '記得' },
      'right': { ipa: '/raɪt/', en: 'just good; not wrong', zh: '剛好、對的' },
      'rolled': { ipa: '/roʊld/', en: 'moved on wheels', zh: '滾動、駛走' },
      'round': { ipa: '/raʊnd/', en: 'like a ball', zh: '圓的' },
      'said': { ipa: '/sed/', en: 'past of say', zh: '說' },
      'sang': { ipa: '/sæŋ/', en: 'past of sing', zh: '唱歌（過去式）' },
      'sat': { ipa: '/sæt/', en: 'past of sit', zh: '坐下了' },
      'shared': { ipa: '/ʃerd/', en: 'gave some to others', zh: '分享' },
      'she': { ipa: '/ʃiː/', en: 'that girl or woman', zh: '她' },
      'shine': { ipa: '/ʃaɪn/', en: 'be bright', zh: '發亮' },
      'shone': { ipa: '/ʃoʊn/', en: 'was bright (past of shine)', zh: '發亮了' },
      'shouted': { ipa: '/ˈʃaʊtɪd/', en: 'said very loudly', zh: '大喊' },
      'slipper': { ipa: '/ˈslɪpər/', en: 'a light shoe', zh: '輕便的鞋（故事裡是玻璃鞋）', k: 1 },
      'slippers': { ipa: '/ˈslɪpərz/', en: 'two light shoes', zh: '鞋子（複數）' },
      'small': { ipa: '/smɔːl/', en: 'not big', zh: '小的' },
      'smiled': { ipa: '/smaɪld/', en: 'made a happy face', zh: '微笑了' },
      'softly': { ipa: '/ˈsɔːftli/', en: 'in a quiet way', zh: '輕輕地' },
      'sorry': { ipa: '/ˈsɑːri/', en: 'feeling bad about a mistake', zh: '抱歉的' },
      'stairs': { ipa: '/sterz/', en: 'steps that go up and down', zh: '樓梯' },
      'stepmother': { ipa: '/ˈstepmʌðər/', en: 'a father\'s new wife', zh: '繼母' },
      'stepped': { ipa: '/stept/', en: 'walked one step', zh: '踏出' },
      'stepsisters': { ipa: '/ˈstepsɪstərz/', en: 'a stepmother\'s daughters', zh: '繼姊妹' },
      'struck': { ipa: '/strʌk/', en: 'hit; rang (past of strike)', zh: '敲響了' },
      'sweep': { ipa: '/swiːp/', en: 'clean the floor with a broom', zh: '掃地', k: 1 },
      'swish': { ipa: '/swɪʃ/', en: 'a soft, fast sound in the air', zh: '咻' },
      'talked': { ipa: '/tɔːkt/', en: 'said things to each other', zh: '聊天' },
      'the': { ipa: '/ðə/', en: 'this one or that one', zh: '這個、那個' },
      'them': { ipa: '/ðem/', en: 'those people', zh: '他們' },
      'then': { ipa: '/ðen/', en: 'after that', zh: '然後' },
      'there': { ipa: '/ðer/', en: 'in that place', zh: '那裡；有' },
      'they': { ipa: '/ðeɪ/', en: 'those people', zh: '他們' },
      'this': { ipa: '/ðɪs/', en: 'the one here', zh: '這個' },
      'time': { ipa: '/taɪm/', en: 'minutes, hours, and days', zh: '時間' },
      'tiny': { ipa: '/ˈtaɪni/', en: 'very small', zh: '很小的' },
      'tired': { ipa: '/ˈtaɪərd/', en: 'needing to rest', zh: '疲倦的' },
      'to': { ipa: '/tuː/', en: 'toward', zh: '到、向' },
      'tonight': { ipa: '/təˈnaɪt/', en: 'this night', zh: '今晚' },
      'too': { ipa: '/tuː/', en: 'also; more than you want', zh: '也；太' },
      'tried': { ipa: '/traɪd/', en: 'past of try', zh: '試了' },
      'try': { ipa: '/traɪ/', en: 'see if you can', zh: '試試看' },
      'turned': { ipa: '/tɜːrnd/', en: 'changed', zh: '變成' },
      'twelve': { ipa: '/twelv/', en: 'the number 12', zh: '十二' },
      'two': { ipa: '/tuː/', en: 'the number 2', zh: '二' },
      'up': { ipa: '/ʌp/', en: 'to a higher place', zh: '向上' },
      'upon': { ipa: '/əˈpɑːn/', en: 'on (an old story word)', zh: '在……之上（故事用語）' },
      'wand': { ipa: '/wɑːnd/', en: 'a magic stick', zh: '魔法棒' },
      'warm': { ipa: '/wɔːrm/', en: 'a little hot, in a nice way', zh: '溫暖的' },
      'was': { ipa: '/wʌz/', en: 'past of is', zh: '是（過去式）' },
      'wash': { ipa: '/wɑːʃ/', en: 'clean with water', zh: '洗' },
      'waved': { ipa: '/weɪvd/', en: 'moved from side to side', zh: '揮動' },
      'we': { ipa: '/wiː/', en: 'you and I', zh: '我們' },
      'went': { ipa: '/went/', en: 'past of go', zh: '去了' },
      'were': { ipa: '/wɜːr/', en: 'past of are', zh: '是（過去式）' },
      'white': { ipa: '/waɪt/', en: 'the color of snow', zh: '白色的' },
      'whose': { ipa: '/huːz/', en: 'of which person', zh: '誰的' },
      'will': { ipa: '/wɪl/', en: 'is going to', zh: '將會' },
      'with': { ipa: '/wɪð/', en: 'together', zh: '和……一起' },
      'worked': { ipa: '/wɜːrkt/', en: 'did a job', zh: '工作' },
      'you': { ipa: '/juː/', en: 'the person I talk to', zh: '你' },
      'your': { ipa: '/jʊr/', en: 'of you', zh: '你的' }
    },
    quiz: [
      ['What did Cinderella do all day?', '灰姑娘整天在做什麼？', [['She worked.', '她在工作'], ['She slept.', '她在睡覺'], ['She read books.', '她在看書']], 0],
      ['Who helped Cinderella go to the ball?', '誰幫灰姑娘去舞會？', [['her stepmother', '繼母'], ['the prince', '王子'], ['the fairy', '仙女']], 2],
      ['The pumpkin turned into something. What was it?', '南瓜變成了什麼？', [['a horse', '一匹馬'], ['a carriage', '一輛馬車'], ['a dress', '一件裙子']], 1],
      ['When did Cinderella have to go home?', '灰姑娘什麼時候要回家？', [['by midnight', '午夜以前'], ['in the morning', '早上'], ['after lunch', '午餐後']], 0],
      ['How did the prince find Cinderella?', '王子怎麼找到灰姑娘？', [['He heard her sing.', '他聽到她唱歌'], ['He saw her carriage.', '他看到她的馬車'], ['The slipper fit her foot.', '玻璃鞋剛好合她的腳']], 2]
    ],
    plan: [
      ['Day 1', '大人唸、孩子聽。打開中文輔助，邊唸邊指圖：mice、fairy、pumpkin、horses、slipper。'],
      ['Day 2', '按「Read the whole book」，孩子跟著唸聲音詞：Sweep, sweep, sweep! / Swish, swish, poof! / Ding, dong!'],
      ['Day 3', '孩子自己唸 Easy 版，不會的字點一下看字卡。玩「變魔法」：拿鉛筆當魔法棒，指著東西說 Swish, swish, poof! 再用英文說它變成什麼。'],
      ['Day 4', '角色扮演：孩子當灰姑娘或仙女，大人當繼母和王子（看彩色字）。演到午夜那頁，一起敲 Ding, dong! 再跑回家。複習單字卡。'],
      ['Day 5', '做小測驗，再聊一聊：灰姑娘難過時，誰幫了她？姊姊們道歉了，如果是你，會原諒她們嗎？最後切到 Challenge 版，由大人唸、孩子找出認得的字。']
    ]
  });
})();
