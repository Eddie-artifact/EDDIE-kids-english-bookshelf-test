/* 書本資料：The Singing Pearl（會唱歌的珍珠，原創系列 Princess Nola 第 2 集；沿用溫暖水粉繪本風 SVG；文字與插圖原創，不含孩子姓名或照片） */
window.BOOKS = window.BOOKS || [];
window.BOOKS.push({
  id: 'princess-ep2-pearl',
  title: 'The Singing Pearl',
  titleZh: '會唱歌的珍珠',
  meta: {
    age: ['lv1', 'lv2'],
    genre: ['original'],
    series: { id: 'princess-nola', title: 'Princess Nola', titleZh: '諾拉公主', ep: 2 }
  },
  tags: ['10 pages', 'Easy / Challenge'],
  art: {
    /* ===== 沿用 EP1 溫暖水粉繪本風（梯度 ID 前綴用 pep- 避免同頁書櫃衝突） ===== */
    beachScene: (...g) => `<svg viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="warm gouache sunny beach scene">
      <defs>
        <linearGradient id="pep-b-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#5da6bd"/>
          <stop offset="56%" stop-color="#b8dcd5"/>
          <stop offset="100%" stop-color="#f9e3ae"/>
        </linearGradient>
        <radialGradient id="pep-b-sun" cx="78%" cy="22%" r="40%">
          <stop offset="0%" stop-color="#fff7cc" stop-opacity="0.95"/>
          <stop offset="55%" stop-color="#f8d275" stop-opacity="0.32"/>
          <stop offset="100%" stop-color="#f8d275" stop-opacity="0"/>
        </radialGradient>
        <linearGradient id="pep-b-sea" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#4898b8"/>
          <stop offset="100%" stop-color="#286c91"/>
        </linearGradient>
        <linearGradient id="pep-b-sand" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#efd198"/>
          <stop offset="100%" stop-color="#cda267"/>
        </linearGradient>
      </defs>
      <rect width="400" height="260" fill="url(#pep-b-sky)"/>
      <rect width="400" height="260" fill="url(#pep-b-sun)"/>
      <circle cx="316" cy="58" r="24" fill="#fff2ba" opacity="0.92"/>
      <g fill="#fffdf2" opacity="0.72">
        <ellipse cx="82" cy="54" rx="28" ry="12"/>
        <ellipse cx="102" cy="48" rx="20" ry="10"/>
        <ellipse cx="222" cy="66" rx="24" ry="9"/>
      </g>
      <path d="M-10 144 Q88 122 162 146 L162 172 L-10 172 Z" fill="#5e9670" opacity="0.78"/>
      <rect x="0" y="146" width="400" height="58" fill="url(#pep-b-sea)"/>
      <g stroke="#d8f2fc" stroke-width="2.2" stroke-linecap="round" fill="none" opacity="0.7">
        <path d="M24 162 q26 -6 52 0"/>
        <path d="M126 172 q34 -6 68 0"/>
        <path d="M250 160 q30 -5 60 0"/>
        <path d="M310 178 q32 -6 64 0"/>
      </g>
      <path d="M-10 192 Q115 178 238 196 T410 188 L410 260 L-10 260 Z" fill="#f7f4e8" opacity="0.8"/>
      <path d="M-10 200 Q118 186 244 204 T410 196 L410 260 L-10 260 Z" fill="url(#pep-b-sand)"/>
      <g fill="#b58952" opacity="0.45">
        <circle cx="56" cy="232" r="2.2"/>
        <circle cx="132" cy="242" r="2.5"/>
        <circle cx="288" cy="236" r="2.2"/>
        <circle cx="348" cy="226" r="2"/>
      </g>
      ${g.join('')}
    </svg>`,
    tidePoolScene: (...g) => `<svg viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="warm gouache glowing tide pool scene">
      <defs>
        <linearGradient id="pep-t-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#3c7a96"/>
          <stop offset="56%" stop-color="#8ec5c9"/>
          <stop offset="100%" stop-color="#f7dfa5"/>
        </linearGradient>
        <radialGradient id="pep-t-pool" cx="52%" cy="54%" r="54%">
          <stop offset="0%" stop-color="#c4f3f0"/>
          <stop offset="48%" stop-color="#5ab4c4"/>
          <stop offset="100%" stop-color="#2c6f8c"/>
        </radialGradient>
        <linearGradient id="pep-t-rim" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#8c7a61"/>
          <stop offset="100%" stop-color="#61523f"/>
        </linearGradient>
      </defs>
      <rect width="400" height="260" fill="url(#pep-t-sky)"/>
      <rect x="0" y="138" width="400" height="32" fill="#3b82a3"/>
      <path d="M-10 158 Q96 146 200 158 T410 154 L410 260 L-10 260 Z" fill="url(#pep-t-rim)"/>
      <ellipse cx="204" cy="208" rx="158" ry="42" fill="#dfcb9c" opacity="0.6"/>
      <ellipse cx="204" cy="206" rx="146" ry="36" fill="url(#pep-t-pool)" stroke="#a8dce0" stroke-width="2" opacity="0.96"/>
      <g stroke="#e0faf8" stroke-width="1.8" fill="none" opacity="0.65">
        <ellipse cx="204" cy="206" rx="92" ry="20"/>
        <ellipse cx="204" cy="206" rx="54" ry="12"/>
      </g>
      <g fill="#5b8c60" opacity="0.82">
        <ellipse cx="36" cy="186" rx="28" ry="12"/>
        <ellipse cx="364" cy="184" rx="30" ry="13"/>
        <ellipse cx="78" cy="242" rx="24" ry="9"/>
        <ellipse cx="332" cy="244" rx="26" ry="10"/>
      </g>
      ${g.join('')}
    </svg>`,
    sunsetSeaScene: (...g) => `<svg viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="warm gouache sunset sea and distant meadow hills">
      <defs>
        <linearGradient id="pep-s-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#2c5d72"/>
          <stop offset="50%" stop-color="#87b2b5"/>
          <stop offset="100%" stop-color="#f8d892"/>
        </linearGradient>
        <linearGradient id="pep-s-sea" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#4e94b5"/>
          <stop offset="100%" stop-color="#225e84"/>
        </linearGradient>
        <linearGradient id="pep-s-hill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#6fa36b"/>
          <stop offset="100%" stop-color="#3c724d"/>
        </linearGradient>
      </defs>
      <rect width="400" height="260" fill="url(#pep-s-sky)"/>
      <circle cx="298" cy="116" r="32" fill="#fff0b8" opacity="0.92"/>
      <rect x="0" y="148" width="400" height="112" fill="url(#pep-s-sea)"/>
      <path d="M250 156 Q315 128 410 144 L410 186 L250 186 Z" fill="url(#pep-s-hill)" opacity="0.82"/>
      <g stroke="#ffe8a8" fill="none" stroke-width="2" stroke-linecap="round" opacity="0.58">
        <path d="M242 170 q28 -5 56 0"/>
        <path d="M266 190 q34 -5 68 0"/>
        <path d="M234 214 q38 -5 76 0"/>
      </g>
      <path d="M-10 184 Q120 172 198 206 L224 260 L-10 260 Z" fill="#efd097"/>
      <path d="M-10 204 Q112 194 182 224 L198 260 L-10 260 Z" fill="#c79b60"/>
      ${g.join('')}
    </svg>`,
    pearlHalo: (x, y, r = 64) => `<g>
      <defs>
        <radialGradient id="pep-halo" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#e8f9ff" stop-opacity="0.88"/>
          <stop offset="48%" stop-color="#76c7ff" stop-opacity="0.34"/>
          <stop offset="100%" stop-color="#76c7ff" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <circle cx="${x}" cy="${y}" r="${r}" fill="url(#pep-halo)"/>
    </g>`,
    nola: (x, y, s = 1, pose = 'stand', facing = 1, holdLantern = 0, hasPearl = 0) => {
      const isCrouch = pose === 'crouch';
      const isCheer = pose === 'cheer';
      const dy = isCrouch ? 14 : 0;
      const armPath = isCheer
        ? `M12 -12 C22 -18 28 -26 30 -32`
        : (isCrouch ? `M12 -12 C22 -8 28 -2 34 2` : `M12 -12 C22 -6 26 2 30 6`);
      const handX = isCheer ? 30 : (isCrouch ? 34 : 30);
      const handY = isCheer ? -32 : (isCrouch ? 2 : 6);
      const lanternSvg = holdLantern ? `<g transform="translate(${handX} ${handY - 2})">
        <circle cx="0" cy="12" r="24" fill="#ffe17d" opacity="0.24"/>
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
        ${hasPearl ? `<circle cx="5" cy="-2" r="2.8" fill="#7cc8ff" stroke="#f7f2cf" stroke-width="1"/>` : ''}
        <path d="${armPath}" fill="none" stroke="#df7771" stroke-width="7" stroke-linecap="round"/>
        <circle cx="${handX}" cy="${handY}" r="4.5" fill="#f8d4b7" stroke="#6b4430" stroke-width="1.1"/>
        <path d="M-12 -10 C-22 -2 -14 14 -6 10" fill="none" stroke="#df7771" stroke-width="6.5" stroke-linecap="round"/>
        <circle cx="0" cy="-34" r="17" fill="#f8d4b7" stroke="#6b4430" stroke-width="1.4"/>
        <path d="M-17 -35 C-18 -54 14 -58 17 -36 C12 -43 -4 -44 -17 -35 Z" fill="#703d24" stroke="#472617" stroke-width="1.4"/>
        <path d="M-14 -45 L-8 -56 L0 -48 L8 -57 L14 -45 Z" fill="#f3c54a" stroke="#7d5616" stroke-width="1.3" stroke-linejoin="round"/>
        <circle cx="-4" cy="-49" r="2" fill="#e64553"/>
        ${hasPearl ? `<circle cx="4" cy="-49" r="2.1" fill="#5fb8ff"/>` : ''}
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
      ${mood === 'push'
        ? `<circle cx="10" cy="-15" r="2.8" fill="#23332d"/><circle cx="11" cy="-16" r="1" fill="#fff"/><path d="M12 -7 q3 -1 6 1" fill="none" stroke="#2d5f4c" stroke-width="1.5" stroke-linecap="round"/>`
        : `<circle cx="10" cy="-15" r="3" fill="#23332d"/><circle cx="11" cy="-16" r="1.1" fill="#fff"/><path d="M12 -7 q3 2.5 6 0" fill="none" stroke="#2d5f4c" stroke-width="1.4" stroke-linecap="round"/>`}
    </g>`,
    crab: (x, y, s = 1, mood = 'shy', facing = 1) => `<g transform="translate(${x} ${y}) scale(${s * facing} ${s})">
      <g stroke="#8f3d23" stroke-width="3" stroke-linecap="round" fill="none">
        <path d="M-16 8 L-28 16"/><path d="M-14 14 L-24 22"/><path d="M-8 16 L-14 25"/>
        <path d="M16 8 L28 16"/><path d="M14 14 L24 22"/><path d="M8 16 L14 25"/>
      </g>
      <path d="M-18 2 C-30 -6 -32 -18 -22 -22" fill="none" stroke="#d9623b" stroke-width="5" stroke-linecap="round"/>
      <circle cx="-23" cy="-24" r="8" fill="#e57249" stroke="#7d321c" stroke-width="1.4"/>
      <path d="M-24 -30 L-20 -23 L-27 -24 Z" fill="#f7e1cb"/>
      <path d="M18 2 C30 -6 32 ${mood === 'happy' ? -22 : -14} 24 ${mood === 'happy' ? -26 : -18}" fill="none" stroke="#d9623b" stroke-width="5" stroke-linecap="round"/>
      <circle cx="24" cy="${mood === 'happy' ? -27 : -19}" r="8" fill="#e57249" stroke="#7d321c" stroke-width="1.4"/>
      <path d="M25 ${mood === 'happy' ? -33 : -25} L21 ${mood === 'happy' ? -26 : -18} L28 ${mood === 'happy' ? -27 : -19} Z" fill="#f7e1cb"/>
      <ellipse cx="0" cy="6" rx="22" ry="15" fill="#e57249" stroke="#7d321c" stroke-width="1.6"/>
      <ellipse cx="-6" cy="0" rx="8" ry="4" fill="#f7a77c" opacity="0.55"/>
      <line x1="-7" y1="-8" x2="-8" y2="-16" stroke="#7d321c" stroke-width="2.4" stroke-linecap="round"/>
      <line x1="7" y1="-8" x2="8" y2="-16" stroke="#7d321c" stroke-width="2.4" stroke-linecap="round"/>
      <circle cx="-8" cy="-16" r="4.2" fill="#fff" stroke="#7d321c" stroke-width="1.2"/>
      <circle cx="8" cy="-16" r="4.2" fill="#fff" stroke="#7d321c" stroke-width="1.2"/>
      <circle cx="-8" cy="-16" r="2.1" fill="#2b201d"/>
      <circle cx="8" cy="-16" r="2.1" fill="#2b201d"/>
      <ellipse cx="-12" cy="8" rx="3.2" ry="2" fill="#f5a596" opacity="0.65"/>
      <ellipse cx="12" cy="8" rx="3.2" ry="2" fill="#f5a596" opacity="0.65"/>
      ${mood === 'shy'
        ? `<path d="M-4 10 q4 -3 8 0" fill="none" stroke="#662717" stroke-width="1.6" stroke-linecap="round"/>`
        : `<path d="M-6 8 q6 6 12 0" fill="none" stroke="#662717" stroke-width="1.7" stroke-linecap="round"/>`}
    </g>`,
    rock: (x, y, s = 1, mossy = 1) => `<g transform="translate(${x} ${y}) scale(${s})">
      <ellipse cx="0" cy="14" rx="28" ry="7" fill="#4f3e2d" opacity="0.3"/>
      <path d="M-24 12 C-28 -4 -14 -18 2 -18 C18 -18 28 -4 24 12 Z" fill="#8f867b" stroke="#4d453d" stroke-width="1.8" stroke-linejoin="round"/>
      <ellipse cx="-6" cy="-7" rx="10" ry="5" fill="#b4aca1" opacity="0.5"/>
      ${mossy ? `<path d="M-16 -10 Q-4 -20 12 -12 Q4 -5 -16 -10 Z" fill="#639660" opacity="0.85"/>` : ''}
    </g>`,
    clamShell: (x, y, s = 1, open = 1) => `<g transform="translate(${x} ${y}) scale(${s})">
      <defs>
        <linearGradient id="pep-sh-top" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#f7dce8"/>
          <stop offset="50%" stop-color="#d8e6f5"/>
          <stop offset="100%" stop-color="#c4eee3"/>
        </linearGradient>
      </defs>
      <ellipse cx="0" cy="24" rx="46" ry="12" fill="#215e78" opacity="0.32"/>
      ${open
        ? `<path d="M-40 12 C-44 -28 -22 -44 0 -46 C22 -44 44 -28 40 12 Z" fill="url(#pep-sh-top)" stroke="#685873" stroke-width="1.8"/>
           <g stroke="#9fb2c7" stroke-width="1.4" opacity="0.6">
             <line x1="0" y1="10" x2="-26" y2="-28"/><line x1="0" y1="10" x2="-10" y2="-40"/>
             <line x1="0" y1="10" x2="10" y2="-40"/><line x1="0" y1="10" x2="26" y2="-28"/>
           </g>
           <path d="M-44 8 C-34 28 34 28 44 8 C26 18 -26 18 -44 8 Z" fill="#e8d6ec" stroke="#685873" stroke-width="1.8"/>
           <ellipse cx="0" cy="11" rx="34" ry="8" fill="#f7eef9"/>`
        : `<path d="M-38 14 C-42 -16 -20 -30 0 -30 C20 -30 42 -16 38 14 Z" fill="url(#pep-sh-top)" stroke="#685873" stroke-width="1.8"/>
           <path d="M-38 14 Q0 24 38 14" fill="none" stroke="#685873" stroke-width="1.8"/>
           <circle cx="0" cy="12" r="14" fill="#a8e2ff" opacity="0.32"/>`}
    </g>`,
    pearl: (x, y, s = 1, glow = 1) => `<g transform="translate(${x} ${y}) scale(${s})">
      <defs>
        <radialGradient id="pep-prl" cx="35%" cy="32%" r="68%">
          <stop offset="0%" stop-color="#ffffff"/>
          <stop offset="48%" stop-color="#9be0ff"/>
          <stop offset="100%" stop-color="#3a8dde"/>
        </radialGradient>
      </defs>
      ${glow ? `<circle cx="0" cy="0" r="24" fill="#90dcff" opacity="0.38"/>` : ''}
      <circle cx="0" cy="0" r="14" fill="url(#pep-prl)" stroke="#eef9ff" stroke-width="1.4"/>
      <ellipse cx="-4.5" cy="-5" rx="4" ry="2.6" fill="#fff" opacity="0.92" transform="rotate(-24 -4.5 -5)"/>
    </g>`,
    dolphin: (x, y, s = 1, facing = 1) => `<g transform="translate(${x} ${y}) scale(${s * facing} ${s})">
      <path d="M-36 16 C-28 -18 12 -32 36 -8 C46 -2 54 0 54 4 C54 8 42 10 34 8 C18 2 -6 8 -20 22 Z" fill="#5da6d6" stroke="#235478" stroke-width="1.8" stroke-linejoin="round"/>
      <path d="M-12 -14 C-6 -32 8 -28 6 -12 Z" fill="#4f96c7" stroke="#235478" stroke-width="1.5"/>
      <path d="M-34 14 L-48 22 L-40 12 L-48 2 Z" fill="#4f96c7" stroke="#235478" stroke-width="1.5" stroke-linejoin="round"/>
      <path d="M-18 18 C-4 2 18 0 32 7 C20 12 2 16 -18 18 Z" fill="#d9f0fc"/>
      <path d="M4 6 L-4 20 L12 12 Z" fill="#4f96c7" stroke="#235478" stroke-width="1.4"/>
      <circle cx="30" cy="-3" r="2.8" fill="#1e3142"/>
      <circle cx="31" cy="-4" r="1" fill="#fff"/>
      <path d="M36 4 q7 3 13 0" fill="none" stroke="#235478" stroke-width="1.4" stroke-linecap="round"/>
      <ellipse cx="26" cy="3" rx="3" ry="1.8" fill="#f7a8b8" opacity="0.55"/>
    </g>`,
    splashDrops: (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})" fill="#e3f7ff" stroke="#5da8d4" stroke-width="0.9">
      <circle cx="-18" cy="4" r="4"/>
      <circle cx="-8" cy="-8" r="3"/>
      <circle cx="14" cy="-6" r="3.5"/>
      <circle cx="24" cy="6" r="4"/>
    </g>`,
    crown: (x, y, s = 1, gems = 2) => `<g transform="translate(${x} ${y}) scale(${s})">
      <path d="M-36 16 L-44 -14 L-18 0 L0 -24 L18 0 L44 -14 L36 16 Z" fill="#f3c54a" stroke="#7a5314" stroke-width="2" stroke-linejoin="round"/>
      <rect x="-36" y="10" width="72" height="10" rx="3" fill="#e5ad33" stroke="#7a5314" stroke-width="1.6"/>
      <circle cx="-22" cy="15" r="4" fill="${gems >= 1 ? '#e84357' : '#57432a'}" stroke="#fff2b8" stroke-width="0.9"/>
      <circle cx="-7" cy="15" r="4" fill="${gems >= 2 ? '#59b6ff' : '#57432a'}" stroke="#fff2b8" stroke-width="0.9"/>
      <circle cx="8" cy="15" r="4" fill="${gems >= 3 ? '#ffd54f' : '#57432a'}" stroke="#fff2b8" stroke-width="0.9"/>
      <circle cx="23" cy="15" r="4" fill="${gems >= 4 ? '#ba68c8' : '#57432a'}" stroke="#fff2b8" stroke-width="0.9"/>
    </g>`,
    musicNotes: (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})" fill="#fff2ad" stroke="#4287ba" stroke-width="1.1">
      <g transform="translate(-14 6)">
        <ellipse cx="0" cy="6" rx="4.5" ry="3.2" transform="rotate(-18 0 6)"/>
        <path d="M3.8 5 L3.8 -10 L12 -7" fill="none" stroke="#fff2ad" stroke-width="2.2" stroke-linecap="round"/>
      </g>
      <g transform="translate(10 -6)">
        <ellipse cx="0" cy="6" rx="4.5" ry="3.2" transform="rotate(-18 0 6)"/>
        <ellipse cx="12" cy="3" rx="4.5" ry="3.2" transform="rotate(-18 12 3)"/>
        <path d="M3.8 5 L3.8 -10 L15.8 -13 L15.8 2" fill="none" stroke="#fff2ad" stroke-width="2.2" stroke-linecap="round"/>
      </g>
    </g>`,
    sparkles: (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})" fill="#fff2ad" stroke="#f2c44c" stroke-width="0.6">
      <path d="M0 -14 l2.4 7 l7 2.4 l-7 2.4 l-2.4 7 l-2.4 -7 l-7 -2.4 l7 -2.4 z"/>
      <path d="M18 4 l1.6 4.6 l4.6 1.6 l-4.6 1.6 l-1.6 4.6 l-1.6 -4.6 l-4.6 -1.6 l4.6 -1.6 z"/>
      <path d="M-18 8 l1.4 4 l4 1.4 l-4 1.4 l-1.4 4 l-1.4 -4 l-4 -1.4 l4 -1.4 z"/>
    </g>`,
    blueTrail: () => `<g fill="none" stroke-linecap="round">
      <path d="M34 152 Q128 112 246 184" stroke="#85ccff" stroke-width="8" opacity="0.28"/>
      <path d="M34 152 Q128 112 246 184" stroke="#d4efff" stroke-width="2.5" stroke-dasharray="6 7"/>
    </g>`,
    goldTrail: () => `<g fill="none" stroke-linecap="round">
      <path d="M112 178 Q210 118 338 148" stroke="#ffd86e" stroke-width="9" opacity="0.3"/>
      <path d="M112 178 Q210 118 338 148" stroke="#fff6c7" stroke-width="2.6" stroke-dasharray="6 7"/>
    </g>`
  },
  pics: {
    beach: '🏖️',
    waves: '🌊',
    crab: '🦀',
    rock: '🪨',
    smile: '😊',
    song: '🎵',
    pool: '💦',
    shell: '🐚',
    water: '💧',
    pearl: '🦪',
    dolphin: '🐬',
    gold: '🪙',
    sea: '🌊',
    crown: '👑',
    ruby: '💎',
    gem: '💠',
    blue: '💙',
    sunny: '☀️',
    rainbow: '🌈',
    meadow: '🌼',
    hills: '⛰️',
    friends: '🤝',
    magic: '✨'
  },
  cover: A => A.tidePoolScene(
    A.pearlHalo(204, 178, 72),
    A.clamShell(204, 190, 1.15, 1),
    A.pearl(204, 178, 0.96, 1),
    A.nola(106, 172, 1.08, 'crouch', 1, 0, 0),
    A.pip(52, 190, 0.92, 'happy', 1),
    A.crab(300, 198, 1.0, 'happy', -1),
    A.musicNotes(236, 132, 1.0),
    A.sparkles(204, 138, 1.0)
  ),
  cast: {
    m: { en: 'Princess Nola', zh: '諾拉公主', color: 'light-dark(#b03a48,#ff9aa5)' },
    p: { en: 'Pip', zh: '迷你龍皮普', color: 'light-dark(#2e7d62,#7de0bc)' },
    c: { en: 'Crab', zh: '小螃蟹', color: 'light-dark(#c24c27,#ffa685)' },
    d: { en: 'Dolphin', zh: '藍海豚', color: 'light-dark(#1d6391,#8ad1ff)' }
  },
  pages: [
    {
      art: A => A.beachScene(
        A.blueTrail(),
        A.nola(126, 174, 1.08, 'stand', 1, 0, 0),
        A.pip(208, 192, 0.98, 'happy', 1),
        A.sparkles(252, 182, 0.85),
        A.bubble(116, 36, 'Hear the waves!')
      ),
      e: [['n', 'Nola and Pip walk to the sunny beach.'], ['m', 'Hear the soft waves!']],
      c: [['n', 'Following the shimmering blue trail, Nola and Pip reached the sunny sandy beach.'], ['m', 'Listen to those gentle waves!']],
      z: '跟著閃閃發光的藍色光徑，諾拉和皮普來到陽光普照的沙灘。「聽聽這輕柔的海浪聲！」', ze: "諾拉和皮普走到陽光普照的沙灘。「聽聽這輕柔的海浪聲！」"
    },
    {
      art: A => A.beachScene(
        A.nola(114, 174, 1.04, 'stand', 1, 0, 0),
        A.crab(254, 206, 1.02, 'shy', -1),
        A.rock(282, 202, 1.15, 1),
        A.bubble(104, 38, 'Hello, crab!')
      ),
      e: [['n', 'They see a shy crab by a rock.'], ['m', 'Hello, little crab!']],
      c: [['n', 'Near a mossy tidal rock, a tiny orange crab peeked out and clicked softly.'], ['c', 'Oh, my shell is stuck!']],
      z: "在長青苔的潮池石頭旁，一隻橘色小螃蟹探出頭，輕輕夾著螯：「哎呀，我的殼卡住了！」", ze: "他們看到石頭旁邊有一隻害羞的螃蟹。「你好，小螃蟹！」"
    },
    {
      art: A => A.beachScene(
        A.nola(134, 174, 1.08, 'crouch', 1, 0, 0),
        A.pip(204, 168, 0.98, 'happy', 1),
        A.crab(272, 206, 1.0, 'shy', -1),
        A.rock(300, 204, 1.05, 1),
        A.bubble(124, 36, 'Let us help!')
      ),
      e: [['n', 'Pip flies close with a warm smile.'], ['m', 'Step by step, let us help!']],
      c: [['n', 'Kind Pip fluttered down beside the rock while Nola knelt near the splashing foam.'], ['m', 'Step by step, let us help!']],
      z: '善良的皮普飛到石頭旁，諾拉在浪花邊蹲下來：「一步一步來，我們一起幫忙吧！」', ze: "皮普帶著溫暖的笑容飛過來。「一步一步來，我們來幫忙！」"
    },
    {
      art: A => A.beachScene(
        A.nola(132, 174, 1.06, 'crouch', 1, 0, 0),
        A.pip(194, 186, 0.96, 'push', 1),
        A.rock(236, 204, 1.12, 1),
        A.crab(308, 202, 1.08, 'happy', -1),
        A.sparkles(308, 174, 0.8),
        A.bubble(248, 38, 'Thank you!')
      ),
      e: [['n', 'They lift a round rock together.'], ['c', 'Pop! It rolls away.']],
      c: [['n', 'Working as a team, Nola and Pip gently pushed the heavy smooth pebble aside.'], ['c', 'Thank you, brave friends!']],
      z: "諾拉和皮普齊心協力，輕輕推開又重又圓滑的石頭。「謝謝你們，勇敢的朋友！」", ze: "他們一起抬起一塊圓圓的石頭。「啵！石頭滾走了。」"
    },
    {
      art: A => A.tidePoolScene(
        A.pearlHalo(248, 198, 56),
        A.clamShell(248, 202, 0.96, 0),
        A.musicNotes(246, 146, 1.1),
        A.nola(114, 170, 1.06, 'stand', 1, 0, 0),
        A.pip(168, 152, 0.92, 'happy', 1),
        A.bubble(168, 38, 'A soft song!')
      ),
      e: [['n', 'Hear that? A soft song fills the tide pool.']],
      c: [['n', 'Suddenly, a sweet humming melody drifted up from a glowing tide pool nearby.'], ['p', 'Who is singing?']],
      z: '忽然，一陣溫柔的哼唱聲從旁邊發光的潮池飄了起來。「是誰在唱歌呢？」', ze: "聽到了嗎？潮池裡傳來輕柔的歌聲。"
    },
    {
      art: A => A.tidePoolScene(
        A.pearlHalo(218, 186, 68),
        A.clamShell(218, 194, 1.16, 1),
        A.pearl(218, 184, 0.72, 1),
        A.sparkles(218, 146, 0.95),
        A.nola(106, 170, 1.06, 'crouch', 1, 0, 0),
        A.crab(314, 196, 0.92, 'happy', -1),
        A.bubble(98, 36, 'Look inside!')
      ),
      e: [['n', 'A big clam shell opens wide in the water.']],
      c: [['n', 'Beneath the clear ripples, a large rainbow shell slowly opened its wavy lid.'], ['m', 'Look at that blue light!']],
      z: '在清澈的水波下，一個大大的彩虹貝殼慢慢張開波浪形的殼蓋。「快看那道藍色的光！」', ze: "水裡有一個大貝殼，張得開開的。"
    },
    {
      art: A => A.tidePoolScene(
        A.pearlHalo(208, 180, 82),
        A.clamShell(208, 194, 1.18, 1),
        A.pearl(208, 180, 1.08, 1),
        A.musicNotes(246, 128, 1.05),
        A.sparkles(208, 134, 1.15),
        A.nola(104, 168, 1.1, 'cheer', 1, 0, 0),
        A.pip(58, 188, 0.95, 'happy', 1),
        A.bubble(98, 36, 'A singing pearl!')
      ),
      e: [['n', 'Inside sits a shiny blue pearl!'], ['m', 'The second magic gem!']],
      c: [['n', 'Resting inside the cozy shell was the sparkling blue pearl, humming softly.'], ['m', 'Hooray! We found the singing pearl!']],
      z: '舒適的貝殼裡躺著發亮的藍珍珠，正輕輕哼著歌。「耶！我們找到會唱歌的珍珠了！」', ze: "裡面有一顆閃亮的藍珍珠！「第二顆魔法寶石！」"
    },
    {
      art: A => A.sunsetSeaScene(
        A.dolphin(272, 132, 1.12, -1),
        A.splashDrops(278, 158, 1.1),
        A.nola(108, 174, 1.08, 'cheer', 1, 0, 0),
        A.pearl(142, 128, 0.6, 1),
        A.pip(178, 188, 0.96, 'happy', 1),
        A.sparkles(232, 114, 0.9),
        A.bubble(216, 36, 'You found it!')
      ),
      e: [['n', 'A happy dolphin splashes beside them.'], ['d', 'Yay, you found it!']],
      c: [['n', 'A playful blue dolphin leaped gently through the golden sunset waves and clapped.'], ['d', 'That song missed you!']],
      z: "一隻愛玩的藍海豚輕巧躍過金色的夕陽海浪，拍拍鰭：「這首歌好想你們喔！」", ze: "一隻開心的海豚在他們旁邊拍水。「耶，你們找到了！」"
    },
    {
      art: A => A.sunsetSeaScene(
        A.crown(82, 74, 0.88, 2),
        A.nola(118, 174, 1.1, 'cheer', 1, 0, 1),
        A.crab(218, 212, 0.92, 'happy', -1),
        A.dolphin(306, 154, 0.92, -1),
        A.sparkles(82, 74, 0.9),
        A.bubble(130, 36, 'See you soon!')
      ),
      e: [['n', 'Nola waves goodbye to crab and dolphin.'], ['m', 'See you soon!']],
      c: [['n', 'Smiling brightly, Nola placed the singing pearl onto her crown beside the ruby.'], ['m', 'Goodbye, sweet sea friends!']],
      z: '諾拉笑著把會唱歌的珍珠放上王冠，緊挨著紅寶石：「再見囉，可愛的大海朋友！」', ze: "諾拉向螃蟹和海豚揮手說再見。「下次見囉！」"
    },
    {
      art: A => A.sunsetSeaScene(
        A.goldTrail(),
        A.crown(82, 72, 0.86, 2),
        A.nola(112, 174, 1.1, 'stand', 1, 0, 1),
        A.pip(182, 192, 0.96, 'happy', 1),
        A.sparkles(334, 146, 1.05),
        A.bubble(176, 36, 'To the meadow!')
      ),
      e: [['n', 'Two gems shine now! A gold light points ahead.']],
      c: [['n', 'Together, the ruby and pearl flashed a warm golden trail toward the hills.'], ['p', 'Next stop, the sunny meadow!']],
      z: '紅寶石和藍珍珠一起閃出溫暖的金色光徑，指向遠方的山丘。「下一站，陽光草地！」', ze: "現在有兩顆寶石在發光了！一道金光指向前方。"
    }
  ],
  dict: {
    a: { ipa: '/ə/', en: 'one', zh: '一個、一隻' },
    ahead: { ipa: '/əˈhɛd/', en: 'in front; forward along the way', zh: '在前方' },
    and: { ipa: '/ænd/', en: 'also; together with', zh: '和、而且' },
    as: { ipa: '/æz/', en: 'acting like (working as a team)', zh: '作為、一起' },
    aside: { ipa: '/əˈsaɪd/', en: 'off to the side', zh: '推到一旁' },
    at: { ipa: '/æt/', en: 'toward a place or thing', zh: '看著、在' },
    away: { ipa: '/əˈweɪ/', en: 'rolling off from this spot', zh: '滾開、遠離' },
    beach: { ipa: '/biːtʃ/', en: 'the warm sandy land beside the sea', zh: '沙灘', k: 1 },
    beneath: { ipa: '/bɪˈniːθ/', en: 'under the surface of', zh: '在⋯⋯下方' },
    beside: { ipa: '/bɪˈsaɪd/', en: 'right next to', zh: '在⋯⋯旁邊' },
    big: { ipa: '/bɪɡ/', en: 'large', zh: '大大的' },
    blue: { ipa: '/bluː/', en: 'the color of the sky and ocean', zh: '藍色的' },
    brave: { ipa: '/breɪv/', en: 'ready to help even when something is hard', zh: '勇敢的' },
    brightly: { ipa: '/ˈbraɪtli/', en: 'in a sunny, cheerful way', zh: '燦爛地' },
    by: { ipa: '/baɪ/', en: 'next to; one step at a time', zh: '在⋯⋯旁；一步步' },
    clam: { ipa: '/klæm/', en: 'a sea animal with two curved shells', zh: '蛤蜊、貝類' },
    clapped: { ipa: '/klæpt/', en: 'hit fins together happily', zh: '拍手／拍鰭（clap 的過去式）' },
    clear: { ipa: '/klɪr/', en: 'easy to see through', zh: '清澈的' },
    clicked: { ipa: '/klɪkt/', en: 'made a soft snapping sound with claws', zh: '喀喀響（click 的過去式）' },
    close: { ipa: '/kloʊs/', en: 'very near', zh: '靠近' },
    cozy: { ipa: '/ˈkoʊzi/', en: 'warm, safe, and snug', zh: '舒適安全的' },
    crab: { ipa: '/kræb/', en: 'a cute red or orange sea animal with claws', zh: '螃蟹', k: 1 },
    crown: { ipa: '/kraʊn/', en: 'a shiny golden hat worn by a princess', zh: '王冠' },
    dolphin: { ipa: '/ˈdɑːlfɪn/', en: 'a smart, friendly sea swimmer that leaps', zh: '海豚', k: 1 },
    down: { ipa: '/daʊn/', en: 'moving closer to the ground', zh: '向下、下來' },
    drifted: { ipa: '/ˈdrɪftɪd/', en: 'floated gently through the air', zh: '輕輕飄起（drift 的過去式）' },
    fills: { ipa: '/fɪlz/', en: 'spreads all through a place', zh: '充滿（fill 的第三人稱單數）' },
    flashed: { ipa: '/flæʃt/', en: 'sent out a bright beam of light', zh: '閃耀（flash 的過去式）' },
    flies: { ipa: '/flaɪz/', en: 'moves smoothly through the air', zh: '飛（fly 的第三人稱單數）' },
    fluttered: { ipa: '/ˈflʌtərd/', en: 'flapped tiny wings softly', zh: '輕拍翅膀飛（flutter 的過去式）' },
    foam: { ipa: '/foʊm/', en: 'white bubbly sea water', zh: '浪花、白沫' },
    following: { ipa: '/ˈfɑːloʊɪŋ/', en: 'walking along behind a path or glow', zh: '跟著（follow 的現在分詞）' },
    found: { ipa: '/faʊnd/', en: 'saw and got back something lost', zh: '找到了（find 的過去式）' },
    friends: { ipa: '/frɛndz/', en: 'more than one kind buddy', zh: '朋友們（friend 的複數）' },
    from: { ipa: '/frʌm/', en: 'starting at a place', zh: '從' },
    gem: { ipa: '/dʒɛm/', en: 'a shiny magic jewel', zh: '寶石' },
    gems: { ipa: '/dʒɛmz/', en: 'shiny magic jewels', zh: '寶石們（gem 的複數）' },
    gentle: { ipa: '/ˈdʒɛntəl/', en: 'soft and calm', zh: '輕柔的' },
    gently: { ipa: '/ˈdʒɛntli/', en: 'in a soft, careful way', zh: '輕輕地' },
    glowing: { ipa: '/ˈɡloʊɪŋ/', en: 'shining softly with warm light', zh: '發亮的' },
    gold: { ipa: '/ɡoʊld/', en: 'a bright warm yellow color like treasure', zh: '金色的', k: 1 },
    golden: { ipa: '/ˈɡoʊldən/', en: 'shining warm yellow like gold', zh: '金黃色的' },
    goodbye: { ipa: '/ˌɡʊdˈbaɪ/', en: 'a friendly word when leaving', zh: '再見' },
    happy: { ipa: '/ˈhæpi/', en: 'feeling glad and cheerful', zh: '開心的' },
    hear: { ipa: '/hɪr/', en: 'listen to sounds with your ears', zh: '聽見' },
    heavy: { ipa: '/ˈhɛvi/', en: 'weighing a lot', zh: '重重的' },
    hello: { ipa: '/həˈloʊ/', en: 'a friendly greeting', zh: '哈囉、你好' },
    help: { ipa: '/hɛlp/', en: 'to do something kind for a friend', zh: '幫忙' },
    her: { ipa: '/hɜːr/', en: 'belonging to Nola', zh: '她的' },
    hills: { ipa: '/hɪlz/', en: 'soft green high bumps of land', zh: '山丘（hill 的複數）' },
    hooray: { ipa: '/hʊˈreɪ/', en: 'a joyful cheer', zh: '太棒了、耶' },
    humming: { ipa: '/ˈhʌmɪŋ/', en: 'singing softly with closed lips', zh: '哼唱著（hum 的現在分詞）' },
    in: { ipa: '/ɪn/', en: 'inside of', zh: '在⋯⋯裡面' },
    inside: { ipa: '/ɪnˈsaɪd/', en: 'within the inner part', zh: '在裡面' },
    is: { ipa: '/ɪz/', en: 'being right now', zh: '是' },
    it: { ipa: '/ɪt/', en: 'that rock or pearl', zh: '它' },
    its: { ipa: '/ɪts/', en: 'belonging to the shell', zh: '它的' },
    kind: { ipa: '/kaɪnd/', en: 'gentle, friendly, and helpful', zh: '善良的' },
    knelt: { ipa: '/nɛlt/', en: 'went down on one knee (past of kneel)', zh: '蹲下、單膝跪下' },
    large: { ipa: '/lɑːrdʒ/', en: 'very big', zh: '大大的' },
    leaped: { ipa: '/liːpt/', en: 'jumped smoothly into the air', zh: '躍起（leap 的過去式）' },
    let: { ipa: '/lɛt/', en: 'used in let us to invite friends', zh: '讓（let us 我們一起）' },
    lid: { ipa: '/lɪd/', en: 'the top cover of a shell or box', zh: '蓋子、殼蓋' },
    lift: { ipa: '/lɪft/', en: 'raise up carefully', zh: '抬起、推開' },
    light: { ipa: '/laɪt/', en: 'a glowing beam that shows the way', zh: '光芒' },
    listen: { ipa: '/ˈlɪsən/', en: 'pay close attention to a sound', zh: '聽' },
    little: { ipa: '/ˈlɪtəl/', en: 'small and cute', zh: '小小的' },
    look: { ipa: '/lʊk/', en: 'turn eyes to see', zh: '看' },
    magic: { ipa: '/ˈmædʒɪk/', en: 'special glowing wonder power', zh: '魔法' },
    meadow: { ipa: '/ˈmɛdoʊ/', en: 'a sunny green field full of flowers', zh: '草地' },
    melody: { ipa: '/ˈmɛlədi/', en: 'a sweet tune you can hum', zh: '旋律' },
    missed: { ipa: '/mɪst/', en: 'felt sad waiting to see someone again', zh: '想念（miss 的過去式）' },
    mossy: { ipa: '/ˈmɔːsi/', en: 'covered in soft green moss', zh: '長滿青苔的' },
    my: { ipa: '/maɪ/', en: 'belonging to me', zh: '我的' },
    near: { ipa: '/nɪr/', en: 'close to', zh: '靠近' },
    nearby: { ipa: '/ˌnɪrˈbaɪ/', en: 'not far away', zh: '在附近' },
    next: { ipa: '/nɛkst/', en: 'coming right after this', zh: '下一個' },
    nola: { ipa: '/ˈnoʊlə/', en: 'the brave young princess', zh: '諾拉公主' },
    now: { ipa: '/naʊ/', en: 'at this moment', zh: '現在' },
    oh: { ipa: '/oʊ/', en: 'a sound of surprise', zh: '喔、哎呀' },
    onto: { ipa: '/ˈɑːntuː/', en: 'moving to rest on top of', zh: '放到⋯⋯上面' },
    opened: { ipa: '/ˈoʊpənd/', en: 'moved apart so inside could be seen', zh: '打開了（open 的過去式）' },
    opens: { ipa: '/ˈoʊpənz/', en: 'spreads apart (open)', zh: '張開（open 的第三人稱單數）' },
    orange: { ipa: '/ˈɔːrɪndʒ/', en: 'the bright color between red and yellow', zh: '橘色的' },
    out: { ipa: '/aʊt/', en: 'from inside to outside', zh: '出來' },
    pearl: { ipa: '/pɜːrl/', en: 'a smooth, shiny round gem from a shell', zh: '珍珠', k: 1 },
    pebble: { ipa: '/ˈpɛbəl/', en: 'a smooth round stone', zh: '圓滑的石頭' },
    peeked: { ipa: '/piːkt/', en: 'looked out shyly and quickly', zh: '探頭看（peek 的過去式）' },
    pip: { ipa: '/pɪp/', en: "Nola's tiny green dragon buddy", zh: '皮普（小飛龍）' },
    placed: { ipa: '/pleɪst/', en: 'put down softly and carefully', zh: '放上（place 的過去式）' },
    playful: { ipa: '/ˈpleɪfəl/', en: 'full of fun and happy energy', zh: '活潑愛玩的' },
    points: { ipa: '/pɔɪnts/', en: 'shows the direction to go', zh: '指向（point 的第三人稱單數）' },
    pool: { ipa: '/puːl/', en: 'a small calm spot of water by rocks', zh: '水池、潮池', k: 1 },
    pop: { ipa: '/pɑːp/', en: 'a cute quick sound when something rolls free', zh: '波（彈開聲）' },
    pushed: { ipa: '/pʊʃt/', en: 'moved forward with steady force', zh: '推開（push 的過去式）' },
    rainbow: { ipa: '/ˈreɪnboʊ/', en: 'colorful arcs like red, blue, and pink', zh: '彩虹色的' },
    reached: { ipa: '/riːtʃt/', en: 'arrived at a place', zh: '到達（reach 的過去式）' },
    resting: { ipa: '/ˈrɛstɪŋ/', en: 'sitting quietly and safely', zh: '靜靜躺著（rest 的現在分詞）' },
    ripples: { ipa: '/ˈrɪpəlz/', en: 'tiny soft rings moving on water', zh: '水波、漣漪' },
    rock: { ipa: '/rɑːk/', en: 'a smooth hard stone on the beach', zh: '石頭、礁岩', k: 1 },
    rolls: { ipa: '/roʊlz/', en: 'turns over and moves along', zh: '滾動（roll 的第三人稱單數）' },
    round: { ipa: '/raʊnd/', en: 'shaped like a circle or ball', zh: '圓圓的' },
    ruby: { ipa: '/ˈruːbi/', en: 'the bright red gem found in Ep.1', zh: '紅寶石' },
    sandy: { ipa: '/ˈsændi/', en: 'covered with soft beach sand', zh: '鋪滿細沙的' },
    sea: { ipa: '/siː/', en: 'a wide body of salty blue water', zh: '大海' },
    second: { ipa: '/ˈsɛkənd/', en: 'number two in order', zh: '第二顆' },
    see: { ipa: '/siː/', en: 'spot with your eyes', zh: '看見' },
    shell: { ipa: '/ʃɛl/', en: 'a hard colorful cover made by a sea creature', zh: '貝殼', k: 1 },
    shimmering: { ipa: '/ˈʃɪmərɪŋ/', en: 'glowing softly like twinkling waves', zh: '閃閃發光的' },
    shine: { ipa: '/ʃaɪn/', en: 'give off bright pretty light', zh: '發光、閃亮' },
    shiny: { ipa: '/ˈʃaɪni/', en: 'bright and polished', zh: '亮晶晶的' },
    shy: { ipa: '/ʃaɪ/', en: 'a bit timid and quiet at first', zh: '害羞的' },
    singing: { ipa: '/ˈsɪŋɪŋ/', en: 'making sweet music with a voice', zh: '唱歌著（sing 的現在分詞）' },
    sits: { ipa: '/sɪts/', en: 'rests snugly in one spot', zh: '坐著／躺著（sit 的第三人稱單數）' },
    slowly: { ipa: '/ˈsloʊli/', en: 'moving gently without rushing', zh: '慢慢地' },
    smile: { ipa: '/smaɪl/', en: 'a warm happy curve on your face', zh: '微笑', k: 1 },
    smiling: { ipa: '/ˈsmaɪlɪŋ/', en: 'wearing a happy warm grin', zh: '微笑著（smile 的現在分詞）' },
    smooth: { ipa: '/smuːð/', en: 'flat and soft to touch, not bumpy', zh: '光滑的' },
    soft: { ipa: '/sɔːft/', en: 'gentle and pleasant', zh: '輕柔的' },
    softly: { ipa: '/ˈsɔːftli/', en: 'in a gentle, quiet way', zh: '輕輕地' },
    song: { ipa: '/sɔːŋ/', en: 'sweet music sung aloud', zh: '歌曲', k: 1 },
    soon: { ipa: '/suːn/', en: 'after a short time', zh: '很快' },
    sparkling: { ipa: '/ˈspɑːrklɪŋ/', en: 'shining with bright little flashes', zh: '閃閃發亮的' },
    splashes: { ipa: '/ˈsplæʃɪz/', en: 'sends water drops up playfully', zh: '潑起水花（splash 的第三人稱單數）' },
    splashing: { ipa: '/ˈsplæʃɪŋ/', en: 'spraying tiny drops of water', zh: '濺起水花的' },
    step: { ipa: '/stɛp/', en: 'one calm move forward', zh: '一步' },
    stop: { ipa: '/stɑːp/', en: 'the next place to visit', zh: '一站' },
    stuck: { ipa: '/stʌk/', en: 'held tight and unable to move out', zh: '卡住了' },
    suddenly: { ipa: '/ˈsʌdənli/', en: 'all at once', zh: '忽然' },
    sunny: { ipa: '/ˈsʌni/', en: 'bright with warm sunshine', zh: '陽光普照的' },
    sunset: { ipa: '/ˈsʌnsɛt/', en: 'the warm golden time when the sun dips low', zh: '夕陽' },
    sweet: { ipa: '/swiːt/', en: 'lovely, kind, and gentle', zh: '甜美的、可愛的' },
    team: { ipa: '/tiːm/', en: 'friends working together', zh: '團隊' },
    thank: { ipa: '/θæŋk/', en: 'say nice words for help', zh: '謝謝' },
    that: { ipa: '/ðæt/', en: 'pointing to a sound or thing', zh: '那個、那首' },
    the: { ipa: '/ðə/', en: 'pointing to a specific thing', zh: '這、那' },
    them: { ipa: '/ðɛm/', en: 'Nola and Pip together', zh: '他們' },
    they: { ipa: '/ðeɪ/', en: 'those friends together', zh: '他們' },
    those: { ipa: '/ðoʊz/', en: 'pointing to more than one thing there', zh: '那些' },
    through: { ipa: '/θruː/', en: 'moving from one side to the other', zh: '穿過' },
    tidal: { ipa: '/ˈtaɪdəl/', en: 'shaped by rising and falling sea water', zh: '潮汐的' },
    tide: { ipa: '/taɪd/', en: 'the gentle rise and fall of sea waves', zh: '潮水（tide pool 潮池）' },
    tiny: { ipa: '/ˈtaɪni/', en: 'very, very small', zh: '小小的' },
    to: { ipa: '/tuː/', en: 'toward a place or friend', zh: '到、對著' },
    together: { ipa: '/təˈɡɛðər/', en: 'side by side as a team', zh: '一起' },
    toward: { ipa: '/təˈwɔːrd/', en: 'in the direction of', zh: '朝向' },
    trail: { ipa: '/treɪl/', en: 'a glowing line to follow', zh: '光徑' },
    two: { ipa: '/tuː/', en: 'the number 2', zh: '兩顆' },
    up: { ipa: '/ʌp/', en: 'rising into the air', zh: '向上' },
    us: { ipa: '/ʌs/', en: 'you and me together', zh: '我們' },
    walk: { ipa: '/wɔːk/', en: 'move step by step on foot', zh: '走' },
    warm: { ipa: '/wɔːrm/', en: 'cozy and gently sunny', zh: '溫暖的' },
    was: { ipa: '/wʌz/', en: 'past form of is', zh: '是（過去式）' },
    water: { ipa: '/ˈwɔːtər/', en: 'clear cool liquid in the sea and pool', zh: '水', k: 1 },
    waves: { ipa: '/weɪvz/', en: 'rolling sea water; moves a hand to say bye', zh: '海浪；揮手（wave 的第三人稱單數）', k: 1 },
    wavy: { ipa: '/ˈweɪvi/', en: 'curved up and down like ocean waves', zh: '波浪形的' },
    we: { ipa: '/wiː/', en: 'you and I together', zh: '我們' },
    while: { ipa: '/waɪl/', en: 'at the same time as', zh: '同時、當⋯⋯的時候' },
    who: { ipa: '/huː/', en: 'asking which friend or creature', zh: '誰' },
    wide: { ipa: '/waɪd/', en: 'opened far apart', zh: '大大的、寬寬的' },
    with: { ipa: '/wɪð/', en: 'having or carrying', zh: '帶著' },
    working: { ipa: '/ˈwɜːrkɪŋ/', en: 'putting in effort together', zh: '協力合作（work 的現在分詞）' },
    yay: { ipa: '/jeɪ/', en: 'a happy cheer', zh: '耶' },
    you: { ipa: '/juː/', en: 'the friend I am speaking to', zh: '你、你們' }
  },
  quiz: [
    ['Where do Nola and Pip go after the forest?', '離開森林後，諾拉和皮普來到哪裡？', [['A snowy hill', '雪山'], ['The sunny beach', '陽光普照的沙灘'], ['A tall castle', '高高的城堡']], 1],
    ['Who is stuck beside a mossy rock?', '誰卡在長青苔的石頭旁邊？', [['A shy crab', '害羞的小螃蟹'], ['A little bear', '小熊'], ['A tiny bird', '小鳥']], 0],
    ['Where do they find the singing pearl?', '他們在哪裡找到會唱歌的珍珠？', [['Under a leaf', '樹葉下面'], ['On a cloud', '雲朵上面'], ['Inside a big clam shell', '大大的彩虹貝殼裡']], 2],
    ['Who splashes happily when they find the pearl?', '找到珍珠時，誰開心地拍水？', [['A happy dolphin', '開心的藍海豚'], ['A sleepy turtle', '愛睡覺的烏龜'], ['A red fox', '紅狐狸']], 0],
    ['Where does the warm gold light point next?', '溫暖的金光接下來指向哪裡？', [['The dark forest', '黑暗的森林'], ['The sunny meadow', '陽光草地'], ['An icy cave', '冰洞']], 1]
  ],
  plan: [
    ['Day 1', '大人唸、孩子聽。打開中文輔助，邊唸邊指字，先認識 beach、crab、shell、pearl 四個字。'],
    ['Day 2', '只唸 Easy 版並跟著喊口頭禪 "Step by step, let us help!"，一起模仿海浪聲與小螃蟹夾螯。'],
    ['Day 3', '關閉中文輔助，挑戰點讀單字卡，找出書中 12 個重點字並大聲唸出來，再回想 EP1 紅寶石放在王冠哪一格。'],
    ['Day 4', '角色扮演！一人當諾拉公主與小飛龍皮普一起推開圓石頭，一人當害羞的小螃蟹和愛拍水的藍海豚。'],
    ['Day 5', '切換 Challenge 版聽朗讀並完成 5 題小測驗；最後問孩子「你猜 EP3 陽光草地裡會有什麼黃色寶石呢？」。']
  ]
});
