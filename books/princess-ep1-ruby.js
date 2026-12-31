/* 書本資料：The Missing Ruby（不見的紅寶石，原創系列 Princess Nola 第 1 集；右側溫暖水粉繪本風 SVG；文字與插圖原創，不含孩子姓名或照片） */
window.BOOKS = window.BOOKS || [];
window.BOOKS.push({
  id: 'princess-ep1-ruby',
  title: 'The Missing Ruby',
  titleZh: '不見的紅寶石',
  meta: {
    age: ['lv1', 'lv2'],
    genre: ['original'],
    series: { id: 'princess-nola', title: 'Princess Nola', titleZh: '諾拉公主', ep: 1 }
  },
  tags: ['10 pages', 'Easy / Challenge'],
  art: {
    /* ===== 可跨 EP1–EP4 共用的溫暖水粉繪本風場景與角色函式 ===== */
    morningScene: (...g) => `<svg viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="warm gouache morning kingdom scene">
      <defs>
        <linearGradient id="per-m-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#6ca6a8"/>
          <stop offset="52%" stop-color="#d8c897"/>
          <stop offset="100%" stop-color="#f4dca2"/>
        </linearGradient>
        <radialGradient id="per-m-sun" cx="76%" cy="28%" r="42%">
          <stop offset="0%" stop-color="#fff4c4" stop-opacity="0.95"/>
          <stop offset="60%" stop-color="#f5c96e" stop-opacity="0.35"/>
          <stop offset="100%" stop-color="#f5c96e" stop-opacity="0"/>
        </radialGradient>
        <linearGradient id="per-m-hill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#4e8a6b"/>
          <stop offset="100%" stop-color="#2e604c"/>
        </linearGradient>
      </defs>
      <rect width="400" height="260" fill="url(#per-m-sky)"/>
      <rect width="400" height="260" fill="url(#per-m-sun)"/>
      <circle cx="308" cy="68" r="24" fill="#fff0b5" opacity="0.9"/>
      <g fill="#426b6e" opacity="0.55">
        <rect x="64" y="120" width="22" height="72" rx="2"/>
        <polygon points="60,120 75,92 90,120"/>
        <rect x="86" y="136" width="38" height="56"/>
        <rect x="124" y="114" width="24" height="78" rx="2"/>
        <polygon points="120,114 136,84 152,114"/>
        <rect x="98" y="158" width="14" height="24" rx="7" fill="#f7d588" opacity="0.8"/>
      </g>
      <path d="M-10 190 Q110 156 225 184 T410 176 L410 260 L-10 260 Z" fill="#5e946c"/>
      <path d="M-10 206 Q130 184 260 204 T410 194 L410 260 L-10 260 Z" fill="url(#per-m-hill)"/>
      <path d="M120 260 Q186 228 214 206 Q244 228 296 260 Z" fill="#b48a54" opacity="0.9"/>
      <path d="M148 260 Q196 232 214 206 Q230 232 268 260 Z" fill="#cfa468" opacity="0.55"/>
      ${g.join('')}
    </svg>`,
    forestScene: (...g) => `<svg viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="warm gouache twilight forest scene">
      <defs>
        <linearGradient id="per-f-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#1e4452"/>
          <stop offset="56%" stop-color="#2e6265"/>
          <stop offset="100%" stop-color="#4e7d67"/>
        </linearGradient>
        <radialGradient id="per-f-glow" cx="46%" cy="56%" r="54%">
          <stop offset="0%" stop-color="#f2c46d" stop-opacity="0.28"/>
          <stop offset="70%" stop-color="#5d8c6a" stop-opacity="0.08"/>
          <stop offset="100%" stop-color="#1e4452" stop-opacity="0"/>
        </radialGradient>
        <linearGradient id="per-f-ground" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#5c7d52"/>
          <stop offset="48%" stop-color="#8b6d41"/>
          <stop offset="100%" stop-color="#694d2c"/>
        </linearGradient>
      </defs>
      <rect width="400" height="260" fill="url(#per-f-sky)"/>
      <rect width="400" height="260" fill="url(#per-f-glow)"/>
      <g fill="#264d4e" opacity="0.8">
        <rect x="24" y="20" width="22" height="190" rx="6"/>
        <rect x="86" y="10" width="18" height="200" rx="5"/>
        <rect x="166" y="16" width="24" height="194" rx="6"/>
        <rect x="336" y="14" width="26" height="196" rx="6"/>
        <ellipse cx="42" cy="24" rx="64" ry="38"/>
        <ellipse cx="144" cy="18" rx="76" ry="36"/>
        <ellipse cx="300" cy="22" rx="88" ry="42"/>
      </g>
      <g fill="#356858" opacity="0.88">
        <ellipse cx="16" cy="176" rx="54" ry="26"/>
        <ellipse cx="386" cy="172" rx="58" ry="28"/>
        <ellipse cx="110" cy="190" rx="48" ry="18"/>
      </g>
      <path d="M-10 198 Q112 182 232 198 T410 192 L410 260 L-10 260 Z" fill="url(#per-f-ground)"/>
      <path d="M40 242 Q145 210 248 228 Q318 238 390 218 L410 260 L-10 260 Z" fill="#9a7545" opacity="0.58"/>
      <g fill="#3e7856">
        <ellipse cx="26" cy="240" rx="18" ry="7" transform="rotate(-14 26 240)"/>
        <ellipse cx="42" cy="248" rx="16" ry="6" transform="rotate(10 42 248)"/>
        <ellipse cx="366" cy="238" rx="20" ry="7" transform="rotate(14 366 238)"/>
        <ellipse cx="348" cy="248" rx="16" ry="6" transform="rotate(-12 348 248)"/>
      </g>
      ${g.join('')}
    </svg>`,
    seaScene: (...g) => `<svg viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="warm gouache sunset cliff overlooking blue sea">
      <defs>
        <linearGradient id="per-s-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#2c5d72"/>
          <stop offset="52%" stop-color="#87b2b5"/>
          <stop offset="100%" stop-color="#f6d591"/>
        </linearGradient>
        <linearGradient id="per-s-sea" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#4e94b5"/>
          <stop offset="100%" stop-color="#225e84"/>
        </linearGradient>
      </defs>
      <rect width="400" height="260" fill="url(#per-s-sky)"/>
      <circle cx="320" cy="118" r="32" fill="#fff0b8" opacity="0.92"/>
      <rect x="0" y="148" width="400" height="112" fill="url(#per-s-sea)"/>
      <g stroke="#bfe5f5" fill="none" stroke-width="2" stroke-linecap="round" opacity="0.55">
        <path d="M220 166 q26 -6 52 0"/>
        <path d="M276 184 q28 -5 56 0"/>
        <path d="M210 202 q34 -6 68 0"/>
        <path d="M300 220 q30 -5 60 0"/>
      </g>
      <path d="M-10 182 Q125 170 198 206 L220 260 L-10 260 Z" fill="#4f8256"/>
      <path d="M-10 200 Q118 190 184 224 L196 260 L-10 260 Z" fill="#8b673c"/>
      ${g.join('')}
    </svg>`,
    hollowTree: (x, y, s = 1, lit = 0) => `<g transform="translate(${x} ${y}) scale(${s})">
      <path d="M-46 60 C-36 30 -32 -30 -36 -96 L36 -96 C32 -30 38 30 56 60 C32 54 14 66 0 60 C-16 66 -32 56 -46 60 Z" fill="#7c4e2d" stroke="#472a18" stroke-width="2" stroke-linejoin="round"/>
      <path d="M-24 -86 C-20 -36 -22 18 -30 48" fill="none" stroke="#9d6840" stroke-width="4" opacity="0.45" stroke-linecap="round"/>
      <path d="M18 -84 C16 -30 22 16 32 46" fill="none" stroke="#5c361d" stroke-width="4" opacity="0.5" stroke-linecap="round"/>
      <path d="M-36 -68 L-86 -108 L-68 -116 L-24 -82 Z" fill="#6f4527" stroke="#472a18" stroke-width="1.6"/>
      <path d="M34 -64 L82 -100 L92 -88 L36 -46 Z" fill="#6f4527" stroke="#472a18" stroke-width="1.6"/>
      <ellipse cx="-26" cy="-102" rx="68" ry="38" fill="#2e6f56"/>
      <ellipse cx="34" cy="-98" rx="64" ry="36" fill="#3a815f"/>
      <ellipse cx="4" cy="-114" rx="58" ry="34" fill="#4f9667" opacity="0.88"/>
      <ellipse cx="-32" cy="48" rx="22" ry="9" fill="#6e9956" opacity="0.72"/>
      <ellipse cx="34" cy="44" rx="20" ry="8" fill="#6e9956" opacity="0.72"/>
      <path d="M-22 54 C-20 24 -11 6 0 6 C11 6 20 24 22 54 Z" fill="#261710" stroke="#472a18" stroke-width="2"/>
      <circle cx="-6" cy="24" r="2.2" fill="#f7d87c" opacity="0.75"/><circle cx="7" cy="31" r="1.8" fill="#f7d87c" opacity="0.65"/>
      <ellipse cx="0" cy="-37" rx="15" ry="18" fill="${lit ? '#f6cf78' : '#3a2214'}" stroke="#472a18" stroke-width="2.4"/>
      ${lit ? `<ellipse cx="0" cy="-35" rx="9" ry="12" fill="#fff0b0" opacity="0.85"/>` : ''}
      <rect x="-29" y="-20" width="58" height="6" rx="3" fill="#9d6840" stroke="#472a18" stroke-width="1.8"/>
    </g>`,
    lanternHalo: (x, y, r = 68) => `<g>
      <defs>
        <radialGradient id="per-halo" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#fff0a6" stop-opacity="0.72"/>
          <stop offset="55%" stop-color="#f7c454" stop-opacity="0.28"/>
          <stop offset="100%" stop-color="#f7c454" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <circle cx="${x}" cy="${y}" r="${r}" fill="url(#per-halo)"/>
    </g>`,
    nola: (x, y, s = 1, pose = 'stand', facing = 1, holdLantern = 1) => {
      const isCrouch = pose === 'crouch';
      const isCheer = pose === 'cheer';
      const dy = isCrouch ? 14 : 0;
      const lanternX = isCrouch ? 38 : 34;
      const lanternY = isCrouch ? -2 : (isCheer ? -22 : -4);
      const lanternSvg = holdLantern ? `<g transform="translate(${lanternX} ${lanternY})">
        <circle cx="0" cy="12" r="28" fill="#ffe17d" opacity="0.26"/>
        <path d="M-5 -2 Q0 -9 5 -2" fill="none" stroke="#4d3927" stroke-width="1.6"/>
        <rect x="-7" y="0" width="14" height="3" rx="1" fill="#5e432c"/>
        <rect x="-6" y="3" width="12" height="16" rx="3" fill="#fff2b3" stroke="#5e432c" stroke-width="1.5"/>
        <ellipse cx="0" cy="11" rx="3.5" ry="5.2" fill="#f8a93f"/>
        <rect x="-7" y="19" width="14" height="3" rx="1" fill="#5e432c"/>
      </g>` : '';
      return `<g transform="translate(${x} ${y + dy}) scale(${s * facing} ${s})">
        <path d="M-12 -14 C-30 -6 -32 22 -14 34 L12 28 C20 12 12 -10 -12 -14 Z" fill="#c75c58" stroke="#542829" stroke-width="1.5" opacity="0.9"/>
        <path d="M-18 -46 C-34 -44 -38 -20 -24 -8 C-14 -16 -12 -32 -18 -46 Z" fill="#703d24" stroke="#472617" stroke-width="1.5"/>
        ${isCrouch
          ? `<path d="M-14 26 L-12 46 L4 46" fill="none" stroke="#9e8268" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>
             <path d="M4 26 L18 36 L14 48" fill="none" stroke="#9e8268" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>
             <ellipse cx="4" cy="48" rx="9" ry="5" fill="#7b4c2d" stroke="#472a18" stroke-width="1.4"/>
             <ellipse cx="16" cy="49" rx="9" ry="5" fill="#7b4c2d" stroke="#472a18" stroke-width="1.4"/>`
          : `<rect x="-12" y="24" width="9" height="24" rx="4" fill="#9e8268" stroke="#5a4332" stroke-width="1.2"/>
             <rect x="4" y="24" width="9" height="24" rx="4" fill="#9e8268" stroke="#5a4332" stroke-width="1.2"/>
             <ellipse cx="-6" cy="49" rx="9" ry="5" fill="#7b4c2d" stroke="#472a18" stroke-width="1.4"/>
             <ellipse cx="10" cy="49" rx="9" ry="5" fill="#7b4c2d" stroke="#472a18" stroke-width="1.4"/>`}
        <path d="M-18 26 C-18 -2 -12 -18 0 -18 C12 -18 18 -2 20 26 Z" fill="#df7771" stroke="#5c2d2e" stroke-width="1.6" stroke-linejoin="round"/>
        <path d="M-16 14 L18 14" stroke="#b84e4c" stroke-width="2" opacity="0.5"/>
        <rect x="-14" y="6" width="28" height="6" rx="2" fill="#82502e"/>
        <rect x="-4" y="5" width="8" height="8" rx="1.5" fill="#f3c54a" stroke="#6d4b16" stroke-width="1"/>
        <circle cx="-1" cy="-2" r="2.8" fill="#e83f4f" stroke="#f7d560" stroke-width="1"/>
        <path d="M12 -12 C22 -8 28 -2 ${lanternX} ${lanternY + 2}" fill="none" stroke="#df7771" stroke-width="7" stroke-linecap="round"/>
        <circle cx="${lanternX}" cy="${lanternY + 2}" r="4.5" fill="#f8d4b7" stroke="#6b4430" stroke-width="1.1"/>
        <path d="M-12 -10 C-22 -2 -14 14 -6 10" fill="none" stroke="#df7771" stroke-width="6.5" stroke-linecap="round"/>
        <circle cx="0" cy="-34" r="17" fill="#f8d4b7" stroke="#6b4430" stroke-width="1.4"/>
        <path d="M-17 -35 C-18 -54 14 -58 17 -36 C12 -43 -4 -44 -17 -35 Z" fill="#703d24" stroke="#472617" stroke-width="1.4"/>
        <path d="M-14 -45 L-8 -56 L0 -48 L8 -57 L14 -45 Z" fill="#f3c54a" stroke="#7d5616" stroke-width="1.3" stroke-linejoin="round"/>
        <circle cx="0" cy="-50" r="2.2" fill="#e64553"/>
        <circle cx="-5" cy="-34" r="2.4" fill="#3a2c26"/>
        <circle cx="-4.2" cy="-34.9" r="0.8" fill="#fff"/>
        <circle cx="7" cy="-34" r="2.4" fill="#3a2c26"/>
        <circle cx="7.8" cy="-34.9" r="0.8" fill="#fff"/>
        <ellipse cx="-10" cy="-29" rx="3.4" ry="2" fill="#f0a09d" opacity="0.65"/>
        <ellipse cx="11" cy="-29" rx="3.4" ry="2" fill="#f0a09d" opacity="0.65"/>
        <path d="M-2 -27 q4 4.5 8 0" fill="none" stroke="#6e3a2d" stroke-width="1.6" stroke-linecap="round"/>
        ${lanternSvg}
      </g>`;
    },
    pip: (x, y, s = 1, mood = 'happy', facing = 1) => `<g transform="translate(${x} ${y}) scale(${s * facing} ${s})">
      <path d="M-12 6 C-28 10 -34 -4 -26 -14 C-20 -4 -14 -2 -8 2 Z" fill="#68ba97" stroke="#2d5f4c" stroke-width="1.5"/>
      <path d="M-10 -8 C-24 -26 -6 -30 -2 -12 Z" fill="#90d6b8" stroke="#2d5f4c" stroke-width="1.4" stroke-linejoin="round"/>
      <ellipse cx="0" cy="4" rx="18" ry="15" fill="#78c5a3" stroke="#2d5f4c" stroke-width="1.6"/>
      <ellipse cx="5" cy="7" rx="10" ry="9" fill="#f2ead0"/>
      <ellipse cx="-7" cy="18" rx="5.5" ry="3.5" fill="#5da888" stroke="#2d5f4c" stroke-width="1.2"/>
      <ellipse cx="8" cy="18" rx="5.5" ry="3.5" fill="#5da888" stroke="#2d5f4c" stroke-width="1.2"/>
      <circle cx="8" cy="-12" r="14" fill="#7cc9a8" stroke="#2d5f4c" stroke-width="1.6"/>
      <polygon points="0,-24 -4,-33 5,-25" fill="#f5edd4" stroke="#5d5642" stroke-width="1.1"/>
      <polygon points="9,-25 11,-34 16,-23" fill="#f5edd4" stroke="#5d5642" stroke-width="1.1"/>
      <ellipse cx="18" cy="-10" rx="6" ry="4.5" fill="#8ad2b3" stroke="#2d5f4c" stroke-width="1.2"/>
      <circle cx="20" cy="-10.5" r="1" fill="#3a6b57"/>
      <ellipse cx="12" cy="-5" rx="3.4" ry="2" fill="#f0a8a3" opacity="0.6"/>
      ${mood === 'sneeze'
        ? `<path d="M5 -14 l5 3 l-5 3" fill="none" stroke="#263830" stroke-width="1.8" stroke-linecap="round"/><path d="M24 -12 l12 -6 m-11 8 l13 2 m-12 2 l9 9" stroke="#ffe17d" stroke-width="2" stroke-linecap="round"/>`
        : `<circle cx="10" cy="-15" r="3" fill="#23332d"/><circle cx="11" cy="-16" r="1.1" fill="#fff"/><path d="M12 -7 q3 2.5 6 0" fill="none" stroke="#2d5f4c" stroke-width="1.4" stroke-linecap="round"/>`}
    </g>`,
    squirrel: (x, y, s = 1, mood = 'shy', facing = 1) => `<g transform="translate(${x} ${y}) scale(${s * facing} ${s})">
      <path d="M10 12 C34 14 40 -14 26 -24 C16 -32 8 -14 14 -4 C20 6 14 8 8 6 Z" fill="#b8733d" stroke="#5a3418" stroke-width="1.6"/>
      <path d="M19 -14 C25 -18 30 -8 24 0" fill="none" stroke="#e2b480" stroke-width="2.5" stroke-linecap="round" opacity="0.6"/>
      <ellipse cx="0" cy="6" rx="13" ry="14" fill="#c07b43" stroke="#5a3418" stroke-width="1.5"/>
      <ellipse cx="-4" cy="8" rx="7" ry="9" fill="#f0d7b5"/>
      <ellipse cx="-5" cy="19" rx="6" ry="3.2" fill="#9c5e2e" stroke="#5a3418" stroke-width="1.2"/>
      <circle cx="-3" cy="-10" r="11" fill="#c07b43" stroke="#5a3418" stroke-width="1.5"/>
      <ellipse cx="-8" cy="-21" rx="3.5" ry="5.5" fill="#b8733d" stroke="#5a3418" stroke-width="1.2"/>
      <ellipse cx="2" cy="-20" rx="3.5" ry="5.5" fill="#b8733d" stroke="#5a3418" stroke-width="1.2"/>
      <circle cx="-13" cy="-8" r="2.2" fill="#3a2314"/>
      ${mood === 'shy'
        ? `<path d="M-9 -12 q3 2 6 0" fill="none" stroke="#3a2314" stroke-width="1.6"/><path d="M-11 -4 L-6 -10" stroke="#c07b43" stroke-width="5" stroke-linecap="round"/>`
        : `<circle cx="-7" cy="-12" r="2.4" fill="#2d1b10"/><circle cx="-7.8" cy="-13" r="0.9" fill="#fff"/><path d="M-10 -5 q4 3 7 0" fill="none" stroke="#5a3418" stroke-width="1.4" stroke-linecap="round"/>`}
    </g>`,
    crown: (x, y, s = 1, gems = 0) => `<g transform="translate(${x} ${y}) scale(${s})">
      <path d="M-36 16 L-44 -14 L-18 0 L0 -24 L18 0 L44 -14 L36 16 Z" fill="#f3c54a" stroke="#7a5314" stroke-width="2" stroke-linejoin="round"/>
      <rect x="-36" y="10" width="72" height="10" rx="3" fill="#e5ad33" stroke="#7a5314" stroke-width="1.6"/>
      <circle cx="-22" cy="15" r="4" fill="${gems >= 1 ? '#e84357' : '#57432a'}" stroke="#fff2b8" stroke-width="0.9"/>
      <circle cx="-7" cy="15" r="4" fill="${gems >= 2 ? '#42a5f5' : '#57432a'}" stroke="#fff2b8" stroke-width="0.9"/>
      <circle cx="8" cy="15" r="4" fill="${gems >= 3 ? '#ffd54f' : '#57432a'}" stroke="#fff2b8" stroke-width="0.9"/>
      <circle cx="23" cy="15" r="4" fill="${gems >= 4 ? '#ba68c8' : '#57432a'}" stroke="#fff2b8" stroke-width="0.9"/>
    </g>`,
    ruby: (x, y, s = 1, glow = 'red') => `<g transform="translate(${x} ${y}) scale(${s})">
      <circle cx="0" cy="0" r="24" fill="${glow === 'blue' ? '#70c4ff' : '#ff6b7a'}" opacity="0.32"/>
      <polygon points="0,-16 14,-5 9,14 -9,14 -14,-5" fill="${glow === 'blue' ? '#4fa8f5' : '#e0314a'}" stroke="#fff0f2" stroke-width="1.3" stroke-linejoin="round"/>
      <polygon points="0,-16 7,-5 0,4 -7,-5" fill="${glow === 'blue' ? '#9bd2ff' : '#ff8596'}" opacity="0.85"/>
      <polygon points="0,4 14,-5 9,14" fill="${glow === 'blue' ? '#2c7cc4' : '#a91c34'}" opacity="0.8"/>
      <circle cx="-4" cy="-7" r="2.2" fill="#fff"/>
    </g>`,
    fallingGems: (x, y) => `<g transform="translate(${x} ${y})">
      <polygon points="-58,-12 -50,-4 -54,6 -62,6 -66,-4" fill="#e84357" stroke="#fff" stroke-width="1"/>
      <circle cx="-18" cy="12" r="7" fill="#52b3f5" stroke="#fff" stroke-width="1"/>
      <path d="M22 -8 q10 -6 14 4 q-10 8 -14 -4 Z" fill="#ffd452" stroke="#fff" stroke-width="1"/>
      <polygon points="62,2 70,10 62,18 54,10" fill="#b779e8" stroke="#fff" stroke-width="1"/>
    </g>`,
    leavesPile: (x, y, s = 1, brushed = 0) => `<g transform="translate(${x} ${y}) scale(${s})">
      <ellipse cx="${brushed ? -22 : -8}" cy="2" rx="16" ry="7" fill="#70a357" stroke="#36572b" stroke-width="1.2" transform="rotate(-14 ${brushed ? -22 : -8} 2)"/>
      <ellipse cx="${brushed ? 24 : 10}" cy="4" rx="17" ry="7" fill="#b5a349" stroke="#5c4f1d" stroke-width="1.2" transform="rotate(12 ${brushed ? 24 : 10} 4)"/>
      <ellipse cx="${brushed ? -14 : 0}" cy="-4" rx="14" ry="6" fill="#4f8b52" stroke="#2d5230" stroke-width="1.2" transform="rotate(6 ${brushed ? -14 : 0} -4)"/>
    </g>`,
    fireflies: () => `<g>
      <circle cx="72" cy="76" r="8" fill="#ffe98a" opacity="0.22"/><circle cx="72" cy="76" r="2.2" fill="#fff6bd"/>
      <circle cx="148" cy="112" r="7" fill="#ffe98a" opacity="0.22"/><circle cx="148" cy="112" r="2" fill="#fff6bd"/>
      <circle cx="242" cy="84" r="9" fill="#ffe98a" opacity="0.24"/><circle cx="242" cy="84" r="2.4" fill="#fff6bd"/>
      <circle cx="326" cy="108" r="8" fill="#ffe98a" opacity="0.22"/><circle cx="326" cy="108" r="2.1" fill="#fff6bd"/>
      <circle cx="188" cy="166" r="7" fill="#ffe98a" opacity="0.2"/><circle cx="188" cy="166" r="1.9" fill="#fff6bd"/>
    </g>`,
    sparkles: (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})" fill="#fff2ad" stroke="#f2c44c" stroke-width="0.6">
      <path d="M0 -14 l2.4 7 l7 2.4 l-7 2.4 l-2.4 7 l-2.4 -7 l-7 -2.4 l7 -2.4 z"/>
      <path d="M18 4 l1.6 4.6 l4.6 1.6 l-4.6 1.6 l-1.6 4.6 l-1.6 -4.6 l-4.6 -1.6 l4.6 -1.6 z"/>
      <path d="M-18 8 l1.4 4 l4 1.4 l-4 1.4 l-1.4 4 l-1.4 -4 l-4 -1.4 l4 -1.4 z"/>
    </g>`,
    blueTrail: () => `<g fill="none" stroke-linecap="round">
      <path d="M108 178 Q186 124 316 146" stroke="#85ccff" stroke-width="8" opacity="0.28"/>
      <path d="M108 178 Q186 124 316 146" stroke="#d4efff" stroke-width="2.5" stroke-dasharray="6 7"/>
    </g>`
  },
  pics: {
    crown: '👑',
    magic: '✨',
    lantern: '🏮',
    forest: '🌲',
    squirrel: '🐿️',
    tree: '🌳',
    dark: '🌑',
    scared: '😨',
    brave: '💪',
    ruby: '💎',
    path: '🛤️',
    sea: '🌊',
    dragon: '🐉',
    gem: '💠',
    leaf: '🍂',
    friend: '🤝',
    home: '🏠',
    blue: '💙'
  },
  cover: A => A.forestScene(
    A.hollowTree(292, 168, 1.08, 0),
    A.lanternHalo(188, 166, 78),
    A.nola(148, 174, 1.15, 'crouch', 1, 1),
    A.pip(74, 198, 1.02, 'happy', 1),
    A.squirrel(256, 200, 1.0, 'brave', 1),
    A.ruby(206, 212, 0.92, 'red'),
    A.fireflies()
  ),
  cast: {
    m: { en: 'Princess Nola', zh: '諾拉公主', color: 'light-dark(#b03a48,#ff9aa5)' },
    p: { en: 'Pip', zh: '迷你龍皮普', color: 'light-dark(#2e7d62,#7de0bc)' },
    s: { en: 'Squirrel', zh: '小松鼠', color: 'light-dark(#9c5221,#f5b982)' }
  },
  pages: [
    {
      art: A => A.morningScene(
        A.crown(200, 96, 1.25, 0),
        A.fallingGems(200, 146),
        A.nola(118, 176, 1.05, 'stand', 1, 0),
        A.bubble(44, 62, 'Oh no!')
      ),
      e: [['n', 'A bright crown loses four magic gems.'], ['m', 'Oh no!']],
      c: [['n', 'One breezy morning, the kingdom crown shook and four glowing gems tumbled away.'], ['m', 'Oh no, Pip! Let us find them!']],
      z: '一個微風徐徐的早上，王國的王冠晃了晃，四顆發光的寶石掉不見了。「糟糕了，皮普！我們去找回來吧！」', ze: "閃亮的王冠掉了四顆魔法寶石。「糟糕！」"
    },
    {
      art: A => A.morningScene(
        A.nola(142, 176, 1.15, 'stand', 1, 1),
        A.pip(236, 196, 1.0, 'happy', -1),
        A.bubble(146, 38, 'Let us help!')
      ),
      e: [['n', 'Nola grabs her lantern.'], ['m', 'Step by step, let us help!']],
      c: [['n', 'Brave Princess Nola packed her warm lantern and smiled at tiny dragon Pip.'], ['m', 'Step by step, let us help!']],
      z: '勇敢的諾拉公主提好溫暖的燈籠，對迷你飛龍皮普笑一笑：「一步一步來，我們一起幫忙吧！」', ze: "諾拉拿起她的燈籠。「一步一步來，我們來幫忙！」"
    },
    {
      art: A => A.forestScene(
        A.nola(148, 176, 1.08, 'stand', 1, 1),
        A.pip(258, 196, 1.05, 'sneeze', -1),
        A.sparkles(230, 148, 1.1),
        A.bubble(266, 42, 'Achoo!')
      ),
      e: [['n', 'They walk into a quiet forest.'], ['p', 'Achoo! Sparkles fly!']],
      c: [['n', 'Together they walked down a mossy path into the twilight forest.'], ['p', 'Achoo! Oops, tiny golden sparkles popped out!']],
      z: "他們一起沿著長滿青苔的小路，走進傍晚的樹林。「哈啾！哎呀，小小的金色火花噴出來了！」", ze: "他們走進安靜的森林。「哈啾！金色火花飛出來了！」"
    },
    {
      art: A => A.forestScene(
        A.hollowTree(276, 168, 1.08, 0),
        A.squirrel(236, 198, 1.12, 'shy', 1),
        A.fireflies(),
        A.bubble(160, 42, 'It is dark.')
      ),
      e: [['n', 'A small squirrel hides near a tree.'], ['s', 'It is dark.']],
      c: [['n', 'Beside a tall hollow tree, a fluffy squirrel covered both eyes tightly.'], ['s', 'Oh, this forest feels too dark!']],
      z: '一棵高大的樹洞旁，毛茸茸的小松鼠緊緊摀著眼睛：「嗚，這座森林變得太暗了！」', ze: "一隻小松鼠躲在樹旁邊。「這裡好暗喔。」"
    },
    {
      art: A => A.forestScene(
        A.hollowTree(292, 168, 1.05, 0),
        A.lanternHalo(188, 164, 86),
        A.nola(148, 176, 1.12, 'crouch', 1, 1),
        A.pip(74, 198, 0.96, 'happy', 1),
        A.squirrel(254, 198, 1.04, 'shy', 1),
        A.bubble(140, 40, 'Do not be scared!')
      ),
      e: [['n', 'Nola shines her lantern.'], ['m', 'Do not be scared, little friend!']],
      c: [['n', 'Nola crouched gently and lifted her glowing lantern beside the shy squirrel.'], ['m', 'Do not be scared, little friend!']],
      z: '諾拉輕輕蹲下來，把發亮的燈籠舉到害羞的小松鼠身旁：「別害怕，小夥伴！」', ze: "諾拉用燈籠照亮四周。「別害怕，小朋友！」"
    },
    {
      art: A => A.forestScene(
        A.hollowTree(300, 168, 1.02, 0),
        A.lanternHalo(194, 174, 68),
        A.nola(126, 176, 1.06, 'crouch', 1, 1),
        A.squirrel(242, 196, 1.08, 'brave', 1),
        A.ruby(194, 214, 0.65, 'red'),
        A.leavesPile(194, 216, 1.1, 0),
        A.sparkles(194, 196, 0.8),
        A.bubble(210, 42, 'Look there!')
      ),
      e: [['n', 'The squirrel feels brave now.'], ['s', 'Look! Something shines in the leaves!']],
      c: [['n', 'Feeling safe and brave again, the little squirrel peeked down and pointed.'], ['s', 'Look there! Something red glows in the leaves!']],
      z: "小松鼠覺得安心又勇敢了，牠低下頭看一看，用手一指：「你們看那裡！樹葉裡有紅紅的東西在發光！」", ze: "小松鼠現在變勇敢了。「你們看！樹葉裡有東西在發光！」"
    },
    {
      art: A => A.forestScene(
        A.hollowTree(296, 168, 1.08, 0),
        A.lanternHalo(204, 194, 82),
        A.nola(146, 174, 1.14, 'crouch', 1, 1),
        A.pip(74, 198, 1.0, 'happy', 1),
        A.squirrel(262, 198, 1.0, 'brave', 1),
        A.leavesPile(204, 222, 1.12, 1),
        A.ruby(204, 212, 1.05, 'red'),
        A.sparkles(204, 186, 1.05),
        A.fireflies(),
        A.bubble(138, 38, 'A ruby!')
      ),
      e: [['n', 'They brush the soft leaves. It is a bright ruby!']],
      c: [['n', 'Gently, Nola brushed aside the soft fallen leaves and found the sparkling ruby!'], ['m', 'Hooray! The first magic gem!']],
      z: '諾拉輕輕撥開軟軟的落葉，找到了閃閃發亮的紅寶石！「耶！第一顆魔法寶石！」', ze: "他們撥開軟軟的樹葉。是一顆閃亮的紅寶石！"
    },
    {
      art: A => A.forestScene(
        A.hollowTree(286, 168, 1.1, 0),
        A.nola(134, 174, 1.08, 'stand', 1, 1),
        A.pip(66, 196, 0.96, 'happy', 1),
        A.squirrel(212, 196, 1.06, 'brave', -1),
        A.bubble(166, 40, 'Home is up!')
      ),
      e: [['n', 'Wait! Where is home? The squirrel points up the tree.']],
      c: [['n', 'Suddenly, the squirrel yawned and looked up at the high oak branch.'], ['m', 'Let us light your way back home!']],
      z: "忽然，小松鼠打了個哈欠，抬頭望向高高的橡樹枝：「我們來照亮你回家的路吧！」", ze: "等一下！家在哪裡呢？小松鼠指著樹上。"
    },
    {
      art: A => A.forestScene(
        A.hollowTree(286, 168, 1.1, 1),
        A.lanternHalo(286, 128, 66),
        A.nola(138, 174, 1.1, 'cheer', 1, 1),
        A.pip(74, 196, 0.98, 'happy', 1),
        A.squirrel(268, 131, 0.86, 'brave', 1),
        A.sparkles(318, 122, 0.8),
        A.bubble(226, 38, 'Thank you!')
      ),
      e: [['n', 'Nola lights the path.'], ['s', 'Thank you, brave Nola and Pip!']],
      c: [['n', 'With a warm golden glow, Nola guided the squirrel safely to his cozy door.'], ['s', 'Thank you, brave friends!']],
      z: '藉著溫暖的金色光芒，諾拉送小松鼠平安回到舒適的樹洞門口。「謝謝你們，勇敢的朋友！」', ze: "諾拉照亮小路。「謝謝你們，勇敢的諾拉和皮普！」"
    },
    {
      art: A => A.seaScene(
        A.blueTrail(),
        A.nola(106, 174, 1.12, 'stand', 1, 0),
        A.ruby(108, 174, 0.62, 'blue'),
        A.pip(178, 196, 0.98, 'happy', 1),
        A.crown(82, 72, 0.85, 1),
        A.sparkles(312, 144, 1.05),
        A.bubble(204, 38, 'To the sea!')
      ),
      e: [['n', 'One ruby shines blue! Next stop is the sunny sea.']],
      c: [['n', "Safe on Nola's badge, the ruby flashed a shimmering blue trail toward the sea."], ['p', 'Next stop, the blue ocean!']],
      z: '紅寶石在諾拉的徽章上閃出一道藍藍的微光，指向遠方的大海。「下一站，藍色大海囉！」', ze: "一顆紅寶石發出藍光！下一站，是陽光普照的大海。"
    }
  ],
  dict: {
    a: { ipa: '/ə/', en: 'one', zh: '一個、一座' },
    achoo: { ipa: '/əˈtʃuː/', en: 'the funny sound of a sneeze', zh: '哈啾（打噴嚏聲）' },
    again: { ipa: '/əˈɡɛn/', en: 'one more time', zh: '再一次' },
    and: { ipa: '/ænd/', en: 'also; together with', zh: '和、而且' },
    aside: { ipa: '/əˈsaɪd/', en: 'to the side', zh: '撥到一旁' },
    at: { ipa: '/æt/', en: 'pointing toward a place or person', zh: '對著、在' },
    away: { ipa: '/əˈweɪ/', en: 'far off from here', zh: '掉走、遠去' },
    back: { ipa: '/bæk/', en: 'returning to where one lives', zh: '回去' },
    badge: { ipa: '/bædʒ/', en: 'a small shiny pin worn on clothes', zh: '徽章' },
    be: { ipa: '/biː/', en: 'to feel a certain way', zh: '是、變得' },
    beside: { ipa: '/bɪˈsaɪd/', en: 'right next to', zh: '在⋯⋯旁邊' },
    blue: { ipa: '/bluː/', en: 'the color of the sky and sea', zh: '藍色的' },
    both: { ipa: '/boʊθ/', en: 'the two together', zh: '兩隻都' },
    branch: { ipa: '/bræntʃ/', en: 'a wooden arm growing from a tree', zh: '樹枝' },
    brave: { ipa: '/breɪv/', en: 'ready to try even when something feels scary', zh: '勇敢的', k: 1 },
    breezy: { ipa: '/ˈbriːzi/', en: 'with a gentle cool wind', zh: '微風徐徐的' },
    bright: { ipa: '/braɪt/', en: 'full of shining light', zh: '明亮的' },
    brush: { ipa: '/brʌʃ/', en: 'to sweep gently away with hands', zh: '輕輕撥開' },
    brushed: { ipa: '/brʌʃt/', en: 'swept gently aside', zh: '撥開了（brush 的過去式）' },
    by: { ipa: '/baɪ/', en: 'one after another (step by step)', zh: '一步一步（step by step）' },
    covered: { ipa: '/ˈkʌvərd/', en: 'hid by placing hands over', zh: '摀住（cover 的過去式）' },
    cozy: { ipa: '/ˈkoʊzi/', en: 'warm, safe, and comfortable', zh: '舒適溫暖的' },
    crouched: { ipa: '/kraʊtʃt/', en: 'bent down low to get closer', zh: '蹲下來（crouch 的過去式）' },
    crown: { ipa: '/kraʊn/', en: 'a shiny golden hat worn by royalty', zh: '王冠', k: 1 },
    dark: { ipa: '/dɑːrk/', en: 'having very little light', zh: '黑暗的', k: 1 },
    do: { ipa: '/duː/', en: 'a helper word used in commands', zh: '（助動詞）不要' },
    door: { ipa: '/dɔːr/', en: 'the opening used to enter a home', zh: '門、家門' },
    down: { ipa: '/daʊn/', en: 'toward the ground', zh: '往下' },
    dragon: { ipa: '/ˈdræɡən/', en: 'a cute magical creature with wings', zh: '飛龍' },
    eyes: { ipa: '/aɪz/', en: 'the parts used to see', zh: '眼睛（eye 的複數）' },
    fallen: { ipa: '/ˈfɔːlən/', en: 'dropped down from the trees', zh: '掉落的（fall 的過去分詞）' },
    feeling: { ipa: '/ˈfiːlɪŋ/', en: 'having a mood inside', zh: '覺得（feel 的現在分詞）' },
    feels: { ipa: '/fiːlz/', en: 'seems or senses a certain way', zh: '感覺（feel 的第三人稱單數）' },
    find: { ipa: '/faɪnd/', en: 'to look for and see what was lost', zh: '找到' },
    first: { ipa: '/fɜːrst/', en: 'number one in order', zh: '第一顆' },
    flashed: { ipa: '/flæʃt/', en: 'shone brightly for a moment', zh: '閃出一道光（flash 的過去式）' },
    fluffy: { ipa: '/ˈflʌfi/', en: 'soft and furry like a puff', zh: '毛茸茸的' },
    fly: { ipa: '/flaɪ/', en: 'to float or shoot through the air', zh: '飛起來' },
    forest: { ipa: '/ˈfɔːrɪst/', en: 'a big woods full of tall trees', zh: '森林', k: 1 },
    found: { ipa: '/faʊnd/', en: 'saw and picked up something lost', zh: '找到了（find 的過去式）' },
    four: { ipa: '/fɔːr/', en: 'the number 4', zh: '四' },
    friend: { ipa: '/frɛnd/', en: 'someone kind you care about', zh: '朋友' },
    friends: { ipa: '/frɛndz/', en: 'more than one kind pal', zh: '朋友們（friend 的複數）' },
    gem: { ipa: '/dʒɛm/', en: 'a shiny colorful jewel', zh: '寶石' },
    gems: { ipa: '/dʒɛmz/', en: 'shiny colorful jewels', zh: '寶石們（gem 的複數）' },
    gently: { ipa: '/ˈdʒɛntli/', en: 'in a soft and careful way', zh: '輕輕地' },
    glow: { ipa: '/ɡloʊ/', en: 'a soft warm shine', zh: '微光、光芒' },
    glowing: { ipa: '/ˈɡloʊɪŋ/', en: 'shining with soft warm light', zh: '發亮的' },
    glows: { ipa: '/ɡloʊz/', en: 'shines softly', zh: '發光（glow 的第三人稱單數）' },
    golden: { ipa: '/ˈɡoʊldən/', en: 'warm bright yellow like gold', zh: '金色的' },
    grabs: { ipa: '/ɡræbz/', en: 'takes hold of quickly', zh: '拿好、抓住（grab 的第三人稱單數）' },
    guided: { ipa: '/ˈɡaɪdɪd/', en: 'led the way safely', zh: '引導、護送（guide 的過去式）' },
    help: { ipa: '/hɛlp/', en: 'to do something kind for others', zh: '幫忙' },
    her: { ipa: '/hɜːr/', en: 'belonging to a girl', zh: '她的' },
    hides: { ipa: '/haɪdz/', en: 'stays tucked out of sight', zh: '躲起來（hide 的第三人稱單數）' },
    high: { ipa: '/haɪ/', en: 'far up from the ground', zh: '高高的' },
    his: { ipa: '/hɪz/', en: 'belonging to him', zh: '牠的' },
    hollow: { ipa: '/ˈhɑːloʊ/', en: 'having a cozy open space inside', zh: '中空的（樹洞）' },
    home: { ipa: '/hoʊm/', en: 'the cozy place where you live', zh: '家' },
    hooray: { ipa: '/hʊˈreɪ/', en: 'a happy cheer', zh: '太棒了、耶' },
    in: { ipa: '/ɪn/', en: 'inside of', zh: '在⋯⋯裡面' },
    into: { ipa: '/ˈɪntuː/', en: 'moving inside a place', zh: '走進' },
    is: { ipa: '/ɪz/', en: 'being right now', zh: '是' },
    it: { ipa: '/ɪt/', en: 'that thing or place', zh: '它' },
    kingdom: { ipa: '/ˈkɪŋdəm/', en: 'a land where a princess lives', zh: '王國' },
    lantern: { ipa: '/ˈlæntərn/', en: 'a warm light you carry in your hand', zh: '燈籠', k: 1 },
    leaves: { ipa: '/liːvz/', en: 'the flat parts that grow on trees', zh: '樹葉（leaf 的複數）' },
    let: { ipa: '/lɛt/', en: 'used in let us to invite others', zh: '讓（let us 我們一起）' },
    lifted: { ipa: '/ˈlɪftɪd/', en: 'raised up higher', zh: '舉起（lift 的過去式）' },
    light: { ipa: '/laɪt/', en: 'to shine brightness on a path', zh: '照亮' },
    lights: { ipa: '/laɪts/', en: 'makes bright so you can see', zh: '照亮（light 的第三人稱單數）' },
    little: { ipa: '/ˈlɪtəl/', en: 'small and cute', zh: '小小的' },
    look: { ipa: '/lʊk/', en: 'use your eyes to see', zh: '看' },
    looked: { ipa: '/lʊkt/', en: 'turned eyes toward something', zh: '望向（look 的過去式）' },
    loses: { ipa: '/ˈluːzɪz/', en: 'drops or cannot find', zh: '弄丟（lose 的第三人稱單數）' },
    magic: { ipa: '/ˈmædʒɪk/', en: 'special glowing wonder power', zh: '魔法', k: 1 },
    morning: { ipa: '/ˈmɔːrnɪŋ/', en: 'the early part of the day', zh: '早上' },
    mossy: { ipa: '/ˈmɔːsi/', en: 'covered in soft green moss', zh: '長滿青苔的' },
    near: { ipa: '/nɪr/', en: 'close by', zh: '靠近、在⋯⋯旁' },
    next: { ipa: '/nɛkst/', en: 'coming right after this one', zh: '下一個' },
    no: { ipa: '/noʊ/', en: 'used in oh no for surprise', zh: '不（oh no 糟糕）' },
    nola: { ipa: '/ˈnoʊlə/', en: 'the brave young princess', zh: '諾拉公主' },
    "nola's": { ipa: '/ˈnoʊləz/', en: 'belonging to Princess Nola', zh: '諾拉的' },
    not: { ipa: '/nɑːt/', en: 'used to say no or stop', zh: '不、不要' },
    now: { ipa: '/naʊ/', en: 'at this moment', zh: '現在' },
    oak: { ipa: '/oʊk/', en: 'a strong, tall forest tree', zh: '橡樹' },
    ocean: { ipa: '/ˈoʊʃən/', en: 'a very big blue sea', zh: '海洋' },
    oh: { ipa: '/oʊ/', en: 'a sound of surprise or worry', zh: '喔、哎呀' },
    on: { ipa: '/ɑːn/', en: 'resting over the top of', zh: '在⋯⋯上面' },
    one: { ipa: '/wʌn/', en: 'the number 1', zh: '一、一顆' },
    oops: { ipa: '/uːps/', en: 'a silly sound after a small surprise', zh: '哎呀' },
    out: { ipa: '/aʊt/', en: 'moving from inside to outside', zh: '出來' },
    packed: { ipa: '/pækt/', en: 'got ready and brought along', zh: '打包、準備好（pack 的過去式）' },
    path: { ipa: '/pæθ/', en: 'a small trail to walk along', zh: '小路', k: 1 },
    peeked: { ipa: '/piːkt/', en: 'took a quick look down', zh: '探頭看（peek 的過去式）' },
    pip: { ipa: '/pɪp/', en: 'Nola\'s tiny green dragon buddy', zh: '皮普（小飛龍）' },
    pointed: { ipa: '/ˈpɔɪntɪd/', en: 'used a finger or paw to show', zh: '指著（point 的過去式）' },
    points: { ipa: '/pɔɪnts/', en: 'shows the way with a paw', zh: '指著（point 的第三人稱單數）' },
    popped: { ipa: '/pɑːpt/', en: 'burst out with a cute pop', zh: '蹦出來（pop 的過去式）' },
    princess: { ipa: '/ˈprɪnsɪs/', en: 'a young royal helper and leader', zh: '公主' },
    quiet: { ipa: '/ˈkwaɪət/', en: 'calm with soft sounds', zh: '安靜的' },
    red: { ipa: '/rɛd/', en: 'the bright color of a ruby', zh: '紅色的' },
    ruby: { ipa: '/ˈruːbi/', en: 'a sparkling red gemstone', zh: '紅寶石', k: 1 },
    safe: { ipa: '/seɪf/', en: 'protected and out of trouble', zh: '安心的、安全的' },
    safely: { ipa: '/ˈseɪfli/', en: 'without any danger', zh: '平安地' },
    scared: { ipa: '/skɛrd/', en: 'feeling a little afraid', zh: '害怕的', k: 1 },
    sea: { ipa: '/siː/', en: 'a wide body of blue water', zh: '大海', k: 1 },
    shimmering: { ipa: '/ˈʃɪmərɪŋ/', en: 'glowing softly like twinkling light', zh: '閃閃發光的' },
    shines: { ipa: '/ʃaɪnz/', en: 'gives off bright light', zh: '閃亮、照耀（shine 的第三人稱單數）' },
    shook: { ipa: '/ʃʊk/', en: 'moved quickly back and forth', zh: '晃動（shake 的過去式）' },
    shy: { ipa: '/ʃaɪ/', en: 'a bit quiet and nervous at first', zh: '害羞的' },
    small: { ipa: '/smɔːl/', en: 'not big; little', zh: '小小的' },
    smiled: { ipa: '/smaɪld/', en: 'made a warm happy face', zh: '微笑了（smile 的過去式）' },
    soft: { ipa: '/sɔːft/', en: 'gentle to touch', zh: '軟軟的、輕柔的' },
    something: { ipa: '/ˈsʌmθɪŋ/', en: 'a thing not named yet', zh: '某個東西' },
    sparkles: { ipa: '/ˈspɑːrkəlz/', en: 'tiny bright flashes of light', zh: '小火花、亮晶晶' },
    sparkling: { ipa: '/ˈspɑːrklɪŋ/', en: 'shining with bright little dots', zh: '閃閃發亮的' },
    squirrel: { ipa: '/ˈskwɜːrəl/', en: 'a small furry animal with a big tail', zh: '小松鼠', k: 1 },
    step: { ipa: '/stɛp/', en: 'one foot move forward', zh: '一步' },
    stop: { ipa: '/stɑːp/', en: 'a place to visit on a trip', zh: '一站' },
    suddenly: { ipa: '/ˈsʌdənli/', en: 'all at once; unexpectedly', zh: '忽然' },
    sunny: { ipa: '/ˈsʌni/', en: 'bright with warm sunshine', zh: '陽光普照的' },
    tall: { ipa: '/tɔːl/', en: 'reaching high up', zh: '高大的' },
    thank: { ipa: '/θæŋk/', en: 'to say nice words for help', zh: '謝謝' },
    the: { ipa: '/ðə/', en: 'pointing to a specific thing', zh: '這、那' },
    them: { ipa: '/ðɛm/', en: 'those things or friends', zh: '它們、他們' },
    there: { ipa: '/ðɛr/', en: 'in that spot', zh: '那裡' },
    they: { ipa: '/ðeɪ/', en: 'those friends together', zh: '他們' },
    this: { ipa: '/ðɪs/', en: 'the one right here', zh: '這座、這個' },
    tightly: { ipa: '/ˈtaɪtli/', en: 'held very close and firm', zh: '緊緊地' },
    tiny: { ipa: '/ˈtaɪni/', en: 'very, very small', zh: '迷你的、小小的' },
    to: { ipa: '/tuː/', en: 'toward a place or person', zh: '到、去' },
    together: { ipa: '/təˈɡɛðər/', en: 'side by side with friends', zh: '一起' },
    too: { ipa: '/tuː/', en: 'more than wanted', zh: '太⋯⋯' },
    toward: { ipa: '/təˈwɔːrd/', en: 'in the direction of', zh: '朝向' },
    trail: { ipa: '/treɪl/', en: 'a glowing line or path to follow', zh: '光徑、小徑' },
    tree: { ipa: '/triː/', en: 'a tall plant with a trunk and leaves', zh: '大樹', k: 1 },
    tumbled: { ipa: '/ˈtʌmbəld/', en: 'rolled and fell playfully', zh: '滾落（tumble 的過去式）' },
    twilight: { ipa: '/ˈtwaɪlaɪt/', en: 'the soft warm light at dusk', zh: '暮色、傍晚' },
    up: { ipa: '/ʌp/', en: 'toward a higher place', zh: '向上' },
    us: { ipa: '/ʌs/', en: 'you and me together', zh: '我們' },
    wait: { ipa: '/weɪt/', en: 'stop for a second', zh: '等一下' },
    walk: { ipa: '/wɔːk/', en: 'to move along step by step', zh: '走' },
    walked: { ipa: '/wɔːkt/', en: 'moved along step by step', zh: '走了（walk 的過去式）' },
    warm: { ipa: '/wɔːrm/', en: 'cozy and gently heated', zh: '溫暖的' },
    way: { ipa: '/weɪ/', en: 'the road or path home', zh: '路' },
    where: { ipa: '/wɛr/', en: 'asking which place', zh: '在哪裡' },
    with: { ipa: '/wɪð/', en: 'having or alongside', zh: '帶著、用' },
    yawned: { ipa: '/jɔːnd/', en: 'opened the mouth wide when sleepy', zh: '打了哈欠（yawn 的過去式）' },
    you: { ipa: '/juː/', en: 'the friend I am talking to', zh: '你、你們' },
    your: { ipa: '/jʊr/', en: 'belonging to you', zh: '你的' }
  },
  quiz: [
    ['How many magic gems fall from the crown?', '王冠掉了幾顆魔法寶石？', [['Two', '兩顆'], ['Four', '四顆'], ['Six', '六顆']], 1],
    ['What does Nola carry into the dark forest?', '諾拉帶著什麼走進黑暗的森林？', [['A warm lantern', '溫暖的燈籠'], ['A big umbrella', '大雨傘'], ['A toy drum', '小鼓']], 0],
    ['Who is hiding beside the tall hollow tree?', '誰躲在高大的樹洞旁邊？', [['A sleepy bear', '愛睡覺的熊'], ['A tiny fish', '小魚'], ['A small squirrel', '小松鼠']], 2],
    ['Where do they find the bright ruby?', '他們在哪裡找到閃亮的紅寶石？', [['In the soft leaves', '軟軟的樹葉裡'], ['Inside a pond', '池塘裡面'], ['On a cloud', '雲朵上面']], 0],
    ['Where does the ruby blue light point next?', '紅寶石閃出的藍光指向哪裡？', [['A snowy hill', '雪山'], ['The sunny sea', '陽光普照的大海'], ['A tall castle', '高高的城堡']], 1]
  ],
  plan: [
    ['Day 1', '大人唸、孩子聽。打開中文輔助，邊唸邊指字，先認識 crown、lantern、squirrel、ruby 四個字。'],
    ['Day 2', '只唸 Easy 版並跟著喊口頭禪 "Step by step, let us help!"，順便模仿皮普打噴嚏 Achoo!。'],
    ['Day 3', '關閉中文輔助，一起挑戰點讀單字卡，找出書中 12 個重點字並大聲唸出來。'],
    ['Day 4', '角色扮演！一人當勇敢的諾拉公主舉起燈籠，一人當怕黑的小松鼠與愛打噴嚏的皮普。'],
    ['Day 5', '切換 Challenge 版聽朗讀並完成 5 題小測驗；最後問孩子「你猜 EP2 大海裡會有什麼寶石呢？」。']
  ]
});
