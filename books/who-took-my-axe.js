/* 書本資料：Who Took My Axe?（疑鄰盜斧，出自《列子・說符》，公有領域；文字與插圖為原創改寫，最後一頁道歉和好為原創）
   插圖：古裝人物＋墨線淡彩（使用者 2026-12-30 選 B）。角色與背景都在本檔自己的 art，共用 art.js 不動。 */
window.BOOKS = window.BOOKS || [];
(function () {
  window.BOOKS.push({
    id: 'who-took-my-axe',
    title: 'Who Took My Axe?',
    titleZh: '疑鄰盜斧',
    tags: ['12 pages', 'Easy / Challenge'],
    meta: { age: ['lv2'], genre: ['fable'] },
    art: (function () {
      const K = '#2b2b33', SK = '#f6d3b3', HR = '#4a3a34';
      /* 手繪墨線：把每個形狀的邊線加一點抖動（不用 SVG filter，平板上才會清楚） */
      const N = (x, y) => Math.sin(x * .19 + y * .07 + 1.3) * .55 + Math.sin(x * .05 - y * .23 + 4) * .55 + Math.sin(y * .41 + x * .33) * .25;
      const flat = (d) => {
        const t = d.match(/[a-zA-Z]|-?\d*\.?\d+/g) || [], subs = []; let i = 0, c = '', x = 0, y = 0, sx = 0, sy = 0, cur = null;
        const n = () => +t[i++], add = (px, py) => cur.push([px, py]);
        const line = (X, Y) => { const k = Math.max(1, Math.ceil(Math.hypot(X - x, Y - y) / 5)); for (let j = 1; j <= k; j++) add(x + (X - x) * j / k, y + (Y - y) * j / k); x = X; y = Y; };
        const quad = (a, b, X, Y) => { const k = Math.max(4, Math.ceil((Math.hypot(a - x, b - y) + Math.hypot(X - a, Y - b)) / 3.5)); for (let j = 1; j <= k; j++) { const u = j / k, v = 1 - u; add(v * v * x + 2 * u * v * a + u * u * X, v * v * y + 2 * u * v * b + u * u * Y); } x = X; y = Y; };
        while (i < t.length) {
          if (/[a-zA-Z]/.test(t[i])) c = t[i++];
          const r = c === c.toLowerCase(), ox = r ? x : 0, oy = r ? y : 0, C = c.toUpperCase();
          if (C === 'M') { x = ox + n(); y = oy + n(); sx = x; sy = y; cur = []; cur.z = 0; subs.push(cur); add(x, y); c = r ? 'l' : 'L'; }
          else if (C === 'L') { const a = ox + n(), b = oy + n(); line(a, b); }
          else if (C === 'H') line(ox + n(), y);
          else if (C === 'V') line(x, oy + n());
          else if (C === 'Q') { const a = ox + n(), b = oy + n(), X = ox + n(), Y = oy + n(); quad(a, b, X, Y); }
          else if (C === 'Z') { line(sx, sy); cur.z = 1; }
          else throw new Error('path ' + c);
        }
        return subs.map((s) => s.map(([px, py], j) => (j ? 'L' : 'M') + (px + N(px, py)).toFixed(1) + ' ' + (py + N(py + 40, px)).toFixed(1)).join('') + (s.z ? 'Z' : '')).join('');
      };
      const at = (s, k) => { const m = s.match(new RegExp('(?:^|\\s)' + k + '="([^"]*)"')); return m ? +m[1] : 0; };
      const rest = (s) => s.replace(/(?:^|\s)(?:x|y|width|height|rx|ry|cx|cy|r)="[^"]*"/g, '');
      const ink = (svg) => svg.replace(/<path([^>]*?)\sd="([^"]*)"/g, (m, a, d) => /[AaCcSsTt]/.test(d) ? m : `<path${a} d="${flat(d)}"`)
        .replace(/<rect([^>]*)\/>/g, (m, a) => { const x = at(a, 'x'), y = at(a, 'y'), w = at(a, 'width'), h = at(a, 'height'), r = Math.min(at(a, 'rx'), w / 2, h / 2), X = x + w, Y = y + h; return `<path d="${flat(r ? `M${x + r} ${y}H${X - r}Q${X} ${y} ${X} ${y + r}V${Y - r}Q${X} ${Y} ${X - r} ${Y}H${x + r}Q${x} ${Y} ${x} ${Y - r}V${y + r}Q${x} ${y} ${x + r} ${y}Z` : `M${x} ${y}H${X}V${Y}H${x}Z`)}"${rest(a)}/>`; })
        .replace(/<(circle|ellipse)([^>]*)\/>/g, (m, k, a) => { const cx = at(a, 'cx'), cy = at(a, 'cy'), rx = k === 'circle' ? at(a, 'r') : at(a, 'rx'), ry = k === 'circle' ? rx : at(a, 'ry'); if (Math.max(rx, ry) < 7) return m; const n = Math.max(16, Math.ceil((rx + ry) * 1.1)); let p = ''; for (let j = 0; j < n; j++) { const u = j / n * 6.2832, px = cx + Math.cos(u) * rx, py = cy + Math.sin(u) * ry; p += (j ? 'L' : 'M') + (px + N(px, py)).toFixed(1) + ' ' + (py + N(py + 40, px)).toFixed(1); } return `<path d="${p}Z"${rest(a)}/>`; });
      const L = (g, w = 1.7) => `<g stroke="${K}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round">${g}</g>`;
      /* 宣紙紋理 */
      let paper = ''; for (let i = 0, a = 7; i < 170; i++) { a = (a * 7919 + 131) % 104729; const x = a % 400, y = (a >> 3) % 260; paper += i % 4 ? `M${x} ${y}h1` : `M${x} ${y}l${2 + a % 5} ${a % 3 - 1}`; }
      const PAPER = `<path stroke="#8a6f4a" stroke-width=".9" stroke-linecap="round" fill="none" opacity=".22" d="${paper}"/>`;
      let uid = 0;
      const page = (bg, g) => { const id = 'wtma' + (++uid); return `<svg viewBox="0 0 400 260" role="img" aria-hidden="true"><defs><clipPath id="${id}"><rect width="400" height="260"/></clipPath></defs><g clip-path="url(#${id})"><rect width="400" height="260" fill="${bg}"/>${ink(g.join(''))}${PAPER}</g></svg>`; };
      const SKY = { day: ['#f7f0df', '#d5dfd8', '#bccdb9', '#d6dcae', '#c3ce98'], dusk: ['#f8dfb9', '#e6c6ae', '#d0b99c', '#dccb95', '#cbb981'], gold: ['#faeccb', '#e3dcc0', '#c8d0a8', '#dcdda6', '#c9cf90'] };
      const hills = (m) => `<path d="M-8 150 Q50 84 104 128 Q150 70 214 130 Q270 80 324 126 Q364 96 408 122 V220 H-8z" fill="${SKY[m][1]}"/><path d="M-8 176 Q90 134 190 166 Q300 132 408 168 V220 H-8z" fill="${SKY[m][2]}"/>`;
      const sun = (x, y, c = '#ee9a5f') => `<circle cx="${x}" cy="${y}" r="19" fill="${c}" opacity=".85"/>`;
      const hut = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">${L(`<rect x="-35" y="-62" width="70" height="62" fill="#fdf8ea"/><rect x="-11" y="-40" width="22" height="40" fill="#c08a66"/><path d="M-51 -58 Q-33 -66 -23 -88 H23 Q33 -66 51 -58z" fill="#8794a3"/><path d="M-30 -66 H30 M-24 -76 H24" fill="none" stroke-width="1" opacity=".5"/>`)}</g>`;
      /* 村子小路 */
      const lane = (m, ...g) => page(SKY[m][0], [hills(m), `<path d="M-8 188 Q200 174 408 188 V270 H-8z" fill="${SKY[m][3]}"/><path d="M-8 232 Q190 206 408 204 V244 Q220 246 130 270 H-8z" fill="#f3e7c8"/>`, ...g]);
      const tree = (x, y, s = 1, c = '#a9bd8c') => `<g transform="translate(${x} ${y}) scale(${s})">${L(`<path d="M-7 0 Q-3 -30 -8 -58 H8 Q4 -30 9 0z" fill="#b08a66"/><path d="M-34 -58 Q-48 -78 -28 -90 Q-26 -114 0 -112 Q26 -114 28 -90 Q48 -78 34 -58 Q18 -48 0 -54 Q-18 -48 -34 -58z" fill="${c}"/><path d="M-16 -82 q6 -6 12 0 M6 -94 q6 -5 11 1 M4 -70 q6 -5 12 0" fill="none" stroke-width="1.2" opacity=".6"/>`)}</g>`;
      const grass = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">${L(`<path d="M-14 0 Q-16 -12 -22 -18 Q-10 -14 -8 -2 Q-8 -18 -4 -26 Q0 -16 0 -2 Q4 -18 12 -22 Q8 -12 8 -1 Q14 -10 22 -12 Q16 -6 15 0z" fill="#9db56e"/>`, 1.3)}</g>`;
      const stump = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">${L(`<path d="M-26 -30 Q-24 -8 -34 0 H34 Q24 -8 26 -30z" fill="#b08a66"/><ellipse cx="0" cy="-30" rx="26" ry="9" fill="#ecd3a6"/><ellipse cx="0" cy="-30" rx="13" ry="4.5" fill="none" stroke-width="1.1"/><path d="M-14 -16 v10 M12 -18 v9" fill="none" stroke-width="1.1"/>`)}</g>`;
      const log = (x, y, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r})">${L(`<rect x="-24" y="-7" width="46" height="14" rx="5" fill="#b98f66"/><ellipse cx="22" cy="0" rx="5" ry="7" fill="#ecd3a6"/>`, 1.5)}</g>`;
      const pile = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">${log(-24, -7)}${log(24, -7)}${log(0, -20)}</g>`;
      const bundle = (x, y, s = 1, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">${L([-15, -5, 5, 15].map((dx, i) => `<rect x="${dx - 5}" y="${-30 + (i % 2) * 5}" width="10" height="58" rx="4" fill="${i % 2 ? '#b98f66' : '#c9a076'}"/>`).join('') + `<rect x="-22" y="-16" width="44" height="5" fill="#e2c98f"/><rect x="-22" y="8" width="44" height="5" fill="#e2c98f"/>`, 1.5)}</g>`;
      /* 山谷 */
      const valley = (m, ...g) => page(SKY[m][0], [`<path d="M-4 200 L-4 60 Q40 44 84 104 Q120 150 200 172 Q286 150 320 96 Q360 40 404 54 V200z" fill="${SKY[m][1]}"/><path d="M-4 210 V120 Q60 128 110 172 Q200 200 290 172 Q340 124 404 112 V210z" fill="${SKY[m][2]}"/><path d="M-8 188 Q200 174 408 188 V270 H-8z" fill="${SKY[m][3]}"/><path d="M-8 228 Q180 214 408 232 V270 H-8z" fill="${SKY[m][4]}"/>`, ...g]);
      const axe = (x, y, r = 0, s = 1) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">${L(`<rect x="-3" y="-34" width="6" height="58" rx="3" fill="#b5804f"/><path d="M-4 -32 h9 v18 h-9 q-10 1 -17 8 q-5 -17 0 -34 q7 7 17 8z" fill="#bcc6ce"/><path d="M-21 -40 q-5 17 0 34 l4 -4 q-3 -13 0 -26z" fill="#f0f4f6" stroke-width="1"/>`, 1.4)}</g>`;
      const shine = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})" stroke="#e0a030" stroke-width="2.6" stroke-linecap="round"><path d="M0 -14 V-22 M12 -8 L18 -14 M-12 -8 L-18 -14 M15 3 H23 M-15 3 H-23"/></g>`;
      const broom = (x, y, r = 0, s = 1) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">${L(`<rect x="-2.5" y="-40" width="5" height="62" rx="2.5" fill="#b98a55"/><path d="M-5 -40 L-13 -70 Q0 -76 13 -70 L5 -40z" fill="#e2b65a"/><path d="M-6 -46 h12" stroke="#b8503f" stroke-width="3" fill="none"/><path d="M-4 -54 L-7 -70 M4 -54 L7 -70" stroke="#a87c30" stroke-width="1.3" fill="none"/>`, 1.4)}</g>`;
      const notes = (x, y) => `<g transform="translate(${x} ${y})" fill="#5b6b8c"><ellipse cx="0" cy="18" rx="4.5" ry="3.5"/><path d="M3 18 V0 l9 4 v4 l-7 -3 V18z"/><ellipse cx="24" cy="0" rx="4" ry="3"/><path d="M26.5 0 V-16 l8 4 v4 l-6 -3 V0z"/></g>`;
      const fence = (x0, n, y = 0) => { let s = ''; for (let i = 0; i < n; i++) { const x = x0 + i * 18; s += `<rect x="${x}" y="${y + 166 + (i % 3) * 4}" width="13" height="78" rx="5" fill="${i % 2 ? '#dcbd85' : '#e6cb97'}"/>`; } return L(s + `<rect x="${x0 - 6}" y="${y + 184}" width="${n * 18 + 8}" height="6" rx="3" fill="#b8935c"/><rect x="${x0 - 6}" y="${y + 222}" width="${n * 18 + 8}" height="6" rx="3" fill="#b8935c"/>`, 1.5); };
      const knuckles = (x, y) => L(`<rect x="${x}" y="${y}" width="19" height="15" rx="7" fill="${SK}"/><path d="M${x + 6} ${y + 6} v7 M${x + 12} ${y + 6} v7" fill="none" stroke-width="1.1"/>`, 1.5);
      /* 手臂：從肩膀 (sx,sy) 往角度 a（度，向上為正）伸長 len */
      const arm = (sx, sy, a, len, col, hold) => { const r = a * Math.PI / 180, c = Math.cos(r), s = -Math.sin(r), ex = sx + c * len, ey = sy + s * len, px = -s, py = c, f = (v) => v.toFixed(1);
        return `${hold ? hold(ex, ey) : ''}<path d="M${f(sx + px * 6)} ${f(sy + py * 6)} L${f(ex + px * 7)} ${f(ey + py * 7)} L${f(ex - px * 7)} ${f(ey - py * 7)} L${f(sx - px * 6)} ${f(sy - py * 6)}z" fill="${col}"/><circle cx="${f(ex + c * 3)}" cy="${f(ey + s * 3)}" r="6" fill="${SK}"/>`; };
      const legs = (mode, col, w = 10) => mode === 'walk'
        ? `<path d="M-12 -24 L-24 -6 L-14 1 L-1 -20z M2 -20 L15 1 L25 -6 L13 -24z" fill="${col}"/><path d="M-27 -8 l-4 7 l15 7 l5 -6z M14 -1 l1 6 h17 l-7 -12z" fill="#3f3a40"/>`
        : `<rect x="-14" y="-22" width="${w + 1}" height="22" fill="${col}"/><rect x="3" y="-22" width="${w + 1}" height="22" fill="${col}"/><path d="M-17 1 q0 -8 9 -8 h6 v8z M2 1 v-8 h6 q10 0 10 8z" fill="#3f3a40"/>`;
      /* 樵夫：腳底在 (x,y)。o.face：happy／sus／worry／shock／shy／calm；o.a 前手、o.b 後手角度；o.hold 前手拿的東西；o.back 背上的東西 */
      const MF = {
        happy: `<path d="M-18 -112 q5 -6 10 0 M8 -112 q5 -6 10 0" fill="none" stroke-width="2.4"/><path d="M-7 -84 q7 9 14 0z" fill="#a24a3f"/>`,
        calm: `<circle cx="-12" cy="-111" r="2.4" fill="${K}"/><circle cx="13" cy="-111" r="2.4" fill="${K}"/><path d="M-19 -122 q6 -4 11 -1 M8 -123 q6 -3 11 1" fill="none" stroke-width="2.6"/><path d="M-5 -84 q5 4 10 0" fill="none"/>`,
        sus: `<ellipse cx="-13" cy="-111" rx="7" ry="5.5" fill="#fff"/><ellipse cx="13" cy="-111" rx="7" ry="5.5" fill="#fff"/><circle cx="-9" cy="-111" r="3" fill="${K}"/><circle cx="17" cy="-111" r="3" fill="${K}"/><path d="M-23 -124 L-6 -119 M23 -124 L6 -119" stroke-width="4" fill="none"/><path d="M-6 -81 q6 -4 12 0" fill="none"/>`,
        worry: `<ellipse cx="-13" cy="-111" rx="6.5" ry="6.5" fill="#fff"/><ellipse cx="13" cy="-111" rx="6.5" ry="6.5" fill="#fff"/><circle cx="-13" cy="-110" r="2.8" fill="${K}"/><circle cx="13" cy="-110" r="2.8" fill="${K}"/><path d="M-22 -119 L-8 -124 M22 -119 L8 -124" stroke-width="3" fill="none"/><ellipse cx="0" cy="-81" rx="5" ry="4" fill="#a24a3f"/>`,
        shock: `<circle cx="-13" cy="-111" r="8" fill="#fff"/><circle cx="13" cy="-111" r="8" fill="#fff"/><circle cx="-13" cy="-111" r="2.4" fill="${K}"/><circle cx="13" cy="-111" r="2.4" fill="${K}"/><path d="M-21 -127 q7 -5 13 -1 M21 -127 q-7 -5 -13 -1" stroke-width="3" fill="none"/><ellipse cx="0" cy="-79" rx="7" ry="7" fill="#a24a3f"/>`,
        shy: `<path d="M-18 -111 q5 5 10 0 M8 -111 q5 5 10 0" fill="none" stroke-width="2.4"/><path d="M-21 -119 L-9 -123 M21 -119 L9 -123" stroke-width="2.8" fill="none"/><path d="M-6 -83 q3 4 6 0 q3 -3 6 1" fill="none"/>`,
      };
      const manHead = (face) => { const hot = face === 'shy' || face === 'shock';
        return L(`<circle cx="-33" cy="-109" r="7" fill="${SK}"/><circle cx="33" cy="-109" r="7" fill="${SK}"/><path d="M-33 -114 Q-33 -148 0 -148 Q33 -148 33 -114 Q33 -74 0 -72 Q-33 -74 -33 -114z" fill="${SK}"/><ellipse cx="0" cy="-160" rx="11" ry="10" fill="${HR}"/><path d="M-34 -118 Q-36 -156 0 -156 Q36 -156 34 -118 Q22 -136 0 -135 Q-22 -136 -34 -118z" fill="${HR}"/><path d="M32 -132 l13 -5 l-3 10 l5 8 l-15 -6z" fill="#c9604a"/><path d="M-34 -128 Q0 -152 34 -128 L33 -136 Q0 -160 -33 -136z" fill="#c9604a"/>`)
          + `<ellipse cx="-22" cy="-96" rx="${hot ? 9 : 6}" ry="${hot ? 6 : 4}" fill="#ee8674" opacity="${hot ? .75 : .4}"/><ellipse cx="22" cy="-96" rx="${hot ? 9 : 6}" ry="${hot ? 6 : 4}" fill="#ee8674" opacity="${hot ? .75 : .4}"/>`
          + L(MF[face] + `<path d="M-6 -73 Q0 -58 6 -73z" fill="${HR}"/><path d="M-3 -90 Q-10 -94 -17 -87 M3 -90 Q10 -94 17 -87" stroke="${HR}" stroke-width="4" fill="none"/><path d="M1 -105 q5 7 -2 8" fill="none"/>`); };
      const man = (x, y, s = 1, dir = 1, o = {}) => `<g transform="translate(${x} ${y}) scale(${s * dir} ${s}) rotate(${o.lean || 0})">${o.back || ''}${L(arm(-17, -60, o.b === undefined ? -110 : o.b, 26, '#6d8a98', o.holdB) + legs(o.legs, '#8f8577', 11) + `<path d="M-25 -14 Q-28 -62 -16 -72 Q0 -78 16 -72 Q28 -62 25 -14 Q0 -8 -25 -14z" fill="#7d9aa8"/><path d="M-9 -74 L2 -54 L11 -74" fill="#fbf4e4"/><path d="M-26 -38 Q0 -32 26 -38" stroke="#5a4636" stroke-width="5" fill="none"/>`)}${manHead(o.face || 'calm')}${L(arm(17, -60, o.a === undefined ? -70 : o.a, 26, '#7d9aa8', o.hold))}</g>`;
      /* 隔著籬笆探頭 */
      const peek = (x, face, n = 10, x0 = 6) => `<g transform="translate(${x} 230)">${L(`<path d="M-38 40 Q-42 -58 0 -64 Q42 -58 38 40z" fill="#7d9aa8"/><path d="M-14 -62 L2 -38 L16 -62" fill="#fbf4e4"/>`)}${manHead(face)}</g>${fence(x0, n)}${knuckles(x - 36, 174)}${knuckles(x + 16, 174)}`;
      /* 鄰居小孩。o.face：whistle／smile／talk／laugh；o.thief：想像中的小偷 */
      const BF = {
        whistle: `<path d="M-14 -77 q4 -5 8 0 M8 -77 q4 -5 8 0" fill="none" stroke-width="2.4"/><ellipse cx="3" cy="-63" rx="3" ry="3.4" fill="#a24a3f"/>`,
        smile: `<circle cx="-10" cy="-77" r="2.8" fill="${K}"/><circle cx="12" cy="-77" r="2.8" fill="${K}"/><path d="M-7 -65 q8 7 16 0" fill="none" stroke-width="2"/>`,
        talk: `<circle cx="-10" cy="-77" r="2.8" fill="${K}"/><circle cx="12" cy="-77" r="2.8" fill="${K}"/><path d="M-5 -66 h13 q-1 9 -6 9 q-6 0 -7 -9z" fill="#a24a3f"/>`,
        laugh: `<path d="M-15 -76 q5 -6 10 0 M7 -76 q5 -6 10 0" fill="none" stroke-width="2.4"/><path d="M-7 -67 h16 q-1 11 -8 11 q-7 0 -8 -11z" fill="#a24a3f"/>`,
      };
      const boyHead = (o) => L(`<circle cx="-20" cy="-106" r="9" fill="${HR}"/><circle cx="20" cy="-106" r="9" fill="${HR}"/><path d="M-27 -99 h13 M14 -99 h13" stroke="#d0564a" stroke-width="4"/><circle cx="-28" cy="-76" r="5" fill="${SK}"/><circle cx="28" cy="-76" r="5" fill="${SK}"/><circle cx="0" cy="-79" r="28" fill="${SK}"/><path d="M-28 -78 Q-30 -108 0 -108 Q30 -108 28 -78 Q20 -92 6 -94 L0 -87 L-6 -94 Q-20 -92 -28 -78z" fill="${HR}"/>`)
        + (o.thief ? L(`<path d="M-27 -84 Q0 -76 27 -84 L27 -70 Q12 -66 0 -72 Q-12 -66 -27 -70z" fill="${K}"/><path d="M-6 -61 q8 5 13 -3" fill="none"/>`) + `<circle cx="-10" cy="-76" r="3.6" fill="#fff"/><circle cx="13" cy="-76" r="3.6" fill="#fff"/><circle cx="-8.5" cy="-76" r="1.6" fill="${K}"/><circle cx="14.5" cy="-76" r="1.6" fill="${K}"/>`
          : `<ellipse cx="-17" cy="-67" rx="5" ry="3" fill="#f0a58f" opacity=".6"/><ellipse cx="19" cy="-67" rx="5" ry="3" fill="#f0a58f" opacity=".6"/>` + L(BF[o.face || 'smile']));
      const boy = (x, y, s = 1, dir = 1, o = {}) => { const c = o.thief ? '#5a5f70' : '#e8b04a', c2 = o.thief ? '#4c5060' : '#d89f3b';
        return `<g transform="translate(${x} ${y}) scale(${s * dir} ${s}) rotate(${o.lean || 0})">${o.back || ''}${L(arm(-13, -43, o.b === undefined ? -110 : o.b, 17, c2, o.holdB) + legs(o.legs, '#6f7f9c') + `<path d="M-20 -14 Q-20 -52 0 -54 Q20 -52 20 -14 Q0 -10 -20 -14z" fill="${c}"/><path d="M-20 -28 Q0 -25 20 -28" stroke="${o.thief ? '#333' : '#b8503f'}" stroke-width="5" fill="none"/><path d="M-8 -53 L3 -38 L10 -52" fill="#fbf4e4"/>`)}${boyHead(o)}${L(arm(13, -43, o.a === undefined ? -70 : o.a, 18, c, o.hold))}</g>`; };
      const thief = (x, y, s, pose = 'walk') => boy(x, y, s, 1, { thief: 1, legs: 'walk', a: pose === 'talk' ? 60 : 10, b: -140, hold: (ex, ey) => axe(ex + 9, ey - 2, 16, .95) });
      /* 想像泡泡：中心 (x,y)，小圓點往 (tx,ty) */
      const idea = (x, y, s, tx, ty, inner) => { const b = `<ellipse cx="0" cy="0" rx="54" ry="38"/><circle cx="-40" cy="-14" r="20"/><circle cx="-12" cy="-30" r="20"/><circle cx="20" cy="-30" r="20"/><circle cx="44" cy="-8" r="19"/><circle cx="34" cy="20" r="16"/><circle cx="-30" cy="20" r="17"/>`;
        const p = (k) => `cx="${(x + (tx - x) * k).toFixed(1)}" cy="${(y + (ty - y) * k).toFixed(1)}"`;
        return `<g fill="#fffdf7">${L(`<circle ${p(.8)} r="5"/><circle ${p(1)} r="3.4"/>`, 1.5)}<g transform="translate(${x} ${y}) scale(${s})">${L(b, 3.4)}${b}</g></g>${inner || ''}`; };
      const peekThief = (x, y, s, tx, ty, pose) => idea(x, y, s, tx, ty, thief(x - 9 * s, y + 34 * s, .56 * s, pose));
      const q = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-7 -12 Q-7 -22 2 -22 Q11 -22 11 -13 Q11 -7 3 -4 V3" stroke="#c9604a" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="3" cy="11" r="3.2" fill="#c9604a"/></g>`;
      /* 屋裡：t = day／night */
      const room = (t, ...g) => { const n = t === 'night', w = n ? '#6f7890' : '#f3e4c4', f = n ? '#565d74' : '#d9bc90', wd = n ? '#5d5566' : '#b98f66';
        return page(w, [`<rect x="-4" y="196" width="408" height="68" fill="${f}"/>`, L(`<path d="M-4 196 H404" fill="none"/><path d="M-4 226 H404" fill="none" stroke-width="1" opacity=".45"/><rect x="-4" y="-4" width="408" height="16" fill="${wd}"/><rect x="118" y="10" width="11" height="186" fill="${wd}"/>`, 1.6),
          L(`<rect x="24" y="48" width="72" height="66" fill="${n ? '#39415f' : '#dcebe6'}"/>`, 2.4), n ? `<circle cx="70" cy="70" r="13" fill="#f6e8b8"/><circle cx="38" cy="96" r="1.6" fill="#fff"/><circle cx="44" cy="64" r="1.6" fill="#fff"/>` : '', L(`<path d="M60 48 V114 M24 81 H96" fill="none"/>`, 2), ...g]); };
      const bed = (x, y, inner = '') => `<g transform="translate(${x} ${y})">${L(`<rect x="-6" y="-66" width="10" height="66" rx="3" fill="#a57c58"/><rect x="146" y="-44" width="10" height="44" rx="3" fill="#a57c58"/><rect x="2" y="-30" width="146" height="13" fill="#b98f66"/><rect x="2" y="-40" width="146" height="12" rx="4" fill="#fbf4e4"/><rect x="6" y="-54" width="38" height="17" rx="8" fill="#fffdf5"/>`)}${inner}</g>`;
      const puff = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">${L(`<path d="M-26 -8 L-13 -12 L-16 -26 L-4 -17 L4 -30 L10 -16 L24 -22 L18 -9 L30 -2 L-28 0z" fill="#ffe08a"/>`, 1.5)}</g>`;
      const steps = (x, y, n = 4) => Array.from({ length: n }, (_, i) => `<ellipse cx="${x + i * 24}" cy="${y + (i % 2) * 8 - i * 2}" rx="6" ry="2.6" fill="#a98f62" opacity=".6"/>`).join('');
      const zip = (x, y) => `<path d="M${x} ${y} h-18 M${x - 4} ${y + 14} h-20 M${x} ${y + 28} h-16" stroke="${K}" stroke-width="2" stroke-linecap="round" fill="none" opacity=".6"/>`;
      return { inkLane: lane, valley, room, hills, sun, hut, inkTree: tree, grass, stump, log, pile, bundle, axe, shine, broom, notes, fence, man, manHead, peek, boy, thief, idea, peekThief, q, bed, puff, steps, zip, INK: L };
    })(),
    pics: {"axe":"🪓","wood":"🪵","valley":"🏞️","thief":"🦹","walks":"🚶","walked":"🚶","smiles":"😄","talks":"🗣️","talked":"🗣️","look":"👀","looked":"👀","sleep":"😴","forgot":"🤔","wrong":"❌","sorry":"🙇","boy":"👦","woodcutter":"🧔","chop":"🪓","cut":"🪓","cutting":"🪓","grass":"🌿","sun":"🌅","door":"🚪","bed":"🛏️","night":"🌙","foot":"🦶","path":"🛤️","home":"🏡","listen":"👂","saw":"👀","help":"🤝","shiny":"✨","thought":"💭","okay":"👌","hurried":"💨","quickly":"💨","carried":"🎒","tap":"👣","hard":"🪨"},
    cover: A => A.inkLane('day', A.hut(350, 192), A.peek(92, 'sus'), A.peekThief(196, 60, 1, 138, 98), A.boy(292, 240, 1, 1, { face: 'whistle', legs: 'walk', a: 8, b: -130, hold: (ex, ey) => A.broom(ex, ey, 24) }), A.notes(338, 74)),
    cast: {
      m: { en: 'Woodcutter', zh: '樵夫', color: 'light-dark(#2f6f86,#8fcbe0)' },
      b: { en: 'Boy', zh: '鄰居小孩', color: 'light-dark(#9a6410,#f0bf62)' }
    },
    pages: [
      { art: A => A.valley('day', A.inkTree(40, 200, 1.05), A.inkTree(368, 196, .95, '#b7c596'), A.pile(312, 232, .95), A.stump(214, 236, 1.1), A.log(214, 190, -84), A.man(126, 238, .92, 1, { face: 'happy', legs: 'stand', a: 28, b: 14, hold: (ex, ey) => A.axe(ex + 12, ey - 8, 44, 1.25) }), A.bubble(196, 34, 'Chop! Chop!')),
        e: [["n","Chop, chop, chop! A woodcutter cut wood in the valley."], ["n","He had a new axe."]],
        c: [["n","Chop, chop, chop! Deep in the valley, a woodcutter was cutting wood."], ["n","He loved his shiny new axe."]],
        z: "喀、喀、喀！山谷裡，樵夫正在砍柴。他好喜歡他那把亮晶晶的新斧頭。", ze: "喀、喀、喀！樵夫在山谷裡砍柴。他有一把新斧頭。" },
      { art: A => A.valley('dusk', A.sun(196, 104), A.inkTree(366, 196, 1, '#c0b27c'), A.stump(286, 232, 1.05), A.axe(330, 236, 72, 1.15), A.grass(352, 246, .9), A.grass(306, 250, .8), A.man(96, 238, .92, -1, { face: 'happy', legs: 'walk', a: -40, b: -60, back: A.bundle(-34, -76, 1, -14) })),
        e: [["n","The sun went down."], ["n","He picked up his wood and went home."]],
        c: [["n","Soon the sun went down. He put his axe in the grass, picked up his wood, and hurried home."]],
        z: "太陽下山了。他把斧頭放在草地上，背起木柴，急急忙忙回家去。", ze: "太陽下山了。他背起木柴回家去。" },
      { art: A => A.room('day', A.bed(226, 226), A.INK('<path d="M24 236 L20 204 H84 L80 236z" fill="#c9a076"/><path d="M20 204 L32 176 H96 L84 204z" fill="#b98f66"/>'), A.man(166, 246, .92, 1, { face: 'worry', legs: 'stand', a: 62, b: 118 }), A.q(222, 118, 1), A.q(100, 160, .8), A.bubble(196, 24, 'Where is my axe?')),
        e: [["n","The next day, he looked and looked."], ["m","Where is my axe?"]],
        c: [["n","The next morning, he looked under the bed and behind the door."], ["m","Where is my axe?"], ["n","he cried."]],
        z: "第二天早上，他找了床底下，又找了門後面。「我的斧頭呢？」他大喊。", ze: "第二天，他找呀找。「我的斧頭在哪裡？」" },
      { art: A => A.inkLane('day', A.hut(350, 192), A.peek(92, 'sus'), A.idea(196, 60, .92, 136, 98, A.axe(188, 72, 14, 1.1) + A.q(218, 62, 1)), A.boy(292, 240, 1, 1, { face: 'whistle', legs: 'walk', a: 8, b: -130, hold: (ex, ey) => A.broom(ex, ey, 24) }), A.notes(338, 74)),
        e: [["n","The boy next door walked by."], ["m","Did he take my axe?"]],
        c: [["n","Just then, the boy next door walked by."], ["m","Hmm. Did he take my axe?"], ["n","thought the woodcutter."]],
        z: "這時候，鄰居小孩走了過去。「嗯……」樵夫心想，「是不是他拿了我的斧頭？」", ze: "鄰居小孩走了過去。「是他拿了我的斧頭嗎？」" },
      { art: A => A.inkLane('day', A.inkTree(372, 194, .9), A.man(96, 244, .92, 1, { face: 'sus', legs: 'stand', a: -70 }), A.hut(38, 252, 1.45), A.peekThief(196, 62, 1, 138, 100), A.steps(176, 246, 4), A.zip(258, 184), A.boy(306, 240, 1.02, 1, { face: 'whistle', legs: 'walk', a: 20, b: -150, lean: 5, hold: (ex, ey) => A.broom(ex, ey, 30) }), A.bubble(262, 58, 'Tap, tap!')),
        e: [["n","Tap, tap, tap!"], ["m","He walks like a thief!"]],
        c: [["n","Tap, tap, tap! The boy walked quickly down the path."], ["m","Look at that! He walks like a thief!"]],
        z: "噠、噠、噠！小孩快步走在小路上。「你看！他走路就像小偷！」", ze: "噠、噠、噠！「他走路就像小偷！」" },
      { art: A => A.inkLane('day', A.hut(196, 190, .8), A.peek(74, 'sus', 7), A.peekThief(172, 58, .92, 116, 96), A.boy(302, 306, 2, -1, { face: 'smile', legs: 'stand' })),
        e: [["n","The boy smiled."], ["m","He smiles like a thief!"]],
        c: [["n","The boy saw him and smiled."], ["m","Look at that! He smiles like a thief!"]],
        z: "小孩看到他，笑了一下。「你看！他笑起來就像小偷！」", ze: "小孩笑了一下。「他笑起來就像小偷！」" },
      { art: A => A.inkLane('day', A.hut(354, 192), A.peek(80, 'sus', 9), A.peekThief(166, 52, .84, 120, 92, 'talk'), A.boy(272, 242, 1.15, -1, { face: 'talk', legs: 'stand', a: 60, b: -110 }), A.bubble(222, 62, 'Good morning!')),
        e: [["b","Good morning!"], ["n","said the boy."], ["m","He talks like a thief!"]],
        c: [["b","Good morning, sir!"], ["n","said the boy."], ["m","Listen to that! He even talks like a thief!"]],
        z: "「早安！」小孩說。「你聽！他連說話都像小偷！」", ze: "「早安！」小孩說。「他說話就像小偷！」" },
      { art: A => A.room('night', A.bed(196, 232, '<g transform="translate(30 12) scale(.85)">' + A.manHead('worry') + '</g>' + A.INK('<path d="M0 -16 Q0 -56 30 -54 Q62 -56 80 -46 Q110 -52 148 -38 V-16z" fill="#8fa9b8"/><path d="M40 -40 q6 10 2 20 M84 -42 q5 10 2 22" fill="none" stroke-width="1.2"/>')), A.idea(172, 62, .8, 206, 104, A.thief(165, 90, .46)), A.idea(338, 70, .86, 266, 112, A.thief(331, 100, .5)), A.idea(66, 172, .72, 176, 150, A.thief(60, 197, .42))),
        e: [["n","That night, he could not sleep."], ["m","Thief, thief, thief!"]],
        c: [["n","That night, he could not sleep. Everywhere he looked, he saw a thief."]],
        z: "那天晚上，他睡不著。不管看哪裡，都好像看到小偷。", ze: "那天晚上，他睡不著。「小偷、小偷、小偷！」" },
      { art: A => A.valley('day', A.inkTree(40, 198, 1), A.inkTree(362, 194, .9, '#b7c596'), A.stump(304, 234, 1.05), A.axe(222, 244, 74, 1.1), A.grass(236, 254, .95), A.grass(200, 256, .8), A.man(146, 240, .92, 1, { face: 'shock', legs: 'walk', a: 34, b: 150, lean: 4 }), A.puff(212, 226, .8), A.bubble(218, 60, 'Clunk!')),
        e: [["n","He went back to the valley."], ["n","Clunk!"], ["m","What is this?"]],
        c: [["n","The next day, he went back to the valley for more wood. Clunk! His foot hit something hard."]],
        z: "隔天，他回到山谷，要再撿一些木柴。鏗！他的腳踢到一個硬硬的東西。", ze: "他回到山谷。鏗！「這是什麼？」" },
      { art: A => A.valley('day', A.inkTree(368, 196, .95), A.stump(310, 236, 1), A.grass(262, 250, .9), A.grass(80, 250, .9), A.man(176, 244, 1.12, 1, { face: 'shy', legs: 'stand', a: 0, b: 116, hold: (ex, ey) => A.axe(ex + 14, ey - 4, 24, 1.25) }), A.shine(254, 118, 1), A.bubble(262, 40, 'Oh no!')),
        e: [["n","It was his axe!"], ["m","Oh no! I forgot it here!"]],
        c: [["n","There was his axe, right in the grass!"], ["m","Oh no! Nobody took it. I forgot it here!"]],
        z: "是他的斧頭，就在草地上！「糟糕！沒有人拿，是我自己忘在這裡的！」", ze: "是他的斧頭！「糟糕！我把它忘在這裡了！」" },
      { art: A => A.inkLane('gold', A.hut(196, 186, .85), A.man(82, 246, .96, 1, { face: 'calm', legs: 'stand', a: -30, b: -110, hold: (ex, ey) => A.axe(ex + 2, ey, 20, 1.1) }), A.idea(178, 56, .96, 122, 92, A.boy(178, 87, .58, 1, { face: 'laugh', legs: 'stand', a: 55, b: 125 })), A.boy(308, 244, 1.12, -1, { face: 'laugh', legs: 'walk', a: 62, b: -130, holdB: (ex, ey) => A.broom(ex, ey, -30) }), A.notes(352, 60)),
        e: [["n","He saw the boy again. The boy walked, smiled, and talked."], ["n","He was not like a thief at all."]],
        c: [["n","On the way home, he saw the boy again. He walked, smiled, and talked just the same."], ["n","But now he did not look like a thief at all!"]],
        z: "回家路上，他又遇到那個小孩。他走路、微笑、說話都和以前一樣，可是現在一點也不像小偷了！", ze: "他又看到那個小孩。小孩走路、微笑、說話，一點也不像小偷。" },
      { art: A => A.inkLane('gold', A.sun(60, 58, '#f0b36a'), A.hut(352, 188, .95), A.man(118, 246, .98, 1, { face: 'happy', legs: 'walk', a: -20, b: -120, back: A.bundle(-34, -78, 1, -14) }), A.boy(236, 246, 1.05, 1, { face: 'laugh', legs: 'walk', a: -20, b: -120, back: A.bundle(-24, -44, .62, -14) }), A.bubble(214, 62, 'That is okay!')),
        e: [["m","I was wrong. I am sorry,"], ["n","he said."], ["b","That is okay!"], ["n","They carried the wood home. The end."]],
        c: [["m","I thought you took my axe. I was wrong, and I am sorry."], ["b","That is okay! Let me help you,"], ["n","said the boy."], ["n","The boy did not change. The woodcutter did. The end."]],
        z: "「我以為你拿了我的斧頭。我錯了，對不起。」「沒關係！我來幫你。」小孩說。小孩沒有變，變的是樵夫自己。故事說完了。", ze: "「我錯了，對不起。」他說。「沒關係！」他們一起把木柴搬回家。故事說完了。" }
    ],
    dict: {
      "a": {"ipa":"/ə/","en":"one","zh":"一個"},
      "again": {"ipa":"/əˈɡen/","en":"one more time","zh":"再一次"},
      "all": {"ipa":"/ɔːl/","en":"every part (not at all = not even a little)","zh":"全部；（not at all）一點也不"},
      "am": {"ipa":"/æm/","en":"is (with I)","zh":"是"},
      "and": {"ipa":"/ænd/","en":"also; with","zh":"和、然後"},
      "at": {"ipa":"/æt/","en":"in or near a place or time","zh":"在"},
      "axe": {"ipa":"/æks/","en":"a tool for cutting wood","zh":"斧頭","k":1},
      "back": {"ipa":"/bæk/","en":"to where it was before","zh":"回來"},
      "bed": {"ipa":"/bed/","en":"a soft place to sleep","zh":"床"},
      "behind": {"ipa":"/bɪˈhaɪnd/","en":"at the back of","zh":"在後面"},
      "boy": {"ipa":"/bɔɪ/","en":"a child who will grow up to be a man","zh":"男孩"},
      "but": {"ipa":"/bʌt/","en":"used to show something different","zh":"但是"},
      "by": {"ipa":"/baɪ/","en":"next to","zh":"在…旁邊"},
      "carried": {"ipa":"/ˈkærid/","en":"held and moved something (past of carry)","zh":"搬、背"},
      "change": {"ipa":"/tʃeɪndʒ/","en":"become different","zh":"改變"},
      "chop": {"ipa":"/tʃɑːp/","en":"cut something with an axe; the sound of cutting wood","zh":"砍；喀（砍柴聲）"},
      "clunk": {"ipa":"/klʌŋk/","en":"a sound when something hard is hit","zh":"鏗（撞到硬物的聲音）"},
      "could": {"ipa":"/kʊd/","en":"was able to","zh":"能夠"},
      "cried": {"ipa":"/kraɪd/","en":"shouted loudly (past of cry)","zh":"大喊"},
      "cut": {"ipa":"/kʌt/","en":"used something sharp to make pieces (past of cut)","zh":"砍、切"},
      "cutting": {"ipa":"/ˈkʌtɪŋ/","en":"making pieces with something sharp","zh":"正在砍"},
      "day": {"ipa":"/deɪ/","en":"the time when it is light","zh":"天、日子"},
      "deep": {"ipa":"/diːp/","en":"far inside","zh":"深的、深處"},
      "did": {"ipa":"/dɪd/","en":"past of do","zh":"做（過去式）"},
      "door": {"ipa":"/dɔːr/","en":"what you open to go into a house","zh":"門"},
      "down": {"ipa":"/daʊn/","en":"to a lower place; along","zh":"向下；沿著"},
      "end": {"ipa":"/end/","en":"the last part","zh":"結束"},
      "even": {"ipa":"/ˈiːvən/","en":"used to show surprise","zh":"甚至、連"},
      "everywhere": {"ipa":"/ˈevriwer/","en":"in all places","zh":"到處"},
      "foot": {"ipa":"/fʊt/","en":"the part of the body you stand on","zh":"腳"},
      "for": {"ipa":"/fɔːr/","en":"to get","zh":"為了"},
      "forgot": {"ipa":"/fərˈɡɑːt/","en":"did not remember (past of forget)","zh":"忘記了","k":1},
      "good": {"ipa":"/ɡʊd/","en":"nice; fine","zh":"好的"},
      "grass": {"ipa":"/ɡræs/","en":"the thin green plants on the ground","zh":"草地"},
      "had": {"ipa":"/hæd/","en":"owned (past of have)","zh":"有（過去式）"},
      "hard": {"ipa":"/hɑːrd/","en":"not soft","zh":"硬的"},
      "he": {"ipa":"/hiː/","en":"that boy or man","zh":"他"},
      "help": {"ipa":"/help/","en":"do something useful for someone","zh":"幫忙"},
      "here": {"ipa":"/hɪr/","en":"in this place","zh":"這裡"},
      "him": {"ipa":"/hɪm/","en":"that boy or man","zh":"他（受詞）"},
      "his": {"ipa":"/hɪz/","en":"belonging to him","zh":"他的"},
      "hit": {"ipa":"/hɪt/","en":"touched hard","zh":"撞到、打到"},
      "hmm": {"ipa":"/hm/","en":"a sound you make when you think","zh":"嗯（思考聲）"},
      "home": {"ipa":"/hoʊm/","en":"the place where you live","zh":"家"},
      "hurried": {"ipa":"/ˈhɜːrid/","en":"went fast (past of hurry)","zh":"急忙趕去"},
      "i": {"ipa":"/aɪ/","en":"me, the speaker","zh":"我"},
      "in": {"ipa":"/ɪn/","en":"inside","zh":"在…裡面"},
      "is": {"ipa":"/ɪz/","en":"be (with he, she, it)","zh":"是"},
      "it": {"ipa":"/ɪt/","en":"that thing","zh":"它"},
      "just": {"ipa":"/dʒʌst/","en":"exactly (just then = at that moment)","zh":"正好"},
      "let": {"ipa":"/let/","en":"allow (let me = I want to)","zh":"讓"},
      "like": {"ipa":"/laɪk/","en":"the same as","zh":"像"},
      "listen": {"ipa":"/ˈlɪsn/","en":"use your ears","zh":"聽"},
      "look": {"ipa":"/lʊk/","en":"use your eyes","zh":"看","k":1},
      "looked": {"ipa":"/lʊkt/","en":"used your eyes (past of look)","zh":"看"},
      "loved": {"ipa":"/lʌvd/","en":"liked very much (past of love)","zh":"很喜歡"},
      "me": {"ipa":"/miː/","en":"the speaker (I)","zh":"我"},
      "more": {"ipa":"/mɔːr/","en":"extra","zh":"更多、再"},
      "morning": {"ipa":"/ˈmɔːrnɪŋ/","en":"the early part of the day","zh":"早上"},
      "my": {"ipa":"/maɪ/","en":"belonging to me","zh":"我的"},
      "new": {"ipa":"/nuː/","en":"not old","zh":"新的"},
      "next": {"ipa":"/nekst/","en":"coming after this one; beside (next door = the house beside)","zh":"下一個；隔壁的"},
      "night": {"ipa":"/naɪt/","en":"the dark time when we sleep","zh":"晚上"},
      "no": {"ipa":"/noʊ/","en":"not yes (oh no! = something is wrong)","zh":"不；（Oh no!）糟糕"},
      "nobody": {"ipa":"/ˈnoʊbɑːdi/","en":"no person","zh":"沒有人"},
      "not": {"ipa":"/nɑːt/","en":"the opposite of yes","zh":"不"},
      "now": {"ipa":"/naʊ/","en":"at this time","zh":"現在"},
      "oh": {"ipa":"/oʊ/","en":"a sound of surprise","zh":"喔"},
      "okay": {"ipa":"/ˌoʊˈkeɪ/","en":"all right; fine","zh":"沒關係、好的"},
      "on": {"ipa":"/ɑːn/","en":"during; in a place (on the way = while going)","zh":"在…途中、在…上"},
      "path": {"ipa":"/pæθ/","en":"a small road to walk on","zh":"小路"},
      "picked": {"ipa":"/pɪkt/","en":"lifted (past of pick up)","zh":"撿起、拿起"},
      "put": {"ipa":"/pʊt/","en":"placed something somewhere (past of put)","zh":"放"},
      "quickly": {"ipa":"/ˈkwɪkli/","en":"fast","zh":"快快地"},
      "right": {"ipa":"/raɪt/","en":"exactly","zh":"正好、就"},
      "said": {"ipa":"/sed/","en":"spoke (past of say)","zh":"說"},
      "same": {"ipa":"/seɪm/","en":"not different","zh":"一樣的"},
      "saw": {"ipa":"/sɔː/","en":"looked at (past of see)","zh":"看見了"},
      "shiny": {"ipa":"/ˈʃaɪni/","en":"bright and sparkling","zh":"閃亮的"},
      "sir": {"ipa":"/sɜːr/","en":"a polite word for a man","zh":"先生（禮貌稱呼）"},
      "sleep": {"ipa":"/sliːp/","en":"rest with your eyes closed","zh":"睡覺","k":1},
      "smiled": {"ipa":"/smaɪld/","en":"made a happy face (past of smile)","zh":"笑了"},
      "smiles": {"ipa":"/smaɪlz/","en":"makes a happy face","zh":"微笑","k":1},
      "something": {"ipa":"/ˈsʌmθɪŋ/","en":"a thing you do not know yet","zh":"某個東西"},
      "soon": {"ipa":"/suːn/","en":"in a short time","zh":"很快地"},
      "sorry": {"ipa":"/ˈsɑːri/","en":"feeling bad about something you did","zh":"對不起、抱歉的","k":1},
      "sun": {"ipa":"/sʌn/","en":"the bright star that gives us light","zh":"太陽"},
      "take": {"ipa":"/teɪk/","en":"get something and carry it away","zh":"拿走"},
      "talked": {"ipa":"/tɔːkt/","en":"said words (past of talk)","zh":"說話"},
      "talks": {"ipa":"/tɔːks/","en":"says words","zh":"說話","k":1},
      "tap": {"ipa":"/tæp/","en":"a light sound, like feet walking","zh":"噠（輕輕的腳步聲）"},
      "that": {"ipa":"/ðæt/","en":"the thing or person there","zh":"那個"},
      "the": {"ipa":"/ðə/","en":"that one","zh":"這個、那個"},
      "then": {"ipa":"/ðen/","en":"after that","zh":"然後"},
      "there": {"ipa":"/ðer/","en":"in that place","zh":"在那裡"},
      "they": {"ipa":"/ðeɪ/","en":"those people together","zh":"他們"},
      "thief": {"ipa":"/θiːf/","en":"a person who takes things that are not theirs","zh":"小偷","k":1},
      "this": {"ipa":"/ðɪs/","en":"the thing right here","zh":"這個"},
      "thought": {"ipa":"/θɔːt/","en":"had an idea in your mind (past of think)","zh":"心想、以為"},
      "to": {"ipa":"/tuː/","en":"toward; in order to","zh":"到、為了"},
      "took": {"ipa":"/tʊk/","en":"carried away (past of take)","zh":"拿走了"},
      "under": {"ipa":"/ˈʌndər/","en":"below","zh":"在…下面"},
      "up": {"ipa":"/ʌp/","en":"higher (pick up = lift)","zh":"向上"},
      "valley": {"ipa":"/ˈvæli/","en":"the low land between hills","zh":"山谷","k":1},
      "walked": {"ipa":"/wɔːkt/","en":"moved on feet (past of walk)","zh":"走了"},
      "walks": {"ipa":"/wɔːks/","en":"moves on foot","zh":"走路","k":1},
      "was": {"ipa":"/wʌz/","en":"past of is and am","zh":"是（過去式）"},
      "way": {"ipa":"/weɪ/","en":"the road you walk on","zh":"路"},
      "went": {"ipa":"/went/","en":"moved to a place (past of go)","zh":"去了；（went down）下沉"},
      "what": {"ipa":"/wʌt/","en":"which thing","zh":"什麼"},
      "where": {"ipa":"/wer/","en":"in what place","zh":"在哪裡"},
      "wood": {"ipa":"/wʊd/","en":"what trees are made of","zh":"木柴、木頭","k":1},
      "woodcutter": {"ipa":"/ˈwʊdkʌtər/","en":"a person who cuts wood","zh":"樵夫"},
      "wrong": {"ipa":"/rɔːŋ/","en":"not right","zh":"錯的","k":1},
      "you": {"ipa":"/juː/","en":"the person you talk to","zh":"你"}
    },
    quiz: [["Where did the woodcutter leave his axe?","樵夫把斧頭留在哪裡？",[["under the bed","床底下"],["in the valley","山谷裡"],["at the boy's house","小孩家裡"]],1],
      ["What did the woodcutter think about the boy?","樵夫覺得那個小孩怎麼樣？",[["He was like a thief.","他像小偷"],
      ["He was hungry.","他肚子餓"],
      ["He was lost.","他迷路了"]],0],
      ["What did the boy say?","小孩說了什麼？",[["Go away!","走開！"],
      ["I took your axe.","我拿了你的斧頭"],
      ["Good morning!","早安！"]],2],
      ["Who took the axe?","是誰拿走了斧頭？",[["the boy","小孩"],["nobody","沒有人"],["a real thief","真的小偷"]],1],
      ["What did the woodcutter say at the end?","最後樵夫說了什麼？",[["I am sorry.","對不起"],
      ["Good night.","晚安"],
      ["I am sleepy.","我想睡了"]],0]],
    plan: [["Day 1","大人唸、孩子聽。第 2 頁先停下來找一找：斧頭在哪裡？後面讓孩子帶著這個秘密聽故事。"],
      ["Day 2","按「Read the whole book」，孩子跟著唸重複句：He walks like a thief! / He smiles like a thief! / He talks like a thief!"],
      ["Day 3","孩子自己唸 Easy 版，不會的字點一下看字卡。玩「Where is my…?」：大人藏一樣玩具，孩子邊找邊問 Where is my ___?"],
      ["Day 4","角色扮演：孩子當樵夫、大人當鄰居小孩，再交換。同一句 Good morning! 用開心和懷疑的心情各演一次。複習單字卡。"],
      ["Day 5","做小測驗，再聊一聊：小孩有變嗎？為什麼樵夫看起來不一樣了？東西不見時，可以先做什麼？最後切到 Challenge 版，由大人唸。"]]
  });
})();
