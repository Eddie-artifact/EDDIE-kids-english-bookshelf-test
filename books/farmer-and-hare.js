/* 書本資料：The Farmer and the Hare（守株待兔，韓非子寓言，公有領域；文字與插圖為原創改寫，採溫和結局：兔子只是撞暈，農夫最後重新努力工作）
   插圖：草稿版 Q 版（使用者 2026-12-19 選 A）。角色與背景都在本檔自己的 art，共用 art.js 不動。格式說明見 README.md。 */
window.BOOKS = window.BOOKS || [];
(function () {
  window.BOOKS.push({
    id: 'farmer-and-hare',
    title: 'The Farmer and the Hare',
    titleZh: '農夫與野兔（守株待兔）',
    tags: ['11 pages', 'Easy / Challenge'],
    /* 這本書自己的插圖（草稿版 Q 版：大頭、腮紅；背景用狐假虎威動畫的淡色天空＋圓樹）。共用 art.js 不動。 */
    art: (function () {
      const INK = '#2a3524', SK = '#9a6644', FUR = '#a8744b', MUZ = '#ecd0ab', HAT = '#e9c46a', HATD = '#c9a24a', PANTS = '#7a5a3a';
      const MOOD = {
        day: ['#c9e3ea', '#f3ecd8', '#b9d7a0', '#8cc06f', '#fff3c4'],
        hot: ['#f9d39a', '#fdf0d0', '#d7d98f', '#b9c46d', '#ffd23f'],
        night: ['#33507a', '#7e93b5', '#7f9a78', '#5f7f5a', '#fff8d8'],
        gray: ['#d3d9de', '#eef0ea', '#c8c99c', '#a9a978', '#f4f4ea'],
        gold: ['#f6dfaa', '#fbefd6', '#d9cf86', '#bcb45e', '#fff0b0'],
        spring: ['#cfe8e6', '#f4f0dc', '#bfe0a4', '#94c873', '#fff3c4'],
      };
      let uid = 0;
      const cloud = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})" fill="#fff" opacity=".95"><ellipse cx="0" cy="0" rx="22" ry="9"/><circle cx="-6" cy="-6" r="10"/><circle cx="8" cy="-8" r="8"/></g>`;
      /* 背景：mood = day／hot／night／gray／gold／spring */
      const farm = (mood, ...g) => {
        const [t, b, h1, h2, sun] = MOOD[mood] || MOOD.day, id = 'fs' + (++uid);
        const sky = mood === 'night'
          ? `<circle cx="330" cy="50" r="20" fill="${sun}"/><circle cx="338" cy="44" r="18" fill="${t}"/>${[[40, 30], [120, 60], [200, 26], [260, 70], [380, 90], [70, 90]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.8" fill="#fff"/>`).join('')}`
          : mood === 'hot'
            ? `<g transform="translate(330 52)">${Array.from({ length: 12 }, (_, i) => `<path transform="rotate(${i * 30})" d="M0 -40 V-52" stroke="#f4a23a" stroke-width="5" stroke-linecap="round"/>`).join('')}<circle r="32" fill="${sun}"/><circle r="20" fill="#ffe680"/></g>${cloud(110, 40, .8)}`
            : `<circle cx="335" cy="46" r="22" fill="${sun}"/>${cloud(90, 40)}${cloud(220, 28, .8)}`;
        return `<svg viewBox="0 0 400 260" role="img" aria-hidden="true"><defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${t}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs>
<rect width="400" height="260" fill="url(#${id})"/>${sky}
<path d="M0 150 Q120 120 230 140 T400 132 V260 H0Z" fill="${h1}"/><path d="M0 178 Q160 152 400 172 V260 H0Z" fill="${h2}"/>
<path d="M150 260 Q190 204 262 180 Q300 170 400 172 V184 Q300 184 272 194 Q216 214 202 260Z" fill="${mood === 'night' ? '#b9ad8a' : '#efe0b8'}" opacity=".9"/>${g.join('')}</svg>`;
      };
      const tree = (x, s = 1, c = '#8fbf7a') => `<g transform="translate(${x} 214) scale(${s})"><rect x="-5" y="-40" width="10" height="42" fill="#9a6a45"/><circle cx="0" cy="-58" r="28" fill="${c}"/><circle cx="-18" cy="-44" r="18" fill="${c}"/><circle cx="18" cy="-46" r="19" fill="${c}"/><circle cx="-8" cy="-66" r="9" fill="#fff" opacity=".15"/></g>`;
      const stump = (x, y = 232, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-16 0 L-13 -26 L13 -26 L16 0 Z" fill="#8a5a3b"/><ellipse cx="0" cy="-26" rx="13" ry="5" fill="#d8a878"/><ellipse cx="0" cy="-26" rx="7" ry="2.6" fill="none" stroke="#b07d55" stroke-width="1.5"/><path d="M-16 0 q-8 2 -12 0 M16 0 q8 2 12 0" stroke="#8a5a3b" stroke-width="4" stroke-linecap="round"/></g>`;
      const bush = (x, y = 232, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><circle cx="-14" cy="-12" r="14" fill="#6fa85a"/><circle cx="6" cy="-18" r="17" fill="#7cb565"/><circle cx="22" cy="-10" r="12" fill="#6fa85a"/><rect x="-28" y="-6" width="62" height="6" fill="#6fa85a"/></g>`;
      /* 田裡的作物：kind = young（小苗）／dry（乾掉）／weeds（雜草）／grain（金黃穀子） */
      const crops = (kind, x0 = 14, n = 7, y = 240) => Array.from({ length: n }, (_, i) => {
        const x = x0 + i * 17;
        if (kind === 'young') return `<path d="M${x} ${y} q3 -10 0 -18 M${x + 5} ${y} q-3 -10 0 -16" stroke="#5f9a4a" stroke-width="2.6" fill="none" stroke-linecap="round"/>`;
        if (kind === 'dry') return `<path d="M${x} ${y} q2 -10 8 -12 M${x} ${y} q-2 -8 -7 -9" stroke="#a6814a" stroke-width="2.6" fill="none" stroke-linecap="round"/>`;
        if (kind === 'weeds') return `<path d="M${x} ${y} l-5 -30 M${x} ${y} l6 -36 M${x} ${y} l0 -26 M${x + 2} ${y} l10 -22" stroke="#7a9a3a" stroke-width="3" stroke-linecap="round"/>`;
        return `<path d="M${x} ${y} V${y - 30}" stroke="#c99a2e" stroke-width="2.4"/>${[0, 1, 2, 3].map((k) => `<ellipse cx="${x + (k % 2 ? 3 : -3)}" cy="${y - 32 - k * 5}" rx="3" ry="4.5" fill="#f2c14e"/>`).join('')}`;
      }).join('');
      /* 農夫（擬人小熊，2026-12-20 使用者選定，與影片一致）：m = work（拿鋤頭）／yay（雙手舉高）／sit（坐著等）／hot（坐著擦汗）／sad（難過）／carry（抱兔子）／idea（想到主意）；c = 衣服顏色 */
      const farmer = (x, y = 236, s = 1, f = 1, m = 'work', c = '#4f8fc0') => {
        const sit = m === 'sit' || m === 'hot', arm = (x1, y1, x2, y2) => `<path d="M${x1} ${y1} Q${(x1 + x2) / 2 + 4} ${(y1 + y2) / 2} ${x2} ${y2}" stroke="${c}" stroke-width="8" fill="none" stroke-linecap="round"/><circle cx="${x2}" cy="${y2}" r="5" fill="${SK}"/>`;
        const eyes = m === 'sad' ? `<path d="M-9 -64 q4 -3 8 0 M5 -64 q4 -3 8 0" stroke="${INK}" stroke-width="2.6" fill="none" stroke-linecap="round"/>`
          : m === 'yay' ? `<path d="M-9 -64 q4 -5 8 0 M5 -64 q4 -5 8 0" stroke="${INK}" stroke-width="2.6" fill="none" stroke-linecap="round"/>`
          : `<ellipse cx="-5" cy="-66" rx="2.6" ry="3.4" fill="${INK}"/><ellipse cx="9" cy="-66" rx="2.6" ry="3.4" fill="${INK}"/>`;
        const mouth = m === 'sad' ? `<path d="M-2 -53 q5 -4 10 0" stroke="${INK}" stroke-width="2.4" fill="none" stroke-linecap="round"/>`
          : m === 'yay' || m === 'carry' ? `<path d="M-4 -57 q7 9 14 0z" fill="#8a3a4a"/>`
          : m === 'hot' ? `<ellipse cx="3" cy="-55" rx="4" ry="3" fill="#8a3a4a"/>`
          : `<path d="M-2 -56 q5 5 10 0" stroke="${INK}" stroke-width="2.4" fill="none" stroke-linecap="round"/>`;
        const arms = m === 'work' ? `${arm(-14, -40, -20, -24)}${arm(14, -40, 26, -30)}<path d="M30 -62 L20 4" stroke="#9a6a45" stroke-width="4" stroke-linecap="round"/><path d="M12 2 l16 5 l-1 -9z" fill="#9aa5ad"/>`
          : m === 'yay' ? `${arm(-14, -40, -27, -64)}${arm(14, -40, 27, -64)}`
          : m === 'sit' ? `${arm(-14, -40, -6, -26)}${arm(14, -40, 6, -26)}`
          : m === 'hot' ? `${arm(-14, -40, -6, -26)}${arm(14, -40, 20, -66)}<path d="M-26 -78 q-4 6 0 8 q4 -2 0 -8z M28 -74 q-4 6 0 8 q4 -2 0 -8z" fill="#7cc7ff"/>`
          : m === 'sad' ? `${arm(-14, -40, -18, -22)}${arm(14, -40, 18, -22)}`
          : m === 'idea' ? `${arm(-14, -40, -18, -22)}${arm(14, -40, 24, -66)}<g transform="translate(34 -104)"><circle r="11" fill="#ffe680"/><rect x="-5" y="9" width="10" height="7" rx="2" fill="#9aa5ad"/>${[0, 1, 2, 3, 4].map((i) => `<path transform="rotate(${-60 + i * 30})" d="M0 -15 V-21" stroke="#ffd23f" stroke-width="2.4" stroke-linecap="round"/>`).join('')}</g>`
          : `${arm(-14, -40, -2, -28)}${arm(14, -40, 6, -30)}`;
        return `<g transform="translate(${x} ${y}) scale(${s * f} ${s})"><ellipse cx="0" cy="2" rx="22" ry="4" fill="${INK}" opacity=".15"/>
${sit ? `<path d="M-12 -4 h28" stroke="${PANTS}" stroke-width="11" stroke-linecap="round"/><ellipse cx="20" cy="0" rx="7" ry="4" fill="#5a3a24"/><ellipse cx="-14" cy="0" rx="7" ry="4" fill="#5a3a24"/>`
          : `<path d="M-7 -22 V-3 M7 -22 V-3" stroke="${PANTS}" stroke-width="10" stroke-linecap="round"/><ellipse cx="-7" cy="-1" rx="7" ry="4" fill="#5a3a24"/><ellipse cx="9" cy="-1" rx="7" ry="4" fill="#5a3a24"/>`}
<g transform="translate(0 ${sit ? 10 : 0})">
<path d="M-17 -20 Q-18 -46 0 -48 Q18 -46 17 -20 Z" fill="${c}"/><path d="M-6 -46 L0 -36 L6 -46" stroke="#fff" stroke-width="3" fill="none"/>
${arms}${m === 'carry' ? hare(-4, -8, 1.2, 1, 'held') + `<circle cx="-14" cy="-30" r="5" fill="${SK}"/><circle cx="16" cy="-28" r="5" fill="${SK}"/>` : ''}
<circle cx="-17" cy="-82" r="9" fill="${FUR}"/><circle cx="19" cy="-82" r="9" fill="${FUR}"/><circle cx="-17" cy="-82" r="4.5" fill="#d9a882"/><circle cx="19" cy="-82" r="4.5" fill="#d9a882"/><circle cx="0" cy="-66" r="23" fill="${FUR}"/><ellipse cx="2" cy="-56" rx="11.5" ry="8.5" fill="${MUZ}"/>${eyes}<ellipse cx="2" cy="-60.5" rx="3.8" ry="2.7" fill="${INK}"/>${mouth}
<circle cx="-12" cy="-58" r="4.5" fill="#f4a0a0" opacity=".6"/><circle cx="16" cy="-58" r="4.5" fill="#f4a0a0" opacity=".6"/>
<path d="M-34 -78 L0 -100 L34 -78 Q0 -72 -34 -78Z" fill="${HAT}"/><path d="M-34 -78 Q0 -72 34 -78" stroke="${HATD}" stroke-width="3" fill="none"/><path d="M-12 -92 L0 -100 L12 -92" stroke="${HATD}" stroke-width="2" fill="none"/>
</g></g>`;
      };
      /* 野兔：m = run（奔跑）／dizzy（撞暈、眼冒金星）／held（被抱著） */
      const hare = (x, y = 236, s = 1, f = 1, m = 'run') => {
        const dz = m === 'dizzy' || m === 'held';
        return `<g transform="translate(${x} ${y}) scale(${s * f} ${s})">${m === 'run' ? `<ellipse cx="0" cy="2" rx="22" ry="4" fill="${INK}" opacity=".12"/>` : ''}<g transform="rotate(${m === 'dizzy' ? 28 : m === 'held' ? -8 : 0})">
<ellipse cx="0" cy="-14" rx="20" ry="13" fill="#c98f5b"/><ellipse cx="4" cy="-10" rx="11" ry="7" fill="#f3dcc0"/><circle cx="-20" cy="-18" r="6" fill="#fff"/>
<path d="M${dz ? 8 : -10} -4 l${dz ? 6 : -10} 6 M12 -4 l${dz ? 10 : 12} 4" stroke="#c98f5b" stroke-width="6" stroke-linecap="round"/>
<circle cx="18" cy="-26" r="13" fill="#c98f5b"/><ellipse cx="12" cy="-50" rx="5" ry="15" fill="#c98f5b" transform="rotate(${dz ? -10 : -25} 12 -38)"/><ellipse cx="12" cy="-50" rx="2.4" ry="10" fill="#f2a6b0" transform="rotate(${dz ? -10 : -25} 12 -38)"/><ellipse cx="22" cy="-50" rx="5" ry="15" fill="#b57a48" transform="rotate(${dz ? 5 : -10} 22 -38)"/>
${dz ? `<path d="M18 -30 l6 6 M24 -30 l-6 6" stroke="${INK}" stroke-width="2.2" stroke-linecap="round"/>` : `<ellipse cx="22" cy="-28" rx="2.6" ry="3.2" fill="${INK}"/><circle cx="23" cy="-29.5" r="1" fill="#fff"/>`}<circle cx="30" cy="-23" r="2.6" fill="#e07a8a"/><circle cx="24" cy="-20" r="3" fill="#f4a0a0" opacity=".6"/>
</g>${m === 'dizzy' ? stars(-6, -62) : ''}</g>`;
      };
      const stars = (x, y) => `<g transform="translate(${x} ${y})"><ellipse rx="20" ry="6" fill="none" stroke="#ffd23f" stroke-width="1.6" opacity=".7"/>${[0, 1, 2].map((i) => `<path transform="rotate(${i * 120}) translate(18 0) rotate(${-i * 120})" d="M0 -6 L1.8 -1.8 L6 0 L1.8 1.8 L0 6 L-1.8 1.8 L-6 0 L-1.8 -1.8Z" fill="#ffd23f"/>`).join('')}</g>`;
      /* 推車（裝滿穀子） */
      const cart = (x, y = 236, s = 1, f = 1) => `<g transform="translate(${x} ${y}) scale(${s * f} ${s})"><path d="M-30 -36 q30 -26 60 0z" fill="#f2c14e"/>${[-20, -8, 4, 16].map((d) => `<ellipse cx="${d}" cy="-40" rx="4" ry="6" fill="#e0a92e"/>`).join('')}<rect x="-34" y="-38" width="68" height="22" rx="4" fill="#a06a3f"/><path d="M-34 -28 h68" stroke="#7a4b2a" stroke-width="2"/><path d="M34 -30 L56 -22" stroke="#7a4b2a" stroke-width="4" stroke-linecap="round"/><circle cx="-16" cy="-12" r="11" fill="#5a3a24"/><circle cx="-16" cy="-12" r="4" fill="#c9a77a"/><circle cx="18" cy="-12" r="11" fill="#5a3a24"/><circle cx="18" cy="-12" r="4" fill="#c9a77a"/></g>`;
      const zzz = (x, y) => `<g font-family="Andika,sans-serif" font-weight="700" fill="#6a7fa0"><text x="${x}" y="${y}" font-size="14">z</text><text x="${x + 10}" y="${y - 12}" font-size="18">z</text><text x="${x + 24}" y="${y - 28}" font-size="22">Z</text></g>`;
      return { farm, tree, stump, bush, crops, farmer, hare, stars, cart, zzz };
    })(),
    pics: {
      farmer: '🧑‍🌾', farmers: '🧑‍🌾', bear: '🐻', field: '🌾', hare: '🐇', stump: '🪵', tree: '🌳', sun: '☀️', hot: '🥵',
      dig: '⛏️', hoe: '⛏️', bushes: '🌿', zoom: '💨', bump: '💥', dizzy: '😵', stars: '💫', lucky: '🍀', luck: '🍀',
      idea: '💡', night: '🌙', wait: '⏳', weeds: '🌱', plants: '🌱', plant: '🌱', dry: '🏜️', harvest: '🌾', grain: '🌾',
      carts: '🛒', food: '🍚', sad: '😢', happy: '😊', spring: '🌸', summer: '☀️', home: '🏠', fire: '🔥', smiled: '😄',
      noise: '🔊', heard: '👂', ear: '👂', empty: '🫙', gold: '🥇', golden: '✨', green: '🟢', brown: '🟤', tall: '📏',
      morning: '🌅', rest: '😌', shade: '⛱️', ground: '🟫', frightened: '😨', ran: '🏃', running: '🏃', raced: '🏃',
      sat: '🪑', sit: '🪑', work: '💪', worked: '💪', hardworking: '💪', wrong: '❌', good: '👍', busy: '🏃', watered: '💧'
    },
    cover: A => A.farm('day', A.tree(78, 1.4), A.stump(196), A.farmer(104, 232, 1.05, 1, 'sit'), A.bush(356, 236, 1.1), A.hare(290, 236, 1.1, -1, 'run'), A.speed(326, 196, 1)),
    cast: {
      f: { en: 'Farmer Bear', zh: '小熊農夫', color: 'light-dark(#2f6f9a,#8cc4ec)' }
    },
    pages: [
      { art: A => A.farm('day', A.tree(42, 1.1), A.tree(372, .9), A.crops('young', 12, 6), A.crops('young', 300, 5), A.farmer(160, 236, 1.1, 1, 'work'), A.bubble(196, 22, 'Dig, dig, dig!')),
        e: [['n', 'Once upon a time, there was a little bear. He was a farmer.'], ['n', 'Every day, he worked in his field. Dig, dig, dig!']],
        c: [['n', 'Once upon a time, in the land of Song, there lived a hardworking little bear. He was a farmer.'], ['n', 'Every morning, he went to his field to dig and plant. Dig, dig, dig!']],
        z: '很久很久以前，宋國住著一隻勤勞的小熊，他是一個農夫。每天早上，他都到田裡挖土、種東西。挖呀、挖呀、挖！', ze: "很久很久以前，有一隻小熊，他是一個農夫。每天，他都在田裡工作。挖呀、挖呀、挖！" },
      { art: A => A.farm('hot', A.tree(300, 1.5), A.stump(232), A.crops('young', 12, 7), A.farmer(318, 232, 1.05, -1, 'hot'), A.bubble(20, 22, 'Phew! So hot!')),
        e: [['n', 'One day, the sun was very hot.'], ['f', 'I need a rest,'], ['n', 'said the farmer. He sat by an old stump.']],
        c: [['n', 'One summer day, the sun was so hot that the ground felt like fire.'], ['f', 'Phew! I need a rest,'], ['n', 'said the farmer. He sat in the shade of a big tree, next to an old tree stump.']],
        z: '有一天，太陽好大好熱，地面燙得像火一樣。「呼！我要休息一下。」農夫坐到大樹下，旁邊有一個老樹樁。', ze: "有一天，太陽好熱好熱。「我要休息一下，」農夫說。他坐在一個老樹樁旁邊。" },
      { art: A => A.farm('day', A.tree(70, 1.3), A.stump(190), A.farmer(92, 232, 1, 1, 'sit'), A.bush(352, 236, 1.2), A.hare(282, 236, 1.05, -1, 'run'), A.speed(318, 196, 1), A.bubble(196, 22, 'Zoom!')),
        e: [['n', 'Suddenly, a hare ran out of the bushes. Zoom!'], ['n', 'It ran very, very fast.']],
        c: [['n', 'Suddenly, he heard a noise in the bushes.'], ['n', 'A frightened hare jumped out and raced across the field. Zoom!']],
        z: '突然，草叢裡傳來沙沙聲。一隻受到驚嚇的兔子跳了出來，咻地一聲衝過田野！', ze: "突然，一隻兔子從草叢裡跑出來。咻！牠跑得好快、好快。" },
      { art: A => A.farm('day', A.tree(70, 1.3), A.stump(190), A.hare(226, 238, 1.05, -1, 'dizzy'), A.farmer(92, 232, 1, 1, 'yay'), A.bubble(214, 22, 'Bump!')),
        e: [['n', 'Bump! The hare ran into the old stump.'], ['n', 'It fell down and saw stars.']],
        c: [['n', 'Bump! The hare was running so fast that it crashed right into the old tree stump.'], ['n', 'It fell over, too dizzy to move.']],
        z: "碰！兔子跑得太快，一頭撞上了老樹樁，倒在地上暈頭轉向，動也動不了。", ze: "碰！兔子撞上了老樹樁。牠倒在地上，眼冒金星。" },
      { art: A => A.farm('day', A.tree(70, 1.3), A.stump(250), A.farmer(170, 236, 1.15, 1, 'carry'), A.bubble(200, 22, 'Lucky me!')),
        e: [['f', 'Lucky me!'], ['n', 'said the farmer. He picked up the hare and took it home.']],
        c: [['n', 'The farmer picked up the dizzy hare and smiled from ear to ear.'], ['f', 'What luck! I got a hare without any work!'], ['n', 'he said.']],
        z: '農夫抱起暈倒的兔子，笑得合不攏嘴：「運氣真好！一點都不用做事，就得到一隻兔子！」', ze: "「我真幸運！」農夫說。他抱起兔子，帶牠回家。" },
      { art: A => A.farm('night', A.tree(70, 1.3, '#6f9a6a'), A.stump(250), A.farmer(170, 236, 1.1, 1, 'idea'), A.bubble(196, 22, 'I will wait!')),
        e: [['f', 'I will not work. I will wait for a hare,'], ['n', 'he said.']],
        c: [['n', 'That night, the farmer had an idea.'], ['f', 'Why should I work so hard? I will just sit by the stump and wait for another hare!']],
        z: '那天晚上，農夫想到一個主意：「我幹嘛這麼辛苦？我只要坐在樹樁旁邊，等下一隻兔子就好啦！」', ze: "「我不要工作了。我要等兔子來，」他說。" },
      { art: A => A.farm('day', A.tree(70, 1.3), A.stump(230), A.crops('young', 280, 6), A.farmer(186, 232, 1.05, 1, 'sit'), A.zzz(206, 128), A.bubble(14, 22, 'Wait, wait, wait...')),
        e: [['n', 'Day after day, he sat by the stump.'], ['n', 'Wait, wait, wait... No hare came.']],
        c: [['n', 'The next day, and the day after that, the farmer sat by the stump all day long.'], ['n', 'Wait, wait, wait... But no hare came.']],
        z: '一天又一天，農夫整天坐在樹樁旁邊。等呀、等呀、等……可是再也沒有兔子來了。', ze: "一天又一天，他坐在樹樁旁邊。等呀、等呀、等……沒有兔子來。" },
      { art: A => A.farm('gray', A.tree(70, 1.3, '#a9b98a'), A.stump(230), A.crops('dry', 110, 5), A.crops('weeds', 260, 8), A.crops('weeds', 10, 5, 252), A.farmer(186, 232, .95, 1, 'sit')),
        e: [['n', 'His field was full of weeds.'], ['n', 'His plants got dry and brown.']],
        c: [['n', 'Nobody watered his field, so his plants became dry and brown.'], ['n', 'Soon, tall weeds grew everywhere.']],
        z: '沒有人照顧田地，他的作物都乾掉、變成咖啡色，很快地，到處都長滿了高高的雜草。', ze: "他的田裡長滿了雜草，作物都變得乾乾黃黃的。" },
      { art: A => A.farm('gold', A.crops('grain', 10, 7), A.cart(70, 236, .95), A.farmer(150, 236, .9, 1, 'yay', '#d0644a'), A.farmer(206, 236, .9, 1, 'yay', '#7a9a4a'), A.crops('weeds', 262, 8), A.farmer(330, 236, .9, -1, 'sad'), A.bubble(214, 22, 'Oh no...')),
        e: [['n', 'At harvest time, the other farmers had lots of food.'], ['n', 'The farmer had nothing.']],
        c: [['n', 'At harvest time, the other farmers were busy and happy. Their carts were full of golden grain.'], ['n', 'But the farmer had nothing at all.']],
        z: '到了收成的時候，其他農夫又忙又開心，推車裡裝滿金黃色的穀子。可是這個農夫，什麼都沒有。', ze: "到了收成的時候，其他農夫都有好多食物。這個農夫什麼都沒有。" },
      { art: A => A.farm('gray', A.tree(60, 1.2, '#a9b98a'), A.stump(300), A.crops('dry', 120, 4), A.farmer(210, 236, 1.15, 1, 'sad'), A.bubble(20, 22, 'I was wrong.')),
        e: [['f', 'I was wrong,'], ['n', 'said the farmer.'], ['f', 'Good luck does not come every day!']],
        c: [['n', 'The farmer looked at his empty field and felt very sad.'], ['f', 'I was wrong. Good luck does not come every day. I must work hard!']],
        z: '農夫看著空空的田，好難過：「是我錯了。好運不會天天來，我要認真工作才行！」', ze: "「我錯了，」農夫說，「好運不會天天來！」" },
      { art: A => A.farm('gold', A.tree(372, 1), A.crops('grain', 8, 8), A.crops('grain', 246, 6), A.farmer(190, 236, 1.15, 1, 'yay'), A.bubble(20, 22, 'Hooray! The end.')),
        e: [['n', 'Next spring, he worked hard again.'], ['n', 'Soon his field was green and gold. The end.']],
        c: [['n', 'The next spring, the farmer picked up his hoe and worked from morning to night.'], ['n', 'At harvest time, his field was full of golden grain, and he was happy again. The end.']],
        z: '第二年春天，農夫拿起鋤頭，從早忙到晚。到了收成的時候，他的田裡長滿金黃色的穀子，他又開心起來了。故事說完了。', ze: "第二年春天，他又認真工作。不久，他的田變得又綠又金黃。故事說完了。" }
    ],
    dict: {
      'a': { ipa: '/ə/', en: 'one', zh: '一個' },
      'across': { ipa: '/əˈkrɔːs/', en: 'from one side to the other', zh: '穿過、橫越' },
      'after': { ipa: '/ˈæftər/', en: 'later than', zh: '在…之後' },
      'again': { ipa: '/əˈɡen/', en: 'one more time', zh: '再一次' },
      'all': { ipa: '/ɔːl/', en: 'the whole of (all day long; not at all)', zh: '全部；整個' },
      'an': { ipa: '/æn/', en: 'one (before a vowel sound)', zh: '一個' },
      'and': { ipa: '/ænd/', en: 'also; with', zh: '和、然後' },
      'another': { ipa: '/əˈnʌðər/', en: 'one more', zh: '另一個' },
      'any': { ipa: '/ˈeni/', en: 'even a little', zh: '任何、一點' },
      'at': { ipa: '/æt/', en: 'in or near a place or time', zh: '在' },
      'bear': { ipa: '/ber/', en: 'a big, furry animal', zh: '熊' },
      'became': { ipa: '/bɪˈkeɪm/', en: 'turned into (past of become)', zh: '變成了' },
      'big': { ipa: '/bɪɡ/', en: 'large', zh: '大的' },
      'brown': { ipa: '/braʊn/', en: 'the color of dirt and wood', zh: '咖啡色的' },
      'bump': { ipa: '/bʌmp/', en: 'the sound of hitting something', zh: '碰（撞到的聲音）', k: 1 },
      'bushes': { ipa: '/ˈbʊʃɪz/', en: 'small, low plants with many branches', zh: '灌木叢、草叢' },
      'busy': { ipa: '/ˈbɪzi/', en: 'having lots to do', zh: '忙碌的' },
      'but': { ipa: '/bʌt/', en: 'used to show something different', zh: '但是' },
      'by': { ipa: '/baɪ/', en: 'next to', zh: '在…旁邊' },
      'came': { ipa: '/keɪm/', en: 'moved closer (past of come)', zh: '來了' },
      'carts': { ipa: '/kɑːrts/', en: 'small wagons for carrying things', zh: '推車、拖車' },
      'come': { ipa: '/kʌm/', en: 'move closer', zh: '來' },
      'crashed': { ipa: '/kræʃt/', en: 'hit something hard (past of crash)', zh: '撞上了' },
      'day': { ipa: '/deɪ/', en: 'the time when it is light', zh: '天、日子' },
      'dig': { ipa: '/dɪɡ/', en: 'make a hole in the ground', zh: '挖', k: 1 },
      'dizzy': { ipa: '/ˈdɪzi/', en: 'feeling like everything is spinning', zh: '頭暈的' },
      'does': { ipa: '/dʌz/', en: 'used to ask or say "not" (does not)', zh: '（助動詞）' },
      'down': { ipa: '/daʊn/', en: 'to a lower place', zh: '向下' },
      'dry': { ipa: '/draɪ/', en: 'with no water', zh: '乾的' },
      'ear': { ipa: '/ɪr/', en: 'the part of your head for hearing (smile from ear to ear = a big smile)', zh: '耳朵' },
      'empty': { ipa: '/ˈempti/', en: 'with nothing inside', zh: '空的' },
      'end': { ipa: '/end/', en: 'the last part', zh: '結束' },
      'every': { ipa: '/ˈevri/', en: 'each one', zh: '每一個' },
      'everywhere': { ipa: '/ˈevriwer/', en: 'in all places', zh: '到處' },
      'farmer': { ipa: '/ˈfɑːrmər/', en: 'a person who grows food on a farm', zh: '農夫', k: 1 },
      'farmers': { ipa: '/ˈfɑːrmərz/', en: 'people who grow food on farms', zh: '農夫們' },
      'fast': { ipa: '/fæst/', en: 'moving quickly', zh: '快的' },
      'fell': { ipa: '/fel/', en: 'went down to the ground (past of fall)', zh: '跌倒了' },
      'felt': { ipa: '/felt/', en: 'seemed (past of feel)', zh: '感覺' },
      'field': { ipa: '/fiːld/', en: 'a piece of land for growing food', zh: '田地', k: 1 },
      'fire': { ipa: '/faɪr/', en: 'the hot flames that burn', zh: '火' },
      'food': { ipa: '/fuːd/', en: 'things you eat', zh: '食物' },
      'for': { ipa: '/fɔːr/', en: 'to get; to have', zh: '為了、等待（wait for）' },
      'frightened': { ipa: '/ˈfraɪtnd/', en: 'scared', zh: '受驚嚇的' },
      'from': { ipa: '/frʌm/', en: 'starting at', zh: '從' },
      'full': { ipa: '/fʊl/', en: 'with no space left', zh: '滿的' },
      'gold': { ipa: '/ɡoʊld/', en: 'a shiny yellow color', zh: '金色' },
      'golden': { ipa: '/ˈɡoʊldən/', en: 'yellow and shiny like gold', zh: '金黃色的' },
      'good': { ipa: '/ɡʊd/', en: 'nice; fine', zh: '好的' },
      'got': { ipa: '/ɡɑːt/', en: 'became; received (past of get)', zh: '變得；得到' },
      'grain': { ipa: '/ɡreɪn/', en: 'the seeds of rice or wheat that we eat', zh: '穀子、穀物' },
      'green': { ipa: '/ɡriːn/', en: 'the color of grass and leaves', zh: '綠色的' },
      'grew': { ipa: '/ɡruː/', en: 'got bigger (past of grow)', zh: '長出來了' },
      'ground': { ipa: '/ɡraʊnd/', en: 'the land under your feet', zh: '地面' },
      'had': { ipa: '/hæd/', en: 'owned (past of have)', zh: '有（過去式）' },
      'happy': { ipa: '/ˈhæpi/', en: 'feeling glad', zh: '快樂的' },
      'hard': { ipa: '/hɑːrd/', en: 'with a lot of effort', zh: '努力地、辛苦地' },
      'hardworking': { ipa: '/ˌhɑːrdˈwɜːrkɪŋ/', en: 'always working hard', zh: '勤勞的' },
      'hare': { ipa: '/her/', en: 'a wild animal like a big rabbit with long ears', zh: '野兔', k: 1 },
      'harvest': { ipa: '/ˈhɑːrvɪst/', en: 'the time when farmers pick their crops', zh: '收成', k: 1 },
      'he': { ipa: '/hiː/', en: 'that man or boy', zh: '他' },
      'heard': { ipa: '/hɜːrd/', en: 'listened to a sound (past of hear)', zh: '聽見了' },
      'his': { ipa: '/hɪz/', en: 'belonging to him', zh: '他的' },
      'hoe': { ipa: '/hoʊ/', en: 'a garden tool for digging soil', zh: '鋤頭' },
      'home': { ipa: '/hoʊm/', en: 'the place where you live', zh: '家' },
      'hot': { ipa: '/hɑːt/', en: 'very warm', zh: '熱的', k: 1 },
      'i': { ipa: '/aɪ/', en: 'me, the speaker', zh: '我' },
      'idea': { ipa: '/aɪˈdiːə/', en: 'a new thought or plan', zh: '主意、點子' },
      'in': { ipa: '/ɪn/', en: 'inside', zh: '在…裡面' },
      'into': { ipa: '/ˈɪntuː/', en: 'hitting; going inside', zh: '撞進、進入' },
      'it': { ipa: '/ɪt/', en: 'that thing or animal', zh: '它、牠' },
      'jumped': { ipa: '/dʒʌmpt/', en: 'leaped (past of jump)', zh: '跳' },
      'just': { ipa: '/dʒʌst/', en: 'only; simply', zh: '只要、就' },
      'land': { ipa: '/lænd/', en: 'a country; the ground', zh: '國家、土地' },
      'like': { ipa: '/laɪk/', en: 'the same as', zh: '像' },
      'little': { ipa: '/ˈlɪtəl/', en: 'small', zh: '小小的' },
      'lived': { ipa: '/lɪvd/', en: 'had a home (past of live)', zh: '住' },
      'long': { ipa: '/lɔːŋ/', en: 'for a lot of time (all day long)', zh: '長久地' },
      'looked': { ipa: '/lʊkt/', en: 'used your eyes (past of look)', zh: '看' },
      'lots': { ipa: '/lɑːts/', en: 'a big amount (lots of)', zh: '很多' },
      'luck': { ipa: '/lʌk/', en: 'good things that happen by chance', zh: '運氣' },
      'lucky': { ipa: '/ˈlʌki/', en: 'having good luck', zh: '幸運的', k: 1 },
      'me': { ipa: '/miː/', en: 'the speaker (I)', zh: '我' },
      'morning': { ipa: '/ˈmɔːrnɪŋ/', en: 'the early part of the day', zh: '早上' },
      'move': { ipa: '/muːv/', en: 'change place', zh: '移動' },
      'must': { ipa: '/mʌst/', en: 'have to', zh: '必須' },
      'need': { ipa: '/niːd/', en: 'must have', zh: '需要' },
      'next': { ipa: '/nekst/', en: 'coming after this one', zh: '下一個' },
      'night': { ipa: '/naɪt/', en: 'the dark time when we sleep', zh: '晚上' },
      'no': { ipa: '/noʊ/', en: 'not any', zh: '沒有' },
      'nobody': { ipa: '/ˈnoʊbɑːdi/', en: 'no person', zh: '沒有人' },
      'noise': { ipa: '/nɔɪz/', en: 'a sound', zh: '聲音' },
      'not': { ipa: '/nɑːt/', en: 'the opposite of yes', zh: '不' },
      'nothing': { ipa: '/ˈnʌθɪŋ/', en: 'not anything', zh: '什麼都沒有' },
      'of': { ipa: '/ʌv/', en: 'belonging to; full of', zh: '…的' },
      'old': { ipa: '/oʊld/', en: 'not new', zh: '老的、舊的' },
      'once': { ipa: '/wʌns/', en: 'one time; long ago', zh: '從前' },
      'one': { ipa: '/wʌn/', en: 'a single (one day)', zh: '有一（天）' },
      'other': { ipa: '/ˈʌðər/', en: 'different ones', zh: '其他的' },
      'out': { ipa: '/aʊt/', en: 'away from inside', zh: '出來' },
      'over': { ipa: '/ˈoʊvər/', en: 'down onto its side (fell over)', zh: '倒下' },
      'phew': { ipa: '/fjuː/', en: 'a sound you make when you are hot or tired', zh: '呼（喘口氣）' },
      'picked': { ipa: '/pɪkt/', en: 'lifted (past of pick up)', zh: '撿起、拿起' },
      'plant': { ipa: '/plænt/', en: 'put seeds in the ground', zh: '種植' },
      'plants': { ipa: '/plænts/', en: 'green things that grow in the ground', zh: '植物、作物' },
      'raced': { ipa: '/reɪst/', en: 'ran very fast (past of race)', zh: '飛奔' },
      'ran': { ipa: '/ræn/', en: 'moved fast on legs (past of run)', zh: '跑了' },
      'rest': { ipa: '/rest/', en: 'a short break to relax', zh: '休息' },
      'right': { ipa: '/raɪt/', en: 'exactly; directly', zh: '正好、直直地' },
      'running': { ipa: '/ˈrʌnɪŋ/', en: 'moving fast on legs', zh: '正在跑' },
      'sad': { ipa: '/sæd/', en: 'feeling unhappy', zh: '難過的' },
      'said': { ipa: '/sed/', en: 'spoke (past of say)', zh: '說' },
      'sat': { ipa: '/sæt/', en: 'rested on a seat (past of sit)', zh: '坐' },
      'saw': { ipa: '/sɔː/', en: 'looked at (past of see; saw stars = felt dizzy)', zh: '看見' },
      'shade': { ipa: '/ʃeɪd/', en: 'a cool, dark place out of the sun', zh: '樹蔭' },
      'should': { ipa: '/ʃʊd/', en: 'ought to', zh: '應該' },
      'sit': { ipa: '/sɪt/', en: 'rest on a seat', zh: '坐' },
      'smiled': { ipa: '/smaɪld/', en: 'made a happy face (past of smile)', zh: '笑了' },
      'so': { ipa: '/soʊ/', en: 'very; and because of that', zh: '那麼、所以' },
      'song': { ipa: '/sɔːŋ/', en: 'an old country in China, where the story happens', zh: '宋（古代國名）' },
      'soon': { ipa: '/suːn/', en: 'in a short time', zh: '很快地' },
      'spring': { ipa: '/sprɪŋ/', en: 'the season when plants start to grow', zh: '春天' },
      'stars': { ipa: '/stɑːrz/', en: 'small lights you "see" when you hit your head', zh: '星星（眼冒金星）' },
      'stump': { ipa: '/stʌmp/', en: 'the bottom part of a tree left after it is cut', zh: '樹樁', k: 1 },
      'suddenly': { ipa: '/ˈsʌdənli/', en: 'quickly and by surprise', zh: '突然' },
      'summer': { ipa: '/ˈsʌmər/', en: 'the hottest season', zh: '夏天' },
      'sun': { ipa: '/sʌn/', en: 'the bright star that gives us light', zh: '太陽' },
      'tall': { ipa: '/tɔːl/', en: 'high', zh: '高的' },
      'that': { ipa: '/ðæt/', en: 'so; the one there', zh: '那個；以致於' },
      'the': { ipa: '/ðə/', en: 'that one', zh: '這個、那個' },
      'their': { ipa: '/ðer/', en: 'belonging to them', zh: '他們的' },
      'there': { ipa: '/ðer/', en: 'used to say something is (there was)', zh: '有' },
      'time': { ipa: '/taɪm/', en: 'when something happens', zh: '時候' },
      'to': { ipa: '/tuː/', en: 'toward; in order to', zh: '到、為了' },
      'too': { ipa: '/tuː/', en: 'more than is good', zh: '太' },
      'took': { ipa: '/tʊk/', en: 'carried (past of take)', zh: '帶走' },
      'tree': { ipa: '/triː/', en: 'a tall plant with a trunk', zh: '樹' },
      'up': { ipa: '/ʌp/', en: 'higher (pick up = lift)', zh: '向上' },
      'upon': { ipa: '/əˈpɑːn/', en: 'on (in "once upon a time")', zh: '在…之上' },
      'very': { ipa: '/ˈveri/', en: 'really', zh: '非常' },
      'wait': { ipa: '/weɪt/', en: 'stay until something happens', zh: '等待', k: 1 },
      'was': { ipa: '/wʌz/', en: 'past of is', zh: '是（過去式）' },
      'watered': { ipa: '/ˈwɔːtərd/', en: 'gave water to (past of water)', zh: '澆水' },
      'weeds': { ipa: '/wiːdz/', en: 'wild plants growing where you do not want them', zh: '雜草', k: 1 },
      'went': { ipa: '/went/', en: 'moved to a place (past of go)', zh: '去了' },
      'were': { ipa: '/wɜːr/', en: 'past of are', zh: '是（過去式）' },
      'what': { ipa: '/wʌt/', en: 'how very (What luck!)', zh: '多麼…啊' },
      'why': { ipa: '/waɪ/', en: 'for what reason', zh: '為什麼' },
      'will': { ipa: '/wɪl/', en: 'going to', zh: '將要' },
      'without': { ipa: '/wɪˈðaʊt/', en: 'not having', zh: '沒有…' },
      'work': { ipa: '/wɜːrk/', en: 'do a job', zh: '工作' },
      'worked': { ipa: '/wɜːrkt/', en: 'did a job (past of work)', zh: '工作了' },
      'wrong': { ipa: '/rɔːŋ/', en: 'not right', zh: '錯的' },
      'zoom': { ipa: '/zuːm/', en: 'the sound of something moving very fast', zh: '咻（很快的聲音）', k: 1 }
    },
    quiz: [
      ['Where did the farmer sit to rest?', '農夫坐在哪裡休息？', [['by an old stump', '老樹樁旁邊'], ['in his house', '家裡'], ['on a cart', '推車上']], 0],
      ['What did the hare run into?', '兔子撞到了什麼？', [['a big rock', '大石頭'], ['the old stump', '老樹樁'], ['the farmer', '農夫']], 1],
      ['What did the farmer do after he got the hare?', '農夫得到兔子以後做了什麼？', [['He worked harder.', '更努力工作'], ['He sat and waited for another hare.', '坐著等下一隻兔子'], ['He went to the market.', '去市場']], 1],
      ['What grew in his field?', '他的田裡長出了什麼？', [['tall weeds', '高高的雜草'], ['golden grain', '金黃色的穀子'], ['red apples', '紅蘋果']], 0],
      ['What did the farmer learn?', '農夫學到了什麼？', [['Hares are fast.', '兔子跑很快'], ['Good luck does not come every day.', '好運不會天天來'], ['Summer is hot.', '夏天很熱']], 1]
    ],
    plan: [
      ['Day 1', '大人唸、孩子聽。打開中文輔助，邊唸邊指字，先確定孩子懂故事。'],
      ['Day 2', '按「Read the whole book」，孩子跟著唸狀聲詞和重複句：Dig, dig, dig! / Zoom! / Bump! / Wait, wait, wait...'],
      ['Day 3', '孩子自己唸 Easy 版，不會的字點一下看字卡。複習單字卡前 6 個。'],
      ['Day 4', '角色扮演：孩子當農夫（藍字），大人當旁白；演到「Lucky me!」和「I was wrong.」時換表情。複習單字卡後 6 個。'],
      ['Day 5', '做小測驗，再聊一聊：如果你是農夫，會怎麼做？最後切到 Challenge 版，由大人唸、孩子找出認得的字。']
    ]
  });
})();
