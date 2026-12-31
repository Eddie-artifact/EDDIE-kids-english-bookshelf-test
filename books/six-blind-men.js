/* 書本資料：Six Blind Men and the Elephant（盲人摸象，出自佛經寓言，公有領域；文字與插圖為原創改寫，結局加一頁：六個人一起把摸到的拼起來）
   插圖：Q 版人物（使用者 2026-12-20 選 B）。角色與背景都在本檔自己的 art，共用 art.js 不動。格式說明見 README.md。 */
window.BOOKS = window.BOOKS || [];
(function () {
  window.BOOKS.push({
    id: 'six-blind-men',
    title: 'Six Blind Men and the Elephant',
    titleZh: '盲人摸象',
    tags: ['11 pages', 'Easy / Challenge'],
    /* 這本書自己的插圖（Q 版：大頭、腮紅；宮殿庭院背景）。共用 art.js 不動，bubble 用共用的。 */
    art: (function () {
      const SKIN = '#f2c9a5', SKD = '#d9a982', INK = '#2b2b33', ROBE = '#fff8ea', ROBED = '#e8dcc4';
      const SASH = ['#c8553d', '#3f7fb5', '#d09a2a', '#5b9a4a', '#8a63b0', '#e07a35'];
      const HAIR = ['#5b3d2e', '#2f2a28', '#8a8f96', '#6b4a2e', '#3a2f2a', '#c9c4bb'];
      const BEARD = [0, 0, 1, 0, 1, 0];
      const MOOD = {
        day: ['#cfe6ea', '#f6efd8', '#efe0bf', '#e6cfa3', '#fbe7a6'],
        warm: ['#f6d7a8', '#fbecd2', '#efd8b0', '#e2c08e', '#ffd88a'],
        gold: ['#f6dfaa', '#fbefd6', '#f1e1b8', '#e6cc95', '#fff0b0'],
      };
      let uid = 0;
      const cloud = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})" fill="#fff" opacity=".95"><ellipse cx="0" cy="0" rx="22" ry="9"/><circle cx="-6" cy="-6" r="10"/><circle cx="8" cy="-8" r="8"/></g>`;
      /* 背景：宮殿庭院，mood = day／warm／gold */
      const palace = (mood, ...g) => {
        const [t, b, f1, f2, sun] = MOOD[mood] || MOOD.day, id = 'pl' + (++uid);
        const col = (x) => `<rect x="${x}" y="112" width="9" height="56" fill="#fbf6ea"/><rect x="${x - 2}" y="108" width="13" height="5" fill="#efe4cc"/><rect x="${x - 2}" y="166" width="13" height="4" fill="#efe4cc"/>`;
        return `<svg viewBox="0 0 400 260" role="img" aria-hidden="true"><defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${t}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs>
<rect width="400" height="260" fill="url(#${id})"/><circle cx="345" cy="42" r="20" fill="${sun}"/>${cloud(80, 36)}${cloud(210, 26, .8)}
<path d="M196 92 L292 72 L388 92 Z" fill="#efe4cc"/><rect x="200" y="92" width="184" height="16" fill="#e6d8bb"/>${[208, 232, 256, 280, 304, 328, 352, 372].map(col).join('')}<rect x="196" y="168" width="192" height="6" fill="#e6d8bb"/>
<rect x="0" y="150" width="196" height="24" fill="#eadfc6"/><path d="M0 150 h196" stroke="#d9cba9" stroke-width="2"/>
<rect x="0" y="172" width="400" height="88" fill="${f1}"/><path d="M0 200 Q200 186 400 200 V260 H0Z" fill="${f2}"/>
<path d="M60 260 L150 178 H262 L352 260Z" fill="#d9664a" opacity=".85"/><path d="M60 260 L150 178 M352 260 L262 178" stroke="#e9c46a" stroke-width="3"/>${g.join('')}</svg>`;
      };
      /* 路人：後面一排小人頭 */
      const crowd = (x, y, n = 5, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">${Array.from({ length: n }, (_, i) => `<g transform="translate(${i * 18} ${i % 2 ? 3 : 0})"><path d="M-8 14 q0 -14 8 -14 q8 0 8 14z" fill="${['#9fc4e0', '#f0c987', '#c6b4dd', '#a9d39a', '#f2a98f'][i % 5]}"/><circle cx="0" cy="-4" r="6" fill="${SKIN}"/><path d="M-6 -6 q6 -8 12 0" fill="${HAIR[i % 4]}"/></g>`).join('')}</g>`;
      /* 大象：腳底中心在 (x,y)，dir=1 頭朝左；ear='down'|'flap'；mood='calm'|'smile' */
      const ele = (x, y, s = 1, dir = 1, ear = 'down', mood = 'calm') => {
        const G = '#aeb4c6', GD = '#959bae', GL = '#bfc5d4';
        const earP = ear === 'flap'
          ? `<path d="M-72 -136 q64 -22 74 22 q8 42 -32 64 q-30 10 -46 -22z" fill="${GD}"/><path d="M-62 -124 q46 -14 52 18 q4 30 -26 46 q-20 6 -30 -16z" fill="#d6aebd" opacity=".6"/><path d="M12 -128 q10 14 4 30 M22 -120 q8 12 2 26" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".9"/>`
          : `<ellipse cx="-58" cy="-104" rx="28" ry="36" fill="${GD}"/><ellipse cx="-54" cy="-102" rx="18" ry="25" fill="#d6aebd" opacity=".55"/>`;
        return `<g transform="translate(${x} ${y}) scale(${s * dir} ${s})">
<path d="M84 -96 q22 6 20 36" stroke="${GD}" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M98 -62 l8 12 l4 -12 z" fill="#6c7185"/>
<rect x="-50" y="-58" width="26" height="58" rx="10" fill="${GD}"/><rect x="44" y="-58" width="26" height="58" rx="10" fill="${GD}"/>
<ellipse cx="10" cy="-84" rx="88" ry="58" fill="${G}"/><path d="M-30 -132 q40 -14 80 0 l-4 22 q-36 -12 -72 0z" fill="#4f8fc0"/><path d="M-33 -112 q38 -12 77 0" stroke="#e9c46a" stroke-width="3" fill="none"/>
<rect x="-30" y="-54" width="26" height="54" rx="10" fill="${G}"/><rect x="60" y="-54" width="26" height="54" rx="10" fill="${G}"/>
<path d="M-28 -4 h22 M62 -4 h22" stroke="${GD}" stroke-width="2"/>
<circle cx="-92" cy="-106" r="40" fill="${GL}"/>${earP}
<circle cx="-106" cy="-116" r="5" fill="${INK}"/><circle cx="-104" cy="-118" r="1.7" fill="#fff"/>
${mood === 'smile' ? `<path d="M-112 -128 q6 -4 12 0" stroke="${INK}" stroke-width="2" fill="none" stroke-linecap="round"/>` : ''}<ellipse cx="-114" cy="-98" rx="7" ry="4" fill="#e8a1a8" opacity=".6"/>
<path d="M-120 -92 q-22 20 -18 52 q2 14 14 12" stroke="${GL}" stroke-width="16" fill="none" stroke-linecap="round"/>
<path d="M-132 -60 h10 M-134 -48 h10" stroke="${GD}" stroke-width="1.6"/>
<path d="M-108 -82 q-14 12 -30 10" stroke="#fffaf0" stroke-width="7" fill="none" stroke-linecap="round"/>
${mood === 'smile' ? `<path d="M-98 -84 q8 6 14 0" stroke="${INK}" stroke-width="2" fill="none" stroke-linecap="round"/>` : ''}</g>`;
      };
      /* 盲人 i=0..5：腳底在 (x,y)，dir=1 面向右。pose：stand／reach／hug／push／pull／shout／happy；ang 為伸手角度（度，向上為正） */
      const arm = (sx, sy, a, L, c = SKIN) => { const r = a * Math.PI / 180, ex = sx + Math.cos(r) * L, ey = sy - Math.sin(r) * L; return { d: `<path d="M${sx} ${sy} L${ex.toFixed(1)} ${ey.toFixed(1)}" stroke="${c}" stroke-width="6" stroke-linecap="round"/><circle cx="${ex.toFixed(1)}" cy="${ey.toFixed(1)}" r="4" fill="${c}"/>`, ex, ey }; };
      const man = (x, y, s = 1, dir = 1, i = 0, pose = 'stand', ang = 30) => {
        const P = { stand: [-70, -100], reach: [ang, -100], hug: [8, -8], push: [14, 4], pull: [-10, -24], shout: [70, 110], happy: [-20, 200] }[pose] || [-70, -100];
        const f = arm(7, -40, P[0], 24), b = arm(-5, -40, P[1], 22, SKD);
        const stick = pose === 'shout' || pose === 'happy' ? '' : pose === 'stand' ? `<path d="M${b.ex + 14} ${b.ey - 22} L${b.ex + 12} ${b.ey + 22}" stroke="#9a6a45" stroke-width="3" stroke-linecap="round"/>` : `<path d="M${b.ex} ${b.ey - 20} L${b.ex - 4} ${b.ey + 24}" stroke="#9a6a45" stroke-width="3" stroke-linecap="round"/>`;
        const mouth = pose === 'shout' ? `<ellipse cx="2" cy="-49" rx="4" ry="5" fill="#8c3b34"/>` : pose === 'happy' || pose === 'pull' ? `<path d="M-3 -51 q5 6 10 0" fill="#8c3b34"/>` : `<path d="M-2 -50 q4 3 8 0" stroke="#b5624f" stroke-width="1.6" fill="none" stroke-linecap="round"/>`;
        const brow = pose === 'shout' ? `<path d="M-9 -66 l7 3 M11 -66 l-7 3" stroke="${INK}" stroke-width="1.8" stroke-linecap="round"/>` : '';
        return `<g transform="translate(${x} ${y}) scale(${s * dir} ${s})">
${pose === 'stand' ? stick : ''}${b.d}${pose !== 'stand' ? stick : ''}
<rect x="-10" y="-8" width="7" height="8" rx="3" fill="#a0714d"/><rect x="3" y="-8" width="7" height="8" rx="3" fill="#a0714d"/>
<path d="M-12 -4 L-9 -44 Q1 -50 11 -44 L15 -4 Z" fill="${ROBE}"/><path d="M-12 -4 h27" stroke="${ROBED}" stroke-width="2"/><rect x="-11" y="-32" width="25" height="6" fill="${SASH[i]}"/>
<circle cx="1" cy="-58" r="15" fill="${SKIN}"/><path d="M-14 -60 q2 -18 16 -17 q14 1 14 15 q-8 -9 -16 -8 q-8 0 -14 10z" fill="${HAIR[i]}"/>
${BEARD[i] ? `<path d="M-9 -52 q10 18 22 0 q-11 6 -22 0z" fill="${HAIR[i] === '#c9c4bb' ? '#e9e3d6' : '#d9d2c4'}"/>` : ''}
<path d="M-7 -59 q3 2.5 6 0 M5 -59 q3 2.5 6 0" stroke="${INK}" stroke-width="1.7" fill="none" stroke-linecap="round"/>${brow}
<ellipse cx="-8" cy="-53" rx="3.2" ry="2" fill="#e8a1a8" opacity=".6"/><ellipse cx="11" cy="-53" rx="3.2" ry="2" fill="#e8a1a8" opacity=".6"/>${mouth}
${f.d}</g>`;
      };
      /* 國王：pose = point／smile／sigh */
      const king = (x, y, s = 1, dir = 1, pose = 'smile') => {
        const f = arm(10, -50, pose === 'point' ? 40 : pose === 'smile' ? 10 : -60, 26), b = arm(-8, -50, pose === 'sigh' ? -100 : 150, 24, SKD);
        const eyes = pose === 'sigh' ? `<path d="M-8 -74 q3 2 6 0 M5 -74 q3 2 6 0" stroke="${INK}" stroke-width="1.8" fill="none" stroke-linecap="round"/>` : `<circle cx="-5" cy="-74" r="2.4" fill="${INK}"/><circle cx="8" cy="-74" r="2.4" fill="${INK}"/>`;
        return `<g transform="translate(${x} ${y}) scale(${s * dir} ${s})">${b.d}
<path d="M-18 -2 L-12 -56 Q2 -64 16 -56 L22 -2 Z" fill="#b8423a"/><path d="M2 -60 V-2" stroke="#e9c46a" stroke-width="4"/><path d="M-18 -2 h40" stroke="#e9c46a" stroke-width="4"/>
<rect x="-12" y="-6" width="9" height="7" rx="3" fill="#6b4a2e"/><rect x="6" y="-6" width="9" height="7" rx="3" fill="#6b4a2e"/>
<circle cx="2" cy="-74" r="17" fill="${SKIN}"/><path d="M-12 -66 q14 26 28 0 q-14 8 -28 0z" fill="#7a4e33"/>
<path d="M-14 -88 l4 -14 l6 8 l6 -12 l6 12 l6 -8 l4 14 z" fill="#e9c46a"/><circle cx="2" cy="-98" r="2.5" fill="#c8553d"/>
${eyes}<path d="M-2 -64 q4 ${pose === 'sigh' ? 0 : 4} 8 0" stroke="#8c3b34" stroke-width="2" fill="none" stroke-linecap="round"/>
<ellipse cx="-9" cy="-68" rx="3.5" ry="2" fill="#e8a1a8" opacity=".6"/><ellipse cx="13" cy="-68" rx="3.5" ry="2" fill="#e8a1a8" opacity=".6"/>${f.d}</g>`;
      };
      /* 想像泡泡：kind = snake／spear／fan／tree／wall／rope；(tx,ty) 是小圓點指向的位置 */
      const ICON = {
        snake: `<path d="M-22 6 q8 -14 16 0 q8 14 16 0" stroke="#7bb35a" stroke-width="7" fill="none" stroke-linecap="round"/><circle cx="14" cy="-2" r="7" fill="#7bb35a"/><circle cx="16" cy="-4" r="1.8" fill="${INK}"/><path d="M21 0 l6 2 m-6 -2 l6 -2" stroke="#d9534f" stroke-width="1.5"/>`,
        spear: `<path d="M-24 10 L14 -6" stroke="#9a6a45" stroke-width="4" stroke-linecap="round"/><path d="M12 -12 L28 -12 L16 0 Z" fill="#9aa3ad"/>`,
        fan: `<g transform="translate(0 12)">${[-60, -40, -20, 0, 20, 40, 60].map((a) => `<path transform="rotate(${a})" d="M0 0 L-5 -28 L5 -28 Z" fill="${(a / 20) % 2 ? '#f2a65a' : '#e9c46a'}"/>`).join('')}<circle r="3" fill="#7a4b2a"/></g>`,
        tree: `<rect x="-4" y="-2" width="8" height="16" fill="#9a6a45"/><circle cy="-10" r="12" fill="#8cc06f"/><circle cx="-10" cy="-4" r="8" fill="#8cc06f"/><circle cx="10" cy="-4" r="8" fill="#8cc06f"/>`,
        wall: `<rect x="-22" y="-14" width="44" height="28" fill="#d79a6a"/>${[-7, 2, 11].map((yy, r) => `<path d="M-22 ${yy} h44" stroke="#f3e2cf" stroke-width="1.6"/>${[-11, 0, 11].map((xx) => `<path d="M${xx + (r % 2 ? 5 : 0)} ${yy - 9} v9" stroke="#f3e2cf" stroke-width="1.6"/>`).join('')}`).join('')}`,
        rope: `<path d="M-24 8 q12 -20 24 -6 q12 14 24 -6" stroke="#c9a77a" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M-24 8 q12 -20 24 -6 q12 14 24 -6" stroke="#9a7b52" stroke-width="2" stroke-dasharray="3 4" fill="none"/>`,
      };
      const idea = (x, y, kind, tx, ty, s = 1) => `<g><circle cx="${(x + tx) / 2 + 2}" cy="${(y + ty) / 2 + 6}" r="${3 * s}" fill="#fff"/><circle cx="${x + (tx - x) * .8}" cy="${y + (ty - y) * .8}" r="${2.2 * s}" fill="#fff"/>
<g transform="translate(${x} ${y}) scale(${s})"><ellipse rx="36" ry="27" fill="#fff"/><circle cx="-22" cy="-14" r="13" fill="#fff"/><circle cx="20" cy="-16" r="12" fill="#fff"/>${ICON[kind]}</g></g>`;
      return { palace, crowd, ele, man, king, idea };
    })(),
    pics: {
      elephant: '🐘', king: '🤴', blind: '🧑‍🦯', men: '👥', man: '🧑', crowd: '👥', gift: '🎁', birthday: '🎂',
      touch: '✋', touched: '✋', feel: '✋', felt: '✋', hands: '🤲', pressed: '🤲', hugged: '🤗', pull: '🫳', push: '🫸',
      trunk: '🐘', tusk: '🦷', tusks: '🦷', ear: '👂', leg: '🦵', legs: '🦵', side: '🐘', tail: '〰️',
      snake: '🐍', spear: '🔱', fan: '🪭', tree: '🌳', wall: '🧱', rope: '🪢', wind: '🌬️',
      big: '🐘', giant: '🐘', huge: '🐘', long: '📏', tall: '📏', thin: '🪡', thick: '🪵', round: '⚪', flat: '📄', wide: '↔️',
      hard: '🪨', sharp: '📌', smooth: '🫧', strong: '💪', white: '⚪', wiggly: '〰️', flap: '🪽',
      six: '6️⃣', first: '1️⃣', second: '2️⃣', third: '3️⃣', fourth: '4️⃣', fifth: '5️⃣', sixth: '6️⃣',
      fight: '😠', shouted: '📢', cried: '📢', smiled: '😊', laughed: '😄', sighed: '😮‍💨', kidding: '😜',
      right: '✅', wrong: '❌', agree: '🤝', together: '🤝', held: '🤝', whole: '🧩', part: '🧩', walked: '🚶', stepped: '🚶',
      see: '👀', seen: '👀', look: '👀', watched: '👀', faraway: '🗺️', land: '🗺️'
    },
    cover: A => A.palace('day', A.ele(232, 232, 1, 1, 'flap', 'smile'), A.man(64, 236, 1.1, 1, 0, 'reach', -10), A.man(206, 238, 1.1, 1, 3, 'hug'), A.man(370, 236, 1.1, -1, 5, 'reach', 16), A.idea(52, 72, 'snake', 66, 150, .8), A.idea(196, 54, 'tree', 206, 156, .8), A.idea(350, 62, 'rope', 366, 152, .8)),
    cast: {
      k: { en: 'King', zh: '國王', color: 'light-dark(#9a3a32,#f0a59c)' },
      a: { en: 'Man 1', zh: '第一個人', color: 'light-dark(#b0472f,#f29c86)' },
      b: { en: 'Man 2', zh: '第二個人', color: 'light-dark(#2f6f9a,#8cc4ec)' },
      c: { en: 'Man 3', zh: '第三個人', color: 'light-dark(#9a6e10,#ecc66a)' },
      d: { en: 'Man 4', zh: '第四個人', color: 'light-dark(#3f7a32,#9ed38a)' },
      e: { en: 'Man 5', zh: '第五個人', color: 'light-dark(#6f4a96,#c7a8ec)' },
      f: { en: 'Man 6', zh: '第六個人', color: 'light-dark(#b85a1e,#f4b07a)' }
    },
    pages: [
      { art: A => A.palace('day', A.crowd(216, 150, 8), A.ele(292, 232, 1, 1, 'down', 'smile'), A.king(82, 234, 1.25, 1, 'point'), A.bubble(20, 22, 'Look! An elephant!')),
        e: [['n', 'Once upon a time, a king got a big gift.'], ['k', 'Look! It is an elephant!'], ['n', 'Everyone came to see it.']],
        c: [['n', 'Once upon a time, a king got a birthday gift from a faraway land. It was an elephant!'], ['n', 'Nobody had ever seen an elephant before, so everyone came to take a look.']],
        z: '很久很久以前，有一位國王收到一份從很遠的地方送來的生日禮物，是一頭大象！大家從來沒看過大象，全都跑來看。', ze: "很久很久以前，有一位國王收到一份大禮物。「你們看！是一頭大象！」大家都來看牠。" },
      { art: A => A.palace('day', A.crowd(216, 150, 8), A.ele(352, 232, .62, 1), A.king(246, 234, .95, -1, 'smile'), A.man(20, 234, .95, 1, 0, 'stand'), A.man(52, 238, .95, 1, 1, 'stand'), A.man(84, 234, .95, 1, 2, 'stand'), A.man(116, 238, .95, 1, 3, 'stand'), A.man(148, 234, .95, 1, 4, 'stand'), A.man(180, 238, .95, 1, 5, 'stand'), A.bubble(14, 22, 'May we touch it?')),
        e: [['n', 'Six blind men came, too. They could not see.'], ['a', 'May we touch it?'], ['k', 'Yes, you may,'], ['n', 'said the king.']],
        c: [['n', 'In the crowd, there were six blind men. They could not see, and they did not know what an elephant was.'], ['a', 'Please, may we touch it and feel it?'], ['n', 'they asked.'], ['k', 'Yes, you may,'], ['n', 'said the king.']],
        z: '人群裡有六個看不見的人，他們不知道大象長什麼樣子。「請問，我們可以摸一摸、感覺一下嗎？」「可以呀。」國王說。', ze: "六個盲人也來了。他們看不見。「我們可以摸摸牠嗎？」「可以呀，」國王說。" },
      { art: A => A.palace('day', A.ele(262, 232, 1), A.man(92, 234, 1.2, 1, 0, 'reach', -12), A.idea(80, 70, 'snake', 96, 150), A.bubble(196, 18, 'A snake!')),
        e: [['n', 'The first man touched the trunk.'], ['a', 'It is long and wiggly. The elephant is a snake!']],
        c: [['n', 'The first man reached out and felt the long trunk.'], ['a', 'It is long and wiggly. I know! The elephant is a giant snake!'], ['n', 'he said.']],
        z: '第一個人伸出手，摸到長長的鼻子。「長長的，還會扭來扭去。我知道了！大象是一條大蛇！」', ze: "第一個人摸到鼻子。「它長長的，還會扭來扭去。大象是一條蛇！」" },
      { art: A => A.palace('day', A.ele(262, 232, 1), A.man(88, 234, 1.2, 1, 1, 'reach', 42), A.idea(70, 64, 'spear', 90, 148), A.bubble(196, 18, 'A spear!')),
        e: [['n', 'The second man touched a tusk.'], ['b', 'It is hard and sharp. The elephant is a spear!']],
        c: [['n', 'The second man touched one of the smooth white tusks.'], ['b', 'No, it is hard and sharp. The elephant is a huge spear!'], ['n', 'he said.']],
        z: '第二個人摸到白白、滑滑的象牙。「不對，它又硬又尖。大象是一支大長矛！」', ze: "第二個人摸到象牙。「它又硬又尖。大象是一支長矛！」" },
      { art: A => A.palace('day', A.ele(252, 232, 1, 1, 'flap'), A.man(182, 236, 1.2, 1, 2, 'reach', 55), A.idea(78, 72, 'fan', 168, 150), A.bubble(272, 18, 'A fan!')),
        e: [['n', 'The third man touched an ear. Flap, flap!'], ['c', 'It is big and flat. The elephant is a fan!']],
        c: [['n', 'The third man touched an ear. It went flap, flap, flap!'], ['c', 'No, no, no! It is big and flat, and it makes a wind. The elephant is a big fan!'], ['n', 'he cried.']],
        z: '第三個人摸到耳朵，耳朵啪搭、啪搭地搧。「不不不！它又大又扁，還會搧出風來。大象是一把大扇子！」', ze: "第三個人摸到耳朵。啪搭、啪搭！「它又大又扁。大象是一把扇子！」" },
      { art: A => A.palace('day', A.ele(262, 232, 1), A.man(210, 236, 1.2, 1, 3, 'hug'), A.idea(84, 72, 'tree', 200, 156), A.bubble(14, 140, 'A tree!')),
        e: [['n', 'The fourth man touched a leg.'], ['d', 'It is thick and round. The elephant is a tree!']],
        c: [['n', 'The fourth man stepped forward and hugged one of the legs.'], ['d', 'Are you kidding me? It is thick and round. The elephant is a tall tree!'], ['n', 'he said.']],
        z: '第四個人走上前，抱住大象的一隻腳。「你們在開玩笑嗎？它又粗又圓。大象是一棵高高的樹！」', ze: "第四個人摸到腿。「它又粗又圓。大象是一棵樹！」" },
      { art: A => A.palace('day', A.ele(232, 232, 1), A.man(246, 238, 1.15, 1, 4, 'push'), A.idea(84, 70, 'wall', 150, 150), A.bubble(14, 140, 'A wall!')),
        e: [['n', 'The fifth man touched its side.'], ['e', 'It is wide and strong. The elephant is a wall!']],
        c: [['n', 'The fifth man walked up and pressed his hands on the elephant\'s side.'], ['e', 'It is wide and strong, and I cannot push it. The elephant is a wall!'], ['n', 'he said.']],
        z: '第五個人走過去，兩手按在大象的身體側邊。「它又寬又結實，推都推不動。大象是一面牆！」', ze: "第五個人摸到身體側邊。「它又寬又結實。大象是一面牆！」" },
      { art: A => A.palace('day', A.ele(214, 232, 1), A.man(362, 236, 1.2, -1, 5, 'reach', 16), A.idea(330, 70, 'rope', 360, 150), A.bubble(14, 18, 'A rope!')),
        e: [['n', 'The sixth man touched the tail.'], ['f', 'It is thin and long. The elephant is a rope!']],
        c: [['n', 'The sixth man found the tail and gave it a little pull.'], ['f', 'You are all wrong! It is thin and long. The elephant is a thick rope!'], ['n', 'he laughed.']],
        z: '第六個人找到尾巴，輕輕拉了一下。「你們全都錯了！它又細又長。大象是一條粗繩子！」', ze: "第六個人摸到尾巴。「它又細又長。大象是一條繩子！」" },
      { art: A => A.palace('warm', A.ele(206, 176, .5, 1), A.man(40, 240, 1, 1, 0, 'shout'), A.man(102, 240, 1, 1, 1, 'shout'), A.man(164, 240, 1, 1, 2, 'shout'), A.man(236, 240, 1, -1, 3, 'shout'), A.man(298, 240, 1, -1, 4, 'shout'), A.man(360, 240, 1, -1, 5, 'shout'), A.idea(40, 62, 'snake', 40, 160, .62), A.idea(104, 98, 'spear', 104, 160, .62), A.idea(168, 62, 'fan', 168, 160, .62), A.idea(232, 98, 'tree', 232, 160, .62), A.idea(296, 62, 'wall', 296, 160, .62), A.idea(360, 98, 'rope', 360, 160, .62)),
        e: [['a', 'Snake!'], ['b', 'Spear!'], ['c', 'Fan!'], ['d', 'Tree!'], ['e', 'Wall!'], ['f', 'Rope!'], ['n', 'They all said, "I am right!"']],
        c: [['n', 'The six men could not agree.'], ['a', 'Snake!'], ['b', 'Spear!'], ['c', 'Fan!'], ['d', 'Tree!'], ['e', 'Wall!'], ['f', 'Rope!'], ['n', 'Each man shouted, "I am right, and you are wrong!" Soon, a big fight broke out.']],
        z: '六個人誰也不服誰。「是蛇！」「是矛！」「是扇子！」「是樹！」「是牆！」「是繩子！」每個人都大喊：「我才是對的，你們都錯了！」很快就吵成一團。', ze: "「蛇！」「矛！」「扇子！」「樹！」「牆！」「繩子！」他們都說：「我才是對的！」" },
      { art: A => A.palace('day', A.ele(338, 190, .45, 1), A.king(112, 238, 1.3, 1, 'smile'), A.man(196, 240, .9, -1, 0, 'stand'), A.man(232, 236, .9, -1, 1, 'stand'), A.man(268, 240, .9, -1, 2, 'stand'), A.man(304, 236, .9, -1, 3, 'stand'), A.man(340, 240, .9, -1, 4, 'stand'), A.man(376, 236, .9, -1, 5, 'stand'), A.bubble(14, 22, 'You are all right!')),
        e: [['n', 'The king smiled.'], ['k', 'You are all right. And you are all wrong. You each touched only one part.']],
        c: [['n', 'The king watched them and sighed. Then he smiled kindly.'], ['k', 'You are all right, and you are all wrong. Each of you touched only one part of the elephant.'], ['n', 'he said.']],
        z: '國王看著他們，嘆了一口氣，然後溫和地笑了：「你們都說對了，也都說錯了。每個人都只摸到大象的一部分。」', ze: "國王笑了。「你們都說對了，也都說錯了。你們每個人只摸到一部分。」" },
      { art: A => A.palace('gold', A.ele(214, 226, .92, 1, 'down', 'smile'), A.man(44, 242, 1, 1, 0, 'happy'), A.man(86, 242, 1, 1, 1, 'happy'), A.man(160, 242, 1, 1, 2, 'happy'), A.man(262, 242, 1, -1, 3, 'happy'), A.man(330, 242, 1, -1, 4, 'happy'), A.man(372, 242, 1, -1, 5, 'happy'), A.bubble(14, 18, 'The whole elephant!')),
        e: [['n', 'The six men walked around the elephant together.'], ['a', 'Let\'s put it all together!'], ['n', 'Now they knew the whole elephant. The end.']],
        c: [['n', 'So the six men held hands and walked all the way around the elephant together.'], ['a', 'A snake, a spear, a fan, a tree, a wall and a rope... Let\'s put it all together!'], ['n', 'At last, they knew the whole elephant. The end.']],
        z: '於是，六個人手牽著手，一起繞著大象走了一整圈。「蛇、矛、扇子、樹、牆、繩子……我們把它們拼起來吧！」最後，他們終於知道整頭大象的樣子了。故事說完了。', ze: "六個人一起繞著大象走。「我們把它們拼起來吧！」現在，他們知道整頭大象的樣子了。故事說完了。" }
    ],
    dict: {
      'a': { ipa: '/ə/', en: 'one', zh: '一個' },
      'agree': { ipa: '/əˈɡriː/', en: 'think the same thing', zh: '同意' },
      'all': { ipa: '/ɔːl/', en: 'every one; the whole of', zh: '全部、所有' },
      'am': { ipa: '/æm/', en: 'be (with I)', zh: '是' },
      'an': { ipa: '/æn/', en: 'one (before a vowel sound)', zh: '一個' },
      'and': { ipa: '/ænd/', en: 'also; with', zh: '和、而且' },
      'are': { ipa: '/ɑːr/', en: 'be (with you, we, they)', zh: '是' },
      'around': { ipa: '/əˈraʊnd/', en: 'in a circle; on every side', zh: '圍繞、到處' },
      'asked': { ipa: '/æskt/', en: 'said a question (past of ask)', zh: '問了' },
      'at': { ipa: '/æt/', en: 'in or near a place or time', zh: '在' },
      'before': { ipa: '/bɪˈfɔːr/', en: 'earlier than now', zh: '以前' },
      'big': { ipa: '/bɪɡ/', en: 'large', zh: '大的' },
      'birthday': { ipa: '/ˈbɜːrθdeɪ/', en: 'the day you were born', zh: '生日' },
      'blind': { ipa: '/blaɪnd/', en: 'not able to see', zh: '看不見的', k: 1 },
      'broke': { ipa: '/broʊk/', en: 'began suddenly (a fight broke out); past of break', zh: '爆發；打破' },
      'came': { ipa: '/keɪm/', en: 'moved to here (past of come)', zh: '來了' },
      'cannot': { ipa: '/ˈkænɑːt/', en: 'is not able to', zh: '不能' },
      'could': { ipa: '/kʊd/', en: 'was able to', zh: '能夠' },
      'cried': { ipa: '/kraɪd/', en: 'said in a loud voice; past of cry', zh: '大聲說；哭' },
      'crowd': { ipa: '/kraʊd/', en: 'many people together', zh: '人群' },
      'did': { ipa: '/dɪd/', en: 'past of do', zh: '做（過去式）' },
      'each': { ipa: '/iːtʃ/', en: 'every one, one by one', zh: '每一個' },
      'ear': { ipa: '/ɪr/', en: 'the part of the body you hear with', zh: '耳朵' },
      'elephant': { ipa: '/ˈelɪfənt/', en: 'a very big gray animal with a long nose', zh: '大象', k: 1 },
      'elephant\'s': { ipa: '/ˈelɪfənts/', en: 'of the elephant', zh: '大象的' },
      'end': { ipa: '/end/', en: 'the last part', zh: '結束' },
      'ever': { ipa: '/ˈevər/', en: 'at any time', zh: '曾經' },
      'everyone': { ipa: '/ˈevriwʌn/', en: 'all the people', zh: '每個人、大家' },
      'fan': { ipa: '/fæn/', en: 'a thing you wave to make wind', zh: '扇子', k: 1 },
      'faraway': { ipa: '/ˈfɑːrəweɪ/', en: 'very far', zh: '遙遠的' },
      'feel': { ipa: '/fiːl/', en: 'touch something to know it', zh: '摸、感覺' },
      'felt': { ipa: '/felt/', en: 'touched to know (past of feel)', zh: '摸了、感覺到' },
      'fifth': { ipa: '/fɪfθ/', en: 'number 5 in order', zh: '第五' },
      'fight': { ipa: '/faɪt/', en: 'an angry argument', zh: '吵架、打架' },
      'first': { ipa: '/fɜːrst/', en: 'number 1 in order', zh: '第一' },
      'flap': { ipa: '/flæp/', en: 'move up and down like a wing', zh: '拍動；啪搭' },
      'flat': { ipa: '/flæt/', en: 'smooth and not thick', zh: '扁平的' },
      'forward': { ipa: '/ˈfɔːrwərd/', en: 'to the front', zh: '向前' },
      'found': { ipa: '/faʊnd/', en: 'past of find', zh: '找到了' },
      'fourth': { ipa: '/fɔːrθ/', en: 'number 4 in order', zh: '第四' },
      'from': { ipa: '/frʌm/', en: 'starting at', zh: '從' },
      'gave': { ipa: '/ɡeɪv/', en: 'past of give', zh: '給了' },
      'giant': { ipa: '/ˈdʒaɪənt/', en: 'very, very big', zh: '巨大的' },
      'gift': { ipa: '/ɡɪft/', en: 'a present', zh: '禮物' },
      'got': { ipa: '/ɡɑːt/', en: 'past of get', zh: '得到了' },
      'had': { ipa: '/hæd/', en: 'past of have', zh: '有（過去式）' },
      'hands': { ipa: '/hændz/', en: 'the parts at the end of your arms', zh: '手' },
      'hard': { ipa: '/hɑːrd/', en: 'not soft', zh: '硬的' },
      'he': { ipa: '/hiː/', en: 'that boy or man', zh: '他' },
      'held': { ipa: '/held/', en: 'past of hold', zh: '握住了、牽著' },
      'his': { ipa: '/hɪz/', en: 'of him', zh: '他的' },
      'huge': { ipa: '/hjuːdʒ/', en: 'very big', zh: '巨大的' },
      'hugged': { ipa: '/hʌɡd/', en: 'held in your arms (past of hug)', zh: '抱住了' },
      'i': { ipa: '/aɪ/', en: 'me, the speaker', zh: '我' },
      'in': { ipa: '/ɪn/', en: 'inside', zh: '在…裡面' },
      'is': { ipa: '/ɪz/', en: 'be (with he, she, it)', zh: '是' },
      'it': { ipa: '/ɪt/', en: 'that thing or animal', zh: '它' },
      'its': { ipa: '/ɪts/', en: 'of it', zh: '它的' },
      'kidding': { ipa: '/ˈkɪdɪŋ/', en: 'joking, not serious', zh: '開玩笑' },
      'kindly': { ipa: '/ˈkaɪndli/', en: 'in a nice, gentle way', zh: '溫和地' },
      'king': { ipa: '/kɪŋ/', en: 'a man who rules a country', zh: '國王' },
      'knew': { ipa: '/nuː/', en: 'past of know', zh: '知道了' },
      'know': { ipa: '/noʊ/', en: 'have it in your mind', zh: '知道' },
      'land': { ipa: '/lænd/', en: 'a country; the ground', zh: '國家、土地' },
      'last': { ipa: '/læst/', en: 'the end (at last = finally)', zh: '最後' },
      'laughed': { ipa: '/læft/', en: 'made a happy sound (past of laugh)', zh: '笑了' },
      'leg': { ipa: '/leɡ/', en: 'the part of the body you stand on', zh: '腿、腳' },
      'legs': { ipa: '/leɡz/', en: 'more than one leg', zh: '腿、腳' },
      'let\'s': { ipa: '/lets/', en: 'let us; we should', zh: '我們來…吧' },
      'little': { ipa: '/ˈlɪtl/', en: 'small; a bit', zh: '一點、小的' },
      'long': { ipa: '/lɔːŋ/', en: 'not short', zh: '長的' },
      'look': { ipa: '/lʊk/', en: 'use your eyes', zh: '看' },
      'makes': { ipa: '/meɪks/', en: 'causes; creates', zh: '製造、使' },
      'man': { ipa: '/mæn/', en: 'a grown-up boy', zh: '男人' },
      'may': { ipa: '/meɪ/', en: 'is allowed to', zh: '可以' },
      'me': { ipa: '/miː/', en: 'the speaker', zh: '我' },
      'men': { ipa: '/men/', en: 'more than one man', zh: '男人們' },
      'no': { ipa: '/noʊ/', en: 'not yes', zh: '不' },
      'nobody': { ipa: '/ˈnoʊbədi/', en: 'no person', zh: '沒有人' },
      'not': { ipa: '/nɑːt/', en: 'makes a word mean the opposite', zh: '不' },
      'now': { ipa: '/naʊ/', en: 'at this time', zh: '現在' },
      'of': { ipa: '/ʌv/', en: 'belonging to; part of', zh: '的' },
      'on': { ipa: '/ɑːn/', en: 'touching the top or side of', zh: '在…上' },
      'once': { ipa: '/wʌns/', en: 'one time (once upon a time = long ago)', zh: '從前、一次' },
      'one': { ipa: '/wʌn/', en: 'the number 1', zh: '一' },
      'only': { ipa: '/ˈoʊnli/', en: 'just; no more than', zh: '只有' },
      'out': { ipa: '/aʊt/', en: 'away from inside; starting (broke out)', zh: '出來、爆發' },
      'part': { ipa: '/pɑːrt/', en: 'a piece of something', zh: '部分' },
      'please': { ipa: '/pliːz/', en: 'a polite word when you ask', zh: '請' },
      'pressed': { ipa: '/prest/', en: 'pushed with your hands (past of press)', zh: '按壓了' },
      'pull': { ipa: '/pʊl/', en: 'move something toward you', zh: '拉' },
      'push': { ipa: '/pʊʃ/', en: 'move something away from you', zh: '推' },
      'put': { ipa: '/pʊt/', en: 'place (put together = join)', zh: '放、拼' },
      'reached': { ipa: '/riːtʃt/', en: 'moved your hand to touch (past of reach)', zh: '伸手' },
      'right': { ipa: '/raɪt/', en: 'correct', zh: '對的' },
      'rope': { ipa: '/roʊp/', en: 'a long, thick string', zh: '繩子', k: 1 },
      'round': { ipa: '/raʊnd/', en: 'shaped like a circle', zh: '圓的' },
      'said': { ipa: '/sed/', en: 'past of say', zh: '說' },
      'second': { ipa: '/ˈsekənd/', en: 'number 2 in order', zh: '第二' },
      'see': { ipa: '/siː/', en: 'use your eyes', zh: '看見' },
      'seen': { ipa: '/siːn/', en: 'past form of see (had seen)', zh: '看過' },
      'sharp': { ipa: '/ʃɑːrp/', en: 'with a point that can cut', zh: '尖的' },
      'shouted': { ipa: '/ˈʃaʊtɪd/', en: 'said very loudly (past of shout)', zh: '大喊' },
      'side': { ipa: '/saɪd/', en: 'the left or right part', zh: '側邊' },
      'sighed': { ipa: '/saɪd/', en: 'breathed out a long breath (past of sigh)', zh: '嘆氣' },
      'six': { ipa: '/sɪks/', en: 'the number 6', zh: '六' },
      'sixth': { ipa: '/sɪksθ/', en: 'number 6 in order', zh: '第六' },
      'smiled': { ipa: '/smaɪld/', en: 'made a happy face (past of smile)', zh: '微笑' },
      'smooth': { ipa: '/smuːð/', en: 'not rough; nice to touch', zh: '光滑的' },
      'snake': { ipa: '/sneɪk/', en: 'a long animal with no legs', zh: '蛇', k: 1 },
      'so': { ipa: '/soʊ/', en: 'and because of that', zh: '所以、於是' },
      'soon': { ipa: '/suːn/', en: 'in a short time', zh: '很快' },
      'spear': { ipa: '/spɪr/', en: 'a long stick with a sharp point', zh: '長矛', k: 1 },
      'stepped': { ipa: '/stept/', en: 'walked one step (past of step)', zh: '走、跨步' },
      'strong': { ipa: '/strɔːŋ/', en: 'hard to break or move', zh: '強壯的、結實的' },
      'tail': { ipa: '/teɪl/', en: 'the long part at the back of an animal', zh: '尾巴' },
      'take': { ipa: '/teɪk/', en: 'have (take a look = look)', zh: '拿、看一下' },
      'tall': { ipa: '/tɔːl/', en: 'high', zh: '高的' },
      'the': { ipa: '/ðə/', en: 'that one', zh: '這個、那個' },
      'them': { ipa: '/ðem/', en: 'those people or things', zh: '他們' },
      'then': { ipa: '/ðen/', en: 'after that', zh: '然後' },
      'there': { ipa: '/ðer/', en: 'in that place (there were = there was more than one)', zh: '那裡、有' },
      'they': { ipa: '/ðeɪ/', en: 'those people or things', zh: '他們' },
      'thick': { ipa: '/θɪk/', en: 'wide and fat, not thin', zh: '粗的、厚的' },
      'thin': { ipa: '/θɪn/', en: 'not thick', zh: '細的、薄的' },
      'third': { ipa: '/θɜːrd/', en: 'number 3 in order', zh: '第三' },
      'time': { ipa: '/taɪm/', en: 'when something happens', zh: '時候' },
      'to': { ipa: '/tuː/', en: 'toward', zh: '到、去' },
      'together': { ipa: '/təˈɡeðər/', en: 'with each other', zh: '一起' },
      'too': { ipa: '/tuː/', en: 'also', zh: '也' },
      'touch': { ipa: '/tʌtʃ/', en: 'put your hand on something', zh: '摸、觸碰', k: 1 },
      'touched': { ipa: '/tʌtʃt/', en: 'put a hand on (past of touch)', zh: '摸了' },
      'tree': { ipa: '/triː/', en: 'a tall plant with a trunk', zh: '樹', k: 1 },
      'trunk': { ipa: '/trʌŋk/', en: 'an elephant\'s long nose', zh: '象鼻', k: 1 },
      'tusk': { ipa: '/tʌsk/', en: 'a long white tooth of an elephant', zh: '象牙', k: 1 },
      'tusks': { ipa: '/tʌsks/', en: 'more than one tusk', zh: '象牙' },
      'up': { ipa: '/ʌp/', en: 'toward the top; close to', zh: '向上、靠近' },
      'upon': { ipa: '/əˈpɑːn/', en: 'on (once upon a time = long ago)', zh: '在…上' },
      'walked': { ipa: '/wɔːkt/', en: 'moved on foot (past of walk)', zh: '走路' },
      'wall': { ipa: '/wɔːl/', en: 'the side of a room or house', zh: '牆', k: 1 },
      'was': { ipa: '/wʌz/', en: 'past of is', zh: '是（過去式）' },
      'watched': { ipa: '/wɑːtʃt/', en: 'looked at for a time (past of watch)', zh: '看著' },
      'way': { ipa: '/weɪ/', en: 'a path (all the way around = in a full circle)', zh: '路、方向' },
      'we': { ipa: '/wiː/', en: 'you and me', zh: '我們' },
      'went': { ipa: '/went/', en: 'past of go (it went flap = it made a flap sound)', zh: '去了；發出' },
      'were': { ipa: '/wɜːr/', en: 'past of are', zh: '是（過去式）' },
      'what': { ipa: '/wʌt/', en: 'which thing', zh: '什麼' },
      'white': { ipa: '/waɪt/', en: 'the color of snow', zh: '白色的' },
      'whole': { ipa: '/hoʊl/', en: 'all of it; not just a part', zh: '整個的', k: 1 },
      'wide': { ipa: '/waɪd/', en: 'large from side to side', zh: '寬的' },
      'wiggly': { ipa: '/ˈwɪɡli/', en: 'moving in small, quick curves', zh: '扭來扭去的' },
      'wind': { ipa: '/wɪnd/', en: 'moving air', zh: '風' },
      'wrong': { ipa: '/rɔːŋ/', en: 'not right', zh: '錯的' },
      'yes': { ipa: '/jes/', en: 'not no', zh: '是的、好' },
      'you': { ipa: '/juː/', en: 'the person I talk to', zh: '你、你們' }
    },
    quiz: [
      ['What gift did the king get?', '國王收到什麼禮物？', [['a horse', '一匹馬'], ['an elephant', '一頭大象'], ['a big fan', '一把大扇子']], 1],
      ['The first man touched the trunk. What did he think it was?', '第一個人摸到象鼻，他以為是什麼？', [['a snake', '一條蛇'], ['a rope', '一條繩子'], ['a tree', '一棵樹']], 0],
      ['Which part felt like a wall?', '哪個部位摸起來像牆？', [['the ear', '耳朵'], ['the tail', '尾巴'], ['the side', '身體側邊']], 2],
      ['Why did the six men fight?', '六個人為什麼吵架？', [['They were hungry.', '他們肚子餓'], ['Each man thought he was right.', '每個人都覺得自己才對'], ['The elephant ran away.', '大象跑走了']], 1],
      ['What did the king say?', '國王說了什麼？', [['You each touched only one part.', '每個人都只摸到一部分'], ['The elephant is a snake.', '大象是一條蛇'], ['Go home now.', '現在回家吧']], 0]
    ],
    plan: [
      ['Day 1', '大人唸、孩子聽。打開中文輔助，邊唸邊指圖：鼻子、象牙、耳朵、腳、身體、尾巴。'],
      ['Day 2', '按「Read the whole book」，孩子跟著唸重複句：The elephant is a snake! / a spear! / a fan! ……'],
      ['Day 3', '孩子自己唸 Easy 版，不會的字點一下看字卡。玩「摸摸猜」：閉上眼睛摸家裡的東西，用 It is ___ and ___. 說出感覺（hard、soft、long、round）。'],
      ['Day 4', '角色扮演：孩子輪流當六個人（彩色字），大人當國王；演到吵架那頁一起大聲喊。複習單字卡。'],
      ['Day 5', '做小測驗，再聊一聊：為什麼六個人都只說對一點點？怎樣才能知道「整頭大象」？最後切到 Challenge 版，由大人唸、孩子找出認得的字。']
    ]
  });
})();
