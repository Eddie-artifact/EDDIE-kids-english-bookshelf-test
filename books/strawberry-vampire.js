/* 書本資料：The Strawberry Vampire（愛吃草莓的小吸血鬼，原創故事；文字與插圖為原創繪製） */
window.BOOKS = window.BOOKS || [];
(function () {
  window.BOOKS.push({
    id: 'strawberry-vampire',
    title: 'The Strawberry Vampire',
    titleZh: '愛吃草莓的小吸血鬼',
    meta: { age: ['5-8', '8+'], genre: ['classic'] },
    art: {
      /* 共用溫暖水粉繪本風漸層與柔光濾鏡（以 sv- 前綴避免與其他書本衝突） */
      svDefs: () => `<defs>
        <linearGradient id="sv-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#13203d"/>
          <stop offset="58%" stop-color="#21355d"/>
          <stop offset="100%" stop-color="#354f7a"/>
        </linearGradient>
        <radialGradient id="sv-moon-halo" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#fff4bd" stop-opacity="0.72"/>
          <stop offset="48%" stop-color="#ffd97d" stop-opacity="0.28"/>
          <stop offset="100%" stop-color="#ffd97d" stop-opacity="0"/>
        </radialGradient>
        <linearGradient id="sv-hill1" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#2b5542"/>
          <stop offset="100%" stop-color="#1b3a2e"/>
        </linearGradient>
        <linearGradient id="sv-hill2" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#3b6e4b"/>
          <stop offset="100%" stop-color="#224530"/>
        </linearGradient>
        <linearGradient id="sv-ground" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#4e6b43"/>
          <stop offset="100%" stop-color="#2c4430"/>
        </linearGradient>
        <linearGradient id="sv-beam" x1="0" y1="0" x2="1" y2="0.15">
          <stop offset="0%" stop-color="#fff6b8" stop-opacity="0.88"/>
          <stop offset="55%" stop-color="#ffd966" stop-opacity="0.38"/>
          <stop offset="100%" stop-color="#ffd966" stop-opacity="0"/>
        </linearGradient>
        <linearGradient id="sv-kitchen-wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#f3dfbe"/>
          <stop offset="100%" stop-color="#e4c298"/>
        </linearGradient>
        <radialGradient id="sv-lamp-glow" cx="50%" cy="20%" r="65%">
          <stop offset="0%" stop-color="#fff6c7" stop-opacity="0.65"/>
          <stop offset="100%" stop-color="#ffd473" stop-opacity="0"/>
        </radialGradient>
        <linearGradient id="sv-cape" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#382d52"/>
          <stop offset="100%" stop-color="#1c162b"/>
        </linearGradient>
        <linearGradient id="sv-berry" x1="0.2" y1="0" x2="0.8" y2="1">
          <stop offset="0%" stop-color="#f04652"/>
          <stop offset="65%" stop-color="#c91f32"/>
          <stop offset="100%" stop-color="#961425"/>
        </linearGradient>
      </defs>`,

      /* 溫暖水粉夜空花園背景（含滿月光暈、柔和筆觸點點、遠山與草地） */
      svNightBg: (mx = 330, my = 56, mr = 24, soil = 1) => `<g>
        <rect x="0" y="0" width="400" height="260" fill="url(#sv-sky)"/>
        <ellipse cx="95" cy="48" rx="75" ry="22" fill="#2c4470" opacity="0.45"/>
        <ellipse cx="265" cy="88" rx="95" ry="20" fill="#2b416b" opacity="0.38"/>
        <circle cx="34" cy="30" r="1.7" fill="#fff7d6" opacity="0.9"/>
        <circle cx="72" cy="58" r="1.3" fill="#ffeaa8" opacity="0.8"/>
        <circle cx="118" cy="24" r="2.0" fill="#fff7d6" opacity="0.9"/>
        <circle cx="164" cy="44" r="1.4" fill="#fff0c4" opacity="0.75"/>
        <circle cx="205" cy="22" r="1.8" fill="#fff7d6" opacity="0.85"/>
        <circle cx="248" cy="42" r="1.2" fill="#ffeaa8" opacity="0.75"/>
        <circle cx="282" cy="24" r="1.7" fill="#fff7d6" opacity="0.85"/>
        <circle cx="372" cy="34" r="1.9" fill="#fff7d6" opacity="0.9"/>
        <circle cx="384" cy="78" r="1.3" fill="#ffeaa8" opacity="0.8"/>
        <circle cx="22" cy="92" r="1.5" fill="#fff7d6" opacity="0.8"/>
        <circle cx="142" cy="82" r="1.3" fill="#fff0c4" opacity="0.7"/>
        <circle cx="228" cy="68" r="1.4" fill="#fff7d6" opacity="0.75"/>
        <path d="M52 38l2-5 2 5 5 2-5 2-2 5-2-5-5-2z" fill="#fff5cc" opacity="0.85"/>
        <path d="M254 24l1.6-4 1.6 4 4 1.6-4 1.6-1.6 4-1.6-4-4-1.6z" fill="#fff5cc" opacity="0.8"/>
        <path d="M362 96l1.5-3.8 1.5 3.8 3.8 1.5-3.8 1.5-1.5 3.8-1.5-3.8-3.8-1.5z" fill="#ffeaa8" opacity="0.8"/>
        <circle cx="${mx}" cy="${my}" r="${mr * 2.5}" fill="url(#sv-moon-halo)"/>
        <circle cx="${mx}" cy="${my}" r="${mr}" fill="#fff1bd"/>
        <circle cx="${mx - mr * 0.3}" cy="${my - mr * 0.25}" r="${mr * 0.16}" fill="#f0d990" opacity="0.65"/>
        <circle cx="${mx + mr * 0.35}" cy="${my + mr * 0.28}" r="${mr * 0.12}" fill="#f0d990" opacity="0.55"/>
        <circle cx="${mx - mr * 0.28}" cy="${my - mr * 0.04}" r="${Math.max(1.8, mr * 0.08)}" fill="#5c4b3b"/>
        <circle cx="${mx + mr * 0.24}" cy="${my - mr * 0.04}" r="${Math.max(1.8, mr * 0.08)}" fill="#5c4b3b"/>
        <path d="M${mx - mr * 0.2} ${my + mr * 0.18} Q${mx} ${my + mr * 0.38} ${mx + mr * 0.2} ${my + mr * 0.18}" stroke="#5c4b3b" stroke-width="1.8" stroke-linecap="round" fill="none"/>
        <path d="M0 176 Q85 136 185 162 T400 156 L400 260 L0 260 Z" fill="url(#sv-hill1)"/>
        <path d="M0 192 Q125 160 250 182 T400 174 L400 260 L0 260 Z" fill="url(#sv-hill2)"/>
        ${soil ? `<rect x="0" y="198" width="400" height="62" fill="url(#sv-ground)"/>
        <ellipse cx="200" cy="214" rx="185" ry="26" fill="#9c7548" opacity="0.28"/>
        <ellipse cx="62" cy="236" rx="34" ry="8" fill="#6b8a52" opacity="0.32"/>
        <ellipse cx="328" cy="242" rx="40" ry="8" fill="#6b8a52" opacity="0.3"/>` : `<rect x="0" y="198" width="400" height="62" fill="#234532"/>`}
      </g>`,

      /* 溫暖小木柵欄 */
      svFence: (x = 0, y = 176, w = 400) => {
        let s = `<g transform="translate(${x} ${y})"><rect x="0" y="10" width="${w}" height="5" rx="2" fill="#6e472c"/><rect x="0" y="22" width="${w}" height="5" rx="2" fill="#613e25"/>`;
        for (let i = 6; i < w - 8; i += 20) {
          s += `<path d="M${i} 34 L${i} 8 Q${i + 6} 1 ${i + 12} 8 L${i + 12} 34 Z" fill="${i % 40 === 6 ? '#996843' : '#855836'}" stroke="#5c3b23" stroke-width="0.9"/>`;
          s += `<path d="M${i + 3} 11 L${i + 3} 30" stroke="#b5835a" stroke-width="1.2" opacity="0.45"/>`;
        }
        return s + '</g>';
      },

      /* 紫城堡（高塔、暖黃窗光、小紅旗） */
      svCastle: (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">
        <ellipse cx="0" cy="48" rx="74" ry="18" fill="#244031"/>
        <rect x="-46" y="-26" width="92" height="72" rx="4" fill="#4f3d6b" stroke="#312445" stroke-width="1.5"/>
        <rect x="-62" y="-44" width="28" height="90" rx="3" fill="#5e497d" stroke="#312445" stroke-width="1.5"/>
        <rect x="34" y="-44" width="28" height="90" rx="3" fill="#5e497d" stroke="#312445" stroke-width="1.5"/>
        <rect x="-18" y="-66" width="36" height="44" rx="3" fill="#574375" stroke="#312445" stroke-width="1.5"/>
        <polygon points="-68,-44 -48,-76 -28,-44" fill="#37294f"/>
        <polygon points="28,-44 48,-76 68,-44" fill="#37294f"/>
        <polygon points="-24,-66 0,-102 24,-66" fill="#2e2144"/>
        <line x1="0" y1="-102" x2="0" y2="-118" stroke="#f0d990" stroke-width="2"/>
        <path d="M0 -118 L18 -113 L0 -106 Z" fill="#d9414e"/>
        <path d="M-16 46 L-16 20 Q0 4 16 20 L16 46 Z" fill="#704930" stroke="#3a2518" stroke-width="1.5"/>
        <circle cx="8" cy="34" r="2.2" fill="#f7cf60"/>
        <rect x="-53" y="-28" width="10" height="16" rx="5" fill="#ffd966"/>
        <rect x="43" y="-28" width="10" height="16" rx="5" fill="#ffd966"/>
        <rect x="-7" y="-50" width="14" height="18" rx="7" fill="#ffe282"/>
        <rect x="-31" y="-8" width="12" height="16" rx="6" fill="#ffd966" opacity="0.9"/>
        <rect x="19" y="-8" width="12" height="16" rx="6" fill="#ffd966" opacity="0.9"/>
        <rect x="-53" y="4" width="10" height="14" rx="5" fill="#ffc94d" opacity="0.85"/>
        <rect x="43" y="4" width="10" height="14" rx="5" fill="#ffc94d" opacity="0.85"/>
      </g>`,

      /* 草莓叢（綠葉、小白花與紅彤彤草莓） */
      svBush: (x, y, s = 1, berries = 1) => `<g transform="translate(${x} ${y}) scale(${s})">
        <ellipse cx="0" cy="6" rx="34" ry="12" fill="#183024" opacity="0.4"/>
        <circle cx="-18" cy="-4" r="14" fill="#2d6640"/>
        <circle cx="18" cy="-3" r="13" fill="#295c39"/>
        <circle cx="0" cy="-12" r="16" fill="#3b7d4c"/>
        <circle cx="-8" cy="-14" r="8" fill="#529c5e" opacity="0.75"/>
        <circle cx="10" cy="-10" r="7" fill="#529c5e" opacity="0.65"/>
        ${berries ? `<g>
          <path d="M-12 -1 Q-16 10 -12 13 Q-8 10 -12 -1" fill="#e63946"/>
          <ellipse cx="-12" cy="4" rx="5" ry="6.2" fill="#e63946"/>
          <path d="M-16 -2 L-12 2 L-8 -2 Z" fill="#52b768"/>
          <circle cx="-13.5" cy="4" r="0.8" fill="#ffe082"/><circle cx="-10.5" cy="6" r="0.8" fill="#ffe082"/>
          <ellipse cx="14" cy="5" rx="4.8" ry="5.8" fill="#dc2f3f"/>
          <path d="M10 -1 L14 2.5 L18 -1 Z" fill="#52b768"/>
          <circle cx="12.5" cy="5" r="0.8" fill="#ffe082"/><circle cx="15.2" cy="7" r="0.8" fill="#ffe082"/>
          <circle cx="2" cy="-6" r="3.4" fill="#fffdf5"/><circle cx="2" cy="-6" r="1.4" fill="#f7c948"/>
          <circle cx="-22" cy="-8" r="2.9" fill="#fffdf5"/><circle cx="-22" cy="-8" r="1.2" fill="#f7c948"/>
        </g>` : ''}
      </g>`,

      /* 大紅草莓道具（金黃籽、葉托、高光） */
      svBerry: (x, y, s = 1, rot = 0) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})">
        <path d="M0 -14 C-16 -14 -20 4 -9 16 C-4 22 4 22 9 16 C20 4 16 -14 0 -14 Z" fill="url(#sv-berry)" stroke="#7d1220" stroke-width="1.2"/>
        <ellipse cx="-6" cy="-4" rx="3.4" ry="6.2" transform="rotate(-18 -6 -4)" fill="#ff8f8a" opacity="0.55"/>
        <circle cx="-7" cy="2" r="1.2" fill="#ffe082"/><circle cx="0" cy="-2" r="1.2" fill="#ffe082"/><circle cx="7" cy="2" r="1.2" fill="#ffe082"/>
        <circle cx="-5" cy="9" r="1.2" fill="#ffe082"/><circle cx="4" cy="10" r="1.2" fill="#ffe082"/><circle cx="0" cy="15" r="1.1" fill="#ffe082"/>
        <path d="M-14 -12 Q-6 -7 0 -13 Q6 -7 14 -12 Q8 -19 0 -15 Q-8 -19 -14 -12 Z" fill="#469650" stroke="#285c30" stroke-width="1"/>
        <path d="M0 -15 Q-1 -23 4 -24" stroke="#2f6e37" stroke-width="2.4" stroke-linecap="round" fill="none"/>
      </g>`,

      /* 溫暖小南瓜 */
      svPumpkin: (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">
        <ellipse cx="0" cy="14" rx="22" ry="6" fill="#183024" opacity="0.4"/>
        <path d="M0 -10 Q-2 -22 7 -22" stroke="#4f6b2f" stroke-width="3.6" stroke-linecap="round" fill="none"/>
        <ellipse cx="-10" cy="0" rx="11" ry="14" fill="#d96b20"/>
        <ellipse cx="10" cy="0" rx="11" ry="14" fill="#d96b20"/>
        <ellipse cx="-5" cy="0" rx="10" ry="14.5" fill="#eb812d"/>
        <ellipse cx="5" cy="0" rx="10" ry="14.5" fill="#eb812d"/>
        <ellipse cx="0" cy="0" rx="8" ry="15" fill="#f59a3d"/>
        <ellipse cx="-3" cy="-5" rx="3" ry="6" fill="#ffbe73" opacity="0.45"/>
      </g>`,

      /* 可愛小蝙蝠 */
      svBat: (x, y, s = 1, rot = 0) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})">
        <path d="M-8 0 Q-22 -14 -34 -4 Q-26 2 -23 10 Q-16 3 -8 8 Z" fill="#524663" stroke="#2f273b" stroke-width="1"/>
        <path d="M8 0 Q22 -14 34 -4 Q26 2 23 10 Q16 3 8 8 Z" fill="#524663" stroke="#2f273b" stroke-width="1"/>
        <ellipse cx="0" cy="2" rx="11" ry="10" fill="#635678"/>
        <polygon points="-8,-4 -5,-14 -1,-6" fill="#635678"/>
        <polygon points="8,-4 5,-14 1,-6" fill="#635678"/>
        <circle cx="-4" cy="0" r="2.6" fill="#fff"/>
        <circle cx="4" cy="0" r="2.6" fill="#fff"/>
        <circle cx="-3.5" cy="0" r="1.4" fill="#231c2e"/>
        <circle cx="3.5" cy="0" r="1.4" fill="#231c2e"/>
        <path d="M-3 5 Q0 8 3 5" stroke="#231c2e" stroke-width="1.3" stroke-linecap="round" fill="none"/>
      </g>`,

      /* 調皮烏鴉 */
      svCrow: (x, y, s = 1, f = 1) => `<g transform="translate(${x} ${y}) scale(${s * f} ${s})">
        <path d="M-24 2 L-38 -8 L-34 8 Z" fill="#252933"/>
        <path d="M-6 -6 Q-20 -26 -30 -12 Q-16 -6 -6 0 Z" fill="#323847"/>
        <ellipse cx="0" cy="0" rx="20" ry="13" fill="#252933"/>
        <circle cx="17" cy="-9" r="10" fill="#252933"/>
        <polygon points="26,-11 38,-6 25,-3" fill="#e8a33a"/>
        <circle cx="20" cy="-11" r="2.8" fill="#fff"/>
        <circle cx="21" cy="-11" r="1.4" fill="#111"/>
      </g>`,

      /* 會讓人打噴嚏的小雛菊 */
      svFlower: (x, y, s = 1, pollen = 0) => `<g transform="translate(${x} ${y}) scale(${s})">
        <path d="M0 16 Q-4 0 0 -18" stroke="#4c9653" stroke-width="3.2" fill="none"/>
        <ellipse cx="-8" cy="4" rx="7" ry="3.2" transform="rotate(-25 -8 4)" fill="#56a65d"/>
        <g transform="translate(0 -20)">
          <circle cx="0" cy="-10" r="6" fill="#fffcf0"/><circle cx="9" cy="-4" r="6" fill="#fffcf0"/>
          <circle cx="6" cy="8" r="6" fill="#fffcf0"/><circle cx="-6" cy="8" r="6" fill="#fffcf0"/>
          <circle cx="-9" cy="-4" r="6" fill="#fffcf0"/>
          <circle cx="0" cy="0" r="6.5" fill="#f7c948"/>
          ${pollen ? `<circle cx="-18" cy="-14" r="2.2" fill="#ffe680" opacity="0.9"/>
          <circle cx="-26" cy="-6" r="1.8" fill="#ffe680" opacity="0.8"/>
          <circle cx="-14" cy="-24" r="1.6" fill="#fff2ad" opacity="0.85"/>
          <circle cx="18" cy="-12" r="2" fill="#ffe680" opacity="0.85"/>` : ''}
        </g>
      </g>`,

      /* 小吸血鬼維尼 Vinnie：mood 0=開心、1=驚訝裝兇、2=打噴嚏沾草莓汁、3=害羞微笑 */
      svVinnie: (x, y, s = 1, f = 1, mood = 0, holdBerry = 0, shake = 0, shadow = 1) => `<g transform="translate(${x} ${y}) scale(${s * f} ${s})">
        ${shadow ? '<ellipse cx="0" cy="24" rx="22" ry="6" fill="#142921" opacity="0.38"/>' : ''}
        <!-- 披風後襬 -->
        <path d="M-22 -30 C-36 -8 -36 16 -28 22 L28 22 C36 16 36 -8 22 -30 Z" fill="url(#sv-cape)" stroke="#140f1f" stroke-width="1.2"/>
        <path d="M-18 -26 C-28 -8 -26 12 -20 18 L20 18 C26 12 28 -8 18 -26 Z" fill="#9c2739"/>
        <!-- 條紋襪與鞋子 -->
        <rect x="-11" y="6" width="8" height="16" rx="2" fill="#ebe7f0"/>
        <rect x="3" y="6" width="8" height="16" rx="2" fill="#ebe7f0"/>
        <line x1="-11" y1="10" x2="-3" y2="10" stroke="#362c47" stroke-width="2.4"/>
        <line x1="-11" y1="16" x2="-3" y2="16" stroke="#362c47" stroke-width="2.4"/>
        <line x1="3" y1="10" x2="11" y2="10" stroke="#362c47" stroke-width="2.4"/>
        <line x1="3" y1="16" x2="11" y2="16" stroke="#362c47" stroke-width="2.4"/>
        <ellipse cx="-8" cy="22" rx="7" ry="4" fill="#252033"/>
        <ellipse cx="8" cy="22" rx="7" ry="4" fill="#252033"/>
        <!-- 身體 -->
        <rect x="-14" y="-22" width="28" height="29" rx="9" fill="#3a334d"/>
        <circle cx="0" cy="-19" r="3.6" fill="#d63a4f"/>
        <!-- 手臂 -->
        ${mood === 1 ? `<path d="M-14 -16 Q-28 -26 -24 -36" stroke="#3a334d" stroke-width="7" stroke-linecap="round" fill="none"/>
        <circle cx="-24" cy="-37" r="4.5" fill="#fae4d3"/>
        <path d="M14 -16 Q28 -26 24 -36" stroke="#3a334d" stroke-width="7" stroke-linecap="round" fill="none"/>
        <circle cx="24" cy="-37" r="4.5" fill="#fae4d3"/>` : mood === 3 ? `<path d="M-14 -16 Q-26 -2 -18 4" stroke="#3a334d" stroke-width="6.5" stroke-linecap="round" fill="none"/>
        <circle cx="-18" cy="4" r="4.2" fill="#fae4d3"/>
        <path d="M14 -18 Q28 -36 18 -58" stroke="#3a334d" stroke-width="6.5" stroke-linecap="round" fill="none"/>
        <circle cx="17" cy="-58" r="4.2" fill="#fae4d3"/>` : `<path d="M-14 -16 Q-24 -6 -16 2" stroke="#3a334d" stroke-width="6.5" stroke-linecap="round" fill="none"/>
        <path d="M14 -16 Q24 -6 16 2" stroke="#3a334d" stroke-width="6.5" stroke-linecap="round" fill="none"/>
        <circle cx="-15" cy="2" r="4.2" fill="#fae4d3"/>
        <circle cx="15" cy="2" r="4.2" fill="#fae4d3"/>`}
        <!-- 高領子 -->
        <polygon points="-24,-34 -12,-20 -26,-16" fill="#2d2440"/>
        <polygon points="24,-34 12,-20 26,-16" fill="#2d2440"/>
        <!-- 尖尖小耳朵 -->
        <polygon points="-20,-48 -32,-56 -22,-36" fill="#fae4d3"/>
        <polygon points="20,-48 32,-56 22,-36" fill="#fae4d3"/>
        <!-- 臉 -->
        <circle cx="0" cy="-46" r="24" fill="#fae4d3" stroke="#e0c3ae" stroke-width="1"/>
        <!-- 俏皮亂翹黑髮 -->
        <path d="M-24 -48 C-26 -72 -8 -78 2 -74 C14 -78 27 -68 24 -46 C18 -56 10 -60 0 -55 C-9 -62 -17 -56 -24 -48 Z" fill="#262230"/>
        <path d="M-10 -73 L-14 -82 L-3 -74 L2 -83 L7 -74 L16 -79 L12 -70" fill="#262230"/>
        <!-- 腮紅 -->
        <ellipse cx="-13" cy="-39" rx="4.6" ry="2.8" fill="#f29b9b" opacity="0.65"/>
        <ellipse cx="13" cy="-39" rx="4.6" ry="2.8" fill="#f29b9b" opacity="0.65"/>
        <!-- 眼睛與表情 -->
        ${mood === 2 ? `<path d="M-13 -48 L-6 -45 L-13 -42" stroke="#231d2b" stroke-width="2.4" stroke-linecap="round" fill="none"/>
        <path d="M13 -48 L6 -45 L13 -42" stroke="#231d2b" stroke-width="2.4" stroke-linecap="round" fill="none"/>
        <ellipse cx="0" cy="-35" rx="6" ry="5" fill="#9c2739"/>
        <polygon points="-4,-38 -2.5,-34 -1,-38" fill="#fff"/>
        <polygon points="1,-38 2.5,-34 4,-38" fill="#fff"/>
        <path d="M-4 -29 Q-2 -22 0 -28 Q2 -20 4 -29" fill="#e63946"/>` : `<circle cx="-9" cy="-46" r="${mood === 1 ? 4.8 : 4.2}" fill="#231d2b"/>
        <circle cx="9" cy="-46" r="${mood === 1 ? 4.8 : 4.2}" fill="#231d2b"/>
        <circle cx="-10.5" cy="-47.5" r="1.6" fill="#fff"/>
        <circle cx="7.5" cy="-47.5" r="1.6" fill="#fff"/>
        ${mood === 1 ? `<line x1="-15" y1="-55" x2="-5" y2="-52" stroke="#231d2b" stroke-width="2.2" stroke-linecap="round"/>
        <line x1="15" y1="-55" x2="5" y2="-52" stroke="#231d2b" stroke-width="2.2" stroke-linecap="round"/>
        <ellipse cx="0" cy="-35" rx="7" ry="5.2" fill="#8f2235"/>
        <polygon points="-4.5,-39 -2.5,-33 -0.5,-39" fill="#fff"/>
        <polygon points="0.5,-39 2.5,-33 4.5,-39" fill="#fff"/>` : `<path d="M-7 -37 Q0 -30 7 -37" stroke="#61333b" stroke-width="2.2" stroke-linecap="round" fill="none"/>
        <polygon points="-4.5,-36 -2.5,-31 -0.8,-35.5" fill="#fff"/>
        <polygon points="0.8,-35.5 2.5,-31 4.5,-36" fill="#fff"/>`}`}
        ${holdBerry ? `<g transform="translate(0 -6) scale(0.75)">
          <path d="M0 -14 C-16 -14 -20 4 -9 16 C-4 22 4 22 9 16 C20 4 16 -14 0 -14 Z" fill="url(#sv-berry)"/>
          <circle cx="-6" cy="2" r="1.2" fill="#ffe082"/><circle cx="6" cy="2" r="1.2" fill="#ffe082"/><circle cx="0" cy="10" r="1.2" fill="#ffe082"/>
          <path d="M-13 -12 Q-5 -7 0 -13 Q5 -7 13 -12 Q7 -18 0 -14 Q-7 -18 -13 -12 Z" fill="#469650"/>
        </g>` : ''}
        ${mood === 0 && holdBerry ? `<circle cx="3" cy="-29" r="2.2" fill="#e63946"/><circle cx="4.5" cy="-25" r="1.3" fill="#e63946"/>` : ''}
        ${shake ? `<g transform="translate(22 -14)">
          <polygon points="-10,16 10,16 14,-8 -14,-8" fill="#f7a8b8" stroke="#fff" stroke-width="1.6"/>
          <ellipse cx="0" cy="-8" rx="14" ry="4" fill="#ffe3e9"/>
          <line x1="2" y1="-8" x2="8" y2="-28" stroke="#e63946" stroke-width="3.2" stroke-linecap="round"/>
          <circle cx="-7" cy="-11" r="4" fill="#e63946"/>
        </g>` : ''}
      </g>`,

      /* 勇敢的 8 歲瑪雅 Maya（睡衣、紅雨靴、黃色手電筒＋溫暖金光） */
      svMaya: (x, y, s = 1, f = 1, beam = 0, shake = 0, wave = 0) => `<g transform="translate(${x} ${y}) scale(${s * f} ${s})">
        <ellipse cx="0" cy="24" rx="20" ry="6" fill="#142921" opacity="0.38"/>
        <!-- 紅雨靴與腿 -->
        <rect x="-11" y="2" width="9" height="16" rx="2" fill="#f5efe6"/>
        <rect x="2" y="2" width="9" height="16" rx="2" fill="#f5efe6"/>
        <path d="M-12 8 L-2 8 L-2 22 Q-2 24 -12 24 Q-16 24 -15 20 L-12 18 Z" fill="#d93832" stroke="#9e201b" stroke-width="0.9"/>
        <path d="M1 8 L11 8 L11 18 L15 20 Q16 24 11 24 L1 24 Z" fill="#d93832" stroke="#9e201b" stroke-width="0.9"/>
        <!-- 草莓點點睡衣 -->
        <rect x="-14" y="-26" width="28" height="32" rx="8" fill="#f5efe6" stroke="#ded3c5" stroke-width="1"/>
        <circle cx="-6" cy="-15" r="2.2" fill="#f28d7e"/>
        <circle cx="6" cy="-10" r="2.2" fill="#f28d7e"/>
        <circle cx="-4" cy="-3" r="2.1" fill="#f28d7e"/>
        <circle cx="5" cy="-20" r="2" fill="#f28d7e"/>
        <!-- 後髮 -->
        <path d="M-24 -52 C-28 -30 -24 -22 -14 -24 L14 -24 C24 -22 28 -30 24 -52 Z" fill="#6b442d"/>
        <!-- 臉 -->
        <circle cx="0" cy="-48" r="22" fill="#fbe0cc" stroke="#e0bda5" stroke-width="1"/>
        <!-- 瀏海 -->
        <path d="M-23 -48 C-25 -72 0 -76 14 -72 C24 -68 25 -55 23 -46 C14 -58 4 -60 -6 -54 C-14 -58 -19 -54 -23 -48 Z" fill="#7a4e34"/>
        <!-- 腮紅與五官 -->
        <ellipse cx="-12" cy="-41" rx="4.2" ry="2.5" fill="#f29b9b" opacity="0.6"/>
        <ellipse cx="12" cy="-41" rx="4.2" ry="2.5" fill="#f29b9b" opacity="0.6"/>
        <circle cx="-8" cy="-47" r="3.6" fill="#2e231c"/>
        <circle cx="8" cy="-47" r="3.6" fill="#2e231c"/>
        <circle cx="-9" cy="-48.2" r="1.3" fill="#fff"/>
        <circle cx="7" cy="-48.2" r="1.3" fill="#fff"/>
        <path d="M-6 -38 Q0 -32 6 -38" stroke="#6b3d35" stroke-width="2" stroke-linecap="round" fill="none"/>
        <!-- 手臂與黃色手電筒 -->
        ${beam ? `<polygon points="34,-12 195,-68 195,48 34,-2" fill="url(#sv-beam)"/>
        <path d="M12 -18 Q20 -12 24 -8" stroke="#f5efe6" stroke-width="7" stroke-linecap="round" fill="none"/>
        <circle cx="24" cy="-8" r="4.2" fill="#fbe0cc"/>
        <rect x="20" y="-12" width="16" height="9" rx="2" fill="#f0b929" stroke="#9e7410" stroke-width="1"/>
        <ellipse cx="36" cy="-7.5" rx="2.5" ry="5.5" fill="#fff8c4"/>` : shake ? `<g transform="translate(22 -14)">
          <polygon points="-10,16 10,16 14,-8 -14,-8" fill="#f7a8b8" stroke="#fff" stroke-width="1.6"/>
          <ellipse cx="0" cy="-8" rx="14" ry="4" fill="#ffe3e9"/>
          <line x1="2" y1="-8" x2="8" y2="-28" stroke="#e63946" stroke-width="3.2" stroke-linecap="round"/>
          <circle cx="-7" cy="-11" r="4" fill="#e63946"/>
        </g>` : wave ? `<path d="M12 -18 Q28 -36 22 -52" stroke="#f5efe6" stroke-width="7" stroke-linecap="round" fill="none"/>
        <circle cx="22" cy="-54" r="4.4" fill="#fbe0cc"/>` : `<path d="M12 -18 Q22 -8 18 2" stroke="#f5efe6" stroke-width="7" stroke-linecap="round" fill="none"/>
        <circle cx="18" cy="3" r="4.2" fill="#fbe0cc"/>`}
      </g>`,

      /* 溫暖廚房室內背景（Page 9） */
      svKitchenBg: () => `<g>
        <rect x="0" y="0" width="400" height="260" fill="url(#sv-kitchen-wall)"/>
        <rect x="0" y="198" width="400" height="62" fill="#b07d52"/>
        <line x1="0" y1="224" x2="400" y2="224" stroke="#8f613b" stroke-width="1.2"/>
        <line x1="0" y1="244" x2="400" y2="244" stroke="#8f613b" stroke-width="1.2"/>
        <!-- 夜空窗戶 -->
        <rect x="148" y="34" width="104" height="82" rx="6" fill="#1d3057" stroke="#8f613b" stroke-width="5"/>
        <circle cx="222" cy="60" r="13" fill="#fff1bd"/>
        <circle cx="176" cy="54" r="1.8" fill="#fff7d6"/>
        <circle cx="195" cy="84" r="1.5" fill="#fff7d6"/>
        <line x1="200" y1="34" x2="200" y2="116" stroke="#8f613b" stroke-width="3.5"/>
        <line x1="148" y1="75" x2="252" y2="75" stroke="#8f613b" stroke-width="3.5"/>
        <!-- 暖色吊燈 -->
        <ellipse cx="200" cy="40" rx="145" ry="90" fill="url(#sv-lamp-glow)"/>
        <line x1="200" y1="0" x2="200" y2="22" stroke="#5c4028" stroke-width="2.5"/>
        <path d="M180 34 Q200 14 220 34 Z" fill="#e6a145" stroke="#8a5a19" stroke-width="1.2"/>
        <!-- 廚房桌面與果汁機 -->
        <rect x="28" y="168" width="344" height="12" rx="3" fill="#9c683d"/>
        <rect x="44" y="180" width="312" height="22" fill="#7d502d"/>
        <g transform="translate(200 148)">
          <rect x="-15" y="12" width="30" height="12" rx="3" fill="#596573"/>
          <polygon points="-14,-18 14,-18 11,12 -11,12" fill="#f7a8b8" stroke="#d9d9d9" stroke-width="2"/>
          <rect x="-16" y="-22" width="32" height="5" rx="2" fill="#c94b5e"/>
          <circle cx="0" cy="18" r="2.8" fill="#ffe082"/>
        </g>
      </g>`
    },

    pics: {
      vampire: '🧛',
      castle: '🏰',
      moon: '🌙',
      bat: '🦇',
      strawberry: '🍓',
      cape: '🦸',
      garden: '🌷',
      pumpkin: '🎃',
      flashlight: '🔦',
      sneeze: '🤧',
      milk: '🥛',
      friend: '🤝',
      berry: '🍓',
      berries: '🍓',
      crow: '🐦‍⬛',
      crows: '🐦‍⬛',
      flower: '🌼',
      kitchen: '🏠',
      milkshakes: '🥤',
      soup: '🥣',
      bugs: '🐞',
      juice: '🧃',
      fangs: '🦷',
      hill: '⛰️',
      night: '🌃',
      bushes: '🌿',
      thunder: '⚡'
    },

    tags: ['10 pages', 'Easy / Challenge'],

    cover: A => A.scene(
      A.svDefs(),
      A.svNightBg(318, 56, 26, 1),
      A.svFence(0, 174, 400),
      A.svBush(42, 206, 0.95, 1),
      A.svBush(182, 212, 0.85, 1),
      A.svPumpkin(344, 198, 1.05),
      A.svBat(214, 94, 0.85, -8),
      A.svMaya(96, 196, 0.98, 1, 1, 0, 0),
      A.svVinnie(274, 198, 0.98, -1, 0, 1, 0),
      A.svBerry(130, 224, 0.45, -18),
      A.svBerry(218, 228, 0.42, 16)
    ),

    cast: {
      v: { en: 'Vinnie', zh: '維尼', color: 'light-dark(#6d28a8,#d8b4fe)' },
      m: { en: 'Maya', zh: '瑪雅', color: 'light-dark(#c2410c,#fdba74)' }
    },

    pages: [
      {
        art: A => A.scene(
          A.svDefs(),
          A.svNightBg(322, 56, 25, 0),
          A.svCastle(215, 138, 1.08),
          A.svBush(58, 218, 1.0, 0),
          A.svBush(342, 218, 1.0, 0),
          A.svVinnie(118, 202, 0.95, 1, 0, 0, 0),
          A.svBat(142, 92, 0.65, 10),
          A.bubble(18, 52, 'Good evening!')
        ),
        e: [['n', 'Vinnie lives in a tall purple castle.'], ['v', 'Good evening, moon!']],
        c: [['n', 'High on a quiet hill, a funny little vampire named Vinnie woke up inside his cozy purple castle.'], ['v', 'What a lovely night!']],
        z: "安靜的高高山丘上，一個好笑的小吸血鬼維尼，在他舒服的紫色城堡裡醒來了。「多美的夜晚呀！」", ze: "維尼住在一座高高的紫色城堡裡。「晚安，月亮！」"
      },
      {
        art: A => A.scene(
          A.svDefs(),
          A.svNightBg(338, 54, 22, 1),
          A.svFence(0, 178, 400),
          A.svBush(64, 216, 0.95, 0),
          A.svBush(340, 214, 0.95, 0),
          '<path d="M96 72 L84 96 L98 96 L88 122" stroke="#ffe066" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" fill="none"/>',
          A.svBat(200, 118, 0.95, 8),
          A.svVinnie(214, 202, 1.02, -1, 1, 0, 0),
          A.bubble(220, 48, 'Bat tickles!')
        ),
        e: [['n', 'Vinnie does not like scary bugs.'], ['v', 'Eek! That bat tickles!']],
        c: [['n', 'Most vampires tried to look spooky, but Vinnie disliked dark shadows, noisy thunder, and silly bugs.'], ['v', 'Even a friendly bat tickles my nose!']],
        z: "大部分的吸血鬼都想裝得很嚇人，可是維尼不喜歡黑漆漆的影子、轟隆隆的打雷，也不喜歡傻呼呼的蟲子。「連友善的蝙蝠都會搔癢我的鼻子！」", ze: "維尼不喜歡可怕的蟲子。「咿！那隻蝙蝠弄得我好癢！」"
      },
      {
        art: A => A.scene(
          A.svDefs(),
          A.svNightBg(78, 50, 20, 1),
          A.svFence(0, 178, 400),
          A.svBush(76, 218, 0.95, 1),
          A.svBush(216, 214, 1.0, 1),
          A.svBush(336, 216, 1.0, 1),
          '<ellipse cx="272" cy="108" rx="74" ry="52" fill="#fffaf0" opacity="0.94" stroke="#ffd166" stroke-width="3"/>',
          '<circle cx="192" cy="146" r="10" fill="#fffaf0" opacity="0.9"/>',
          '<circle cx="170" cy="158" r="6" fill="#fffaf0" opacity="0.9"/>',
          A.svBerry(272, 108, 1.65, -8),
          A.svVinnie(118, 202, 1.0, 1, 0, 1, 0),
          A.bubble(162, 180, 'Yum!')
        ),
        e: [['n', 'He loves a sweet red strawberry!'], ['v', 'Crunch! Slurp! Yum!']],
        c: [['n', 'Every night, Vinnie dreamed of one bright red strawberry growing down in the sunny garden.'], ['v', 'Sweet berries taste much better!']],
        z: "每天晚上，維尼都夢見一顆紅通通的草莓，長在山下陽光普照的花園裡。「甜甜的草莓好吃多了！」", ze: "他最愛甜甜的紅草莓！「喀滋！吸溜！好吃！」"
      },
      {
        art: A => A.scene(
          A.svDefs(),
          A.svNightBg(334, 52, 22, 1),
          A.svCastle(58, 146, 0.56),
          A.svFence(0, 178, 400),
          A.svBush(182, 216, 0.9, 1),
          A.svBush(278, 218, 0.9, 1),
          A.svPumpkin(342, 200, 1.08),
          A.speed(112, 114, -1),
          '<g transform="rotate(16 196 112)">' + A.svVinnie(196, 112, 0.85, 1, 1, 0, 0, 0) + '</g>',
          A.bubble(220, 52, 'Oops!')
        ),
        e: [['n', 'Whoosh! He flies to the garden.'], ['v', 'Oops! My cape!']],
        c: [['n', 'Swirling his long black cape, Vinnie zoomed into the garden patch and tripped right over a pumpkin.'], ['v', 'Whoa! Hold on, cape!']],
        z: "維尼甩起長長的黑斗篷，咻地飛進花園，結果被一顆大南瓜絆倒了。「哇！斗篷，抓緊呀！」", ze: "呼——！他飛到花園裡。「哎呀！我的斗篷！」"
      },
      {
        art: A => A.scene(
          A.svDefs(),
          A.svNightBg(322, 54, 24, 1),
          A.svFence(0, 178, 400),
          '<polygon points="248,186 270,152 288,190" fill="#2d2440"/>',
          A.svPumpkin(316, 200, 1.08),
          A.svBush(262, 208, 1.15, 1),
          A.svBush(192, 218, 0.85, 1),
          A.svMaya(96, 198, 1.0, 1, 1, 0, 0),
          A.bubble(142, 58, 'Who is there?')
        ),
        e: [['n', 'Maya looks beside the orange pumpkin.'], ['m', 'Who eats my berries?']],
        c: [['n', 'Inside her cozy room, Maya heard crunching by the pumpkin and grabbed her bright flashlight.'], ['m', 'Who is sneaking outside?']],
        z: "瑪雅在舒服的房間裡，聽到南瓜旁邊傳來喀滋喀滋的聲音。她拿起亮亮的手電筒。「是誰偷偷摸摸在外面？」", ze: "瑪雅往橘色的南瓜旁邊看。「是誰在吃我的草莓？」"
      },
      {
        art: A => A.scene(
          A.svDefs(),
          A.svNightBg(318, 56, 25, 1),
          A.svFence(0, 176, 400),
          A.svBush(52, 212, 0.9, 1),
          A.svBush(196, 216, 0.9, 1),
          A.svPumpkin(346, 200, 1.0),
          A.svMaya(96, 198, 1.0, 1, 1, 0, 0),
          A.svVinnie(284, 200, 1.0, -1, 1, 0, 0),
          A.bubble(215, 58, 'Bleh!')
        ),
        e: [['n', 'Click! A yellow flashlight shines.'], ['v', 'Bleh! I am a vampire!']],
        c: [['n', 'Maya clicked her bright flashlight toward the bushes. Surprised, Vinnie puffed his chest and tried to look fierce.'], ['v', 'Beware of my tiny fangs!']],
        z: "瑪雅喀嚓一聲，把亮亮的手電筒照向草叢。維尼嚇了一跳，挺起胸膛裝兇：「小心我的小尖牙！」", ze: "喀嚓！黃色的手電筒亮了。「咧——！我是吸血鬼！」"
      },
      {
        art: A => A.scene(
          A.svDefs(),
          A.svNightBg(322, 54, 23, 1),
          A.svFence(0, 176, 400),
          A.svBush(64, 216, 0.9, 1),
          A.svBush(196, 218, 0.85, 1),
          A.svFlower(342, 194, 1.15, 1),
          A.svBerry(198, 134, 0.65, 24),
          A.svMaya(98, 198, 1.0, 1, 0, 0, 0),
          A.svVinnie(256, 200, 1.02, -1, 2, 0, 0),
          A.bubble(184, 54, 'Achoo!')
        ),
        e: [['n', 'Achoo! A ticklish sneeze pops out.'], ['m', 'Haha! Red juice!']],
        c: [['n', 'Before Maya could gasp, a ticklish flower made Vinnie sneeze loudly, covering his silly chin with red juice.'], ['m', 'Wait, is that berry jam?']],
        z: "瑪雅還沒來得及嚇一跳，一朵癢癢的花就讓維尼打了個大噴嚏，紅紅的汁沾滿他滑稽的下巴。「等等，那是草莓果醬嗎？」", ze: "哈啾！一個癢癢的噴嚏跑出來了。「哈哈！紅紅的果汁！」"
      },
      {
        art: A => A.scene(
          A.svDefs(),
          A.svNightBg(200, 56, 24, 1),
          A.svFence(0, 178, 400),
          A.svBush(58, 214, 0.95, 1),
          A.svBush(344, 214, 0.95, 1),
          A.svBat(282, 82, 0.72, -10),
          A.svMaya(124, 198, 1.0, 1, 0, 0, 1),
          A.svVinnie(272, 200, 1.0, -1, 3, 0, 0),
          A.svBerry(194, 186, 0.65, -10),
          A.svBerry(212, 192, 0.58, 16),
          A.bubble(110, 54, 'Share!')
        ),
        e: [['v', 'Sorry! I love sweet berries.'], ['m', 'Let us share some!']],
        c: [['v', 'I am terribly sorry, Maya. My tummy just rumbled for sweet berries instead of spooky snacks.'], ['m', 'No problem! Let us pick together!']],
        z: "「真的很對不起，瑪雅。我的肚子咕嚕咕嚕叫，它想吃的是甜甜的草莓，不是嚇人的點心。」「沒關係！我們一起採吧！」", ze: "「對不起！我最愛甜甜的草莓了。」「我們一起分享吧！」"
      },
      {
        art: A => A.room(
          A.svDefs(),
          A.svKitchenBg(),
          A.svMaya(118, 196, 1.02, 1, 0, 1, 0),
          A.svVinnie(282, 196, 1.02, -1, 0, 0, 1),
          A.bubble(260, 52, 'Slurp!')
        ),
        e: [['n', 'They mix berries and cold milk.'], ['v', 'Slurp! So yummy!']],
        c: [['n', 'Inside the warm kitchen, they blended fresh berries with cold milk to make giant pink milkshakes.'], ['v', 'This beats spooky soup anytime!']],
        z: "在溫暖的廚房裡，他們把新鮮草莓和冰牛奶打在一起，做成超大杯的粉紅奶昔。「這比嚇人的濃湯好喝多了！」", ze: "他們把草莓和冰牛奶攪在一起。「吸溜！真好喝！」"
      },
      {
        art: A => A.scene(
          A.svDefs(),
          A.svNightBg(318, 56, 25, 1),
          A.svCastle(58, 146, 0.58),
          A.svFence(0, 176, 400),
          A.svBush(64, 214, 0.9, 1),
          A.svBush(316, 214, 0.95, 1),
          A.svPumpkin(354, 202, 0.9),
          A.svCrow(346, 98, 0.72, 1),
          A.svBat(200, 82, 0.75, 8),
          A.svMaya(132, 198, 1.0, 1, 0, 0, 1),
          A.svVinnie(242, 200, 1.0, -1, 0, 1, 0),
          A.bubble(48, 52, 'Goodnight!')
        ),
        e: [['n', 'Now Vinnie guards the garden.'], ['m', 'Goodnight, my best friend!']],
        c: [['n', 'Now every starry night, Vinnie happily guards the garden from cheeky crows, sharing sweet berries with Maya.'], ['m', 'See you tomorrow, best friend!']],
        z: "現在，每個滿天星星的夜晚，維尼都開心地守護花園，趕走調皮的烏鴉，和瑪雅一起分享甜甜的草莓。「明天見，最好的朋友！」", ze: "現在，維尼幫忙守護花園。「晚安，我最好的朋友！」"
      }
    ],

    dict: {
      a: { ipa: '/ə/', en: 'one', zh: '一個' },
      achoo: { ipa: '/əˈtʃuː/', en: 'the sound of a sneeze', zh: '哈啾！（打噴嚏聲）' },
      am: { ipa: '/æm/', en: 'to be (with I)', zh: '是' },
      and: { ipa: '/ænd/', en: 'also; plus', zh: '和；以及' },
      anytime: { ipa: '/ˈɛniˌtaɪm/', en: 'at any time at all', zh: '隨時；任何時候' },
      bat: { ipa: '/bæt/', en: 'a small animal that flies at night', zh: '蝙蝠', k: 1 },
      beats: { ipa: '/biːts/', en: 'is better than', zh: '勝過；比……更棒' },
      before: { ipa: '/bɪˈfɔːr/', en: 'earlier than', zh: '在……之前' },
      berries: { ipa: '/ˈbɛriz/', en: 'small sweet fruits (plural)', zh: '莓果（複數）' },
      berry: { ipa: '/ˈbɛri/', en: 'a small sweet fruit', zh: '莓果' },
      beside: { ipa: '/bɪˈsaɪd/', en: 'next to', zh: '在……旁邊' },
      best: { ipa: '/bɛst/', en: 'the very finest', zh: '最好的' },
      better: { ipa: '/ˈbɛtər/', en: 'more good or tasty', zh: '更好的' },
      beware: { ipa: '/bɪˈwɛr/', en: 'watch out for', zh: '小心；注意' },
      black: { ipa: '/blæk/', en: 'the color of the night sky', zh: '黑色的' },
      bleh: { ipa: '/blɛ/', en: 'a silly vampire sound', zh: '哼！（吸血鬼裝兇聲）' },
      blended: { ipa: '/ˈblɛndɪd/', en: 'mixed together smoothly', zh: '打勻；混合（blend 的過去式）' },
      bright: { ipa: '/braɪt/', en: 'shining with strong light', zh: '明亮的' },
      bugs: { ipa: '/bʌɡz/', en: 'tiny insects', zh: '小蟲子' },
      bushes: { ipa: '/ˈbʊʃɪz/', en: 'short leafy plants', zh: '草叢；灌木叢' },
      but: { ipa: '/bʌt/', en: 'however', zh: '但是' },
      by: { ipa: '/baɪ/', en: 'near or next to', zh: '在……旁邊' },
      cape: { ipa: '/keɪp/', en: 'a long coat without sleeves', zh: '斗篷', k: 1 },
      castle: { ipa: '/ˈkæsəl/', en: 'a big stone house with towers', zh: '城堡', k: 1 },
      cheeky: { ipa: '/ˈtʃiːki/', en: 'playfully naughty', zh: '調皮的' },
      chest: { ipa: '/tʃɛst/', en: 'the front of your body', zh: '胸膛' },
      chin: { ipa: '/tʃɪn/', en: 'the bottom of your face', zh: '下巴' },
      click: { ipa: '/klɪk/', en: 'a short snapping switch sound', zh: '咔嚓！（按開關聲）' },
      clicked: { ipa: '/klɪkt/', en: 'pressed a switch to make a click', zh: '按下（click 的過去式）' },
      cold: { ipa: '/koʊld/', en: 'cool and chilly', zh: '冰冷的' },
      could: { ipa: '/kʊd/', en: 'was able to', zh: '能夠（can 的過去式）' },
      covering: { ipa: '/ˈkʌvərɪŋ/', en: 'putting something all over', zh: '沾滿；覆蓋著' },
      cozy: { ipa: '/ˈkoʊzi/', en: 'warm and comfortable', zh: '溫暖舒適的' },
      crows: { ipa: '/kroʊz/', en: 'big smart black birds', zh: '烏鴉（複數）' },
      crunch: { ipa: '/krʌntʃ/', en: 'a loud biting sound', zh: '喀滋！（咬東西聲）' },
      crunching: { ipa: '/ˈkrʌntʃɪŋ/', en: 'chewing noisily', zh: '喀滋喀滋咬著' },
      dark: { ipa: '/dɑːrk/', en: 'having little light', zh: '黑暗的' },
      disliked: { ipa: '/dɪsˈlaɪkt/', en: 'did not like', zh: '不喜歡（dislike 的過去式）' },
      does: { ipa: '/dʌz/', en: 'helping word for questions or not', zh: '助動詞' },
      down: { ipa: '/daʊn/', en: 'to a lower place', zh: '向下；下面' },
      dreamed: { ipa: '/driːmd/', en: 'thought about while sleeping or wishing', zh: '夢見；盼望（dream 的過去式）' },
      eats: { ipa: '/iːts/', en: 'chews and swallows food', zh: '吃（eat 的第三人稱單數）' },
      eek: { ipa: '/iːk/', en: 'a tiny surprised squeak', zh: '哎呀！' },
      even: { ipa: '/ˈiːvən/', en: 'also; surprisingly', zh: '就連；甚至' },
      evening: { ipa: '/ˈiːvnɪŋ/', en: 'the start of night', zh: '傍晚；晚上' },
      every: { ipa: '/ˈɛvri/', en: 'each one', zh: '每一個' },
      fangs: { ipa: '/fæŋz/', en: 'long sharp teeth', zh: '尖牙；獠牙' },
      fierce: { ipa: '/fɪrs/', en: 'trying to look strong and scary', zh: '兇猛的' },
      flashlight: { ipa: '/ˈflæʃˌlaɪt/', en: 'a light you hold in your hand', zh: '手電筒', k: 1 },
      flies: { ipa: '/flaɪz/', en: 'moves through the air', zh: '飛（fly 的第三人稱單數）' },
      flower: { ipa: '/ˈflaʊər/', en: 'a colorful plant bloom', zh: '花朵' },
      for: { ipa: '/fɔːr/', en: 'wanting or to get', zh: '為了；想要' },
      fresh: { ipa: '/frɛʃ/', en: 'newly picked and crisp', zh: '新鮮的' },
      friend: { ipa: '/frɛnd/', en: 'someone you like to play with', zh: '朋友', k: 1 },
      friendly: { ipa: '/ˈfrɛndli/', en: 'kind and nice', zh: '友善的' },
      from: { ipa: '/frʌm/', en: 'starting at or away from', zh: '從；離開' },
      funny: { ipa: '/ˈfʌni/', en: 'making you laugh', zh: '好笑的' },
      garden: { ipa: '/ˈɡɑːrdən/', en: 'a place where flowers and fruit grow', zh: '花園；菜園', k: 1 },
      gasp: { ipa: '/ɡæsp/', en: 'breathe in fast from surprise', zh: '倒抽一口氣' },
      giant: { ipa: '/ˈdʒaɪənt/', en: 'very, very big', zh: '巨大的' },
      good: { ipa: '/ɡʊd/', en: 'nice and pleasant', zh: '好的' },
      goodnight: { ipa: '/ˌɡʊdˈnaɪt/', en: 'a warm wish before sleep', zh: '晚安' },
      grabbed: { ipa: '/ɡræbd/', en: 'picked up quickly', zh: '抓住；拿起（grab 的過去式）' },
      growing: { ipa: '/ˈɡroʊɪŋ/', en: 'getting bigger in the ground', zh: '生長著' },
      guards: { ipa: '/ɡɑːrdz/', en: 'watches over and keeps safe', zh: '守護著（guard 的第三人稱單數）' },
      haha: { ipa: '/ˈhɑːhɑː/', en: 'the sound of laughing', zh: '哈哈！（笑聲）' },
      happily: { ipa: '/ˈhæpəli/', en: 'with a big smile', zh: '開心地' },
      he: { ipa: '/hiː/', en: 'that boy or man', zh: '他' },
      heard: { ipa: '/hɜːrd/', en: 'listened with your ears', zh: '聽到（hear 的過去式）' },
      her: { ipa: '/hɜːr/', en: 'belonging to a girl', zh: '她的' },
      high: { ipa: '/haɪ/', en: 'far up above', zh: '高高地' },
      hill: { ipa: '/hɪl/', en: 'a small rounded mountain', zh: '小山丘' },
      his: { ipa: '/hɪz/', en: 'belonging to a boy', zh: '他的' },
      hold: { ipa: '/hoʊld/', en: 'keep in place or grab', zh: '抓緊；等一下' },
      i: { ipa: '/aɪ/', en: 'me; myself', zh: '我' },
      in: { ipa: '/ɪn/', en: 'inside', zh: '在……裡面' },
      inside: { ipa: '/ˌɪnˈsaɪd/', en: 'in the inner part', zh: '在裡面' },
      instead: { ipa: '/ɪnˈstɛd/', en: 'in place of something else', zh: '而不是；代替' },
      into: { ipa: '/ˈɪntuː/', en: 'going inside something', zh: '進入' },
      is: { ipa: '/ɪz/', en: 'to be', zh: '是' },
      jam: { ipa: '/dʒæm/', en: 'sweet cooked fruit spread', zh: '果醬' },
      juice: { ipa: '/dʒuːs/', en: 'sweet liquid from fruit', zh: '果汁' },
      just: { ipa: '/dʒʌst/', en: 'only; simply', zh: '只是' },
      kitchen: { ipa: '/ˈkɪtʃən/', en: 'the room where you make food', zh: '廚房' },
      let: { ipa: '/lɛt/', en: 'allow or invite to do', zh: '讓（我們）' },
      like: { ipa: '/laɪk/', en: 'enjoy something', zh: '喜歡' },
      little: { ipa: '/ˈlɪtəl/', en: 'small', zh: '小小的' },
      lives: { ipa: '/lɪvz/', en: 'has a home in', zh: '住在（live 的第三人稱單數）' },
      long: { ipa: '/lɔːŋ/', en: 'not short', zh: '長長的' },
      look: { ipa: '/lʊk/', en: 'seem or appear', zh: '看起來' },
      looks: { ipa: '/lʊks/', en: 'uses eyes to check', zh: '看；查看（look 的第三人稱單數）' },
      loudly: { ipa: '/ˈlaʊdli/', en: 'making a big sound', zh: '大聲地' },
      love: { ipa: '/lʌv/', en: 'like very much', zh: '很喜歡；愛' },
      lovely: { ipa: '/ˈlʌvli/', en: 'very pretty and nice', zh: '美好的；可愛的' },
      loves: { ipa: '/lʌvz/', en: 'likes very, very much', zh: '超喜歡（love 的第三人稱單數）' },
      made: { ipa: '/meɪd/', en: 'caused to happen', zh: '讓；使（make 的過去式）' },
      make: { ipa: '/meɪk/', en: 'put together or create', zh: '製作' },
      maya: { ipa: '/ˈmɑːjə/', en: 'the brave girl in our story', zh: '瑪雅（主角名字）' },
      milk: { ipa: '/mɪlk/', en: 'a white drink from cows', zh: '牛奶', k: 1 },
      milkshakes: { ipa: '/ˈmɪlkˌʃeɪks/', en: 'cold sweet drinks blended with milk', zh: '奶昔（複數）' },
      mix: { ipa: '/mɪks/', en: 'stir things together', zh: '混合；攪拌' },
      moon: { ipa: '/muːn/', en: 'the glowing round light in the night sky', zh: '月亮', k: 1 },
      most: { ipa: '/moʊst/', en: 'almost all', zh: '大多數' },
      much: { ipa: '/mʌtʃ/', en: 'a lot', zh: '很多' },
      my: { ipa: '/maɪ/', en: 'belonging to me', zh: '我的' },
      named: { ipa: '/neɪmd/', en: 'called', zh: '名叫' },
      night: { ipa: '/naɪt/', en: 'the dark time when stars shine', zh: '夜晚' },
      no: { ipa: '/noʊ/', en: 'not any', zh: '沒有' },
      noisy: { ipa: '/ˈnɔɪzi/', en: 'making loud sounds', zh: '吵鬧的' },
      nose: { ipa: '/noʊz/', en: 'the part of your face that smells', zh: '鼻子' },
      not: { ipa: '/nɑːt/', en: 'the word that says no', zh: '不' },
      now: { ipa: '/naʊ/', en: 'at this time', zh: '現在；從此' },
      of: { ipa: '/ʌv/', en: 'belonging to or about', zh: '的' },
      on: { ipa: '/ɑːn/', en: 'resting atop', zh: '在……上' },
      one: { ipa: '/wʌn/', en: 'the number 1', zh: '一個' },
      oops: { ipa: '/uːps/', en: 'a word for a tiny mistake', zh: '哎呀！' },
      orange: { ipa: '/ˈɔːrɪndʒ/', en: 'the color of a pumpkin', zh: '橘色的' },
      out: { ipa: '/aʊt/', en: 'away from the inside', zh: '出來' },
      outside: { ipa: '/ˌaʊtˈsaɪd/', en: 'out in the open air', zh: '在外面' },
      over: { ipa: '/ˈoʊvər/', en: 'above and across', zh: '越過；絆到' },
      patch: { ipa: '/pætʃ/', en: 'a small garden area', zh: '一小塊菜圃' },
      pick: { ipa: '/pɪk/', en: 'take fruit from a plant', zh: '採摘' },
      pink: { ipa: '/pɪŋk/', en: 'light red color', zh: '粉紅色的' },
      pops: { ipa: '/pɑːps/', en: 'jumps out suddenly', zh: '突然蹦出來' },
      problem: { ipa: '/ˈprɑːbləm/', en: 'trouble or worry', zh: '問題' },
      puffed: { ipa: '/pʌft/', en: 'made bigger with air', zh: '挺起；鼓起（puff 的過去式）' },
      pumpkin: { ipa: '/ˈpʌmpkɪn/', en: 'a big round orange fruit', zh: '南瓜', k: 1 },
      purple: { ipa: '/ˈpɜːrpəl/', en: 'red mixed with blue', zh: '紫色的' },
      quiet: { ipa: '/ˈkwaɪət/', en: 'very peaceful and still', zh: '安靜的' },
      red: { ipa: '/rɛd/', en: 'the color of a strawberry', zh: '紅色的' },
      right: { ipa: '/raɪt/', en: 'directly; straight', zh: '正好；直接' },
      room: { ipa: '/ruːm/', en: 'a space inside a house', zh: '房間' },
      rumbled: { ipa: '/ˈrʌmbəld/', en: 'made a low hungry sound', zh: '咕嚕叫（rumble 的過去式）' },
      scary: { ipa: '/ˈskɛri/', en: 'making you feel afraid', zh: '可怕的' },
      see: { ipa: '/siː/', en: 'meet or look at', zh: '見面；看見' },
      shadows: { ipa: '/ˈʃædoʊz/', en: 'dark shapes blocked from light', zh: '影子（複數）' },
      share: { ipa: '/ʃɛr/', en: 'give part to a friend', zh: '分享' },
      sharing: { ipa: '/ˈʃɛrɪŋ/', en: 'enjoying together with others', zh: '分享著' },
      shines: { ipa: '/ʃaɪnz/', en: 'gives out bright light', zh: '照耀（shine 的第三人稱單數）' },
      silly: { ipa: '/ˈsɪli/', en: 'funny and goofy', zh: '滑稽的；傻傻的' },
      slurp: { ipa: '/slɜːrp/', en: 'a loud drinking sound', zh: '吸溜！（喝東西聲）' },
      snacks: { ipa: '/snæks/', en: 'small foods you eat between meals', zh: '點心（複數）' },
      sneaking: { ipa: '/ˈsniːkɪŋ/', en: 'moving quietly to hide', zh: '偷偷摸摸走著' },
      sneeze: { ipa: '/sniːz/', en: 'blow air out your nose loudly', zh: '打噴嚏', k: 1 },
      so: { ipa: '/soʊ/', en: 'very', zh: '好；非常' },
      some: { ipa: '/sʌm/', en: 'a few; a little', zh: '一些' },
      sorry: { ipa: '/ˈsɑːri/', en: 'saying you feel bad for a mistake', zh: '對不起' },
      soup: { ipa: '/suːp/', en: 'a warm liquid dish in a bowl', zh: '湯' },
      spooky: { ipa: '/ˈspuːki/', en: 'a little scary and ghostly', zh: '毛骨悚然的' },
      starry: { ipa: '/ˈstɑːri/', en: 'full of shining stars', zh: '滿天星光的' },
      strawberry: { ipa: '/ˈstrɔːˌbɛri/', en: 'a sweet red fruit with tiny seeds', zh: '草莓', k: 1 },
      sunny: { ipa: '/ˈsʌni/', en: 'full of warm bright sunlight', zh: '陽光明媚的' },
      surprised: { ipa: '/sərˈpraɪzd/', en: 'feeling shocked suddenly', zh: '驚訝的' },
      sweet: { ipa: '/swiːt/', en: 'tasting like sugar or honey', zh: '甜甜的' },
      swirling: { ipa: '/ˈswɜːrlɪŋ/', en: 'spinning around in circles', zh: '揮舞旋轉著' },
      tall: { ipa: '/tɔːl/', en: 'high from bottom to top', zh: '高高的' },
      taste: { ipa: '/teɪst/', en: 'have a flavor in your mouth', zh: '嚐起來' },
      terribly: { ipa: '/ˈtɛrəbli/', en: 'very, very much', zh: '非常' },
      that: { ipa: '/ðæt/', en: 'pointing to something', zh: '那個' },
      the: { ipa: '/ðə/', en: 'a special one we know', zh: '這個；那個' },
      they: { ipa: '/ðeɪ/', en: 'those people or friends', zh: '他們' },
      this: { ipa: '/ðɪs/', en: 'the one right here', zh: '這個' },
      thunder: { ipa: '/ˈθʌndər/', en: 'the loud boom during a storm', zh: '雷聲' },
      tickles: { ipa: '/ˈtɪkəlz/', en: 'gives a funny itchy feel', zh: '搔得癢癢的' },
      ticklish: { ipa: '/ˈtɪklɪʃ/', en: 'making you itch or sneeze', zh: '會發癢的' },
      tiny: { ipa: '/ˈtaɪni/', en: 'very, very small', zh: '小小的' },
      to: { ipa: '/tuː/', en: 'toward a place or action', zh: '去；到' },
      together: { ipa: '/təˈɡɛðər/', en: 'side by side with a friend', zh: '一起' },
      tomorrow: { ipa: '/təˈmɔːroʊ/', en: 'the day after today', zh: '明天' },
      toward: { ipa: '/tɔːrd/', en: 'in the direction of', zh: '朝向' },
      tried: { ipa: '/traɪd/', en: 'worked hard to do something', zh: '試著（try 的過去式）' },
      tripped: { ipa: '/trɪpt/', en: 'hit your foot and stumbled', zh: '絆了一跤（trip 的過去式）' },
      tummy: { ipa: '/ˈtʌmi/', en: 'a cute word for belly', zh: '肚子' },
      up: { ipa: '/ʌp/', en: 'awake or higher', zh: '起來；向上' },
      us: { ipa: '/ʌs/', en: 'me and you', zh: '我們' },
      vampire: { ipa: '/ˈvæmpaɪər/', en: 'a pretend night creature with a cape', zh: '吸血鬼', k: 1 },
      vampires: { ipa: '/ˈvæmpaɪərz/', en: 'pretend night creatures (plural)', zh: '吸血鬼（複數）' },
      vinnie: { ipa: '/ˈvɪni/', en: 'our funny little vampire friend', zh: '維尼（主角名字）' },
      wait: { ipa: '/weɪt/', en: 'stop for a moment', zh: '等等' },
      warm: { ipa: '/wɔːrm/', en: 'nicely heated and cozy', zh: '溫暖的' },
      what: { ipa: '/wʌt/', en: 'asking or amazed word', zh: '多麼；什麼' },
      who: { ipa: '/huː/', en: 'asking which person', zh: '誰' },
      whoa: { ipa: '/woʊ/', en: 'a sound when stopping or tumbling', zh: '哇啊！' },
      whoosh: { ipa: '/wʊʃ/', en: 'the sound of flying fast', zh: '呼——！（飛過聲）' },
      with: { ipa: '/wɪð/', en: 'together alongside', zh: '和；用' },
      woke: { ipa: '/woʊk/', en: 'stopped sleeping', zh: '醒來（wake 的過去式）' },
      yellow: { ipa: '/ˈjɛloʊ/', en: 'the color of the sun and lemons', zh: '黃色的' },
      you: { ipa: '/juː/', en: 'the person I am talking to', zh: '你' },
      yum: { ipa: '/jʌm/', en: 'a happy sound for tasty food', zh: '真好吃！' },
      yummy: { ipa: '/ˈjʌmi/', en: 'very tasty', zh: '好吃的' },
      zoomed: { ipa: '/zuːmd/', en: 'flew very fast', zh: '咻地飛過去（zoom 的過去式）' }
    },

    quiz: [
      ['What does Vinnie love to eat?', '維尼最喜歡吃什麼？', [['Garlic soup', '大蒜湯'], ['Sweet strawberries', '甜甜的草莓'], ['Silly bugs', '小蟲子']], 1],
      ['What did Vinnie trip over in the garden?', '維尼在花園裡被什麼絆了一跤？', [['A flashlight', '手電筒'], ['A castle', '城堡'], ['A pumpkin', '南瓜']], 2],
      ['Why did Vinnie sneeze loudly?', '為什麼維尼會大聲打噴嚏？', [['A ticklish flower made him sneeze', '一朵花讓他覺得好癢'], ['The milk was too cold', '牛奶太冰了'], ['Maya sang a funny song', '瑪雅唱了很好笑的歌']], 0],
      ['What did Maya and Vinnie make in the kitchen?', '瑪雅和維尼在廚房做了什麼？', [['Purple soup', '紫色濃湯'], ['Pink milkshakes', '粉紅草莓奶昔'], ['Pumpkin pie', '南瓜派']], 1],
      ['How does Vinnie help Maya at the end?', '故事最後維尼怎麼幫助瑪雅？', [['He builds a tall castle', '他蓋了一座高高的城堡'], ['He guards the garden from crows', '他幫忙守護草莓園、趕跑烏鴉'], ['He paints her flashlight', '他幫手電筒上色']], 1]
    ],

    plan: [
      ['Day 1', '大人唸 Easy 版、孩子聽。打開中文輔助，邊唸邊指重點字，特別留意喀滋、呼、哈啾等擬聲詞。'],
      ['Day 2', '再聽一次 Easy 版，試著把中文關掉，請孩子看到插圖就喊出 12 個重點字（如 strawberry、flashlight、cape）。'],
      ['Day 3', '挑戰 Challenge 版！跟孩子一起找出過去式動詞（如 woke、zoomed、tripped、clicked、blended），並說說它們的原形。'],
      ['Day 4', '角色扮演時間！一人拿黃色手電筒演瑪雅，一人披毛巾當披風演維尼，用誇張的動作演出「Bleh!」「Achoo!」「Share!」對話。'],
      ['Day 5', '讓孩子當小老師唸故事並回答 5 題 quiz；讀完後可以一起討論「如果家裡也有一位小吸血鬼朋友，要招待他吃什麼呢？」']
    ]
  });
})();
