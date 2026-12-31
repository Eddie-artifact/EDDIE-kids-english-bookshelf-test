/* 書本資料：Little Red Riding Hood（小紅帽，格林童話，公有領域；文字與插圖為原創改寫，採溫和結局） */
window.BOOKS = window.BOOKS || [];
(function () {
  const K = '#1d1d1d', R = '#d93829', RD = '#a82317', SK = '#ffe0bd';
  window.BOOKS.push({
    id: 'little-red-riding-hood',
    title: 'Little Red Riding Hood',
    titleZh: '小紅帽',
    art: {
      /* 小紅帽：m=0 開心、1 驚訝害怕 */
      red: (x, y, s = 1, f = 1, m = 0) => `<g transform="translate(${x} ${y}) scale(${s * f} ${s})">
        <rect x="-8" y="14" width="6" height="18" rx="3" fill="${SK}"/><rect x="3" y="14" width="6" height="18" rx="3" fill="${SK}"/>
        <ellipse cx="-5" cy="33" rx="5" ry="3" fill="${RD}"/><ellipse cx="6" cy="33" rx="5" ry="3" fill="${RD}"/>
        <path d="M-20 18 L-12 -14 L12 -14 L20 18 Z" fill="${R}"/>
        <path d="M-12 18 L-8 -12 L8 -12 L12 18 Z" fill="#f27d72"/>
        <circle cx="0" cy="-26" r="19" fill="${R}"/>
        <path d="M-14 -38 Q-24 -26 -18 -10 L18 -10 Q24 -26 14 -38 Z" fill="${R}"/>
        <circle cx="2" cy="-24" r="13" fill="${SK}"/>
        <path d="M-10 -30 Q2 -40 14 -28 Q6 -32 -10 -30 Z" fill="#7a4a24"/>
        <circle cx="-3" cy="-21" r="2.2" fill="#f497b6" opacity=".7"/><circle cx="10" cy="-21" r="2.2" fill="#f497b6" opacity=".7"/>
        ${m === 1
          ? `<circle cx="-1" cy="-25" r="3.5" fill="#fff"/><circle cx="8" cy="-25" r="3.5" fill="#fff"/><circle cx="-1" cy="-25" r="1.8" fill="${K}"/><circle cx="8" cy="-25" r="1.8" fill="${K}"/><ellipse cx="4" cy="-16" rx="2.5" ry="3" fill="#8c3b56"/>`
          : `<circle cx="0" cy="-25" r="2.2" fill="${K}"/><circle cx="8" cy="-25" r="2.2" fill="${K}"/><path d="M1 -17 q3 3.5 6 0" stroke="#8c3b56" stroke-width="1.8" fill="none" stroke-linecap="round"/>`}
        <g transform="translate(18 4)"><path d="M-9 0 A9 9 0 0 1 9 0" fill="none" stroke="#a47148" stroke-width="2.5"/><path d="M-11 0 L-8 12 H8 L11 0 Z" fill="#d4a373"/><path d="M-10 4 H10 M-9 8 H9" stroke="#a47148" stroke-width="1.5"/></g>
      </g>`,
      /* 奶奶：m=0 開心、1 躲藏探頭 */
      grandma: (x, y, s = 1, f = 1, m = 0) => `<g transform="translate(${x} ${y}) scale(${s * f} ${s})">
        <path d="M-18 28 L-12 -10 L12 -10 L18 28 Z" fill="#6d597a"/>
        <path d="M-10 28 L-7 -8 L7 -8 L10 28 Z" fill="#fff6e8"/>
        <circle cx="-12" cy="-36" r="7" fill="#d9d9d9"/>
        <circle cx="0" cy="-24" r="14" fill="${SK}"/>
        <path d="M-14 -26 Q0 -42 14 -26 Q4 -31 -14 -26 Z" fill="#e0e0e0"/>
        <circle cx="-3" cy="-24" r="4.5" fill="none" stroke="#5c6773" stroke-width="1.8"/>
        <circle cx="7" cy="-24" r="4.5" fill="none" stroke="#5c6773" stroke-width="1.8"/>
        <path d="M1.5 -24 H2.5" stroke="#5c6773" stroke-width="1.8"/>
        <circle cx="-3" cy="-24" r="1.8" fill="${K}"/><circle cx="7" cy="-24" r="1.8" fill="${K}"/>
        ${m === 1
          ? `<ellipse cx="2" cy="-16" rx="2.5" ry="2" fill="#8c3b56"/>`
          : `<path d="M-2 -16 q4 4 8 0" stroke="#8c3b56" stroke-width="1.8" fill="none" stroke-linecap="round"/>`}
      </g>`,
      /* 伐木工：友善強壯，舉手喊停 */
      woodcutter: (x, y, s = 1, f = 1) => `<g transform="translate(${x} ${y}) scale(${s * f} ${s})">
        <rect x="-11" y="12" width="9" height="22" rx="4" fill="#3d5a80"/><rect x="2" y="12" width="9" height="22" rx="4" fill="#3d5a80"/>
        <rect x="-16" y="-14" width="32" height="30" rx="8" fill="#bc4749"/>
        <path d="M-16 -2 H16 M-16 6 H16 M-5 -14 V16 M5 -14 V16" stroke="#6a040f" stroke-width="2" opacity=".4"/>
        <path d="M14 -6 L28 -18" stroke="#bc4749" stroke-width="8" stroke-linecap="round"/><circle cx="30" cy="-20" r="5" fill="${SK}"/>
        <circle cx="0" cy="-28" r="14" fill="${SK}"/>
        <path d="M-12 -22 Q0 -10 12 -22 Q12 -14 0 -11 Q-12 -14 -12 -22 Z" fill="#6f4518"/>
        <path d="M-16 -34 L0 -48 L16 -34 Z" fill="#386641"/><rect x="-18" y="-36" width="36" height="5" rx="2.5" fill="#2b4d32"/>
        <circle cx="-4" cy="-29" r="2.2" fill="${K}"/><circle cx="6" cy="-29" r="2.2" fill="${K}"/>
      </g>`,
      /* 假扮奶奶的大野狼（戴睡帽與圓眼鏡） */
      wolfG: (x, y, s = 1, f = 1) => `<g transform="translate(${x} ${y}) scale(${s * f} ${s})">
        <ellipse cx="0" cy="-4" rx="22" ry="18" fill="#7b8794"/>
        <path d="M-16 -16 l-2 -18 l12 12z M8 -18 l10 -16 l2 18z" fill="#5c6773"/>
        <path d="M-24 -12 Q-4 -40 16 -14 Q0 -20 -24 -12 Z" fill="#fff6e8" stroke="#e9c46a" stroke-width="2"/>
        <path d="M8 -8 L36 -2 Q38 6 30 8 L8 6 Z" fill="#7b8794"/>
        <circle cx="34" cy="0" r="4" fill="${K}"/>
        <circle cx="4" cy="-8" r="6" fill="#fff" stroke="#5c6773" stroke-width="2"/>
        <circle cx="15" cy="-8" r="6" fill="#fff" stroke="#5c6773" stroke-width="2"/>
        <circle cx="5" cy="-8" r="2.4" fill="${K}"/><circle cx="16" cy="-8" r="2.4" fill="${K}"/>
        <path d="M12 6 q8 4 14 -2" stroke="${K}" stroke-width="2" fill="none" stroke-linecap="round"/>
      </g>`,
      /* 小花 */
      flower: (x, y, c = '#ff758f') => `<g transform="translate(${x} ${y})">
        <path d="M0 0 V-16" stroke="#2d6a4f" stroke-width="2.5" stroke-linecap="round"/>
        <circle cx="-5" cy="-18" r="4" fill="${c}"/><circle cx="5" cy="-18" r="4" fill="${c}"/>
        <circle cx="0" cy="-23" r="4" fill="${c}"/><circle cx="0" cy="-13" r="4" fill="${c}"/>
        <circle cx="0" cy="-18" r="3.5" fill="#ffd166"/>
      </g>`,
      /* 奶奶家臥室背景 */
      bedroom: (...g) => `<svg viewBox="0 0 400 260" role="img" aria-hidden="true">
        <rect width="400" height="260" fill="#f7e8d0"/>
        <rect y="200" width="400" height="60" fill="#b07d62"/>
        <rect x="42" y="42" width="76" height="68" rx="4" fill="#cdeffd" stroke="#8d5524" stroke-width="5"/>
        <path d="M80 42 V110 M42 76 H118" stroke="#8d5524" stroke-width="3"/>
        ${g.join('')}
      </svg>`,
      /* 木床（含棉被） */
      bed: (x, y) => `<g transform="translate(${x} ${y})">
        <rect x="-70" y="-36" width="16" height="58" rx="4" fill="#8d5524"/>
        <rect x="54" y="-14" width="14" height="36" rx="4" fill="#8d5524"/>
        <rect x="-56" y="-8" width="112" height="22" rx="4" fill="#fff6e8"/>
        <ellipse cx="-38" cy="-12" rx="16" ry="8" fill="#ffffff"/>
        <path d="M-24 -12 H58 V16 H-24 Z" fill="#e76f51"/>
        <path d="M-24 -12 H-10 V16 H-24 Z" fill="#f4a261"/>
      </g>`,
      /* 衣櫃：open=0 關閉、1 打開 */
      closet: (x, y, open = 0) => `<g transform="translate(${x} ${y})">
        <rect x="-32" y="-96" width="64" height="96" rx="4" fill="#7f4f24"/>
        ${open
          ? `<rect x="-26" y="-90" width="52" height="84" fill="#432818"/><rect x="30" y="-94" width="14" height="92" fill="#9c6644"/>`
          : `<rect x="-28" y="-92" width="26" height="88" fill="#9c6644"/><rect x="2" y="-92" width="26" height="88" fill="#9c6644"/><circle cx="-6" cy="-48" r="2.5" fill="#ffd166"/><circle cx="6" cy="-48" r="2.5" fill="#ffd166"/>`}
      </g>`,
      /* 蛋糕桌 */
      cake: (x, y) => `<g transform="translate(${x} ${y})">
        <rect x="-36" y="-26" width="72" height="8" rx="3" fill="#8d5524"/>
        <rect x="-28" y="-18" width="7" height="26" fill="#6f4518"/><rect x="21" y="-18" width="7" height="26" fill="#6f4518"/>
        <rect x="-18" y="-44" width="36" height="18" rx="4" fill="#fff6e8"/>
        <path d="M-18 -40 q6 5 12 0 q6 5 12 0 q6 5 12 0 v-4 h-36 z" fill="#ff758f"/>
        <circle cx="0" cy="-48" r="4" fill="#d93829"/>
      </g>`
    },
    pics: {
      hood: '🧥', basket: '🧺', grandma: '👵', "grandma's": '👵', path: '🛤️',
      flower: '🌸', flowers: '🌸', closet: '🚪', glasses: '👓', bed: '🛏️',
      ear: '👂', ears: '👂', eyes: '👀', teeth: '🦷', cake: '🍰',
      girl: '👧', apple: '🍎', apples: '🍎', skip: '🏃‍♀️', hat: '🧢',
      nightcap: '🛌', blanket: '🛏️', door: '🚪', window: '🪟', cottage: '🏡',
      woodcutter: '🪓', hug: '🤗', help: '🆘', hear: '👂', sweet: '🍬',
      pretty: '✨', gray: '🔘', sneaky: '😏', plan: '💡', kind: '💛',
      mom: '👩', ate: '🍽️', shared: '🤝', packed: '🎒', knock: '🚪', knocked: '🚪'
    },
    tags: ['11 pages', 'Easy / Challenge'],
    cover: A => A.scene(A.tree(42, .9), A.house(320, 'brick', .7), A.flower(80, 210), A.flower(360, 212, '#ffd166'), A.red(135, 178, 1, 1, 0), A.wolf(245, 168, .8, -1, 0)),
    cast: {
      r: { en: 'Red', zh: '小紅帽', color: 'light-dark(#c92a2a,#ff8787)' },
      m: { en: 'Mom', zh: '媽媽', color: 'light-dark(#9c36b5,#e599f7)' },
      w: { en: 'Wolf', zh: '大野狼', color: 'light-dark(#4a5a6c,#b4c6d8)' },
      c: { en: 'Woodcutter', zh: '伐木工', color: 'light-dark(#2b6e3f,#74c69d)' }
    },
    pages: [
      { art: A => A.scene(A.tree(55, .9), A.house(300, 'brick', .85), A.flower(95, 210), A.red(175, 178, 1.1, 1, 0)),
        e: [['n', 'Once upon a time, a little girl wore a red hood.'], ['n', 'Everyone called her Red.']],
        c: [['n', 'Once upon a time, a sweet little girl always wore a bright red hood.'], ['n', 'Everyone called her Little Red Riding Hood.']],
        z: '很久很久以前，有個可愛的小女孩總是戴著紅色的帽子，大家都叫她小紅帽。', ze: "很久很久以前，有個小女孩戴著紅色的帽子。大家都叫她小紅帽。" },
      { art: A => A.scene(A.house(95, 'brick', .85), A.tree(355, .9), A.red(225, 178, 1, 1, 0), A.bubble(110, 22, 'Stay on the path!')),
        e: [['m', 'Take this basket to Grandma,'], ['n', 'said Mom.'], ['m', 'Stay on the path!']],
        c: [['n', 'One sunny morning, Mom packed a basket of cake and apples.'], ['m', 'Take this to Grandma, and stay on the path!'], ['n', 'she said.']],
        z: "一個晴朗的早上，媽媽裝好一籃蛋糕和蘋果。「把這個拿去給奶奶，要沿著小路走喔！」她說。", ze: "「把這個籃子拿去給奶奶，」媽媽說，「要沿著小路走喔！」" },
      { art: A => A.scene(A.tree(50, 1), A.tree(345, .9), A.flower(110, 212), A.flower(265, 215, '#ffd166'), A.flower(305, 208, '#a5d8ff'), A.red(185, 178, 1, 1, 0), A.bubble(145, 22, 'Skip, skip, skip!')),
        e: [['n', 'Red walked in the forest. Skip, skip, skip!'], ['n', 'She saw pretty flowers.']],
        c: [['n', 'Little Red walked through the green forest. Skip, skip, skip!'], ['n', 'Along the way, she stopped to pick some pretty flowers.']],
        z: '小紅帽走在綠油油的森林裡。跳呀、跳呀、跳！路上她停下來採了幾朵漂亮的花。', ze: "小紅帽走在森林裡。跳呀、跳呀、跳！她看到漂亮的花。" },
      { art: A => A.scene(A.tree(48, .9), A.tree(350, 1), A.flower(88, 214), A.red(125, 178, 1, 1, 0), A.wolf(280, 166, .85, -1, 0), A.bubble(145, 22, 'Where are you going?')),
        e: [['n', 'A big gray wolf jumped out!'], ['w', 'Where are you going?'], ['n', 'asked the wolf.']],
        c: [['n', 'Suddenly, a big gray wolf stepped out from behind a tree.'], ['w', 'Hello, little girl! Where are you going?'], ['n', 'he asked.']],
        z: '突然，一隻大灰狼從樹後面走了出來。「嗨，小女孩！妳要去哪裡呀？」大野狼問。', ze: "一隻大灰狼跳了出來！「妳要去哪裡？」大野狼問。" },
      { art: A => A.scene(A.tree(55, .9), A.red(105, 178, .95, 1, 0), A.wolf(295, 166, .85, 1, 0), A.speed(220, 150, -1), A.bubble(30, 22, "To Grandma's house!")),
        e: [['r', "To Grandma's house!"], ['n', 'said Red.'], ['n', 'The wolf had a sneaky plan.']],
        c: [['r', "I am going to Grandma's cottage with cake!"], ['n', 'said Red.'], ['n', 'The wolf smiled and ran ahead on a short path.']],
        z: '「我要送蛋糕去奶奶家！」小紅帽說。大野狼笑了一下，抄近路先跑走了。', ze: "「去奶奶家！」小紅帽說。大野狼想到一個壞主意。" },
      { art: A => A.bedroom(A.closet(325, 204, 1), A.grandma(320, 170, .85, -1, 1), A.bed(195, 194), A.bubble(28, 22, 'Knock, knock!')),
        e: [['n', 'Knock, knock! The wolf came to Grandma\'s door.'], ['n', 'Grandma hid in the closet!']],
        c: [['n', 'Knock, knock! The wolf reached Grandma\'s cottage first.'], ['n', 'Smart Grandma saw him through the window and hid safely in the closet!']],
        z: '叩、叩！大野狼先到了奶奶家。聰明的奶奶從窗戶看到牠，趕緊躲進衣櫃裡！', ze: "叩、叩！大野狼來到奶奶家門口。奶奶躲進衣櫃裡！" },
      { art: A => A.bedroom(A.closet(335, 204, 0), A.bed(195, 194), A.wolfG(175, 172, 1, 1)),
        e: [['n', 'The wolf put on Grandma\'s hat and glasses.'], ['n', 'He hopped into bed.']],
        c: [['n', 'The wolf put on Grandma\'s nightcap and round glasses.'], ['n', 'He hopped right into the big bed and pulled up the blanket.']],
        z: '大野狼戴上奶奶的睡帽和圓眼鏡，跳上大床拉起棉被蓋好。', ze: "大野狼戴上奶奶的帽子和眼鏡，跳上床。" },
      { art: A => A.bedroom(A.closet(345, 204, 0), A.bed(230, 194), A.wolfG(210, 172, 1, -1), A.red(95, 180, 1, 1, 0), A.bubble(32, 22, 'What big ears!')),
        e: [['n', 'Red came in.'], ['r', 'Grandma, what big ears you have!'], ['w', 'To hear you!']],
        c: [['n', 'Little Red knocked and walked in.'], ['r', 'Oh, Grandma, what big ears you have!'], ['w', 'All the better to hear you, my dear!']],
        z: '小紅帽走進屋裡：「奶奶，妳的耳朵怎麼這麼大？」「這樣才聽得清楚妳說話呀！」', ze: "小紅帽進來了。「奶奶，妳的耳朵好大喔！」「這樣才聽得到妳說話呀！」" },
      { art: A => A.bedroom(A.closet(345, 204, 0), A.bed(235, 194), A.wolfG(215, 172, 1.05, -1), A.red(90, 180, 1, 1, 1), A.bubble(36, 22, 'Help!')),
        e: [['r', 'What big eyes you have! What big teeth you have!'], ['r', 'Help!']],
        c: [['r', 'And what big eyes you have!'], ['w', 'To see you!'], ['r', 'And what big teeth you have!'], ['w', 'To eat your cake!'], ['r', 'Help!'], ['n', 'cried Red.']],
        z: "「還有，妳的眼睛好大喔！」「這樣才看得到妳呀！」「還有，妳的牙齒好大喔！」「這樣才能吃掉妳的蛋糕！」「救命呀！」小紅帽大喊。", ze: "「妳的眼睛好大喔！妳的牙齒好大喔！」「救命呀！」" },
      { art: A => A.scene(A.house(95, 'brick', .8), A.woodcutter(190, 174, 1, 1), A.wolf(320, 166, .8, 1, 2), A.speed(260, 152, -1), A.bubble(165, 22, 'Stop!')),
        e: [['n', 'A woodcutter ran in!'], ['c', 'Stop!'], ['n', 'The wolf was scared and ran far away.']],
        c: [['n', 'A kind woodcutter heard her and rushed through the door.'], ['c', 'Stop right there!'], ['n', 'The scared wolf jumped out the window and ran far away!']],
        z: '一位好心的伐木工聽見了，衝進門大喊：「站住！」大野狼嚇得跳出窗戶，逃得遠遠的！', ze: "一位伐木工跑了進來！「站住！」大野狼嚇壞了，逃得遠遠的。" },
      { art: A => A.bedroom(A.closet(345, 204, 1), A.cake(200, 202), A.grandma(125, 176, 1, 1, 0), A.red(175, 180, .95, -1, 0), A.woodcutter(265, 176, .95, -1), A.bubble(140, 20, 'Yum! Cake!')),
        e: [['n', 'Grandma came out. They ate cake together.'], ['n', 'Everyone was safe and happy. The end.']],
        c: [['n', 'Grandma stepped out of the closet and gave Red a big hug.'], ['n', 'They shared the sweet cake with the woodcutter. Everyone was safe and happy. The end.']],
        z: "奶奶從衣櫃裡走出來，緊緊抱住小紅帽。她們和伐木工一起分享甜甜的蛋糕，大家都平平安安、快快樂樂。故事說完了。", ze: "奶奶出來了。她們一起吃蛋糕。大家都平平安安、快快樂樂。故事說完了。" }
    ],
    dict: {
      'a': { ipa: '/ə/', en: 'one', zh: '一個' },
      'ahead': { ipa: '/əˈhed/', en: 'in front; earlier', zh: '在前面、搶先' },
      'all': { ipa: '/ɔːl/', en: 'used in "all the better"', zh: '更加、全部' },
      'along': { ipa: '/əˈlɔːŋ/', en: 'moving on a road or path', zh: '沿著' },
      'always': { ipa: '/ˈɔːlweɪz/', en: 'every time', zh: '總是' },
      'am': { ipa: '/æm/', en: 'is (with I)', zh: '是' },
      'and': { ipa: '/ænd/', en: 'also; with', zh: '和、然後' },
      'apples': { ipa: '/ˈæpəlz/', en: 'sweet round red fruits', zh: '蘋果（複數）' },
      'are': { ipa: '/ɑːr/', en: 'is (with you, we, they)', zh: '是' },
      'asked': { ipa: '/æskt/', en: 'said a question (past of ask)', zh: '問' },
      'ate': { ipa: '/eɪt/', en: 'put food in your mouth (past of eat)', zh: '吃了' },
      'away': { ipa: '/əˈweɪ/', en: 'to another place', zh: '離開、走開' },
      'basket': { ipa: '/ˈbæskɪt/', en: 'a woven bag with a handle for carrying things', zh: '籃子', k: 1 },
      'bed': { ipa: '/bed/', en: 'a soft place to sleep', zh: '床', k: 1 },
      'behind': { ipa: '/bɪˈhaɪnd/', en: 'at the back of', zh: '在後面' },
      'better': { ipa: '/ˈbetər/', en: 'more good', zh: '更好地' },
      'big': { ipa: '/bɪɡ/', en: 'large', zh: '大的' },
      'blanket': { ipa: '/ˈblæŋkɪt/', en: 'a warm cover on a bed', zh: '棉被、毯子' },
      'bright': { ipa: '/braɪt/', en: 'strong and colorful', zh: '鮮豔的、明亮的' },
      'cake': { ipa: '/keɪk/', en: 'a sweet baked treat', zh: '蛋糕', k: 1 },
      'called': { ipa: '/kɔːld/', en: 'gave a name to (past of call)', zh: '稱呼、叫' },
      'came': { ipa: '/keɪm/', en: 'moved closer (past of come)', zh: '來了' },
      'closet': { ipa: '/ˈklɑːzɪt/', en: 'a small room or cupboard for clothes', zh: '衣櫃', k: 1 },
      'cottage': { ipa: '/ˈkɑːtɪdʒ/', en: 'a small cozy house', zh: '小屋' },
      'cried': { ipa: '/kraɪd/', en: 'shouted loudly (past of cry)', zh: '大喊' },
      'dear': { ipa: '/dɪr/', en: 'a warm word for someone you love', zh: '親愛的' },
      'door': { ipa: '/dɔːr/', en: 'what you open to go into a house', zh: '門' },
      'ears': { ipa: '/ɪrz/', en: 'the parts on your head for hearing', zh: '耳朵', k: 1 },
      'eat': { ipa: '/iːt/', en: 'put food in your mouth', zh: '吃' },
      'end': { ipa: '/end/', en: 'the last part', zh: '結束' },
      'everyone': { ipa: '/ˈevriwʌn/', en: 'all people', zh: '每個人、大家' },
      'eyes': { ipa: '/aɪz/', en: 'the parts on your face for seeing', zh: '眼睛' },
      'far': { ipa: '/fɑːr/', en: 'a long way', zh: '遠' },
      'first': { ipa: '/fɜːrst/', en: 'before anyone else', zh: '最先、第一' },
      'flowers': { ipa: '/ˈflaʊərz/', en: 'pretty colorful plants', zh: '花朵', k: 1 },
      'forest': { ipa: '/ˈfɔːrɪst/', en: 'a place with many trees', zh: '森林' },
      'from': { ipa: '/frʌm/', en: 'starting at', zh: '從' },
      'gave': { ipa: '/ɡeɪv/', en: 'handed or offered (past of give)', zh: '給了' },
      'girl': { ipa: '/ɡɜːrl/', en: 'a young female child', zh: '女孩' },
      'glasses': { ipa: '/ˈɡlæsɪz/', en: 'two clear lenses you wear to see better', zh: '眼鏡', k: 1 },
      'going': { ipa: '/ˈɡoʊɪŋ/', en: 'moving to a place', zh: '去' },
      'grandma': { ipa: '/ˈɡrænmɑː/', en: 'your mom or dad\'s mother', zh: '奶奶', k: 1 },
      "grandma's": { ipa: '/ˈɡrænmɑːz/', en: 'belonging to Grandma', zh: '奶奶的' },
      'gray': { ipa: '/ɡreɪ/', en: 'a color between black and white', zh: '灰色的' },
      'green': { ipa: '/ɡriːn/', en: 'the color of grass and leaves', zh: '綠色的' },
      'had': { ipa: '/hæd/', en: 'held or thought of (past of have)', zh: '有（過去式）' },
      'happy': { ipa: '/ˈhæpi/', en: 'feeling glad', zh: '快樂的' },
      'hat': { ipa: '/hæt/', en: 'something you wear on your head', zh: '帽子' },
      'have': { ipa: '/hæv/', en: 'own or hold', zh: '有' },
      'he': { ipa: '/hiː/', en: 'that boy or male animal', zh: '他' },
      'hear': { ipa: '/hɪr/', en: 'listen to sounds with your ears', zh: '聽見' },
      'heard': { ipa: '/hɜːrd/', en: 'listened to a sound (past of hear)', zh: '聽見了' },
      'hello': { ipa: '/həˈloʊ/', en: 'a friendly word to say hi', zh: '哈囉、你好' },
      'help': { ipa: '/help/', en: 'a call when you need someone to save you', zh: '救命、幫忙' },
      'her': { ipa: '/hɜːr/', en: 'that girl', zh: '她（受詞）' },
      'hid': { ipa: '/hɪd/', en: 'went where no one could see (past of hide)', zh: '躲起來了' },
      'him': { ipa: '/hɪm/', en: 'that boy or male animal', zh: '他（受詞）' },
      'hood': { ipa: '/hʊd/', en: 'a soft head cover on a coat or cape', zh: '兜帽、連帽', k: 1 },
      'hopped': { ipa: '/hɑːpt/', en: 'jumped quickly (past of hop)', zh: '跳了上去' },
      'house': { ipa: '/haʊs/', en: 'a building where you live', zh: '房子' },
      'hug': { ipa: '/hʌɡ/', en: 'holding someone close with your arms', zh: '擁抱' },
      'i': { ipa: '/aɪ/', en: 'me, the speaker', zh: '我' },
      'in': { ipa: '/ɪn/', en: 'inside', zh: '在…裡面' },
      'into': { ipa: '/ˈɪntuː/', en: 'going inside', zh: '進入' },
      'jumped': { ipa: '/dʒʌmpt/', en: 'leaped quickly (past of jump)', zh: '跳了出來' },
      'kind': { ipa: '/kaɪnd/', en: 'nice and helpful', zh: '善良的、好心的' },
      'knock': { ipa: '/nɑːk/', en: 'the sound of hitting a door', zh: '叩（敲門聲）' },
      'knocked': { ipa: '/nɑːkt/', en: 'hit a door to ask to come in (past of knock)', zh: '敲了門' },
      'little': { ipa: '/ˈlɪtəl/', en: 'small', zh: '小小的' },
      'mom': { ipa: '/mɑːm/', en: 'mother', zh: '媽媽' },
      'morning': { ipa: '/ˈmɔːrnɪŋ/', en: 'the early part of the day', zh: '早上' },
      'my': { ipa: '/maɪ/', en: 'belonging to me', zh: '我的' },
      'nightcap': { ipa: '/ˈnaɪtkæp/', en: 'a soft hat worn for sleeping', zh: '睡帽' },
      'of': { ipa: '/ʌv/', en: 'full of; belonging to', zh: '…的' },
      'oh': { ipa: '/oʊ/', en: 'a sound of surprise', zh: '喔' },
      'on': { ipa: '/ɑːn/', en: 'staying on top of; wearing', zh: '在…上；戴上' },
      'once': { ipa: '/wʌns/', en: 'one time; long ago', zh: '從前' },
      'one': { ipa: '/wʌn/', en: 'a single day or thing', zh: '有一次、一個' },
      'out': { ipa: '/aʊt/', en: 'outside', zh: '出來、出去' },
      'packed': { ipa: '/pækt/', en: 'put things into a bag or basket (past of pack)', zh: '裝好、打包' },
      'path': { ipa: '/pæθ/', en: 'a small road in the woods', zh: '小路', k: 1 },
      'pick': { ipa: '/pɪk/', en: 'take flowers or fruit from a plant', zh: '採摘' },
      'plan': { ipa: '/plæn/', en: 'an idea of what to do', zh: '計畫、點子' },
      'pretty': { ipa: '/ˈprɪti/', en: 'nice to look at', zh: '漂亮的' },
      'pulled': { ipa: '/pʊld/', en: 'moved something toward you (past of pull)', zh: '拉起' },
      'put': { ipa: '/pʊt/', en: 'placed on your body (put on = wear)', zh: '戴上、穿上' },
      'ran': { ipa: '/ræn/', en: 'moved fast on legs (past of run)', zh: '跑了' },
      'reached': { ipa: '/riːtʃt/', en: 'arrived at a place (past of reach)', zh: '到達了' },
      'red': { ipa: '/red/', en: 'the color of strawberries; Little Red\'s nickname', zh: '紅色的；小紅帽' },
      'riding': { ipa: '/ˈraɪdɪŋ/', en: 'part of the name Little Red Riding Hood', zh: '騎馬用的（小紅帽名字）' },
      'right': { ipa: '/raɪt/', en: 'directly; exactly', zh: '直接、就在' },
      'round': { ipa: '/raʊnd/', en: 'shaped like a circle', zh: '圓圓的' },
      'rushed': { ipa: '/rʌʃt/', en: 'ran in very fast (past of rush)', zh: '衝進來' },
      'safe': { ipa: '/seɪf/', en: 'not in danger', zh: '安全的' },
      'safely': { ipa: '/ˈseɪfli/', en: 'in a safe way', zh: '安全地' },
      'said': { ipa: '/sed/', en: 'spoke (past of say)', zh: '說' },
      'saw': { ipa: '/sɔː/', en: 'looked at (past of see)', zh: '看見了' },
      'scared': { ipa: '/skerd/', en: 'feeling afraid', zh: '害怕的' },
      'see': { ipa: '/siː/', en: 'look with your eyes', zh: '看見' },
      'shared': { ipa: '/ʃerd/', en: 'enjoyed something together (past of share)', zh: '分享了' },
      'she': { ipa: '/ʃiː/', en: 'that girl or woman', zh: '她' },
      'short': { ipa: '/ʃɔːrt/', en: 'not long', zh: '短短的、近的' },
      'skip': { ipa: '/skɪp/', en: 'walk with happy little hops', zh: '蹦蹦跳跳' },
      'smart': { ipa: '/smɑːrt/', en: 'good at thinking', zh: '聰明的' },
      'smiled': { ipa: '/smaɪld/', en: 'made a happy face (past of smile)', zh: '笑了' },
      'sneaky': { ipa: '/ˈsniːki/', en: 'secret and tricky', zh: '偷偷摸摸的、狡猾的' },
      'some': { ipa: '/sʌm/', en: 'a few', zh: '一些' },
      'stay': { ipa: '/steɪ/', en: 'keep being in one place', zh: '留在、待在' },
      'stepped': { ipa: '/stept/', en: 'walked a step (past of step)', zh: '走了出來' },
      'stop': { ipa: '/stɑːp/', en: 'do not move', zh: '停下、站住' },
      'stopped': { ipa: '/stɑːpt/', en: 'did not keep walking (past of stop)', zh: '停下來了' },
      'suddenly': { ipa: '/ˈsʌdənli/', en: 'quickly and by surprise', zh: '突然' },
      'sunny': { ipa: '/ˈsʌni/', en: 'full of sunshine', zh: '晴朗的' },
      'sweet': { ipa: '/swiːt/', en: 'nice and kind; tasting like sugar', zh: '可愛的；甜甜的' },
      'take': { ipa: '/teɪk/', en: 'carry something to another place', zh: '拿去、帶去' },
      'teeth': { ipa: '/tiːθ/', en: 'the hard white parts in your mouth for chewing', zh: '牙齒', k: 1 },
      'the': { ipa: '/ðə/', en: 'that one', zh: '這個、那個' },
      'there': { ipa: '/ðer/', en: 'in that spot', zh: '那裡' },
      'they': { ipa: '/ðeɪ/', en: 'those people together', zh: '他們' },
      'this': { ipa: '/ðɪs/', en: 'the thing right here', zh: '這個' },
      'through': { ipa: '/θruː/', en: 'going in one side and out the other', zh: '穿過、透過' },
      'time': { ipa: '/taɪm/', en: 'when something happens', zh: '時候' },
      'to': { ipa: '/tuː/', en: 'toward; in order to', zh: '到、為了' },
      'together': { ipa: '/təˈɡeðər/', en: 'with each other', zh: '一起' },
      'tree': { ipa: '/triː/', en: 'a tall plant with a trunk', zh: '樹' },
      'up': { ipa: '/ʌp/', en: 'higher', zh: '向上' },
      'upon': { ipa: '/əˈpɑːn/', en: 'on (in "once upon a time")', zh: '在…之上' },
      'walked': { ipa: '/wɔːkt/', en: 'moved on feet (past of walk)', zh: '走了' },
      'was': { ipa: '/wʌz/', en: 'past of is', zh: '是（過去式）' },
      'way': { ipa: '/weɪ/', en: 'the road you walk on', zh: '路上' },
      'what': { ipa: '/wʌt/', en: 'how very (what big ears!)', zh: '多麼…啊' },
      'where': { ipa: '/wer/', en: 'to what place', zh: '哪裡' },
      'window': { ipa: '/ˈwɪndoʊ/', en: 'the glass opening in a wall', zh: '窗戶' },
      'with': { ipa: '/wɪð/', en: 'carrying; together with', zh: '帶著、和…一起' },
      'wolf': { ipa: '/wʊlf/', en: 'a wild animal like a big gray dog', zh: '狼', k: 1 },
      'woodcutter': { ipa: '/ˈwʊdkʌtər/', en: 'a person who cuts wood in the forest', zh: '伐木工' },
      'wore': { ipa: '/wɔːr/', en: 'had clothes on (past of wear)', zh: '戴著、穿著' },
      'you': { ipa: '/juː/', en: 'the person you talk to', zh: '你' },
      'your': { ipa: '/jʊr/', en: 'belonging to you', zh: '你的' }
    },
    quiz: [
      ['What did Little Red Riding Hood carry in her basket?', '小紅帽的籃子裡裝著什麼？', [['cake and apples', '蛋糕和蘋果'], ['sticks and bricks', '木頭和磚頭'], ['peanuts', '花生']], 0],
      ['Who did Red meet in the forest?', '小紅帽在森林裡遇到誰？', [['a tiger', '老虎'], ['a wolf', '大野狼'], ['a rabbit', '兔子']], 1],
      ['Where did smart Grandma hide?', '聰明的奶奶躲在哪裡？', [['under the bed', '床底下'], ['in the closet', '衣櫃裡'], ['up a tree', '樹上']], 1],
      ['Who came to help Red?', '是誰趕來幫忙小紅帽？', [['a woodcutter', '伐木工'], ['a fox', '狐狸'], ['a monkey', '猴子']], 0],
      ['What did everyone eat at the end?', '最後大家一起吃了什麼？', [['hot soup', '熱湯'], ['sweet cake', '甜甜的蛋糕'], ['red apples', '紅蘋果']], 1]
    ],
    plan: [
      ['Day 1', '大人唸、孩子聽。打開中文輔助，邊唸邊指字，先確定孩子懂故事。'],
      ['Day 2', '按「Read the whole book」，孩子跟著唸重複句：What big ears you have! / What big eyes you have! / What big teeth you have!'],
      ['Day 3', '孩子自己唸 Easy 版，不會的字點一下看字卡。複習單字卡前 6 個。'],
      ['Day 4', '角色扮演：大人當大野狼（灰字）、孩子當小紅帽（紅字），一起演床邊經典問答再交換角色。複習單字卡後 6 個。'],
      ['Day 5', '做小測驗，再切到 Challenge 版，由大人唸、孩子找出認得的字。']
    ]
  });
})();
