/* 書本資料：The Sleepy Little Cloud（愛睡覺的小雲朵，原創；左側柔和粉彩草稿風 SVG；文字與插圖原創，不含孩子姓名或照片） */
window.BOOKS = window.BOOKS || [];
window.BOOKS.push({
  id: 'sleepy-little-cloud',
  title: 'The Sleepy Little Cloud',
  titleZh: '愛睡覺的小雲朵',
  meta: { age: ['lv1', 'lv2'], genre: ['original'] },
  tags: ['10 pages', 'Easy / Challenge'],
  art: {
    pastelScene: (...g) => `<svg viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="pastel storybook scene">
      <defs>
        <linearGradient id="slc-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#d5ebf5"/>
          <stop offset="58%" stop-color="#eaf5f7"/>
          <stop offset="100%" stop-color="#faf6eb"/>
        </linearGradient>
        <linearGradient id="slc-hill-back" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#dbe7c6"/>
          <stop offset="100%" stop-color="#c9dcb2"/>
        </linearGradient>
        <linearGradient id="slc-hill-front" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#c8ddb4"/>
          <stop offset="100%" stop-color="#b1cb9d"/>
        </linearGradient>
        <radialGradient id="slc-sun-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#fcf2c5" stop-opacity="0.9"/>
          <stop offset="65%" stop-color="#f8e6a3" stop-opacity="0.35"/>
          <stop offset="100%" stop-color="#f8e6a3" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <rect width="400" height="260" fill="url(#slc-sky)"/>
      <circle cx="48" cy="44" r="56" fill="url(#slc-sun-glow)"/>
      <g stroke="#e6d18a" stroke-width="2" stroke-linecap="round" opacity="0.6">
        <line x1="82" y1="24" x2="96" y2="16"/>
        <line x1="88" y1="42" x2="104" y2="41"/>
        <line x1="82" y1="62" x2="96" y2="70"/>
        <line x1="66" y1="76" x2="74" y2="90"/>
      </g>
      <circle cx="48" cy="44" r="24" fill="#faebb0" stroke="#c9b477" stroke-width="1.5"/>
      <path d="M-10 198 Q105 162 215 190 T410 184 L410 260 L-10 260 Z" fill="url(#slc-hill-back)" stroke="#8fa07f" stroke-width="1.2" opacity="0.9"/>
      <path d="M-10 212 Q115 184 245 208 T410 198 L410 260 L-10 260 Z" fill="url(#slc-hill-front)" stroke="#7c8f6e" stroke-width="1.4"/>
      <g stroke="#8ea081" stroke-width="1" stroke-linecap="round" opacity="0.45">
        <path d="M24 232 l3 -7 m1 7 l4 -5"/>
        <path d="M128 240 l2 -6 m3 6 l2 -7"/>
        <path d="M276 236 l3 -6 m2 6 l4 -5"/>
        <path d="M358 228 l2 -7 m3 7 l3 -5"/>
      </g>
      ${g.join('')}
    </svg>`,
    pastelNight: (...g) => `<svg viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="pastel night scene">
      <defs>
        <linearGradient id="slc-night" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#4e6487"/>
          <stop offset="55%" stop-color="#6e85a8"/>
          <stop offset="100%" stop-color="#96abc4"/>
        </linearGradient>
      </defs>
      <rect width="400" height="260" fill="url(#slc-night)"/>
      <circle cx="62" cy="52" r="24" fill="#fbf0c4" opacity="0.95"/>
      <circle cx="72" cy="46" r="21" fill="#576e92"/>
      <path d="M-10 202 Q108 172 228 198 T410 192 L410 260 L-10 260 Z" fill="#6b837e" stroke="#4c5f5d" stroke-width="1.2"/>
      <path d="M-10 218 Q130 192 260 216 T410 208 L410 260 L-10 260 Z" fill="#5a726d" stroke="#425350" stroke-width="1.3"/>
      ${g.join('')}
    </svg>`,
    stars: () => `<g fill="#fdf2c2" stroke="#e4cf84" stroke-width="0.6">
      <path d="M120 34 l2 5 l5 2 l-5 2 l-2 5 l-2 -5 l-5 -2 l5 -2 z"/>
      <path d="M196 22 l1.6 4 l4 1.6 l-4 1.6 l-1.6 4 l-1.6 -4 l-4 -1.6 l4 -1.6 z"/>
      <path d="M312 36 l2.2 5.5 l5.5 2.2 l-5.5 2.2 l-2.2 5.5 l-2.2 -5.5 l-5.5 -2.2 l5.5 -2.2 z"/>
      <path d="M356 88 l1.5 3.8 l3.8 1.5 l-3.8 1.5 l-1.5 3.8 l-1.5 -3.8 l-3.8 -1.5 l3.8 -1.5 z"/>
      <path d="M40 112 l1.6 4 l4 1.6 l-4 1.6 l-1.6 4 l-1.6 -4 l-4 -1.6 l4 -1.6 z"/>
      <circle cx="152" cy="54" r="1.8" opacity="0.8"/>
      <circle cx="268" cy="28" r="1.6" opacity="0.75"/>
      <circle cx="342" cy="144" r="1.8" opacity="0.8"/>
      <circle cx="96" cy="148" r="1.5" opacity="0.7"/>
    </g>`,
    bigCloud: (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})" opacity="0.78">
      <path d="M-38 12 C-48 12 -52 -4 -38 -10 C-36 -26 -14 -32 0 -22 C14 -36 38 -24 38 -8 C52 -4 50 14 34 14 Z" fill="#f3f8fa" stroke="#9aa8b3" stroke-width="1.3" stroke-linejoin="round"/>
      <path d="M-24 6 q18 6 48 0" fill="none" stroke="#c3d0d9" stroke-width="1.2" stroke-linecap="round"/>
    </g>`,
    cloud: (x, y, s = 1, mood = 'sleepy', arms = 'rest') => {
      const face = mood === 'yawn'
        ? `<path d="M-20 -6 q5 -4 10 0" fill="none" stroke="#535d67" stroke-width="2" stroke-linecap="round"/>
           <path d="M10 -6 q5 -4 10 0" fill="none" stroke="#535d67" stroke-width="2" stroke-linecap="round"/>
           <ellipse cx="0" cy="8" rx="6.5" ry="7.5" fill="#d99a96" stroke="#5a4f52" stroke-width="1.4"/>`
        : mood === 'peek'
        ? `<path d="M-20 -5 q5 4 10 0" fill="none" stroke="#535d67" stroke-width="2" stroke-linecap="round"/>
           <circle cx="15" cy="-6" r="4" fill="#46515c"/>
           <circle cx="16.2" cy="-7.3" r="1.3" fill="#ffffff"/>
           <circle cx="0" cy="6" r="3" fill="none" stroke="#535d67" stroke-width="1.8"/>`
        : mood === 'smile'
        ? `<path d="M-20 -4 q5 -5 10 0" fill="none" stroke="#535d67" stroke-width="2" stroke-linecap="round"/>
           <path d="M10 -4 q5 -5 10 0" fill="none" stroke="#535d67" stroke-width="2" stroke-linecap="round"/>
           <path d="M-10 4 q10 10 20 0" fill="none" stroke="#535d67" stroke-width="2" stroke-linecap="round"/>`
        : mood === 'help'
        ? `<circle cx="-14" cy="-6" r="3.6" fill="#46515c"/>
           <circle cx="-12.9" cy="-7.2" r="1.2" fill="#ffffff"/>
           <circle cx="14" cy="-6" r="3.6" fill="#46515c"/>
           <circle cx="15.1" cy="-7.2" r="1.2" fill="#ffffff"/>
           <path d="M-9 4 q9 8 18 0" fill="none" stroke="#535d67" stroke-width="2" stroke-linecap="round"/>`
        : `<path d="M-20 -5 q5 4 10 0" fill="none" stroke="#535d67" stroke-width="2" stroke-linecap="round"/>
           <path d="M10 -5 q5 4 10 0" fill="none" stroke="#535d67" stroke-width="2" stroke-linecap="round"/>
           <path d="M-7 5 q7 5 14 0" fill="none" stroke="#535d67" stroke-width="1.9" stroke-linecap="round"/>`;
      const armSvg = arms === 'stretch'
        ? `<path d="M-44 0 C-62 -8 -66 -18 -54 -20 C-48 -20 -42 -12 -38 -6" fill="#fbfcf8" stroke="#616c77" stroke-width="1.7" stroke-linecap="round"/>
           <path d="M44 0 C62 -8 66 -18 54 -20 C48 -20 42 -12 38 -6" fill="#fbfcf8" stroke="#616c77" stroke-width="1.7" stroke-linecap="round"/>`
        : arms === 'rain'
        ? `<path d="M-26 6 C-18 2 -12 4 -10 10 C-14 14 -24 14 -26 6 Z" fill="#f7fafc" stroke="#616c77" stroke-width="1.5"/>
           <path d="M26 6 C18 2 12 4 10 10 C14 14 24 14 26 6 Z" fill="#f7fafc" stroke="#616c77" stroke-width="1.5"/>`
        : '';
      return `<g transform="translate(${x} ${y}) scale(${s})">
        <path d="M-42 20 C-58 20 -62 -2 -44 -10 C-42 -32 -16 -44 2 -32 C16 -48 44 -34 46 -12 C62 -6 60 20 40 20 Z" fill="#fbfcf8" stroke="#616c77" stroke-width="1.9" stroke-linejoin="round"/>
        <path d="M-38 16 C-24 22 24 22 38 16 C44 10 42 4 36 8 C22 14 -20 14 -36 8 C-42 6 -44 12 -38 16 Z" fill="#dbe9f0" opacity="0.65"/>
        <g stroke="#9fb0bc" stroke-width="0.9" opacity="0.55">
          <line x1="-28" y1="12" x2="-22" y2="17"/>
          <line x1="-21" y1="12" x2="-15" y2="17"/>
          <line x1="18" y1="12" x2="24" y2="17"/>
          <line x1="25" y1="12" x2="31" y2="17"/>
        </g>
        <ellipse cx="-24" cy="2" rx="7" ry="4" fill="#f2b8b5" opacity="0.55"/>
        <ellipse cx="24" cy="2" rx="7" ry="4" fill="#f2b8b5" opacity="0.55"/>
        ${face}
        ${armSvg}
      </g>`;
    },
    wind: (x, y, s = 1, f = 1) => `<g transform="translate(${x} ${y}) scale(${s * f} ${s})">
      <path d="M-54 -14 C-26 -24 6 -10 22 -14 C36 -18 42 -6 32 0 C22 6 12 -2 18 -8" fill="none" stroke="#85bfd1" stroke-width="4" stroke-linecap="round"/>
      <path d="M-48 4 C-20 14 14 4 34 6 C46 8 48 20 38 22 C30 24 26 16 32 13" fill="none" stroke="#9fd0df" stroke-width="3.2" stroke-linecap="round"/>
      <path d="M-34 22 C-16 28 8 24 18 28" fill="none" stroke="#b8dee8" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M-12 -18 q6 -8 12 -2 q-6 8 -12 2 Z" fill="#b7d4a6" stroke="#7c9671" stroke-width="1.1"/>
      <path d="M8 18 q5 -7 10 -1 q-5 7 -10 1 Z" fill="#d8dfb4" stroke="#8f9c74" stroke-width="1.1"/>
    </g>`,
    bird: (x, y, s = 1, f = 1, singing = 0) => `<g transform="translate(${x} ${y}) scale(${s * f} ${s})">
      <ellipse cx="0" cy="4" rx="18" ry="13" fill="#8bbbd9" stroke="#536878" stroke-width="1.5"/>
      <ellipse cx="-2" cy="8" rx="11" ry="7" fill="#f3e1c3"/>
      <path d="M-16 2 L-28 -5 L-24 6 L-29 10 L-15 8 Z" fill="#7aaac7" stroke="#536878" stroke-width="1.3" stroke-linejoin="round"/>
      <path d="M-4 0 C-10 -14 4 -22 10 -6 C8 2 2 4 -4 0 Z" fill="#9bc7e2" stroke="#536878" stroke-width="1.3"/>
      <path d="M16 -2 L26 2 L16 6 Z" fill="#e5ad82" stroke="#6d5d51" stroke-width="1.2" stroke-linejoin="round"/>
      <circle cx="9" cy="-2" r="2.2" fill="#3a454f"/>
      <circle cx="9.8" cy="-2.8" r="0.7" fill="#fff"/>
      <path d="M-4 17 l-2 5 m6 -5 l0 5" stroke="#8d6f56" stroke-width="1.4" stroke-linecap="round"/>
      ${singing ? `<text x="26" y="-8" font-size="14" fill="#6b94b3" font-family="sans-serif">♪</text><text x="38" y="-18" font-size="11" fill="#8ab0c9" font-family="sans-serif">♫</text>` : ''}
    </g>`,
    flower: (x, y, s = 1, kind = 'daisy', mood = 'happy') => {
      const pCol = kind === 'coral' ? '#efa897' : kind === 'yellow' ? '#f5d980' : '#fffdf7';
      const cCol = kind === 'yellow' ? '#d9a452' : '#f2ce72';
      const stem = mood === 'sad'
        ? `<path d="M0 0 C2 -18 10 -24 14 -14" fill="none" stroke="#7c9c72" stroke-width="2.6" stroke-linecap="round"/>
           <path d="M1 -8 C-9 -12 -11 -6 -4 -2" fill="#a8c897" stroke="#6f8b66" stroke-width="1"/>`
        : `<path d="M0 0 Q-2 -14 0 -28" fill="none" stroke="#78996e" stroke-width="2.6" stroke-linecap="round"/>
           <path d="M-1 -10 C-10 -16 -12 -8 -3 -4" fill="#a8c897" stroke="#6f8b66" stroke-width="1"/>
           <path d="M1 -12 C10 -18 12 -10 3 -6" fill="#a8c897" stroke="#6f8b66" stroke-width="1"/>`;
      const hx = mood === 'sad' ? 14 : 0;
      const hy = mood === 'sad' ? -12 : -28;
      return `<g transform="translate(${x} ${y}) scale(${s})">
        ${stem}
        <g transform="translate(${hx} ${hy})">
          <circle cx="-7" cy="0" r="5" fill="${pCol}" stroke="#737b7e" stroke-width="1.1"/>
          <circle cx="7" cy="0" r="5" fill="${pCol}" stroke="#737b7e" stroke-width="1.1"/>
          <circle cx="0" cy="-7" r="5" fill="${pCol}" stroke="#737b7e" stroke-width="1.1"/>
          <circle cx="0" cy="7" r="5" fill="${pCol}" stroke="#737b7e" stroke-width="1.1"/>
          <circle cx="-5" cy="-5" r="4.5" fill="${pCol}" stroke="#737b7e" stroke-width="0.9"/>
          <circle cx="5" cy="-5" r="4.5" fill="${pCol}" stroke="#737b7e" stroke-width="0.9"/>
          <circle cx="-5" cy="5" r="4.5" fill="${pCol}" stroke="#737b7e" stroke-width="0.9"/>
          <circle cx="5" cy="5" r="4.5" fill="${pCol}" stroke="#737b7e" stroke-width="0.9"/>
          <circle cx="0" cy="0" r="5.5" fill="${cCol}" stroke="#8b734b" stroke-width="1"/>
          ${mood === 'sad'
            ? `<circle cx="-1.8" cy="-1" r="0.8" fill="#52463a"/><circle cx="1.8" cy="-1" r="0.8" fill="#52463a"/><path d="M-2.2 2.4 q2.2 -1.8 4.4 0" fill="none" stroke="#52463a" stroke-width="0.9"/>`
            : `<circle cx="-1.8" cy="-1" r="0.8" fill="#52463a"/><circle cx="1.8" cy="-1" r="0.8" fill="#52463a"/><path d="M-2.2 1.2 q2.2 2.4 4.4 0" fill="none" stroke="#52463a" stroke-width="0.9"/>`}
        </g>
      </g>`;
    },
    meadow: (mood = 'happy') => `<g>
      <g transform="translate(46 218) scale(0.95)">${mood === 'sad'
        ? `<path d="M0 0 C2 -18 10 -24 14 -14" fill="none" stroke="#7c9c72" stroke-width="2.6" stroke-linecap="round"/><circle cx="14" cy="-12" r="8" fill="#efa897" stroke="#737b7e" stroke-width="1.1"/><circle cx="14" cy="-12" r="4.2" fill="#f2ce72"/>`
        : `<path d="M0 0 L0 -26" stroke="#78996e" stroke-width="2.5"/><circle cx="-6" cy="-26" r="4.5" fill="#efa897" stroke="#737b7e" stroke-width="1"/><circle cx="6" cy="-26" r="4.5" fill="#efa897" stroke="#737b7e" stroke-width="1"/><circle cx="0" cy="-32" r="4.5" fill="#efa897" stroke="#737b7e" stroke-width="1"/><circle cx="0" cy="-20" r="4.5" fill="#efa897" stroke="#737b7e" stroke-width="1"/><circle cx="0" cy="-26" r="4.5" fill="#f2ce72"/>`}</g>
      <g transform="translate(88 228) scale(0.85)">${mood === 'sad'
        ? `<path d="M0 0 C2 -16 10 -22 13 -12" fill="none" stroke="#7c9c72" stroke-width="2.6" stroke-linecap="round"/><circle cx="13" cy="-10" r="7.5" fill="#fffdf7" stroke="#737b7e" stroke-width="1.1"/><circle cx="13" cy="-10" r="4" fill="#f2ce72"/>`
        : `<path d="M0 0 L0 -24" stroke="#78996e" stroke-width="2.5"/><circle cx="-5.5" cy="-24" r="4.2" fill="#fffdf7" stroke="#737b7e" stroke-width="1"/><circle cx="5.5" cy="-24" r="4.2" fill="#fffdf7" stroke="#737b7e" stroke-width="1"/><circle cx="0" cy="-29.5" r="4.2" fill="#fffdf7" stroke="#737b7e" stroke-width="1"/><circle cx="0" cy="-18.5" r="4.2" fill="#fffdf7" stroke="#737b7e" stroke-width="1"/><circle cx="0" cy="-24" r="4.2" fill="#f2ce72"/>`}</g>
      <g transform="translate(314 226) scale(0.9)">${mood === 'sad'
        ? `<path d="M0 0 C-2 -18 -10 -24 -14 -14" fill="none" stroke="#7c9c72" stroke-width="2.6" stroke-linecap="round"/><circle cx="-14" cy="-12" r="8" fill="#f5d980" stroke="#737b7e" stroke-width="1.1"/><circle cx="-14" cy="-12" r="4.2" fill="#d9a452"/>`
        : `<path d="M0 0 L0 -25" stroke="#78996e" stroke-width="2.5"/><circle cx="-5.8" cy="-25" r="4.4" fill="#f5d980" stroke="#737b7e" stroke-width="1"/><circle cx="5.8" cy="-25" r="4.4" fill="#f5d980" stroke="#737b7e" stroke-width="1"/><circle cx="0" cy="-30.8" r="4.4" fill="#f5d980" stroke="#737b7e" stroke-width="1"/><circle cx="0" cy="-19.2" r="4.4" fill="#f5d980" stroke="#737b7e" stroke-width="1"/><circle cx="0" cy="-25" r="4.4" fill="#d9a452"/>`}</g>
      <g transform="translate(352 216) scale(0.95)">${mood === 'sad'
        ? `<path d="M0 0 C-2 -18 -10 -24 -14 -14" fill="none" stroke="#7c9c72" stroke-width="2.6" stroke-linecap="round"/><circle cx="-14" cy="-12" r="8" fill="#efa897" stroke="#737b7e" stroke-width="1.1"/><circle cx="-14" cy="-12" r="4.2" fill="#f2ce72"/>`
        : `<path d="M0 0 L0 -26" stroke="#78996e" stroke-width="2.5"/><circle cx="-6" cy="-26" r="4.5" fill="#efa897" stroke="#737b7e" stroke-width="1"/><circle cx="6" cy="-26" r="4.5" fill="#efa897" stroke="#737b7e" stroke-width="1"/><circle cx="0" cy="-32" r="4.5" fill="#efa897" stroke="#737b7e" stroke-width="1"/><circle cx="0" cy="-20" r="4.5" fill="#efa897" stroke="#737b7e" stroke-width="1"/><circle cx="0" cy="-26" r="4.5" fill="#f2ce72"/>`}</g>
    </g>`,
    rain: (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})" fill="#a5d5ec" stroke="#6c9eb8" stroke-width="1.1">
      <path d="M-38 0 c-4 8 -4 13 0 13 c4 0 4 -5 0 -13 z"/>
      <path d="M-18 14 c-4 8 -4 13 0 13 c4 0 4 -5 0 -13 z"/>
      <path d="M4 2 c-4 8 -4 13 0 13 c4 0 4 -5 0 -13 z"/>
      <path d="M24 16 c-4 8 -4 13 0 13 c4 0 4 -5 0 -13 z"/>
      <path d="M40 4 c-4 8 -4 13 0 13 c4 0 4 -5 0 -13 z"/>
      <path d="M-28 32 c-3.5 7 -3.5 12 0 12 c3.5 0 3.5 -5 0 -12 z"/>
      <path d="M-4 38 c-3.5 7 -3.5 12 0 12 c3.5 0 3.5 -5 0 -12 z"/>
      <path d="M18 42 c-3.5 7 -3.5 12 0 12 c3.5 0 3.5 -5 0 -12 z"/>
    </g>`,
    rainbow: (cx = 200, cy = 206) => `<g transform="translate(${cx} ${cy})" fill="none" stroke-linecap="round" opacity="0.62">
      <path d="M-148 0 A148 132 0 0 1 148 0" stroke="#f0a89b" stroke-width="10"/>
      <path d="M-138 0 A138 122 0 0 1 138 0" stroke="#f6ce8e" stroke-width="10"/>
      <path d="M-128 0 A128 112 0 0 1 128 0" stroke="#f5ea9f" stroke-width="10"/>
      <path d="M-118 0 A118 102 0 0 1 118 0" stroke="#b6dca8" stroke-width="10"/>
      <path d="M-108 0 A108 92 0 0 1 108 0" stroke="#9fd0e6" stroke-width="10"/>
      <path d="M-98 0 A98 82 0 0 1 98 0" stroke="#c7b8de" stroke-width="10"/>
    </g>`,
    dreamBubble: (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">
      <circle cx="-26" cy="34" r="4" fill="#fffdf8" stroke="#94a3ae" stroke-width="1.2"/>
      <circle cx="-14" cy="22" r="6" fill="#fffdf8" stroke="#94a3ae" stroke-width="1.2"/>
      <path d="M-24 10 C-36 10 -38 -12 -22 -16 C-16 -32 10 -36 22 -22 C38 -20 40 6 24 12 C14 20 -12 20 -24 10 Z" fill="#fffdf8" stroke="#8d9ca8" stroke-width="1.4"/>
      <rect x="-12" y="-12" width="22" height="18" rx="7" fill="#fce4ec" stroke="#b796a1" stroke-width="1.2"/>
      <path d="M-6 -6 q5 -4 10 0" fill="none" stroke="#b796a1" stroke-width="1.2"/>
      <circle cx="14" cy="-14" r="2.2" fill="#f6dc84"/>
      <circle cx="-16" cy="-4" r="1.8" fill="#a8d4ea"/>
    </g>`,
    zzz: (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})" fill="#7899b4" font-family="Comic Sans MS, sans-serif" font-weight="bold">
      <text x="0" y="18" font-size="12">z</text>
      <text x="11" y="8" font-size="15">z</text>
      <text x="24" y="-4" font-size="19">Z</text>
    </g>`
  },
  pics: {
    cloud: '☁️',
    sleepy: '😴',
    sky: '🌤️',
    yawn: '🥱',
    wind: '🌬️',
    bird: '🐦',
    flower: '🌸',
    dream: '💭',
    rain: '🌧️',
    drop: '💧',
    rainbow: '🌈',
    smile: '😊',
    sun: '☀️',
    star: '⭐',
    sleep: '💤',
    nap: '🛌',
    blue: '💙',
    song: '🎵'
  },
  cover: A => A.pastelScene(
    A.cloud(192, 108, 1.32, 'sleepy', 'rain'),
    A.rain(192, 138, 0.96),
    A.bird(314, 72, 1.0, -1, 0),
    A.meadow('happy')
  ),
  cast: {
    c: { en: 'Little Cloud', zh: '小雲朵', color: 'light-dark(#4a76a8,#a8d0ff)' },
    w: { en: 'Little Wind', zh: '小風', color: 'light-dark(#3b8278,#8be0d3)' },
    b: { en: 'Bird', zh: '小鳥', color: 'light-dark(#3b6fa0,#9cc8f5)' }
  },
  pages: [
    {
      art: A => A.pastelScene(
        A.cloud(196, 114, 1.25, 'yawn', 'rest'),
        A.zzz(248, 72, 0.9),
        A.bubble(268, 48, 'Yawn!')
      ),
      e: [['n', 'A sleepy little cloud floats in the blue sky.'], ['c', 'Yawn! Good night.']],
      c: [['n', 'High in the quiet blue sky, a tiny fluffy cloud curled up tight and let out a huge yawn.'], ['c', 'Good night, world!']],
      z: "在安靜的藍天高處，一朵毛茸茸的小雲朵緊緊蜷成一團，打了一個大哈欠。「晚安，世界！」", ze: "一朵愛睡覺的小雲朵，飄在藍藍的天空上。「呵——！晚安。」"
    },
    {
      art: A => A.pastelScene(
        A.bigCloud(310, 74, 0.95),
        A.bigCloud(356, 116, 0.7),
        A.cloud(136, 122, 1.18, 'sleepy', 'rest'),
        A.zzz(184, 86, 0.95)
      ),
      e: [['n', 'Big clouds drift away, but Little Cloud loves to nap.']],
      c: [['n', 'All the bigger clouds drifted merrily across the morning sky, yet sleepy Little Cloud stayed right where he was.']],
      z: "其他大雲朵都開開心心地飄過早晨的天空，只有愛睡覺的小雲朵，還留在原地。", ze: "大雲朵都飄走了，可是小雲朵最愛睡午覺。"
    },
    {
      art: A => A.pastelScene(
        A.cloud(152, 126, 1.22, 'sleepy', 'rest'),
        A.dreamBubble(268, 86, 1.12),
        A.zzz(96, 92, 0.85)
      ),
      e: [['n', 'He closes his eyes and has a sweet dream.']],
      c: [['n', 'He tucked his fluffy edges underneath himself, closed both cozy eyes, and drifted into a wonderful marshmallow dream.']],
      z: "他把毛茸茸的邊邊收到身體下面，閉上兩隻舒服的眼睛，飄進一個美妙的棉花糖夢裡。", ze: "他閉上眼睛，做了一個甜甜的夢。"
    },
    {
      art: A => A.pastelScene(
        A.wind(98, 128, 1.05, 1),
        A.cloud(248, 126, 1.12, 'sleepy', 'rest'),
        A.bubble(16, 44, 'Wake up!'),
        A.bubble(232, 42, 'Five more!')
      ),
      e: [['n', 'Little Wind blows by.'], ['w', 'Wake up, Little Cloud!'], ['c', 'Five more minutes.']],
      c: [['n', 'Playful Little Wind swirled around and gently tickled his nose.'], ['w', 'Wake up and play!'], ['c', 'Oh, just five more minutes!']],
      z: "調皮的小風繞著他轉呀轉，輕輕搔他的鼻子。「起床一起玩嘛！」「喔，再五分鐘就好！」", ze: "小風吹過來。「起床囉，小雲朵！」「再五分鐘。」"
    },
    {
      art: A => A.pastelScene(
        A.cloud(148, 120, 1.12, 'sleepy', 'rest'),
        A.bird(266, 108, 1.12, -1, 1),
        A.bubble(264, 42, 'So dry!'),
        A.meadow('sad')
      ),
      e: [['n', 'A little bird sings a song.'], ['b', 'The ground is dry!']],
      c: [['n', 'Soon a cheerful blue bird fluttered beside him and chirped a bright tune.'], ['b', 'Wake up! The garden feels very dry today!']],
      z: "不久，一隻開朗的藍色小鳥飛到他身邊，唱起輕快的歌：「起床囉！花園今天好乾喔！」", ze: "一隻小鳥唱起歌。「地面好乾喔！」"
    },
    {
      art: A => A.pastelScene(
        A.cloud(198, 92, 1.16, 'peek', 'rest'),
        A.flower(96, 226, 1.1, 'coral', 'sad'),
        A.flower(198, 232, 1.15, 'daisy', 'sad'),
        A.flower(300, 224, 1.1, 'yellow', 'sad')
      ),
      e: [['n', 'Little Cloud peeks down. Oh no, every flower looks sad.']],
      c: [['n', 'Curiously, Little Cloud opened one sleepy eye and peeked down to see every colorful flower drooping on the hill.']],
      z: '小雲朵好奇地睜開一隻眼往下看，哎呀！山坡上的每一朵花都垂著頭，看起來好難過。', ze: "小雲朵偷偷往下看。糟糕，每朵花看起來都好難過。"
    },
    {
      art: A => A.pastelScene(
        A.cloud(196, 114, 1.24, 'help', 'stretch'),
        A.bubble(242, 42, 'Hold on!'),
        A.meadow('sad')
      ),
      e: [['c', 'Do not be sad!'], ['n', 'He stretches wide and gets ready for rain.']],
      c: [['c', 'Hold on, little friends!'], ['n', 'He stretched his fluffy arms wide, shook off his sleepiness, and gathered cool sparkling rain inside.']],
      z: "「等一等，小朋友們！」他張開毛茸茸的手臂，趕走瞌睡蟲，把涼涼亮亮的雨水收集起來。", ze: "「別難過！」他大大地伸個懶腰，準備下雨。"
    },
    {
      art: A => A.pastelScene(
        A.cloud(188, 102, 1.28, 'sleepy', 'rain'),
        A.rain(188, 130, 1.05),
        A.bird(312, 74, 0.96, -1, 0),
        A.meadow('happy')
      ),
      e: [['n', 'Drop, drop, drop! Soft rain falls on each flower.']],
      c: [['n', 'Plink, plop, patter! Gentle shiny drops danced down from the sky and washed every thirsty flower in the meadow.']],
      z: "叮、咚、滴答！輕柔閃亮的小水滴從天上跳著舞落下來，洗一洗草地上每朵口渴的花。", ze: "滴、滴、滴！輕柔的雨落在每朵花上。"
    },
    {
      art: A => A.pastelScene(
        A.rainbow(200, 206),
        A.cloud(112, 92, 0.95, 'smile', 'stretch'),
        A.bird(298, 86, 0.92, -1, 1),
        A.flower(92, 224, 1.08, 'coral', 'happy'),
        A.flower(198, 228, 1.15, 'daisy', 'happy'),
        A.flower(308, 224, 1.08, 'yellow', 'happy')
      ),
      e: [['n', 'The flowers smile! A bright rainbow shines in the sky.']],
      c: [['n', 'Every flower lifted its petals with a happy smile while a glowing rainbow stretched brightly across the fresh sky.']],
      z: "每朵花都抬起花瓣，露出開心的微笑，一道發亮的彩虹橫跨清新的天空。", ze: "花兒都笑了！天上出現一道亮亮的彩虹。"
    },
    {
      art: A => A.pastelNight(
        A.stars(),
        A.cloud(198, 118, 1.24, 'smile', 'rest'),
        A.zzz(248, 80, 0.95),
        A.bubble(228, 44, 'Good night!')
      ),
      e: [['c', 'Now I can nap!'], ['n', 'With a big smile, Little Cloud dreams again.']],
      c: [['c', 'My job is done!'], ['n', 'Warm and proud, Little Cloud smiled happily and drifted off to sleep beneath the twinkling stars.']],
      z: "「我的任務完成啦！」小雲朵暖暖的、好驕傲，開心地笑著，在一閃一閃的星星下慢慢睡著了。", ze: "「現在我可以睡午覺了！」小雲朵帶著大大的微笑，又作起夢來。"
    }
  ],
  dict: {
    a: { ipa: '/ə/', en: 'one', zh: '一個、一朵' },
    across: { ipa: '/əˈkrɔːs/', en: 'from one side to the other', zh: '穿過、橫越' },
    again: { ipa: '/əˈɡɛn/', en: 'one more time', zh: '再一次' },
    all: { ipa: '/ɔːl/', en: 'every one of them', zh: '所有的' },
    and: { ipa: '/ænd/', en: 'also; together with', zh: '和、而且' },
    arms: { ipa: '/ɑːrmz/', en: 'the two parts of the body that hug', zh: '手臂（arm 的複數）' },
    around: { ipa: '/əˈraʊnd/', en: 'in a circle near something', zh: '在周圍' },
    away: { ipa: '/əˈweɪ/', en: 'to another place; far off', zh: '離開、遠去' },
    be: { ipa: '/biː/', en: 'to feel or stay a certain way', zh: '是、變得' },
    beneath: { ipa: '/bɪˈniːθ/', en: 'under something', zh: '在⋯⋯下面' },
    beside: { ipa: '/bɪˈsaɪd/', en: 'right next to', zh: '在⋯⋯旁邊' },
    big: { ipa: '/bɪɡ/', en: 'large in size', zh: '大的' },
    bigger: { ipa: '/ˈbɪɡər/', en: 'more large than others', zh: '更大的（big 的比較級）' },
    bird: { ipa: '/bɜːrd/', en: 'a small animal with wings and feathers', zh: '小鳥', k: 1 },
    blows: { ipa: '/bloʊz/', en: 'moves air softly or strongly', zh: '吹（blow 的第三人稱單數）' },
    blue: { ipa: '/bluː/', en: 'the color of a clear sky', zh: '藍色的' },
    both: { ipa: '/boʊθ/', en: 'two together', zh: '兩個都' },
    bright: { ipa: '/braɪt/', en: 'full of light and color', zh: '明亮的' },
    brightly: { ipa: '/ˈbraɪtli/', en: 'in a glowing, colorful way', zh: '明亮地' },
    but: { ipa: '/bʌt/', en: 'used to show a different idea', zh: '但是' },
    by: { ipa: '/baɪ/', en: 'past or close to', zh: '經過、在旁邊' },
    can: { ipa: '/kæn/', en: 'is able to', zh: '可以、能夠' },
    cheerful: { ipa: '/ˈtʃɪrfəl/', en: 'happy and bright', zh: '開朗的' },
    chirped: { ipa: '/tʃɜːrpt/', en: 'sang like a small bird', zh: '啾啾地唱（chirp 的過去式）' },
    closed: { ipa: '/kloʊzd/', en: 'shut gently', zh: '閉上（close 的過去式）' },
    closes: { ipa: '/ˈkloʊzɪz/', en: 'shuts gently', zh: '閉上（close 的第三人稱單數）' },
    cloud: { ipa: '/klaʊd/', en: 'a soft white shape floating in the sky', zh: '雲朵', k: 1 },
    clouds: { ipa: '/klaʊdz/', en: 'more than one cloud', zh: '雲朵們（cloud 的複數）' },
    colorful: { ipa: '/ˈkʌlərfəl/', en: 'having many pretty colors', zh: '繽紛多彩的' },
    cool: { ipa: '/kuːl/', en: 'a little cold and fresh', zh: '涼涼的' },
    cozy: { ipa: '/ˈkoʊzi/', en: 'warm, soft, and comfortable', zh: '舒適溫暖的' },
    curiously: { ipa: '/ˈkjʊriəsli/', en: 'wanting to see or know', zh: '好奇地' },
    curled: { ipa: '/kɜːrld/', en: 'rolled up into a cozy ball', zh: '蜷縮起來（curl 的過去式）' },
    danced: { ipa: '/dænst/', en: 'moved lightly and happily', zh: '輕快飛舞（dance 的過去式）' },
    do: { ipa: '/duː/', en: 'a helper word used in commands', zh: '（助動詞）不要' },
    done: { ipa: '/dʌn/', en: 'all finished', zh: '完成的' },
    down: { ipa: '/daʊn/', en: 'toward the ground', zh: '往下' },
    dream: { ipa: '/driːm/', en: 'a story in your mind when you sleep', zh: '夢、美夢', k: 1 },
    dreams: { ipa: '/driːmz/', en: 'sees stories while sleeping', zh: '做夢（dream 的第三人稱單數）' },
    drift: { ipa: '/drɪft/', en: 'float slowly with the air', zh: '飄走、緩緩移動' },
    drifted: { ipa: '/ˈdrɪftɪd/', en: 'floated slowly along', zh: '飄浮（drift 的過去式）' },
    drooping: { ipa: '/ˈdruːpɪŋ/', en: 'hanging down from feeling tired or dry', zh: '垂頭喪氣的、枯垂著' },
    drop: { ipa: '/drɑːp/', en: 'one tiny bit of falling water', zh: '水滴', k: 1 },
    drops: { ipa: '/drɑːps/', en: 'tiny bits of falling water', zh: '水滴們（drop 的複數）' },
    dry: { ipa: '/draɪ/', en: 'having no water; needing rain', zh: '乾巴巴的' },
    each: { ipa: '/iːtʃ/', en: 'every single one', zh: '每一朵、每一個' },
    edges: { ipa: '/ˈɛdʒɪz/', en: 'the outer sides of something', zh: '邊角（edge 的複數）' },
    every: { ipa: '/ˈɛvri/', en: 'all of them, one by one', zh: '每一個' },
    eye: { ipa: '/aɪ/', en: 'the body part used to see', zh: '眼睛' },
    eyes: { ipa: '/aɪz/', en: 'both parts used to see', zh: '眼睛（eye 的複數）' },
    falls: { ipa: '/fɔːlz/', en: 'comes down gently from above', zh: '落下（fall 的第三人稱單數）' },
    feels: { ipa: '/fiːlz/', en: 'seems or senses a certain way', zh: '感覺（feel 的第三人稱單數）' },
    five: { ipa: '/faɪv/', en: 'the number 5', zh: '五' },
    floats: { ipa: '/floʊts/', en: 'stays softly up in the air', zh: '飄浮（float 的第三人稱單數）' },
    flower: { ipa: '/ˈflaʊər/', en: 'a pretty colorful plant blossom', zh: '花朵', k: 1 },
    flowers: { ipa: '/ˈflaʊərz/', en: 'more than one flower', zh: '花朵們（flower 的複數）' },
    fluffy: { ipa: '/ˈflʌfi/', en: 'very soft and puffy like cotton', zh: '毛茸茸的、蓬鬆的' },
    fluttered: { ipa: '/ˈflʌtərd/', en: 'flew with quick soft wing beats', zh: '拍翅飛來（flutter 的過去式）' },
    for: { ipa: '/fɔːr/', en: 'getting ready to make or give', zh: '為了、準備好' },
    fresh: { ipa: '/frɛʃ/', en: 'clean and cool after rain', zh: '清新的' },
    friends: { ipa: '/frɛndz/', en: 'pals you care about', zh: '朋友們（friend 的複數）' },
    from: { ipa: '/frʌm/', en: 'starting at a place', zh: '從' },
    garden: { ipa: '/ˈɡɑːrdən/', en: 'a place where flowers grow', zh: '花園' },
    gathered: { ipa: '/ˈɡæðərd/', en: 'collected together', zh: '聚集、收集（gather 的過去式）' },
    gentle: { ipa: '/ˈdʒɛntəl/', en: 'soft, kind, and calm', zh: '輕柔的' },
    gently: { ipa: '/ˈdʒɛntli/', en: 'in a soft and kind way', zh: '輕輕地' },
    gets: { ipa: '/ɡɛts/', en: 'becomes', zh: '變得（get 的第三人稱單數）' },
    glowing: { ipa: '/ˈɡloʊɪŋ/', en: 'shining with a soft warm light', zh: '發亮的、微光閃耀的' },
    good: { ipa: '/ɡʊd/', en: 'kind, nice, or pleasant', zh: '好的、晚（安）' },
    ground: { ipa: '/ɡraʊnd/', en: 'the earth and grass beneath the sky', zh: '地面、土地' },
    happily: { ipa: '/ˈhæpɪli/', en: 'with a glad heart', zh: '開心地' },
    happy: { ipa: '/ˈhæpi/', en: 'feeling glad and joyful', zh: '開心的' },
    has: { ipa: '/hæz/', en: 'holds or experiences', zh: '有、做（have 的第三人稱單數）' },
    he: { ipa: '/hiː/', en: 'that boy or character', zh: '牠、他' },
    high: { ipa: '/haɪ/', en: 'far up above the ground', zh: '高高地' },
    hill: { ipa: '/hɪl/', en: 'a small grassy mound of land', zh: '小山坡' },
    him: { ipa: '/hɪm/', en: 'that character (object form)', zh: '牠、他（受格）' },
    himself: { ipa: '/hɪmˈsɛlf/', en: 'his own body', zh: '牠自己' },
    his: { ipa: '/hɪz/', en: 'belonging to him', zh: '牠的' },
    hold: { ipa: '/hoʊld/', en: 'wait a moment (hold on)', zh: '等一下（hold on）' },
    huge: { ipa: '/hjuːdʒ/', en: 'very, very big', zh: '巨大的' },
    i: { ipa: '/aɪ/', en: 'me, the speaker', zh: '我' },
    in: { ipa: '/ɪn/', en: 'inside of', zh: '在⋯⋯裡面' },
    inside: { ipa: '/ɪnˈsaɪd/', en: 'within the inner part', zh: '在裡面' },
    into: { ipa: '/ˈɪntuː/', en: 'to the inside of', zh: '進入' },
    is: { ipa: '/ɪz/', en: 'being right now', zh: '是' },
    its: { ipa: '/ɪts/', en: 'belonging to it', zh: '它的' },
    job: { ipa: '/dʒɑːb/', en: 'helpful work to finish', zh: '任務、工作' },
    just: { ipa: '/dʒʌst/', en: 'only', zh: '只要、就' },
    let: { ipa: '/lɛt/', en: 'allowed out (let out a yawn)', zh: '發出（let 的過去式）' },
    lifted: { ipa: '/ˈlɪftɪd/', en: 'raised up high', zh: '抬起來（lift 的過去式）' },
    little: { ipa: '/ˈlɪtəl/', en: 'small and cute', zh: '小小的' },
    looks: { ipa: '/lʊks/', en: 'seems to look a certain way', zh: '看起來（look 的第三人稱單數）' },
    loves: { ipa: '/lʌvz/', en: 'likes very much', zh: '最喜歡（love 的第三人稱單數）' },
    marshmallow: { ipa: '/ˈmɑːrʃmɛloʊ/', en: 'a soft fluffy sweet candy', zh: '棉花糖' },
    meadow: { ipa: '/ˈmɛdoʊ/', en: 'a wide field of grass and flowers', zh: '草地、牧場' },
    merrily: { ipa: '/ˈmɛrɪli/', en: 'in a cheerful happy way', zh: '歡快地' },
    minutes: { ipa: '/ˈmɪnɪts/', en: 'short parts of an hour', zh: '分鐘（minute 的複數）' },
    more: { ipa: '/mɔːr/', en: 'extra', zh: '更多、再' },
    morning: { ipa: '/ˈmɔːrnɪŋ/', en: 'the early part of the day', zh: '早上' },
    my: { ipa: '/maɪ/', en: 'belonging to me', zh: '我的' },
    nap: { ipa: '/næp/', en: 'a short cozy sleep', zh: '午覺、小睡' },
    night: { ipa: '/naɪt/', en: 'the dark time to sleep', zh: '夜晚、晚安' },
    no: { ipa: '/noʊ/', en: 'used in oh no for surprise', zh: '不（oh no 糟糕）' },
    nose: { ipa: '/noʊz/', en: 'the part on a face used to smell', zh: '鼻子' },
    not: { ipa: '/nɑːt/', en: 'a word meaning no', zh: '不要、不' },
    now: { ipa: '/naʊ/', en: 'at this moment', zh: '現在' },
    off: { ipa: '/ɔːf/', en: 'away from oneself', zh: '掉、走開（shook off 趕走）' },
    oh: { ipa: '/oʊ/', en: 'a sound of surprise or care', zh: '喔、哎呀' },
    on: { ipa: '/ɑːn/', en: 'resting over the top of', zh: '在⋯⋯上面' },
    one: { ipa: '/wʌn/', en: 'the number 1', zh: '一個' },
    opened: { ipa: '/ˈoʊpənd/', en: 'stopped being closed', zh: '睜開（open 的過去式）' },
    out: { ipa: '/aʊt/', en: 'from inside to outside', zh: '出來' },
    patter: { ipa: '/ˈpætər/', en: 'a soft tapping sound of rain', zh: '啪嗒聲（雨聲）' },
    peeked: { ipa: '/piːkt/', en: 'took a quick shy look', zh: '偷看、探頭看（peek 的過去式）' },
    peeks: { ipa: '/piːks/', en: 'takes a quick look down', zh: '探頭看（peek 的第三人稱單數）' },
    petals: { ipa: '/ˈpɛtəlz/', en: 'the soft colored leaves of a flower', zh: '花瓣（petal 的複數）' },
    play: { ipa: '/pleɪ/', en: 'to have fun together', zh: '玩耍' },
    playful: { ipa: '/ˈpleɪfəl/', en: 'loving to joke and have fun', zh: '調皮愛玩的' },
    plink: { ipa: '/plɪŋk/', en: 'a light ringing sound of a drop', zh: '叮咚（水滴聲）' },
    plop: { ipa: '/plɑːp/', en: 'a soft splash sound of a drop', zh: '噗通（水滴聲）' },
    proud: { ipa: '/praʊd/', en: 'happy about doing something good', zh: '驕傲的、自豪的' },
    quiet: { ipa: '/ˈkwaɪət/', en: 'calm with very little noise', zh: '安靜的' },
    rain: { ipa: '/reɪn/', en: 'water that falls from clouds', zh: '雨、雨水', k: 1 },
    rainbow: { ipa: '/ˈreɪnboʊ/', en: 'a curved band of colors in the sky', zh: '彩虹', k: 1 },
    ready: { ipa: '/ˈrɛdi/', en: 'all set to begin', zh: '準備好的' },
    right: { ipa: '/raɪt/', en: 'exactly there', zh: '正好、就在' },
    sad: { ipa: '/sæd/', en: 'feeling unhappy or down', zh: '難過的' },
    see: { ipa: '/siː/', en: 'to notice with your eyes', zh: '看見' },
    shines: { ipa: '/ʃaɪnz/', en: 'gives off bright pretty light', zh: '閃耀（shine 的第三人稱單數）' },
    shiny: { ipa: '/ˈʃaɪni/', en: 'bright and sparkling', zh: '閃亮的' },
    shook: { ipa: '/ʃʊk/', en: 'moved quickly to shake something off', zh: '抖掉（shake 的過去式）' },
    sings: { ipa: '/sɪŋz/', en: 'makes music with a voice', zh: '唱歌（sing 的第三人稱單數）' },
    sky: { ipa: '/skaɪ/', en: 'the big blue space high above us', zh: '天空', k: 1 },
    sleep: { ipa: '/sliːp/', en: 'to rest with eyes closed', zh: '睡覺' },
    sleepiness: { ipa: '/ˈsliːpinəs/', en: 'the feeling of wanting to sleep', zh: '瞌睡、睡意' },
    sleepy: { ipa: '/ˈsliːpi/', en: 'feeling ready to close your eyes and nap', zh: '愛睡覺的、想睡的', k: 1 },
    smile: { ipa: '/smaɪl/', en: 'a happy curved shape on a face', zh: '微笑', k: 1 },
    smiled: { ipa: '/smaɪld/', en: 'made a happy smile', zh: '微笑了（smile 的過去式）' },
    soft: { ipa: '/sɔːft/', en: 'gentle to touch or hear', zh: '輕柔的、軟軟的' },
    song: { ipa: '/sɔːŋ/', en: 'words sung to pretty music', zh: '歌、歌曲' },
    soon: { ipa: '/suːn/', en: 'after a short time', zh: '很快地、接著' },
    sparkling: { ipa: '/ˈspɑːrklɪŋ/', en: 'shining with tiny bright dots', zh: '閃閃發光的' },
    stars: { ipa: '/stɑːrz/', en: 'little shining lights in the night sky', zh: '星星（star 的複數）' },
    stayed: { ipa: '/steɪd/', en: 'remained in one place', zh: '留在（stay 的過去式）' },
    stretched: { ipa: '/strɛtʃt/', en: 'reached arms out long and wide', zh: '伸展（stretch 的過去式）' },
    stretches: { ipa: '/ˈstrɛtʃɪz/', en: 'reaches arms out long and wide', zh: '伸懶腰（stretch 的第三人稱單數）' },
    sweet: { ipa: '/swiːt/', en: 'lovely, gentle, and happy', zh: '香甜的、美好的' },
    swirled: { ipa: '/swɜːrld/', en: 'spun smoothly in the air', zh: '旋轉吹過（swirl 的過去式）' },
    the: { ipa: '/ðə/', en: 'pointing to a specific thing', zh: '這、那' },
    thirsty: { ipa: '/ˈθɜːrsti/', en: 'needing a drink of water', zh: '口渴的' },
    tickled: { ipa: '/ˈtɪkəld/', en: 'touched lightly to make someone giggle', zh: '輕輕搔癢（tickle 的過去式）' },
    tight: { ipa: '/taɪt/', en: 'close and snug', zh: '緊緊地' },
    tiny: { ipa: '/ˈtaɪni/', en: 'very small', zh: '小小一朵' },
    to: { ipa: '/tuː/', en: 'going toward or used before a verb', zh: '去、到、要' },
    today: { ipa: '/təˈdeɪ/', en: 'on this day', zh: '今天' },
    tucked: { ipa: '/tʌkt/', en: 'folded neatly underneath', zh: '收進、塞好（tuck 的過去式）' },
    tune: { ipa: '/tuːn/', en: 'a cheerful little melody', zh: '曲調、旋律' },
    twinkling: { ipa: '/ˈtwɪŋklɪŋ/', en: 'shining softly on and off', zh: '閃閃爍爍的' },
    underneath: { ipa: '/ˌʌndərˈniːθ/', en: 'tucked right under', zh: '在正下方' },
    up: { ipa: '/ʌp/', en: 'to a higher place or awake', zh: '向上、起床' },
    very: { ipa: '/ˈvɛri/', en: 'really, a lot', zh: '非常、很' },
    wake: { ipa: '/weɪk/', en: 'stop sleeping and open your eyes', zh: '醒來（wake up 起床）' },
    warm: { ipa: '/wɔːrm/', en: 'gently hot and cozy', zh: '溫暖的' },
    was: { ipa: '/wʌz/', en: 'stayed or existed before', zh: '是、在（is 的過去式）' },
    washed: { ipa: '/wɑːʃt/', en: 'sprinkled clean with water', zh: '輕輕沖洗（wash 的過去式）' },
    where: { ipa: '/wɛr/', en: 'in the place that', zh: '在⋯⋯的地方' },
    while: { ipa: '/waɪl/', en: 'at the same time as', zh: '同時、當⋯⋯時' },
    wide: { ipa: '/waɪd/', en: 'opened far from side to side', zh: '大大地、寬寬地' },
    wind: { ipa: '/wɪnd/', en: 'moving air that blows gently', zh: '風', k: 1 },
    with: { ipa: '/wɪð/', en: 'having or alongside', zh: '帶著、和' },
    wonderful: { ipa: '/ˈwʌndərfəl/', en: 'really nice and magical', zh: '很棒的、美妙的' },
    world: { ipa: '/wɜːrld/', en: 'the earth and everything on it', zh: '世界' },
    yawn: { ipa: '/jɔːn/', en: 'open your mouth wide when you feel sleepy', zh: '打哈欠', k: 1 },
    yet: { ipa: '/jɛt/', en: 'still; even so', zh: '但是、仍然' }
  },
  quiz: [
    ['What does Little Cloud love to do?', '小雲朵最喜歡做什麼？', [['Run fast', '跑很快'], ['Take a nap', '睡午覺'], ['Swim in a pond', '在池塘游泳']], 1],
    ["Who tickles Little Cloud's nose?", '誰輕輕搔了小雲朵的鼻子？', [['Little Wind', '小風'], ['A big fish', '大魚'], ['A sleepy bear', '愛睡覺的熊']], 0],
    ['Why does the little bird wake Little Cloud up?', '小鳥為什麼叫小雲朵起床？', [['To eat a cake', '要吃蛋糕'], ['To play hide-and-seek', '要玩捉迷藏'], ['The garden is dry', '花園好乾了']], 2],
    ['What shines in the sky after the soft rain?', '輕柔的雨下完後，天空出現什麼？', [['A bright rainbow', '一道亮亮的彩虹'], ['Heavy snow', '大雪'], ['A giant kite', '大風箏']], 0],
    ['How does Little Cloud feel at the end of the story?', '故事最後，小雲朵覺得怎麼樣？', [['Angry and loud', '生氣又大聲'], ['Warm, proud, and smiling', '暖暖的、驕傲又微笑'], ['Cold and scared', '又冷又害怕']], 1]
  ],
  plan: [
    ['Day 1', '大人唸、孩子聽。打開中文輔助，邊唸邊指字，先認識 cloud、sleepy、rain、rainbow 四個字。'],
    ['Day 2', '只唸 Easy 版並跟著做動作：打哈欠（yawn）、伸懶腰（stretch）、手指滴答落雨（drop, drop, drop）。'],
    ['Day 3', '關閉中文輔助，一起挑戰點讀單字卡，找出書中 12 個重點字並大聲唸出來。'],
    ['Day 4', '角色扮演！一人當愛睡覺的小雲朵（說 Five more minutes.），一人當小風與小鳥叫牠起床幫忙下雨。'],
    ['Day 5', '試著切換到 Challenge 版聽朗讀，再一起完成 5 題小測驗，說說看小雲朵為什麼最後笑得那麼開心。']
  ]
});
