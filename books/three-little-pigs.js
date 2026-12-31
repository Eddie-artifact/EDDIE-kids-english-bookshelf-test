/* 書本資料：The Three Little Pigs（三隻小豬，19 世紀英國民間故事，公有領域；文字與插圖為原創改寫，採溫和結局）
   角色用本檔自己的 art（擬人 Q 版，與動畫第二稿一致），不改共用 art.js。
   格式說明見 README.md。 */
window.BOOKS = window.BOOKS || [];
(function () {
  const B = '#4ea8de', G = '#52b788', O = '#ff8c42';
  window.BOOKS.push({
    id: 'three-little-pigs',
    title: 'The Three Little Pigs',
    titleZh: '三隻小豬',
    tags: ['11 pages', 'Easy / Challenge'],
    cover: A => A.scene(A.tree(40, .8), A.house(305, 'brick'), A.pig(90, 169, .85, 1, B, 2), A.pig(160, 169, .85, 1, G, 2), A.pig(228, 169, .85, 1, O, 2)),
    /* 這本書自己的角色（覆蓋共用 art.js 的 pig／wolf）：跟動畫第二稿一樣的擬人 Q 版小豬與大野狼。
       呼叫方式與共用版相同：pig(x, y, s, f, 背心色, m)、wolf(x, y, s, f, m)；y 與舊版相同，腳底自動對齊地面。 */
    art: (function () {
      const INK = '#2A3524', P1 = '#F4AFBF', PD = '#E58FA5', SH = '#7a4b3a';
      const cap = (x0, y0, x1, y1, w, c) => `<path d="M${x0} ${y0}L${x1} ${y1}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
      const ell = (cx, cy, rx, ry, c, extra = '') => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${c}" ${extra}/>`;
      // 背心色 → 哪一隻豬（老大稻草、老二木頭、老三磚頭），衣服和帽子跟動畫一致
      const WHO = { '#4ea8de': ['p1', '#E2A33A'], '#52b788': ['p2', '#8A5A34'], '#ff8c42': ['p3', '#B4472F'] };
      const HAT = {
        p1: `${ell(0, -88, 128, 26, '#E9C46A')}<path d="M-66 -90Q-60 -160 0 -162Q60 -160 66 -90Z" fill="#E2A33A"/><rect x="-66" y="-112" width="132" height="16" fill="#C0392B"/>`,
        p2: `<path d="M-92 -70Q-80 -150 0 -150Q80 -150 92 -70Z" fill="#5E9A4E"/><path d="M40 -75Q130 -82 150 -62L60 -58Z" fill="#4a7d3d"/><circle cx="0" cy="-150" r="10" fill="#4a7d3d"/>`,
        p3: `<path d="M-98 -66Q-96 -170 0 -170Q96 -170 98 -66Z" fill="#F2C14E"/><rect x="-112" y="-74" width="224" height="18" rx="9" fill="#E2A33A"/><rect x="-10" y="-168" width="20" height="100" fill="#E2A33A"/>`,
      };
      let uid = 0;
      /* m：0 開心、1 害怕（雙手舉高、眼睛睜大、嘴巴 O）、2 很開心（揮手、張嘴笑） */
      const pig = (x, y, s = 1, f = 1, c = '#4ea8de', m = 0) => {
        const [who, cloth] = WHO[c] || ['p1', c], k = .25 * s, id = 'pc' + (++uid), off = 14;
        const arm = (side) => {
          let hx = side * 122, hy = -120;
          if (m === 1) { hx = side * 112; hy = -330; }
          if (m === 2 && side > 0) { hx = 150; hy = -300; }
          return cap(side * 82, -212, hx, hy, 34, P1) + `<circle cx="${hx}" cy="${hy}" r="19" fill="${P1}"/>`;
        };
        const eyes = [-1, 1].map((sd) => {
          const ex = sd * 42 + off, ey = -12, w = m === 1 ? 1.35 : 1;
          return (m === 2 ? `<path d="M${ex - 14} ${ey + 4}Q${ex} ${ey - 14} ${ex + 14} ${ey + 4}" stroke="${INK}" stroke-width="7" fill="none" stroke-linecap="round"/>`
            : ell(ex, ey, 12 * w, 15 * w, INK) + `<circle cx="${ex + 4}" cy="${ey - 6}" r="4.5" fill="#fff"/>`)
            + (m === 1 ? `<path d="M${ex - 14 * sd} ${ey - 30 + 4 * sd}L${ex + 12 * sd} ${ey - 36 - 6 * sd}" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>` : '')
            + `<circle cx="${sd * 72 + off * .6}" cy="28" r="18" fill="#F07F9C" opacity=".55"/>`;
        }).join('');
        const mouth = m === 1 ? ell(off, 80, 13, 18, '#8a3a4a') : m === 2 ? `<path d="M${off - 26} 68Q${off} 104 ${off + 26} 68Z" fill="#8a3a4a"/>`
          : `<path d="M${off - 22} 72Q${off} 90 ${off + 22} 72" stroke="${INK}" stroke-width="6" fill="none" stroke-linecap="round"/>`;
        return `<g transform="translate(${x} ${y + 31}) scale(${k * f} ${k})">
${ell(0, 2, 120, 16, INK, 'opacity=".15"')}
<path d="M-80 -140Q-120 -150 -112 -180Q-100 -196 -94 -176" stroke="${PD}" stroke-width="9" fill="none" stroke-linecap="round"/>
${[-42, 42].map((dx) => cap(dx, -90, dx, -18, 46, P1) + `<rect x="${dx - 26}" y="-22" width="52" height="22" rx="10" fill="${SH}"/>`).join('')}
${arm(-1)}
<clipPath id="${id}"><ellipse cx="0" cy="-160" rx="100" ry="112"/></clipPath>
${ell(0, -160, 100, 112, P1)}
<g clip-path="url(#${id})">${ell(-34, -140, 70, 100, PD, 'opacity=".3"')}<rect x="-110" y="-176" width="220" height="160" fill="${cloth}"/><rect x="-36" y="-150" width="72" height="46" rx="10" fill="#000" opacity=".12"/></g>
<path d="M-60 -175L-48 -252M60 -175L48 -252" stroke="${cloth}" stroke-width="20"/>
<circle cx="-56" cy="-182" r="8" fill="#FFE3A8"/><circle cx="56" cy="-182" r="8" fill="#FFE3A8"/>
${arm(1)}
<g transform="translate(0 -318)">
${[-1, 1].map((sd) => `<g transform="translate(${sd * 70} -70)"><path d="M${-sd * 18} -6L${sd * 36} -58L${sd * 28} 26Z" fill="${P1}"/><path d="M${-sd * 4} -4L${sd * 26} -36L${sd * 22} 12Z" fill="${PD}"/></g>`).join('')}
${ell(0, 0, 108, 104, P1)}${ell(-30, -48, 40, 22, '#fff', 'opacity=".25"')}
${eyes}
${ell(off, 30, 44, 31, PD)}${ell(off - 15, 30, 7, 11, '#b5566f')}${ell(off + 15, 30, 7, 11, '#b5566f')}
${mouth}
${HAT[who] || ''}
</g></g>`;
      };
      /* m：0 得意、1 吹氣（鼓胸、臉頰鼓起、風）、2 燙到（雙手舉高、張嘴、冒煙） */
      const G = '#8C96A3', GD = '#6E7885', GL = '#E6E9EC', TR = '#3E5C86';
      const wolf = (x, y, s = 1, f = 1, m = 0) => {
        const k = .29 * s, id = 'wc' + (++uid), ch = m === 1 ? 1.08 : 1;
        const arm = (side) => {
          let hx = side * 96, hy = -165;
          if (m === 1) { hx = side * 70 - 20; hy = -170; }
          if (m === 2) { hx = side * 100; hy = -380; }
          return cap(side * 62, -265, hx, hy, 36, G) + `<circle cx="${hx}" cy="${hy}" r="20" fill="${GD}"/>`;
        };
        const eyes = [[20, 13], [66, 15]].map(([ex, r]) => {
          const w = m === 2 ? 1.3 : 1, b = m === 0 ? .8 : m === 1 ? 1 : -1;
          return ell(ex, -22, r * 1.15 * w, r * 1.35 * w, '#fff') + `<circle cx="${ex + 3}" cy="-20" r="${r * .6}" fill="${INK}"/>`
            + `<path d="M${ex - r - 2} ${-46 + b * 2 - (b < 0 ? 8 : 0)}L${ex + r + 2} ${-44 + b * 8}" stroke="#3d444d" stroke-width="9" stroke-linecap="round"/>`;
        }).join('');
        const mouth = m === 1 ? ell(150, 46, 18, 20, '#5a2a33')
          : m === 2 ? `<path d="M60 44Q110 120 150 40Q110 52 60 44Z" fill="#5a2a33"/><path d="M77 48L84 60L91 47M119 48L126 60L133 47" fill="#fff"/>`
          : `<path d="M70 46Q112 64 148 42" stroke="${INK}" stroke-width="6" fill="none" stroke-linecap="round"/>`;
        const fx = m === 1 ? `<path d="M200 -330q60 -20 120 0M210 -290q70 0 140 0M200 -250q60 20 120 0" stroke="#7cc7ff" stroke-width="16" fill="none" stroke-linecap="round"/>`
          : m === 2 ? `<path d="M-60 -560q-14 -30 6 -50M0 -580q-14 -30 6 -50M60 -560q-14 -30 6 -50" stroke="#fff" stroke-width="12" fill="none" stroke-linecap="round" opacity=".9"/>` : '';
        return `<g transform="translate(${x} ${y + 42}) scale(${k * f} ${k})">
${ell(0, 2, 110, 16, INK, 'opacity=".15"')}
<path d="M-60 -150Q-170 -150 -190 -230Q-140 -200 -50 -190Z" fill="${GD}"/>${ell(-182, -226, 16, 12, GL, 'transform="rotate(-34 -182 -226)"')}
${[-36, 36].map((dx) => cap(dx, -120, dx, -24, 50, TR) + ell(dx + 14, -10, 34, 15, GD)).join('')}
${arm(-1)}
<clipPath id="${id}"><ellipse cx="0" cy="-205" rx="${82 * ch}" ry="${120 * ch}"/></clipPath>
${ell(0, -205, 82 * ch, 120 * ch, G)}${ell(16, -200, 48 * ch, 88 * ch, GL)}
<g clip-path="url(#${id})"><rect x="-100" y="-150" width="200" height="80" fill="${TR}"/></g>
<path d="M-48 -300Q10 -280 56 -300" stroke="#C0392B" stroke-width="16" fill="none" stroke-linecap="round"/>
${arm(1)}
<g transform="translate(10 -380)">
${[[-40, -1], [28, 1]].map(([ex, sd]) => `<g transform="translate(${ex} -70) rotate(${sd * 6})"><path d="M-26 10L0 -82L28 10Z" fill="${GD}"/><path d="M-12 4L0 -52L14 4Z" fill="#D9A3AE"/></g>`).join('')}
${ell(0, 0, 92, 86, G)}${ell(86, 28, 76, 40, GL, 'transform="rotate(-3.4 86 28)"')}
${m === 1 ? `<circle cx="64" cy="36" r="42" fill="#EECAD2"/>` : ''}
${ell(160, 14, 17, 13, INK)}<circle cx="156" cy="9" r="4" fill="#fff"/>
${eyes}${mouth}
</g>${fx}</g>`;
      };
      return { pig, wolf };
    })(),
    cast: {
      p: { en: 'Pig', zh: '小豬', color: 'light-dark(#c2417a,#ff9cc4)' },
      w: { en: 'Wolf', zh: '大野狼', color: 'light-dark(#4a5a6c,#b4c6d8)' }
    },
    pages: [
      { art: A => A.scene(A.tree(40, .9), A.tree(365, .8), A.pig(120, 169, .9, 1, B), A.pig(200, 169, .9, 1, G), A.pig(280, 169, .9, 1, O, 2)),
        e: [['n', 'Once upon a time, there were three little pigs.'], ['n', 'One day, they left home to build their own houses.']],
        c: [['n', 'Once upon a time, three little pigs lived with their mother.'], ['n', 'One sunny morning, they waved goodbye and set off to build houses of their own.']],
        z: "很久很久以前，三隻小豬和媽媽住在一起。一個晴朗的早上，牠們揮揮手說再見，出發去蓋自己的房子。", ze: "很久很久以前，有三隻小豬。有一天，牠們離開家，要去蓋自己的房子。" },
      { art: A => A.scene(A.tree(40, .8), A.house(265, 'straw'), A.pig(115, 169, 1, 1, B, 2), A.bubble(30, 22, 'Swish, swish!')),
        e: [['n', 'The first pig built a house of straw.'], ['n', 'Swish, swish! It was quick and easy.']],
        c: [['n', 'The first little pig found a pile of golden straw.'], ['n', 'Swish, swish! In no time at all, his straw house was done, and off he went to play.']],
        z: "第一隻小豬找到一堆金黃色的稻草。唰、唰！一下子，稻草屋就蓋好了，牠就跑去玩了。", ze: "第一隻小豬用稻草蓋房子。唰、唰！又快又簡單。" },
      { art: A => A.scene(A.house(135, 'stick'), A.tree(365, .9), A.pig(290, 169, 1, -1, G, 2), A.bubble(225, 22, 'Tap, tap!')),
        e: [['n', 'The second pig built a house of sticks.'], ['n', 'Tap, tap! It was quick too.']],
        c: [['n', 'The second little pig gathered sticks from the forest.'], ['n', 'Tap, tap, tap! He finished his stick house before lunch.']],
        z: "第二隻小豬從森林裡撿來木頭。叩、叩、叩！還沒到午餐時間，木頭屋就蓋好了。", ze: "第二隻小豬用木頭蓋房子。叩、叩！也很快就蓋好了。" },
      { art: A => A.scene(A.house(265, 'brick'), A.pig(100, 169, 1, 1, O), A.bubble(20, 22, 'Thud, thud!')),
        e: [['n', 'The third pig built a house of bricks.'], ['n', 'Thud, thud! It was hard work.']],
        c: [['n', 'The third little pig carried heavy red bricks, one by one.'], ['n', 'Thud, thud, thud! It took all day, but his brick house was strong.']],
        z: "第三隻小豬一塊一塊搬著重重的紅磚頭。咚、咚、咚！雖然花了一整天，可是牠的磚頭屋好堅固。", ze: "第三隻小豬用磚頭蓋房子。咚、咚！好辛苦呀。" },
      { art: A => A.scene(A.house(290, 'straw'), A.wolf(100, 158, .85, 1, 0), A.bubble(14, 22, 'Let me come in!')),
        e: [['n', 'Then a big bad wolf came to the straw house.'], ['w', 'Little pig, little pig, let me come in!']],
        c: [['n', 'Soon a big bad wolf came knocking at the straw house.'], ['w', 'Little pig, little pig, let me come in!'], ['n', 'he called.']],
        z: "不久，一隻大野狼來敲稻草屋的門。「小豬、小豬，讓我進去！」牠喊著。", ze: "這時，一隻大野狼來到稻草屋。「小豬、小豬，讓我進去！」" },
      { art: A => A.scene(A.house(290, 'straw'), A.wolf(90, 158, .85, 1, 1), A.bubble(230, 22, 'No, no, no!')),
        e: [['p', 'No, no, no!'], ['n', 'said the pig.'], ['w', "Then I'll huff and I'll puff and I'll blow your house down!"]],
        c: [['p', 'Not by the hair on my chinny-chin-chin!'], ['n', 'said the little pig.'], ['w', "Then I'll huff and I'll puff and I'll blow your house down!"], ['n', 'said the wolf.']],
        z: "「不行、不行，說什麼都不行！」小豬說。「那我就吹呀吹，把你的房子吹倒！」大野狼說。", ze: "「不、不、不！」小豬說。「那我就吹呀吹，把你的房子吹倒！」" },
      { art: A => A.scene(A.wolf(90, 158, .85, 1, 1), A.house(255, 'straw', 1, 1), A.pig(355, 169, .8, 1, B, 1), A.speed(318, 150, -1)),
        e: [['n', 'Huff! Puff! Whoosh!'], ['n', 'The straw house fell down. The pig ran to the stick house.']],
        c: [['n', 'He huffed and he puffed. Whoosh!'], ['n', 'The straw house blew away, and the little pig ran as fast as he could to his brother.']],
        z: "牠吹呀吹、吹呀吹。咻——！稻草屋被吹走了，小豬拚命跑去找牠的兄弟。", ze: "呼！噗！咻——！稻草屋倒了，小豬趕快跑去木頭屋。" },
      { art: A => A.scene(A.wolf(80, 158, .8, 1, 1), A.house(235, 'stick', 1, 1), A.pig(300, 169, .75, 1, B, 1), A.pig(352, 169, .75, 1, G, 1)),
        e: [['n', 'Then the wolf came to the stick house.'], ['n', 'Huff! Puff! Whoosh! Down it went, and the two pigs ran!']],
        c: [['n', 'The wolf followed them to the stick house.'], ['n', 'He huffed and he puffed. Crash! The sticks flew everywhere, and the two pigs ran to the brick house.']],
        z: "大野狼跟著牠們來到木頭屋。牠吹呀吹、吹呀吹。嘩啦！木頭飛得到處都是，兩隻小豬趕快跑去磚頭屋。", ze: "大野狼又來到木頭屋。呼！噗！咻——！房子倒了，兩隻小豬趕快逃跑！" },
      { art: A => A.scene(A.wolf(90, 158, .85, 1, 1), A.house(295, 'brick'), A.bubble(14, 22, 'Huff! Puff!')),
        e: [['n', 'Then the wolf came to the brick house. He huffed and he puffed.'], ['n', 'But the brick house did not fall!']],
        c: [['n', 'At last, the wolf came to the brick house. He huffed and he puffed, and he puffed and he huffed.'], ['n', 'But the strong brick house did not move at all!']],
        z: "最後，大野狼來到磚頭屋。牠吹呀吹、吹呀吹，再吹呀吹、吹呀吹。可是堅固的磚頭屋一動也不動！", ze: "大野狼來到磚頭屋，吹呀吹、吹呀吹……可是磚頭屋一動也不動！" },
      { art: A => A.room(A.pot(200, 196), A.wolf(200, 132, .72, 1, 2), A.pig(70, 180, .8, 1, O, 2), A.bubble(14, 18, 'Hot, hot, hot!')),
        e: [['n', 'The wolf climbed down the chimney.'], ['n', 'Splash! Into a pot of hot water! Hot, hot, hot!']],
        c: [['n', 'The angry wolf climbed onto the roof and slid down the chimney.'], ['n', 'Splash! He landed right in a big pot of hot water!']],
        z: "生氣的大野狼爬上屋頂，從煙囪滑下來。撲通！牠正好掉進一大鍋熱水裡！", ze: "大野狼從煙囪爬下來。撲通！掉進一鍋熱水裡！好燙、好燙、好燙！" },
      { art: A => A.scene(A.house(282, 'brick', .85), A.pig(55, 169, .8, 1, B, 2), A.pig(112, 169, .8, 1, G, 2), A.pig(169, 169, .8, 1, O, 2), A.wolf(372, 145, .3, 1, 2), A.speed(352, 130, -1)),
        e: [['w', 'Ow, ow, ow!'], ['n', 'The wolf ran far away. The three little pigs were safe and happy. The end.']],
        c: [['w', 'Ow, ow, ow!'], ['n', 'cried the wolf, and he ran away and never came back. The three little pigs lived happily in the strong brick house. The end.']],
        z: "「好痛、好痛、好痛！」大野狼大叫，牠逃走了，再也沒有回來。三隻小豬從此快快樂樂地住在堅固的磚頭屋裡。故事說完了。", ze: "「好痛、好痛、好痛！」大野狼逃得遠遠的。三隻小豬平平安安、快快樂樂。故事說完了。" }
    ],
    dict: {
      'a': { ipa: '/ə/', en: 'one', zh: '一個' },
      'all': { ipa: '/ɔːl/', en: 'every one; the whole', zh: '全部、整個' },
      'and': { ipa: '/ænd/', en: 'also; with', zh: '和、然後' },
      'angry': { ipa: '/ˈæŋɡri/', en: 'feeling mad', zh: '生氣的' },
      'as': { ipa: '/æz/', en: 'the same amount', zh: '像…一樣' },
      'at': { ipa: '/æt/', en: 'in or near a place', zh: '在' },
      'away': { ipa: '/əˈweɪ/', en: 'to another place', zh: '離開、走開' },
      'back': { ipa: '/bæk/', en: 'to where it was before', zh: '回來' },
      'bad': { ipa: '/bæd/', en: 'not good', zh: '壞的' },
      'before': { ipa: '/bɪˈfɔːr/', en: 'earlier than', zh: '在…之前' },
      'big': { ipa: '/bɪɡ/', en: 'large', zh: '大的' },
      'blew': { ipa: '/bluː/', en: 'pushed air out hard (past of blow)', zh: '吹（過去式）' },
      'blow': { ipa: '/bloʊ/', en: 'push air out of your mouth', zh: '吹', k: 1 },
      'brick': { ipa: '/brɪk/', en: 'a hard red block for building', zh: '磚頭', k: 1 },
      'bricks': { ipa: '/brɪks/', en: 'more than one brick', zh: '磚頭（複數）' },
      'brother': { ipa: '/ˈbrʌðər/', en: 'a boy in your family', zh: '兄弟' },
      'build': { ipa: '/bɪld/', en: 'make something by putting parts together', zh: '蓋、建造', k: 1 },
      'built': { ipa: '/bɪlt/', en: 'made (past of build)', zh: '蓋了' },
      'but': { ipa: '/bʌt/', en: 'however', zh: '但是' },
      'by': { ipa: '/baɪ/', en: 'one after another (one by one)', zh: '一個接一個' },
      'called': { ipa: '/kɔːld/', en: 'said in a loud voice (past of call)', zh: '喊' },
      'came': { ipa: '/keɪm/', en: 'moved closer (past of come)', zh: '來了' },
      'carried': { ipa: '/ˈkærid/', en: 'held and moved it (past of carry)', zh: '搬' },
      'chimney': { ipa: '/ˈtʃɪmni/', en: 'a pipe on the roof for smoke', zh: '煙囪', k: 1 },
      'chinny-chin-chin': { ipa: '/ˈtʃɪni tʃɪn tʃɪn/', en: 'a fun way to say "chin"', zh: '下巴（俏皮說法）' },
      'climbed': { ipa: '/klaɪmd/', en: 'went up or down using hands and feet', zh: '爬' },
      'come': { ipa: '/kʌm/', en: 'move closer', zh: '來' },
      'could': { ipa: '/kʊd/', en: 'was able to', zh: '能夠（過去式）' },
      'crash': { ipa: '/kræʃ/', en: 'the loud sound of things falling', zh: '轟隆（倒塌聲）' },
      'cried': { ipa: '/kraɪd/', en: 'shouted (past of cry)', zh: '大叫' },
      'day': { ipa: '/deɪ/', en: 'time from morning to night', zh: '一天' },
      'did': { ipa: '/dɪd/', en: 'past of do', zh: '做（過去式）' },
      'done': { ipa: '/dʌn/', en: 'finished', zh: '完成了' },
      'down': { ipa: '/daʊn/', en: 'toward the ground', zh: '向下、倒下' },
      'easy': { ipa: '/ˈiːzi/', en: 'not hard', zh: '簡單的' },
      'end': { ipa: '/end/', en: 'the last part', zh: '結束' },
      'everywhere': { ipa: '/ˈevriwer/', en: 'in all places', zh: '到處' },
      'fall': { ipa: '/fɔːl/', en: 'drop down to the ground', zh: '倒下、掉下' },
      'far': { ipa: '/fɑːr/', en: 'a long way', zh: '遠' },
      'fast': { ipa: '/fæst/', en: 'quick', zh: '快' },
      'fell': { ipa: '/fel/', en: 'dropped down (past of fall)', zh: '倒了' },
      'finished': { ipa: '/ˈfɪnɪʃt/', en: 'got to the end (past of finish)', zh: '完成' },
      'first': { ipa: '/fɜːrst/', en: 'number one', zh: '第一' },
      'flew': { ipa: '/fluː/', en: 'went through the air (past of fly)', zh: '飛' },
      'followed': { ipa: '/ˈfɑːloʊd/', en: 'went after (past of follow)', zh: '跟著' },
      'forest': { ipa: '/ˈfɔːrɪst/', en: 'a place with many trees', zh: '森林' },
      'found': { ipa: '/faʊnd/', en: 'saw what you looked for (past of find)', zh: '找到' },
      'from': { ipa: '/frʌm/', en: 'starting at', zh: '從' },
      'gathered': { ipa: '/ˈɡæðərd/', en: 'picked up and put together (past of gather)', zh: '收集' },
      'golden': { ipa: '/ˈɡoʊldən/', en: 'bright yellow like gold', zh: '金黃色的' },
      'goodbye': { ipa: '/ɡʊdˈbaɪ/', en: 'what you say when you leave', zh: '再見' },
      'hair': { ipa: '/her/', en: 'what grows on your head', zh: '毛、頭髮' },
      'happily': { ipa: '/ˈhæpɪli/', en: 'in a happy way', zh: '快樂地' },
      'happy': { ipa: '/ˈhæpi/', en: 'feeling glad', zh: '快樂的' },
      'hard': { ipa: '/hɑːrd/', en: 'not easy', zh: '辛苦的、困難的' },
      'he': { ipa: '/hiː/', en: 'that boy or male animal', zh: '他' },
      'heavy': { ipa: '/ˈhevi/', en: 'hard to lift', zh: '重的' },
      'his': { ipa: '/hɪz/', en: 'belonging to him', zh: '他的' },
      'home': { ipa: '/hoʊm/', en: 'the place where you live', zh: '家' },
      'hot': { ipa: '/hɑːt/', en: 'very warm', zh: '燙的、熱的' },
      'house': { ipa: '/haʊs/', en: 'a building where you live', zh: '房子', k: 1 },
      'houses': { ipa: '/ˈhaʊzɪz/', en: 'more than one house', zh: '房子（複數）' },
      'huff': { ipa: '/hʌf/', en: 'blow out a big breath', zh: '用力吹氣', k: 1 },
      'huffed': { ipa: '/hʌft/', en: 'blew out a big breath (past of huff)', zh: '用力吹氣了' },
      "i'll": { ipa: '/aɪl/', en: 'I will', zh: '我會' },
      'in': { ipa: '/ɪn/', en: 'inside', zh: '在…裡面' },
      'into': { ipa: '/ˈɪntuː/', en: 'going inside', zh: '進入' },
      'it': { ipa: '/ɪt/', en: 'that thing', zh: '它' },
      'knocking': { ipa: '/ˈnɑːkɪŋ/', en: 'hitting a door to ask to come in', zh: '敲門' },
      'landed': { ipa: '/ˈlændɪd/', en: 'came down onto something (past of land)', zh: '落下' },
      'last': { ipa: '/læst/', en: 'at the end (at last)', zh: '最後' },
      'left': { ipa: '/left/', en: 'went away (past of leave)', zh: '離開' },
      'let': { ipa: '/let/', en: 'allow', zh: '讓' },
      'little': { ipa: '/ˈlɪtəl/', en: 'small', zh: '小小的' },
      'lived': { ipa: '/lɪvd/', en: 'had a home (past of live)', zh: '住、生活' },
      'lunch': { ipa: '/lʌntʃ/', en: 'the meal in the middle of the day', zh: '午餐' },
      'me': { ipa: '/miː/', en: 'the speaker', zh: '我（受詞）' },
      'morning': { ipa: '/ˈmɔːrnɪŋ/', en: 'the early part of the day', zh: '早上' },
      'mother': { ipa: '/ˈmʌðər/', en: 'mom', zh: '媽媽' },
      'move': { ipa: '/muːv/', en: 'go from one place to another', zh: '動、移動' },
      'my': { ipa: '/maɪ/', en: 'belonging to me', zh: '我的' },
      'never': { ipa: '/ˈnevər/', en: 'not ever', zh: '從不、再也不' },
      'no': { ipa: '/noʊ/', en: 'not yes', zh: '不' },
      'not': { ipa: '/nɑːt/', en: 'used to say no', zh: '不' },
      'of': { ipa: '/ʌv/', en: 'made from; belonging to', zh: '…的、用…做的' },
      'off': { ipa: '/ɔːf/', en: 'away from a place', zh: '出發、離開' },
      'on': { ipa: '/ɑːn/', en: 'on top of', zh: '在…上面' },
      'once': { ipa: '/wʌns/', en: 'one time; long ago', zh: '從前' },
      'one': { ipa: '/wʌn/', en: 'the number 1', zh: '一' },
      'onto': { ipa: '/ˈɑːntuː/', en: 'up on top of', zh: '到…上面' },
      'ow': { ipa: '/aʊ/', en: 'what you say when it hurts', zh: '好痛' },
      'own': { ipa: '/oʊn/', en: 'belonging to yourself', zh: '自己的' },
      'pig': { ipa: '/pɪɡ/', en: 'a pink farm animal with a round nose', zh: '豬', k: 1 },
      'pigs': { ipa: '/pɪɡz/', en: 'more than one pig', zh: '豬（複數）' },
      'pile': { ipa: '/paɪl/', en: 'a lot of things on top of each other', zh: '一堆' },
      'play': { ipa: '/pleɪ/', en: 'have fun', zh: '玩' },
      'pot': { ipa: '/pɑːt/', en: 'a deep round pan for cooking', zh: '鍋子' },
      'puff': { ipa: '/pʌf/', en: 'blow out short breaths', zh: '噗地吹氣' },
      'puffed': { ipa: '/pʌft/', en: 'blew out short breaths (past of puff)', zh: '吹氣了' },
      'quick': { ipa: '/kwɪk/', en: 'fast', zh: '快的' },
      'ran': { ipa: '/ræn/', en: 'moved fast on legs (past of run)', zh: '跑' },
      'red': { ipa: '/red/', en: 'the color of apples', zh: '紅色的' },
      'right': { ipa: '/raɪt/', en: 'exactly', zh: '正好' },
      'roof': { ipa: '/ruːf/', en: 'the top of a house', zh: '屋頂' },
      'safe': { ipa: '/seɪf/', en: 'not in danger', zh: '安全的', k: 1 },
      'said': { ipa: '/sed/', en: 'spoke (past of say)', zh: '說' },
      'second': { ipa: '/ˈsekənd/', en: 'number two', zh: '第二' },
      'set': { ipa: '/set/', en: 'started (set off = start a trip)', zh: '出發' },
      'slid': { ipa: '/slɪd/', en: 'moved smoothly down (past of slide)', zh: '滑' },
      'soon': { ipa: '/suːn/', en: 'after a short time', zh: '不久' },
      'splash': { ipa: '/splæʃ/', en: 'the sound of falling into water', zh: '撲通' },
      'stick': { ipa: '/stɪk/', en: 'a thin piece of wood', zh: '木棍、樹枝', k: 1 },
      'sticks': { ipa: '/stɪks/', en: 'more than one stick', zh: '木棍（複數）' },
      'straw': { ipa: '/strɔː/', en: 'dry yellow grass stems', zh: '稻草', k: 1 },
      'strong': { ipa: '/strɔːŋ/', en: 'hard to break', zh: '堅固的', k: 1 },
      'sunny': { ipa: '/ˈsʌni/', en: 'full of sunshine', zh: '晴朗的' },
      'swish': { ipa: '/swɪʃ/', en: 'a soft moving sound', zh: '唰（聲音）' },
      'tap': { ipa: '/tæp/', en: 'a light hitting sound', zh: '叩（輕敲聲）' },
      'the': { ipa: '/ðə/', en: 'that one', zh: '這個、那個' },
      'their': { ipa: '/ðer/', en: 'belonging to them', zh: '他們的' },
      'them': { ipa: '/ðem/', en: 'those ones', zh: '他們' },
      'then': { ipa: '/ðen/', en: 'next; after that', zh: '然後、那麼' },
      'there': { ipa: '/ðer/', en: 'in that place; there were = there was more than one', zh: '那裡；有' },
      'they': { ipa: '/ðeɪ/', en: 'those ones', zh: '他們' },
      'third': { ipa: '/θɜːrd/', en: 'number three', zh: '第三' },
      'three': { ipa: '/θriː/', en: 'the number 3', zh: '三' },
      'thud': { ipa: '/θʌd/', en: 'a low heavy sound', zh: '咚（重物聲）' },
      'time': { ipa: '/taɪm/', en: 'when something happens', zh: '時候、時間' },
      'to': { ipa: '/tuː/', en: 'toward', zh: '到、向' },
      'too': { ipa: '/tuː/', en: 'also', zh: '也' },
      'took': { ipa: '/tʊk/', en: 'needed (past of take)', zh: '花了（時間）' },
      'two': { ipa: '/tuː/', en: 'the number 2', zh: '二' },
      'upon': { ipa: '/əˈpɑːn/', en: 'on (in "once upon a time")', zh: '在…之上' },
      'was': { ipa: '/wʌz/', en: 'past of is', zh: '是（過去式）' },
      'water': { ipa: '/ˈwɔːtər/', en: 'what you drink', zh: '水' },
      'waved': { ipa: '/weɪvd/', en: 'moved a hand to say hi or bye (past of wave)', zh: '揮手' },
      'went': { ipa: '/went/', en: 'moved (past of go)', zh: '去' },
      'were': { ipa: '/wɜːr/', en: 'past of are', zh: '是（過去式）' },
      'whoosh': { ipa: '/wʊʃ/', en: 'the sound of fast wind', zh: '咻（風聲）' },
      'with': { ipa: '/wɪð/', en: 'together', zh: '和…一起' },
      'wolf': { ipa: '/wʊlf/', en: 'a wild animal like a big dog', zh: '狼', k: 1 },
      'work': { ipa: '/wɜːrk/', en: 'a job you do', zh: '工作' },
      'your': { ipa: '/jʊr/', en: 'belonging to you', zh: '你的' }
    },
    quiz: [
      ['What did the first pig use?', '第一隻小豬用什麼蓋房子？', [['straw', '稻草'], ['bricks', '磚頭'], ['sticks', '木頭']], 0],
      ['What did the second pig use?', '第二隻小豬用什麼蓋房子？', [['bricks', '磚頭'], ['sticks', '木頭'], ['stones', '石頭']], 1],
      ['Which house did not fall down?', '哪一間房子沒有倒？', [['the straw house', '稻草屋'], ['the stick house', '木頭屋'], ['the brick house', '磚頭屋']], 2],
      ['How did the wolf get into the brick house?', '大野狼怎麼進到磚頭屋？', [['through the door', '從門'], ['through the window', '從窗戶'], ['down the chimney', '從煙囪']], 2],
      ['What was in the pot?', '鍋子裡是什麼？', [['cold milk', '冷牛奶'], ['hot water', '熱水'], ['red apples', '紅蘋果']], 1]
    ],
    plan: [
      ['Day 1', '大人唸、孩子聽。打開中文輔助，邊唸邊指字，先確定孩子懂故事。'],
      ['Day 2', '按「Read the whole book」，孩子跟著唸重複句：Little pig, little pig, let me come in! / No, no, no!'],
      ['Day 3', '孩子自己唸 Easy 版，不會的字點一下看字卡。複習單字卡前 6 個。'],
      ['Day 4', '角色扮演：大人當大野狼（灰字），孩子當小豬（粉紅字），一起喊 Huff! Puff! Whoosh! 再交換角色。複習單字卡後 6 個。'],
      ['Day 5', '做小測驗，再切到 Challenge 版，由大人唸、孩子找出認得的字。']
    ]
  });
})();
