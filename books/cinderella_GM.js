/* 書本資料：Cinderella（灰姑娘，公有領域經典童話；文字與插圖為原創改寫） */
window.BOOKS = window.BOOKS || [];
(function () {
  window.BOOKS.push({
    id: 'cinderella',
    title: 'Cinderella',
    titleZh: '灰姑娘',
    meta: { age: ['lv2'], genre: ['classic'] },
    art: {
      /* === 溫暖水粉風（Warm Gouache）共用背景層（400x260，地面 y≈200）=== */
      warmGarden: (night = 0) => {
        const sky1 = night ? '#1b3d48' : '#e8c98e';
        const sky2 = night ? '#275660' : '#f4dfa9';
        const sunC = night ? '#f9eab0' : '#fce396';
        const hill1 = night ? '#284a45' : '#859c5b';
        const hill2 = night ? '#203d3a' : '#658044';
        const ground = night ? '#2e4e41' : '#7a944d';
        const fence = night ? '#6f5c4a' : '#b88f64';
        const wall = night ? '#a8967c' : '#ebd5b0';
        const roof = night ? '#6c4932' : '#b8683a';
        const win = night ? '#f7d170' : '#9ab4ad';
        const stars = night ? `<g fill="#fff0b3" opacity="0.9">
          <circle cx="52" cy="30" r="1.6"/><circle cx="110" cy="22" r="2"/>
          <circle cx="185" cy="36" r="1.5"/><circle cx="250" cy="18" r="2.1"/>
          <circle cx="315" cy="32" r="1.4"/><circle cx="372" cy="26" r="1.8"/>
          <circle cx="145" cy="54" r="1.2"/><circle cx="290" cy="50" r="1.3"/>
        </g>` : '';
        return `<g>
          <rect x="0" y="0" width="400" height="260" fill="${sky1}"/>
          <rect x="0" y="55" width="400" height="145" fill="${sky2}" opacity="0.65"/>
          <ellipse cx="200" cy="145" rx="185" ry="70" fill="${sunC}" opacity="${night ? '0.16' : '0.45'}"/>
          ${night
            ? `<circle cx="330" cy="48" r="20" fill="#fcefb8"/><circle cx="338" cy="43" r="18" fill="${sky1}"/>`
            : `<circle cx="335" cy="52" r="26" fill="#fbe69b" opacity="0.85"/><circle cx="335" cy="52" r="42" fill="#fbe69b" opacity="0.22"/>`}
          ${stars}
          <ellipse cx="90" cy="192" rx="150" ry="52" fill="${hill1}"/>
          <ellipse cx="320" cy="194" rx="155" ry="50" fill="${hill2}"/>
          <!-- 茅草小屋側邊 -->
          <rect x="318" y="102" width="84" height="86" fill="${wall}" stroke="#4a3222" stroke-width="1.4"/>
          <path d="M306 106 L362 56 L406 84 L406 108 Z" fill="${roof}" stroke="#4a3222" stroke-width="1.4"/>
          <path d="M322 92 L366 64 M344 98 L384 72" stroke="#8a4c28" stroke-width="2" opacity="0.5"/>
          <rect x="336" y="124" width="22" height="24" rx="2" fill="${win}" stroke="#4a3222" stroke-width="1.3"/>
          <line x1="347" y1="124" x2="347" y2="148" stroke="#4a3222" stroke-width="1.2"/>
          <line x1="336" y1="136" x2="358" y2="136" stroke="#4a3222" stroke-width="1.2"/>
          <rect x="374" y="138" width="22" height="48" rx="3" fill="#7c4c2e" stroke="#4a3222" stroke-width="1.3"/>
          <!-- 木柵欄 -->
          <g fill="${fence}" stroke="#4a3222" stroke-width="1.1">
            <rect x="0" y="148" width="322" height="6"/><rect x="0" y="168" width="322" height="6"/>
            <rect x="20" y="136" width="11" height="52" rx="2"/><rect x="46" y="138" width="11" height="50" rx="2"/>
            <rect x="72" y="136" width="11" height="52" rx="2"/><rect x="98" y="138" width="11" height="50" rx="2"/>
            <rect x="124" y="136" width="11" height="52" rx="2"/><rect x="150" y="138" width="11" height="50" rx="2"/>
            <rect x="176" y="136" width="11" height="52" rx="2"/><rect x="202" y="138" width="11" height="50" rx="2"/>
            <rect x="228" y="136" width="11" height="52" rx="2"/><rect x="254" y="138" width="11" height="50" rx="2"/>
            <rect x="280" y="136" width="11" height="52" rx="2"/><rect x="304" y="138" width="11" height="50" rx="2"/>
          </g>
          <!-- 橄欖綠大樹（左側） -->
          <rect x="26" y="96" width="22" height="94" fill="#6f472a" stroke="#4a3222" stroke-width="1.3"/>
          <path d="M40 120 L74 96" stroke="#6f472a" stroke-width="8" stroke-linecap="round"/>
          <circle cx="28" cy="54" r="46" fill="${night ? '#26463b' : '#4f6d37'}"/>
          <circle cx="72" cy="40" r="36" fill="${night ? '#2d5244' : '#658443'}"/>
          <circle cx="14" cy="84" r="32" fill="${night ? '#1f3b32' : '#486332'}"/>
          <circle cx="58" cy="74" r="28" fill="${night ? '#33594a' : '#73914d'}"/>
          <!-- 地面草地與泥土小徑 -->
          <rect x="0" y="182" width="400" height="78" fill="${ground}"/>
          <ellipse cx="200" cy="222" rx="190" ry="30" fill="${night ? '#3d5848' : '#b8945e'}" opacity="0.55"/>
          <ellipse cx="135" cy="236" rx="95" ry="18" fill="${night ? '#254237' : '#5e793c'}" opacity="0.45"/>
          <!-- 花叢（蜀葵與小花） -->
          <g stroke="#4a3222" stroke-width="0.9">
            <line x1="68" y1="184" x2="68" y2="132" stroke="#3f5b2c" stroke-width="2.5"/>
            <circle cx="64" cy="138" r="6" fill="#df887a"/><circle cx="72" cy="150" r="5.5" fill="#e6a694"/>
            <circle cx="63" cy="162" r="5.5" fill="#df887a"/><circle cx="72" cy="172" r="5" fill="#f0c0a8"/>
            <circle cx="348" cy="202" r="5" fill="#e89a56"/><circle cx="364" cy="212" r="4.5" fill="#f2b86b"/>
            <circle cx="28" cy="218" r="4.5" fill="#e8a092"/><circle cx="42" cy="224" r="4" fill="#f7d58b"/>
          </g>
        </g>`;
      },

      warmKitchen: () => `<g>
        <rect x="0" y="0" width="400" height="260" fill="#e3c396"/>
        <rect x="0" y="0" width="400" height="190" fill="#f0dab2" opacity="0.6"/>
        <!-- 溫暖拱窗與陽光斜射 -->
        <rect x="34" y="42" width="76" height="96" rx="34" fill="#d9eef0" stroke="#7c4e2d" stroke-width="4"/>
        <rect x="34" y="42" width="76" height="96" rx="34" fill="#fae299" opacity="0.45"/>
        <line x1="72" y1="42" x2="72" y2="138" stroke="#7c4e2d" stroke-width="3"/>
        <line x1="34" y1="90" x2="110" y2="90" stroke="#7c4e2d" stroke-width="3"/>
        <polygon points="34,138 110,138 220,256 76,256" fill="#fce8a4" opacity="0.28"/>
        <!-- 磚砌壁爐 -->
        <path d="M276 190 L276 92 Q325 60 374 92 L374 190 Z" fill="#b86b49" stroke="#4a3222" stroke-width="1.6"/>
        <path d="M294 190 L294 126 Q325 104 356 126 L356 190 Z" fill="#4f3325"/>
        <ellipse cx="325" cy="176" rx="18" ry="12" fill="#e87a2e"/>
        <ellipse cx="325" cy="178" rx="11" ry="8" fill="#f9d05b"/>
        <!-- 壁爐架上的茶壺與盤子 -->
        <rect x="268" y="88" width="114" height="9" rx="2" fill="#7c4e2d" stroke="#4a3222" stroke-width="1.3"/>
        <circle cx="300" cy="76" r="10" fill="#45828a" stroke="#4a3222" stroke-width="1.2"/>
        <rect x="336" y="66" width="18" height="22" rx="3" fill="#e6be73" stroke="#4a3222" stroke-width="1.2"/>
        <!-- 木櫃與地板 -->
        <rect x="148" y="132" width="102" height="58" fill="#9c6b43" stroke="#4a3222" stroke-width="1.4"/>
        <line x1="199" y1="132" x2="199" y2="190" stroke="#4a3222" stroke-width="1.3"/>
        <circle cx="192" cy="160" r="2.5" fill="#f3cd6d"/><circle cx="206" cy="160" r="2.5" fill="#f3cd6d"/>
        <rect x="0" y="190" width="400" height="70" fill="#c79563"/>
        <g stroke="#96683c" stroke-width="1.2" opacity="0.55">
          <line x1="0" y1="208" x2="400" y2="208"/><line x1="0" y1="228" x2="400" y2="228"/><line x1="0" y1="248" x2="400" y2="248"/>
          <line x1="65" y1="190" x2="45" y2="260"/><line x1="145" y1="190" x2="135" y2="260"/>
          <line x1="225" y1="190" x2="230" y2="260"/><line x1="305" y1="190" x2="325" y2="260"/>
        </g>
        <!-- 溫暖圓地毯 -->
        <ellipse cx="185" cy="224" rx="76" ry="18" fill="#2f6b73" opacity="0.45"/>
        <ellipse cx="185" cy="224" rx="58" ry="12" fill="#c97252" opacity="0.45"/>
      </g>`,

      warmBallroom: () => `<g>
        <rect x="0" y="0" width="400" height="260" fill="#d8b57d"/>
        <rect x="0" y="0" width="400" height="190" fill="#efd49d" opacity="0.6"/>
        <!-- 拱形宮殿夜空窗 -->
        ${[52, 162, 272].map(x => `<g>
          <rect x="${x}" y="38" width="76" height="122" rx="38" fill="#1e4552" stroke="#b07c36" stroke-width="3.5"/>
          <circle cx="${x + 22}" cy="64" r="1.5" fill="#fff0b3"/>
          <circle cx="${x + 54}" cy="76" r="1.8" fill="#fff0b3"/>
          <circle cx="${x + 36}" cy="92" r="1.3" fill="#fff0b3"/>
          <path d="M${x} 38 Q${x + 18} 90 ${x} 160 L${x - 10} 160 L${x - 10} 38 Z" fill="#a84f3d" opacity="0.9"/>
          <path d="M${x + 76} 38 Q${x + 58} 90 ${x + 76} 160 L${x + 86} 160 L${x + 86} 38 Z" fill="#a84f3d" opacity="0.9"/>
        </g>`).join('')}
        <!-- 金色水晶吊燈 -->
        <line x1="200" y1="0" x2="200" y2="28" stroke="#9e6d24" stroke-width="2.5"/>
        <path d="M168 38 Q200 58 232 38" fill="none" stroke="#c99330" stroke-width="3"/>
        <ellipse cx="200" cy="40" rx="50" ry="18" fill="#fae299" opacity="0.28"/>
        ${[168, 184, 200, 216, 232].map(cx => `<rect x="${cx - 2}" y="26" width="4" height="10" fill="#fff4cf"/><circle cx="${cx}" cy="24" r="3" fill="#f7c443"/>`).join('')}
        <!-- 閃亮大舞廳地板與紅金地毯 -->
        <rect x="0" y="180" width="400" height="80" fill="#c79e65"/>
        <rect x="0" y="180" width="400" height="8" fill="#a8763e"/>
        <ellipse cx="200" cy="222" rx="160" ry="26" fill="#f5dfb0" opacity="0.5"/>
        <ellipse cx="200" cy="222" rx="115" ry="16" fill="#2e6f78" opacity="0.22"/>
      </g>`,

      midnightStairs: () => `<g>
        <rect x="0" y="0" width="400" height="260" fill="#183846"/>
        <rect x="0" y="80" width="400" height="180" fill="#254f5c" opacity="0.7"/>
        <g fill="#fff0b3" opacity="0.88">
          <circle cx="38" cy="28" r="1.8"/><circle cx="96" cy="52" r="1.3"/><circle cx="152" cy="22" r="1.6"/>
          <circle cx="238" cy="30" r="1.4"/><circle cx="304" cy="20" r="1.9"/><circle cx="366" cy="48" r="1.5"/>
        </g>
        <!-- 滿月光暈 -->
        <circle cx="315" cy="64" r="30" fill="#faeab6" opacity="0.22"/>
        <circle cx="315" cy="64" r="19" fill="#f9eab0"/>
        <!-- 皇宮高塔時鐘 -->
        <rect x="44" y="34" width="66" height="156" fill="#cfb68e" stroke="#4a3222" stroke-width="1.5"/>
        <path d="M36 36 L77 6 L118 36 Z" fill="#2b6e75" stroke="#4a3222" stroke-width="1.5"/>
        <!-- 金色大階梯 -->
        ${[0, 1, 2, 3, 4, 5].map(i => `<rect x="${120 + i * 26}" y="${148 + i * 16}" width="${280 - i * 26}" height="18" fill="${i % 2 ? '#e6cb97' : '#d6b479'}" stroke="#7c5634" stroke-width="1.1"/>`).join('')}
        <path d="M126 148 L266 238 L266 260 L120 260 Z" fill="#a84f3d" opacity="0.65"/>
        <rect x="0" y="236" width="400" height="24" fill="#3b5e50"/>
      </g>`,

      /* === 角色（Warm Gouache 圓潤繪本風）=== */
      cindy: (x, y, s = 1, f = 1, mode = 'work') => {
        if (mode === 'gown') {
          return `<g transform="translate(${x} ${y}) scale(${s * f} ${s})" stroke="#4a3222" stroke-width="1.4" stroke-linejoin="round">
            <!-- 閃亮天藍蓬裙禮服 -->
            <path d="M-12 -24 Q-32 4 -42 36 Q0 46 42 36 Q32 4 12 -24 Z" fill="#6fb5c9"/>
            <path d="M-10 -22 Q-20 8 -22 37 Q0 42 22 37 Q20 8 10 -22 Z" fill="#9bd5e3" stroke="none"/>
            <path d="M-40 33 Q-20 22 0 33 Q20 22 40 33 Q0 44 -40 33 Z" fill="#d9f2f7" stroke="none" opacity="0.7"/>
            <path d="M-12 -24 Q0 -16 12 -24 L16 -46 Q0 -42 -16 -46 Z" fill="#5da6bc"/>
            <!-- 泡泡袖 -->
            <circle cx="-18" cy="-42" r="8" fill="#8fd0e0"/>
            <circle cx="18" cy="-42" r="8" fill="#8fd0e0"/>
            <!-- 溫柔手臂 -->
            <path d="M-22 -38 Q-30 -24 -20 -18" fill="none" stroke="#f0c4a0" stroke-width="5.5" stroke-linecap="round"/>
            <path d="M22 -38 Q30 -24 22 -18" fill="none" stroke="#f0c4a0" stroke-width="5.5" stroke-linecap="round"/>
            <!-- 頭部與栗金色盤髮 -->
            <circle cx="-10" cy="-78" r="10" fill="#a87039"/>
            <circle cx="0" cy="-64" r="18" fill="#b87e42"/>
            <circle cx="2" cy="-62" r="15" fill="#f0c4a0" stroke="none"/>
            <path d="M-16 -64 Q-12 -82 4 -80 Q18 -78 16 -60 Q6 -70 -6 -66 Z" fill="#b87e42"/>
            <!-- 藍色髮帶 -->
            <path d="M-13 -73 Q2 -82 14 -70" fill="none" stroke="#6fb5c9" stroke-width="4" stroke-linecap="round"/>
            <!-- 可愛五官 -->
            <circle cx="-2" cy="-61" r="1.9" fill="#3a2518" stroke="none"/>
            <circle cx="10" cy="-61" r="1.9" fill="#3a2518" stroke="none"/>
            <ellipse cx="-6" cy="-56" rx="3.2" ry="1.8" fill="#e0937e" stroke="none" opacity="0.65"/>
            <ellipse cx="13" cy="-56" rx="3.2" ry="1.8" fill="#e0937e" stroke="none" opacity="0.65"/>
            <path d="M1 -55 Q4 -51 8 -55" fill="none" stroke="#8a4032" stroke-width="1.5" stroke-linecap="round"/>
            <!-- 晶亮玻璃鞋尖 -->
            <ellipse cx="-14" cy="40" rx="7" ry="3.5" fill="#d9f4fa" stroke="#5da6bc" stroke-width="1.1"/>
            <ellipse cx="14" cy="40" rx="7" ry="3.5" fill="#d9f4fa" stroke="#5da6bc" stroke-width="1.1"/>
          </g>`;
        }
        return `<g transform="translate(${x} ${y}) scale(${s * f} ${s})" stroke="#4a3222" stroke-width="1.4" stroke-linejoin="round">
          <!-- 工作服棕色背心裙與奶油補丁圍裙 -->
          <path d="M-14 -20 Q-26 8 -30 34 Q0 40 30 34 Q26 8 14 -20 Z" fill="#7c5234"/>
          <path d="M-13 -16 Q-20 8 -20 33 Q0 38 18 33 Q16 8 10 -16 Z" fill="#ede0c6" stroke="#4a3222" stroke-width="1.1"/>
          <rect x="-12" y="10" width="11" height="10" rx="1" fill="#cfa77e" stroke="#4a3222" stroke-width="0.9"/>
          <!-- 奶油色袖子與背心 -->
          <rect x="-13" y="-44" width="26" height="26" rx="6" fill="#7c5234"/>
          <path d="M-14 -40 L-26 -18" fill="none" stroke="#f4ead6" stroke-width="7" stroke-linecap="round"/>
          <path d="M14 -40 L26 -18" fill="none" stroke="#f4ead6" stroke-width="7" stroke-linecap="round"/>
          <circle cx="-26" cy="-16" r="4" fill="#f0c4a0"/>
          <circle cx="26" cy="-16" r="4" fill="#f0c4a0"/>
          <!-- 馬尾與頭巾 -->
          <path d="M-16 -64 Q-26 -54 -22 -42 Q-12 -46 -12 -58 Z" fill="#b87e42"/>
          <circle cx="0" cy="-64" r="17" fill="#f0c4a0"/>
          <path d="M-17 -62 Q-18 -84 2 -83 Q18 -82 17 -62 Q8 -72 -4 -70 Z" fill="#b87e42"/>
          <path d="M-18 -64 Q-16 -87 4 -86 Q19 -84 18 -65 Q6 -78 -14 -72 Z" fill="#f2e7d0"/>
          <circle cx="-1" cy="-60" r="1.9" fill="#3a2518" stroke="none"/>
          <circle cx="10" cy="-60" r="1.9" fill="#3a2518" stroke="none"/>
          <ellipse cx="-5" cy="-55" rx="3.2" ry="1.8" fill="#e0937e" stroke="none" opacity="0.65"/>
          <ellipse cx="13" cy="-55" rx="3.2" ry="1.8" fill="#e0937e" stroke="none" opacity="0.65"/>
          <path d="M2 -54 Q5 -50 9 -54" fill="none" stroke="#8a4032" stroke-width="1.5" stroke-linecap="round"/>
          <!-- 棕皮平底鞋 -->
          <ellipse cx="-10" cy="37" rx="7" ry="4" fill="#5e3e28"/>
          <ellipse cx="11" cy="37" rx="7" ry="4" fill="#5e3e28"/>
        </g>`;
      },

      fairy: (x, y, s = 1, f = 1) => `<g transform="translate(${x} ${y}) scale(${s * f} ${s})" stroke="#4a3222" stroke-width="1.4" stroke-linejoin="round">
        <!-- 青藍色連身裙 -->
        <path d="M-16 -26 Q-34 8 -34 36 Q0 42 34 36 Q34 8 16 -26 Z" fill="#2f7078"/>
        <path d="M-12 -24 Q-16 8 -14 36 Q0 38 14 36 Q16 8 12 -24 Z" fill="#468b92" stroke="none"/>
        <!-- 灰紫色斗篷 -->
        <path d="M-24 -64 Q-36 -30 -32 8 Q0 -6 32 8 Q36 -30 24 -64 Z" fill="#8b7f8c"/>
        <path d="M-18 -48 L18 -48 L22 -14 L-22 -14 Z" fill="#2f7078" stroke="none"/>
        <circle cx="0" cy="-46" r="4" fill="#f2c45a"/>
        <!-- 慈祥笑臉與銀白捲髮 -->
        <path d="M-22 -64 Q-26 -88 0 -92 Q24 -90 22 -62 Z" fill="#8b7f8c"/>
        <circle cx="0" cy="-64" r="17" fill="#f0c4a0"/>
        <path d="M-16 -64 Q-18 -80 0 -80 Q18 -80 16 -64 Q10 -70 0 -68 Q-10 -70 -16 -64 Z" fill="#d9dce0"/>
        <circle cx="-13" cy="-68" r="5" fill="#d9dce0"/>
        <circle cx="13" cy="-68" r="5" fill="#d9dce0"/>
        <circle cx="-5" cy="-62" r="1.9" fill="#3a2518" stroke="none"/>
        <circle cx="7" cy="-62" r="1.9" fill="#3a2518" stroke="none"/>
        <ellipse cx="-9" cy="-57" rx="3.4" ry="2" fill="#e0937e" stroke="none" opacity="0.65"/>
        <ellipse cx="10" cy="-57" rx="3.4" ry="2" fill="#e0937e" stroke="none" opacity="0.65"/>
        <path d="M-4 -54 Q1 -48 6 -54" fill="none" stroke="#8a4032" stroke-width="1.6" stroke-linecap="round"/>
        <!-- 手臂與星光魔杖 -->
        <path d="M18 -36 Q32 -28 38 -42" fill="none" stroke="#8b7f8c" stroke-width="9" stroke-linecap="round"/>
        <circle cx="38" cy="-42" r="4.5" fill="#f0c4a0"/>
        <line x1="38" y1="-42" x2="54" y2="-76" stroke="#8c5a32" stroke-width="3" stroke-linecap="round"/>
        <polygon points="55,-86 58,-78 66,-77 60,-72 62,-64 55,-69 48,-64 50,-72 44,-77 52,-78" fill="#fae278" stroke="#c98e26" stroke-width="1"/>
        <!-- 小靴子 -->
        <ellipse cx="-12" cy="39" rx="7" ry="4" fill="#5e3e28"/>
        <ellipse cx="12" cy="39" rx="7" ry="4" fill="#5e3e28"/>
      </g>`,

      prince: (x, y, s = 1, f = 1, holdSlipper = 0) => `<g transform="translate(${x} ${y}) scale(${s * f} ${s})" stroke="#4a3222" stroke-width="1.4" stroke-linejoin="round">
        <!-- 深青褲與咖啡長靴 -->
        <rect x="-12" y="2" width="10" height="32" rx="3" fill="#2b5563"/>
        <rect x="2" y="2" width="10" height="32" rx="3" fill="#2b5563"/>
        <ellipse cx="-7" cy="36" rx="8" ry="4.5" fill="#5c3d28"/>
        <ellipse cx="8" cy="36" rx="8" ry="4.5" fill="#5c3d28"/>
        <!-- 皇家奶油金上衣與赤陶斜肩帶 -->
        <path d="M-16 -46 L16 -46 L20 6 L-20 6 Z" fill="#f2e4c4"/>
        <path d="M-14 -45 L18 -4 L12 4 L-20 -37 Z" fill="#b8533b" stroke="none"/>
        <rect x="-18" y="-6" width="36" height="6" rx="2" fill="#e6b647"/>
        <path d="M-16 -42 Q-28 -26 -24 -12" fill="none" stroke="#f2e4c4" stroke-width="8" stroke-linecap="round"/>
        <path d="M16 -42 Q28 -26 ${holdSlipper ? '32 -28' : '24 -12'}" fill="none" stroke="#f2e4c4" stroke-width="8" stroke-linecap="round"/>
        <circle cx="-24" cy="-12" r="4" fill="#f0c4a0"/>
        <circle cx="${holdSlipper ? '32' : '24'}" cy="${holdSlipper ? '-28' : '-12'}" r="4" fill="#f0c4a0"/>
        ${holdSlipper ? `<path d="M26 -34 Q36 -30 46 -32 Q46 -40 42 -42 Q38 -36 30 -40 Z" fill="#d9f4fa" stroke="#5da6bc" stroke-width="1.3"/>` : ''}
        <!-- 臉部、短棕髮與小金冠 -->
        <circle cx="0" cy="-64" r="16" fill="#f0c4a0"/>
        <path d="M-16 -64 Q-16 -84 2 -82 Q17 -80 16 -64 Q6 -73 -8 -70 Z" fill="#6b4428"/>
        <polygon points="-10,-79 -6,-91 0,-83 6,-91 10,-79" fill="#f5ca4c" stroke="#9e6d1c" stroke-width="1.1"/>
        <circle cx="-2" cy="-61" r="1.9" fill="#3a2518" stroke="none"/>
        <circle cx="9" cy="-61" r="1.9" fill="#3a2518" stroke="none"/>
        <ellipse cx="-6" cy="-56" rx="3" ry="1.8" fill="#e0937e" stroke="none" opacity="0.6"/>
        <ellipse cx="12" cy="-56" rx="3" ry="1.8" fill="#e0937e" stroke="none" opacity="0.6"/>
        <path d="M1 -55 Q4 -51 8 -55" fill="none" stroke="#8a4032" stroke-width="1.5" stroke-linecap="round"/>
      </g>`,

      stepsister: (x, y, s = 1, f = 1, variant = 0, silly = 0) => {
        const dress = variant === 0 ? '#a8526e' : '#d67f58';
        const trim = variant === 0 ? '#e8b6c7' : '#f7d8a8';
        const hair = variant === 0 ? '#5c3c28' : '#964b2b';
        return `<g transform="translate(${x} ${y}) scale(${s * f} ${s})" stroke="#4a3222" stroke-width="1.4" stroke-linejoin="round">
          <path d="M-13 -22 Q-30 8 -34 36 Q0 42 34 36 Q30 8 13 -22 Z" fill="${dress}"/>
          <path d="M-30 22 Q0 30 30 22 L32 34 Q0 40 -32 34 Z" fill="${trim}" stroke="none" opacity="0.8"/>
          <rect x="-13" y="-44" width="26" height="24" rx="5" fill="${dress}"/>
          <circle cx="-17" cy="-40" r="8" fill="${trim}"/>
          <circle cx="17" cy="-40" r="8" fill="${trim}"/>
          <!-- 誇張蓬鬆髮髻與大蝴蝶結 -->
          <circle cx="0" cy="-78" r="11" fill="${hair}"/>
          <path d="M-14 -82 L0 -76 L14 -82 L12 -90 L0 -83 L-12 -90 Z" fill="${trim}"/>
          <circle cx="0" cy="-62" r="16" fill="#f0c4a0"/>
          <path d="M-16 -64 Q-14 -80 0 -80 Q14 -80 16 -64 Q6 -70 -6 -70 Z" fill="${hair}"/>
          <circle cx="-4" cy="-60" r="${silly ? '2.5' : '1.9'}" fill="#3a2518" stroke="none"/>
          <circle cx="7" cy="-60" r="${silly ? '2.5' : '1.9'}" fill="#3a2518" stroke="none"/>
          <ellipse cx="-8" cy="-55" rx="3.4" ry="2" fill="#e0937e" stroke="none" opacity="0.7"/>
          <ellipse cx="11" cy="-55" rx="3.4" ry="2" fill="#e0937e" stroke="none" opacity="0.7"/>
          ${silly
            ? `<ellipse cx="2" cy="-52" rx="4.5" ry="3.5" fill="#9c4842"/>`
            : `<path d="M-3 -53 Q2 -49 7 -53" fill="none" stroke="#8a4032" stroke-width="1.5" stroke-linecap="round"/>`}
          <ellipse cx="-12" cy="39" rx="9" ry="4.5" fill="#6b4428"/>
          <ellipse cx="14" cy="39" rx="9" ry="4.5" fill="#6b4428"/>
        </g>`;
      },

      messenger: (x, y, s = 1, f = 1) => `<g transform="translate(${x} ${y}) scale(${s * f} ${s})" stroke="#4a3222" stroke-width="1.4" stroke-linejoin="round">
        <rect x="-10" y="6" width="9" height="28" rx="3" fill="#5e432e"/>
        <rect x="2" y="6" width="9" height="28" rx="3" fill="#5e432e"/>
        <ellipse cx="-6" cy="36" rx="7" ry="4" fill="#3f2b1c"/>
        <ellipse cx="7" cy="36" rx="7" ry="4" fill="#3f2b1c"/>
        <path d="M-15 -42 L15 -42 L19 10 L-19 10 Z" fill="#658044"/>
        <rect x="-17" y="-8" width="34" height="6" rx="2" fill="#d9a43d"/>
        <path d="M16 -36 Q32 -24 38 -28" fill="none" stroke="#658044" stroke-width="8" stroke-linecap="round"/>
        <circle cx="38" cy="-28" r="4" fill="#f0c4a0"/>
        <circle cx="0" cy="-60" r="15" fill="#f0c4a0"/>
        <!-- 羽毛圓帽 -->
        <ellipse cx="0" cy="-73" rx="18" ry="6" fill="#3d572c"/>
        <path d="M-12 -74 Q0 -88 12 -74 Z" fill="#53733b"/>
        <path d="M10 -78 Q24 -94 28 -86 Q18 -80 12 -74 Z" fill="#e6b647"/>
        <circle cx="0" cy="-58" r="1.9" fill="#3a2518" stroke="none"/>
        <circle cx="9" cy="-58" r="1.9" fill="#3a2518" stroke="none"/>
        <path d="M1 -52 Q5 -48 8 -52" fill="none" stroke="#8a4032" stroke-width="1.5" stroke-linecap="round"/>
      </g>`,

      /* === 道具與魔法特效 === */
      pumpkin: (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})" stroke="#4a3222" stroke-width="1.3">
        <!-- 葉子與捲藤 -->
        <path d="M-6 -26 Q-28 -36 -38 -12" fill="none" stroke="#4f6e33" stroke-width="2.5" stroke-linecap="round"/>
        <path d="M8 -26 Q32 -40 42 -16" fill="none" stroke="#4f6e33" stroke-width="2.5" stroke-linecap="round"/>
        <ellipse cx="-26" cy="24" rx="16" ry="8" fill="#5c7d3b"/>
        <ellipse cx="26" cy="24" rx="15" ry="8" fill="#5c7d3b"/>
        <!-- 南瓜瓣 -->
        <ellipse cx="-18" cy="2" rx="18" ry="25" fill="#d96e1f"/>
        <ellipse cx="18" cy="2" rx="18" ry="25" fill="#d96e1f"/>
        <ellipse cx="-9" cy="3" rx="14" ry="26" fill="#eb882f"/>
        <ellipse cx="9" cy="3" rx="14" ry="26" fill="#eb882f"/>
        <ellipse cx="0" cy="4" rx="12" ry="26" fill="#f29c3f"/>
        <!-- 瓜蒂 -->
        <path d="M-5 -21 Q-2 -35 9 -36 Q7 -28 5 -20 Z" fill="#5c7d3b"/>
      </g>`,

      carriage: (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})" stroke="#4a3222" stroke-width="1.4" stroke-linejoin="round">
        <!-- 金色弧形車架 -->
        <path d="M-62 18 Q-38 26 0 26 Q38 26 62 18" fill="none" stroke="#c98f26" stroke-width="4.5"/>
        <!-- 南瓜金車體 -->
        <ellipse cx="0" cy="-6" rx="48" ry="34" fill="#f2c44e"/>
        <ellipse cx="0" cy="-6" rx="30" ry="34" fill="#f9d872" stroke="#c98f26" stroke-width="1.2"/>
        <ellipse cx="0" cy="-6" rx="12" ry="34" fill="#fbe38c" stroke="#c98f26" stroke-width="1.2"/>
        <!-- 圓窗與天藍布簾 -->
        <rect x="-14" y="-22" width="28" height="24" rx="12" fill="#2c6f7a"/>
        <path d="M-12 -18 Q-4 -10 -12 0 Z" fill="#a8dfed" stroke="none"/>
        <path d="M12 -18 Q4 -10 12 0 Z" fill="#a8dfed" stroke="none"/>
        <!-- 小皇冠車頂 -->
        <polygon points="-10,-39 -6,-49 0,-43 6,-49 10,-39" fill="#f7ce54"/>
        <!-- 金輪子 -->
        ${[-38, 38].map(wx => `<g transform="translate(${wx} 26)">
          <circle r="19" fill="none" stroke="#c98f26" stroke-width="4"/>
          <circle r="15" fill="none" stroke="#f7cf5f" stroke-width="1.8"/>
          <line x1="-15" y1="0" x2="15" y2="0" stroke="#c98f26" stroke-width="2"/>
          <line x1="0" y1="-15" x2="0" y2="15" stroke="#c98f26" stroke-width="2"/>
          <line x1="-11" y1="-11" x2="11" y2="11" stroke="#c98f26" stroke-width="2"/>
          <line x1="-11" y1="11" x2="11" y2="-11" stroke="#c98f26" stroke-width="2"/>
          <circle r="4" fill="#e6b03e"/>
        </g>`).join('')}
      </g>`,

      broom: (x, y, s = 1, r = 18) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})" stroke="#4a3222" stroke-width="1.3">
        <line x1="0" y1="-44" x2="0" y2="18" stroke="#8a5a32" stroke-width="5" stroke-linecap="round"/>
        <path d="M-9 18 L9 18 L17 44 L-17 44 Z" fill="#d9b25e"/>
        <line x1="-6" y1="24" x2="-10" y2="44" stroke="#9e7830" stroke-width="1.2"/>
        <line x1="0" y1="22" x2="0" y2="44" stroke="#9e7830" stroke-width="1.2"/>
        <line x1="6" y1="24" x2="10" y2="44" stroke="#9e7830" stroke-width="1.2"/>
        <rect x="-10" y="16" width="20" height="5" rx="2" fill="#b8533b"/>
      </g>`,

      slipper: (x, y, s = 1, glow = 1) => `<g transform="translate(${x} ${y}) scale(${s})">
        ${glow ? `<ellipse cx="0" cy="0" rx="24" ry="12" fill="#b8f0ff" opacity="0.45"/>` : ''}
        <path d="M-18 -8 Q-6 2 8 0 L18 -4 Q22 4 14 10 L-8 10 Q-16 10 -18 2 Z" fill="#e6f9ff" stroke="#4a95ab" stroke-width="1.6"/>
        <rect x="-18" y="3" width="5" height="9" rx="1" fill="#b0e3f0" stroke="#4a95ab" stroke-width="1.2"/>
        <path d="M-10 4 L12 4" stroke="#ffffff" stroke-width="2" stroke-linecap="round" opacity="0.9"/>
        <polygon points="10,-12 12,-7 17,-5 12,-3 10,2 8,-3 3,-5 8,-7" fill="#fff8c4" stroke="#f0c84b" stroke-width="0.6"/>
      </g>`,

      letter: (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})" stroke="#4a3222" stroke-width="1.3">
        <rect x="-22" y="-14" width="44" height="28" rx="3" fill="#f7ebd0"/>
        <path d="M-22 -14 L0 4 L22 -14" fill="none" stroke="#c99e4b" stroke-width="1.8"/>
        <circle cx="0" cy="3" r="6" fill="#c44536"/>
        <circle cx="0" cy="3" r="3" fill="#e36d5b" stroke="none"/>
      </g>`,

      sparkles: (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})" fill="#fff2ad" stroke="#e8b838" stroke-width="0.7">
        <path d="M-30 20 Q0 -10 35 -20" fill="none" stroke="#fae696" stroke-width="4" opacity="0.55" stroke-linecap="round"/>
        <polygon points="0,-16 3,-6 13,-3 3,0 0,10 -3,0 -13,-3 -3,-6"/>
        <polygon points="-24,6 -22,12 -16,14 -22,16 -24,22 -26,16 -32,14 -26,12" opacity="0.9"/>
        <polygon points="28,-22 30,-17 35,-15 30,-13 28,-8 26,-13 21,-15 26,-17" opacity="0.9"/>
        <circle cx="-12" cy="18" r="2.2" fill="#fff8d6" stroke="none"/>
        <circle cx="18" cy="-4" r="2.5" fill="#fff8d6" stroke="none"/>
      </g>`,

      clock: (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">
        <circle r="24" fill="#d9a43d" stroke="#4a3222" stroke-width="1.8"/>
        <circle r="19" fill="#fdf6e2" stroke="#8a621c" stroke-width="1.2"/>
        <line x1="0" y1="0" x2="0" y2="-13" stroke="#4a3222" stroke-width="2.6" stroke-linecap="round"/>
        <line x1="0" y1="0" x2="0" y2="-9" stroke="#b84a39" stroke-width="3" stroke-linecap="round"/>
        <circle r="2.5" fill="#4a3222"/>
      </g>`,

      fountain: (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})" stroke="#4a3222" stroke-width="1.2">
        <ellipse cx="0" cy="24" rx="46" ry="12" fill="#b8b09c"/>
        <ellipse cx="0" cy="22" rx="38" ry="8" fill="#6fb5c9"/>
        <rect x="-8" y="-12" width="16" height="34" fill="#c7bfb0"/>
        <ellipse cx="0" cy="-12" rx="22" ry="7" fill="#d6cfbf"/>
        <path d="M0 -24 Q-14 -20 -16 -6 M0 -24 Q14 -20 16 -6" fill="none" stroke="#c2f0fa" stroke-width="3" stroke-linecap="round"/>
      </g>`,

      cake: (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})" stroke="#4a3222" stroke-width="1.2">
        <ellipse cx="0" cy="22" rx="34" ry="8" fill="#f7ebd0"/>
        <rect x="-26" y="-2" width="52" height="24" rx="4" fill="#f2d6b3"/>
        <path d="M-26 2 Q-18 10 -10 2 Q0 12 10 2 Q18 10 26 2 L26 -4 L-26 -4 Z" fill="#f7a8b8"/>
        <rect x="-18" y="-22" width="36" height="19" rx="4" fill="#fff2df"/>
        <circle cx="-8" cy="-25" r="4" fill="#d94e4e"/><circle cx="0" cy="-27" r="4.5" fill="#d94e4e"/><circle cx="8" cy="-25" r="4" fill="#d94e4e"/>
      </g>`
    },
    pics: {
      broom: '🧹',
      letter: '✉️',
      palace: '🏰',
      fairy: '🧚',
      wand: '🪄',
      pumpkin: '🎃',
      carriage: '🛞',
      gown: '👗',
      slipper: '👠',
      prince: '🤴',
      midnight: '🕛',
      dance: '💃'
    },
    tags: ['10 pages', 'Easy / Challenge'],
    cover: A => A.scene(
      A.warmGarden(0),
      A.cindy(112, 182, 1.12, 1, 'work'),
      A.fairy(282, 178, 1.14, -1),
      A.pumpkin(196, 206, 1.16),
      A.sparkles(200, 152, 1.25)
    ),
    cast: {
      c: { en: 'Cinderella', zh: '灰姑娘', color: 'light-dark(#1d5e66,#7ed4de)' },
      f: { en: 'Fairy Godmother', zh: '仙女教母', color: 'light-dark(#9e4f28,#ffbc85)' },
      p: { en: 'Prince', zh: '王子', color: 'light-dark(#8a6212,#ffd978)' },
      s: { en: 'Stepsisters', zh: '繼姊們', color: 'light-dark(#7d3d54,#f2a6be)' },
      m: { en: 'Messenger', zh: '信使', color: 'light-dark(#4e6334,#b8d68d)' }
    },
    pages: [
      {
        art: A => A.scene(
          A.warmKitchen(),
          A.cindy(168, 188, 1.15, 1, 'work'),
          A.broom(206, 190, 1.05, 14),
          A.sparkles(135, 155, 0.7),
          A.bubble(200, 62, 'Sweep!')
        ),
        e: [['n', 'Cinderella lives with her stepsisters. She cleans with a broom.'], ['c', 'Sweep, sweep! All clean!']],
        c: [['n', 'Kind Cinderella lived with her fussy stepsisters and swept the dusty kitchen floor with a broom.'], ['c', 'Sweep, sweep! Every corner shines bright!']],
        z: "善良的灰姑娘和愛挑剔的繼姊們住在一起，她拿著掃帚，清掃滿是灰塵的廚房地板。「掃呀掃，掃呀掃！每個角落都亮晶晶！」", ze: "灰姑娘和繼姊們住在一起。她用掃帚打掃。「掃呀掃，掃呀掃！都乾淨了！」"
      },
      {
        art: A => A.scene(
          A.warmGarden(0),
          A.messenger(116, 188, 1.1, 1),
          A.letter(182, 160, 1.15),
          A.sparkles(182, 134, 0.8),
          A.cindy(272, 188, 1.08, -1, 'work'),
          A.bubble(165, 58, 'Royal mail!')
        ),
        e: [['m', 'Knock, knock! A royal letter!'], ['n', 'The prince invites everyone to the palace ball.']],
        c: [['m', 'Knock, knock! Special royal delivery!'], ['n', 'One sunny morning, a messenger brought a golden letter inviting everyone to the palace ball.']],
        z: "「叩、叩！皇家專送！」一個晴朗的早晨，信使送來一封金色的信，邀請大家參加皇宮舞會。", ze: "「叩、叩！皇家來信！」王子邀請大家參加皇宮舞會。"
      },
      {
        art: A => A.scene(
          A.warmGarden(0),
          A.stepsister(108, 186, 1.08, 1, 0, 0),
          A.stepsister(184, 188, 1.04, 1, 1, 0),
          A.cindy(300, 190, 1.06, -1, 'work'),
          A.bubble(175, 58, 'Bye-bye!')
        ),
        e: [['s', 'Look at our fancy dresses!'], ['n', 'They leave. Cinderella stays behind in her apron.']],
        c: [['s', 'We look so fancy tonight!'], ['n', 'Her two silly stepsisters wore bright silk dresses and hurried out, leaving Cinderella behind in her apron.']],
        z: "「我們今晚看起來真華麗！」兩位傻氣的繼姊穿著亮麗的絲綢禮服，急急忙忙出門，留下穿著圍裙的灰姑娘。", ze: "「看看我們漂亮的禮服！」她們出門了。灰姑娘穿著圍裙留在家裡。"
      },
      {
        art: A => A.scene(
          A.warmGarden(1),
          A.fountain(200, 186, 0.95),
          A.cindy(112, 188, 1.08, 1, 'work'),
          A.fairy(282, 182, 1.12, -1),
          A.sparkles(242, 134, 1.1),
          A.bubble(205, 55, 'Sparkle!')
        ),
        e: [['n', 'Cinderella sighs in the garden. Sparkle! A kind fairy appears.'], ['f', 'Hello, dear child!']],
        c: [['n', 'Cinderella sat quietly beside the garden fountain until golden sparkles swirled and a cheerful fairy appeared.'], ['f', 'Do not be sad, dear child!']],
        z: "灰姑娘靜靜坐在花園的噴水池旁，忽然金色星光旋轉起來，一位開朗的仙女出現了。「別難過，親愛的孩子！」", ze: "灰姑娘在花園裡嘆氣。閃閃亮！一位好心的仙女出現了。「你好，親愛的孩子！」"
      },
      {
        art: A => A.scene(
          A.warmGarden(1),
          A.carriage(132, 184, 1.12),
          A.fairy(294, 182, 1.14, -1),
          A.sparkles(205, 132, 1.25),
          A.pumpkin(232, 224, 0.45),
          A.bubble(195, 52, 'Ping!')
        ),
        e: [['f', 'Ping!'], ['n', 'The fairy waves her wand. One big pumpkin becomes a golden carriage!']],
        c: [['f', 'Ping! Watch this magic!'], ['n', 'With a wave of her wand, the fairy turned a round orange pumpkin into a gleaming carriage.']],
        z: "「叮！看我的魔法！」仙女揮揮魔杖，把圓圓的橘色南瓜變成一輛閃閃發光的馬車。", ze: "「叮！」仙女揮揮魔杖。一顆大南瓜變成了金色馬車！"
      },
      {
        art: A => A.scene(
          A.warmGarden(1),
          A.cindy(136, 184, 1.15, 1, 'gown'),
          A.fairy(262, 182, 1.1, -1),
          A.sparkles(166, 152, 1.2),
          A.clock(332, 108, 0.85),
          A.slipper(202, 218, 0.85, 1),
          A.bubble(215, 52, 'By 12!')
        ),
        e: [['n', 'Swish! A blue gown and glass slippers!'], ['f', 'Come home before midnight!']],
        c: [['n', 'Swish! Next came a shimmering blue gown and shiny glass slippers.'], ['f', 'Remember, dear, hurry home before the clock strikes midnight!']],
        z: "咻！接著出現了一件閃亮的藍色禮服，和一雙晶瑩的玻璃鞋。「親愛的，記得喔，要在午夜鐘響以前趕快回家！」", ze: "咻！藍色的禮服和玻璃鞋！「午夜以前要回家喔！」"
      },
      {
        art: A => A.scene(
          A.warmBallroom(),
          A.cindy(160, 188, 1.15, 1, 'gown'),
          A.prince(236, 188, 1.15, -1, 0),
          A.sparkles(198, 128, 1.1),
          A.bubble(145, 52, 'So fun!')
        ),
        e: [['n', 'At the palace ball, Cinderella dances with the prince. Everyone smiles and claps.']],
        c: [['n', 'At the grand palace ball, Cinderella danced gracefully with the young prince while cheerful guests smiled and clapped.']],
        z: "在盛大的皇宮舞會上，灰姑娘和年輕的王子優雅地共舞，開心的賓客們微笑拍手。", ze: "在皇宮舞會上，灰姑娘和王子跳舞。大家都微笑拍手。"
      },
      {
        art: A => A.scene(
          A.midnightStairs(),
          A.clock(77, 94, 0.92),
          A.cindy(252, 174, 1.05, 1, 'gown'),
          A.slipper(184, 212, 1.0, 1),
          A.sparkles(212, 188, 0.8),
          A.bubble(190, 50, 'Dong, dong!')
        ),
        e: [['n', 'Dong, dong! Midnight! Cinderella runs home and drops one glass slipper.'], ['c', 'Goodbye!']],
        c: [['n', 'Dong, dong! The tall palace clock struck midnight. Cinderella hurried down the wide steps and dropped one glass slipper.'], ['c', 'Thank you! Goodbye!']],
        z: "噹、噹！皇宮高高的大鐘敲響了午夜。灰姑娘急忙跑下寬寬的階梯，掉了一隻玻璃鞋。「謝謝你！再見！」", ze: "噹、噹！午夜到了！灰姑娘跑回家，掉了一隻玻璃鞋。「再見！」"
      },
      {
        art: A => A.scene(
          A.warmKitchen(),
          A.prince(104, 188, 1.12, 1, 1),
          A.stepsister(222, 190, 1.06, -1, 0, 1),
          A.stepsister(304, 188, 1.04, -1, 1, 1),
          A.slipper(166, 216, 0.85, 1),
          A.bubble(225, 54, 'Oops!')
        ),
        e: [['n', 'Next day, the prince brings the slipper.'], ['s', 'Oops! It is too tight!']],
        c: [['n', 'The next morning, the prince brought the glass slipper to their house.'], ['s', 'Oops! Wait, my toes feel way too tight!']],
        z: "隔天早上，王子帶著玻璃鞋來到她們家。「哎呀！等一下，我的腳趾頭好擠、好緊啊！」", ze: "第二天，王子帶著玻璃鞋來了。「哎呀！太緊了！」"
      },
      {
        art: A => A.scene(
          A.warmBallroom(),
          A.cindy(124, 188, 1.1, 1, 'gown'),
          A.prince(202, 188, 1.1, -1, 0),
          A.cake(298, 198, 1.05),
          A.sparkles(162, 132, 1.15),
          A.bubble(150, 48, 'It fits!')
        ),
        e: [['n', 'Cinderella tries the glass slipper. It fits! They dance and share sweet cake!']],
        c: [['n', 'Cinderella gently tried on the glass slipper. It fit perfectly!'], ['p', 'Hooray! Let us dance and share sweet cake at the palace!']],
        z: "灰姑娘輕輕試穿玻璃鞋，剛剛好合腳！「太棒了！我們回皇宮一起跳舞、分享甜甜的蛋糕吧！」", ze: "灰姑娘試穿玻璃鞋。剛剛好！他們一起跳舞，分享甜甜的蛋糕！"
      }
    ],
    dict: {
      a: { ipa: '/ə/', en: 'one single thing', zh: '一個' },
      all: { ipa: '/ɔːl/', en: 'every single part', zh: '全部、都' },
      and: { ipa: '/ænd/', en: 'used to join words or ideas', zh: '和、而且' },
      appears: { ipa: '/əˈpɪrz/', en: 'comes into view', zh: '出現' },
      appeared: { ipa: '/əˈpɪrd/', en: 'came into view', zh: '出現了' },
      apron: { ipa: '/ˈeɪ.prən/', en: 'cloth worn to keep clothes clean', zh: '圍裙' },
      at: { ipa: '/æt/', en: 'in a place or time', zh: '在' },
      ball: { ipa: '/bɔːl/', en: 'a big fancy dance party', zh: '舞會' },
      be: { ipa: '/biː/', en: 'to feel or exist', zh: '是、感到' },
      becomes: { ipa: '/bɪˈkʌmz/', en: 'turns into something new', zh: '變成' },
      before: { ipa: '/bɪˈfɔːr/', en: 'earlier than a time', zh: '在……之前' },
      behind: { ipa: '/bɪˈhaɪnd/', en: 'staying back in a place', zh: '留在後面' },
      beside: { ipa: '/bɪˈsaɪd/', en: 'next to someone or something', zh: '在……旁邊' },
      big: { ipa: '/bɪɡ/', en: 'large in size', zh: '大的' },
      blue: { ipa: '/bluː/', en: 'the color of a clear sky', zh: '藍色的' },
      bright: { ipa: '/braɪt/', en: 'full of light or cheerful color', zh: '明亮的' },
      brings: { ipa: '/brɪŋz/', en: 'carries something to a place', zh: '帶來' },
      broom: { ipa: '/bruːm/', en: 'a brush with a long handle for sweeping', zh: '掃帚', k: 1 },
      brought: { ipa: '/brɔːt/', en: 'carried something here (past of bring)', zh: '帶來了' },
      cake: { ipa: '/keɪk/', en: 'a sweet baked party treat', zh: '蛋糕' },
      came: { ipa: '/keɪm/', en: 'arrived (past of come)', zh: '來了、出現' },
      carriage: { ipa: '/ˈkær.ɪdʒ/', en: 'a fancy wheeled ride pulled by horses', zh: '馬車', k: 1 },
      cheerful: { ipa: '/ˈtʃɪr.fəl/', en: 'happy and full of smiles', zh: '開朗的' },
      child: { ipa: '/tʃaɪld/', en: 'a young boy or girl', zh: '孩子' },
      cinderella: { ipa: '/ˌsɪn.dəˈrel.ə/', en: 'the kind young girl in our story', zh: '灰姑娘' },
      clapped: { ipa: '/klæpt/', en: 'hit hands together to cheer', zh: '拍手鼓掌了' },
      claps: { ipa: '/klæps/', en: 'hits hands together happily', zh: '拍手鼓掌' },
      clean: { ipa: '/kliːn/', en: 'neat with no dust or dirt', zh: '乾淨的' },
      cleans: { ipa: '/kliːnz/', en: 'makes a place neat and tidy', zh: '打掃' },
      clock: { ipa: '/klɑːk/', en: 'a machine that tells the time', zh: '時鐘' },
      come: { ipa: '/kʌm/', en: 'move toward a place', zh: '回來、來到' },
      corner: { ipa: '/ˈkɔːr.nər/', en: 'where two walls meet', zh: '角落' },
      dance: { ipa: '/dæns/', en: 'move happily to music', zh: '跳舞', k: 1 },
      danced: { ipa: '/dænst/', en: 'moved happily to music (past)', zh: '跳了舞' },
      dances: { ipa: '/ˈdæn.sɪz/', en: 'moves happily to music', zh: '跳舞' },
      day: { ipa: '/deɪ/', en: 'the time when the sun is up', zh: '天、日子' },
      dear: { ipa: '/dɪr/', en: 'loved and sweet', zh: '親愛的' },
      delivery: { ipa: '/dɪˈlɪv.ər.i/', en: 'bringing a letter or box to you', zh: '遞送' },
      do: { ipa: '/duː/', en: 'helper word used in commands', zh: '助動詞' },
      dong: { ipa: '/dɔːŋ/', en: 'the deep sound of a big bell', zh: '噹（鐘聲）' },
      down: { ipa: '/daʊn/', en: 'from high to low', zh: '往下' },
      dresses: { ipa: '/ˈdres.ɪz/', en: 'pretty one-piece outfits', zh: '洋裝、禮服' },
      dropped: { ipa: '/drɑːpt/', en: 'let something fall by mistake', zh: '掉落了' },
      drops: { ipa: '/drɑːps/', en: 'lets something fall by mistake', zh: '掉落' },
      dusty: { ipa: '/ˈdʌs.ti/', en: 'covered in soft gray dirt', zh: '積灰塵的' },
      every: { ipa: '/ˈev.ri/', en: 'each single one', zh: '每一個' },
      everyone: { ipa: '/ˈev.ri.wʌn/', en: 'all the people', zh: '每一個人' },
      fairy: { ipa: '/ˈfer.i/', en: 'a kind tiny-hearted magic helper', zh: '仙女', k: 1 },
      fancy: { ipa: '/ˈfæn.si/', en: 'very pretty and dressed up', zh: '華麗的' },
      feel: { ipa: '/fiːl/', en: 'sense inside your body or heart', zh: '感覺' },
      fit: { ipa: '/fɪt/', en: 'was just the right size', zh: '合腳、剛剛好' },
      fits: { ipa: '/fɪts/', en: 'is just the right size', zh: '剛剛好合腳' },
      floor: { ipa: '/flɔːr/', en: 'the flat ground inside a room', zh: '地板' },
      fountain: { ipa: '/ˈfaʊn.tən/', en: 'a stone pool with spraying water', zh: '噴水池' },
      fussy: { ipa: '/ˈfʌs.i/', en: 'hard to please and picky', zh: '愛挑剔的' },
      garden: { ipa: '/ˈɡɑːr.dən/', en: 'a grassy yard with flowers and plants', zh: '花園' },
      gently: { ipa: '/ˈdʒent.li/', en: 'in a soft and careful way', zh: '輕輕地' },
      glass: { ipa: '/ɡlæs/', en: 'clear shiny material like a window', zh: '玻璃' },
      gleaming: { ipa: '/ˈɡliː.mɪŋ/', en: 'shining softly with bright light', zh: '閃閃發光的' },
      golden: { ipa: '/ˈɡoʊl.dən/', en: 'warm yellow and shiny like gold', zh: '金色的' },
      goodbye: { ipa: '/ˌɡʊdˈbaɪ/', en: 'what you say when leaving', zh: '再見' },
      gown: { ipa: '/ɡaʊn/', en: 'a long fancy party dress', zh: '禮服', k: 1 },
      gracefully: { ipa: '/ˈɡreɪs.fəl.i/', en: 'moving smoothly like a swan', zh: '優雅地' },
      grand: { ipa: '/ɡrænd/', en: 'very big and wonderful', zh: '盛大的' },
      guests: { ipa: '/ɡests/', en: 'friends invited to a party', zh: '賓客們' },
      hello: { ipa: '/həˈloʊ/', en: 'a friendly word to greet someone', zh: '你好' },
      her: { ipa: '/hɜːr/', en: 'belonging to a girl or woman', zh: '她的' },
      home: { ipa: '/hoʊm/', en: 'the cozy place where you live', zh: '家' },
      hooray: { ipa: '/hʊˈreɪ/', en: 'a happy cheer word', zh: '太棒了' },
      house: { ipa: '/haʊs/', en: 'a building where a family lives', zh: '房子' },
      hurried: { ipa: '/ˈhɜːr.id/', en: 'moved very quickly', zh: '急忙走去' },
      hurry: { ipa: '/ˈhɜːr.i/', en: 'move fast so you are not late', zh: '趕快' },
      in: { ipa: '/ɪn/', en: 'inside a place', zh: '在……裡面' },
      into: { ipa: '/ˈɪn.tuː/', en: 'changing to become something else', zh: '變成、進入' },
      invites: { ipa: '/ɪnˈvaɪts/', en: 'asks someone to come to a party', zh: '邀請' },
      inviting: { ipa: '/ɪnˈvaɪ.tɪŋ/', en: 'asking someone to join', zh: '邀請著' },
      is: { ipa: '/ɪz/', en: 'present form of be', zh: '是' },
      it: { ipa: '/ɪt/', en: 'that thing or object', zh: '它' },
      kind: { ipa: '/kaɪnd/', en: 'warm, caring, and gentle', zh: '善良的' },
      kitchen: { ipa: '/ˈkɪtʃ.ən/', en: 'the room where food is cooked', zh: '廚房' },
      knock: { ipa: '/nɑːk/', en: 'tap on a door to say hello', zh: '敲門（扣扣）' },
      leave: { ipa: '/liːv/', en: 'go away from a place', zh: '離開、出門' },
      leaving: { ipa: '/ˈliː.vɪŋ/', en: 'going away while someone stays', zh: '留下……離開' },
      let: { ipa: '/let/', en: 'used to make a friendly plan together', zh: '讓（我們一起）' },
      letter: { ipa: '/ˈlet.ər/', en: 'a written note sent in an envelope', zh: '信件', k: 1 },
      lived: { ipa: '/lɪvd/', en: 'stayed and made a home (past)', zh: '住過' },
      lives: { ipa: '/lɪvz/', en: 'stays and makes a home', zh: '居住' },
      look: { ipa: '/lʊk/', en: 'see or seem a certain way', zh: '看、看起來' },
      magic: { ipa: '/ˈmædʒ.ɪk/', en: 'wonderful power that makes wishes real', zh: '魔法' },
      messenger: { ipa: '/ˈmes.ən.dʒər/', en: 'a helper who brings letters', zh: '信使' },
      midnight: { ipa: '/ˈmɪd.naɪt/', en: 'twelve o clock at night', zh: '午夜十二點', k: 1 },
      morning: { ipa: '/ˈmɔːr.nɪŋ/', en: 'the early part of the day', zh: '早晨' },
      my: { ipa: '/maɪ/', en: 'belonging to me', zh: '我的' },
      next: { ipa: '/nekst/', en: 'coming right after', zh: '下一個、接著' },
      not: { ipa: '/nɑːt/', en: 'word that means no', zh: '不要、不' },
      of: { ipa: '/ʌv/', en: 'belonging to or part of', zh: '的' },
      on: { ipa: '/ɑːn/', en: 'put over a foot or surface', zh: '穿上、在……上' },
      one: { ipa: '/wʌn/', en: 'the number 1', zh: '一、一個' },
      oops: { ipa: '/ʊps/', en: 'a silly word for a small mistake', zh: '哎呀' },
      orange: { ipa: '/ˈɔːr.ɪndʒ/', en: 'warm color between red and yellow', zh: '橘色的' },
      our: { ipa: '/aʊər/', en: 'belonging to us', zh: '我們的' },
      out: { ipa: '/aʊt/', en: 'away from inside the house', zh: '出去' },
      palace: { ipa: '/ˈpæl.ɪs/', en: 'a grand castle home for a prince', zh: '皇宮', k: 1 },
      perfectly: { ipa: '/ˈpɜːr.fɪkt.li/', en: 'in the very best way', zh: '完美地' },
      ping: { ipa: '/pɪŋ/', en: 'a bright tiny bell sound', zh: '叮（魔法聲）' },
      prince: { ipa: '/prɪns/', en: 'a kind young royal son', zh: '王子', k: 1 },
      pumpkin: { ipa: '/ˈpʌmp.kɪn/', en: 'a big round orange garden squash', zh: '南瓜', k: 1 },
      quietly: { ipa: '/ˈkwaɪ.ət.li/', en: 'with soft gentle sounds', zh: '安靜地' },
      remember: { ipa: '/rɪˈmem.bər/', en: 'keep something in your mind', zh: '記得' },
      round: { ipa: '/raʊnd/', en: 'shaped like a ball or circle', zh: '圓圓的' },
      royal: { ipa: '/ˈrɔɪ.əl/', en: 'from the king, queen, or prince', zh: '皇家的' },
      runs: { ipa: '/rʌnz/', en: 'moves very fast on feet', zh: '跑' },
      sad: { ipa: '/sæd/', en: 'feeling unhappy', zh: '難過的' },
      sat: { ipa: '/sæt/', en: 'rested on a bench or chair (past)', zh: '坐著' },
      share: { ipa: '/ʃer/', en: 'give part of a treat to friends', zh: '分享' },
      she: { ipa: '/ʃiː/', en: 'that girl or woman', zh: '她' },
      shimmering: { ipa: '/ˈʃɪm.ər.ɪŋ/', en: 'sparkling softly in the light', zh: '閃閃發亮的' },
      shines: { ipa: '/ʃaɪnz/', en: 'looks very clean and bright', zh: '閃耀、發亮' },
      shiny: { ipa: '/ˈʃaɪ.ni/', en: 'bright and reflecting light', zh: '閃亮的' },
      sighs: { ipa: '/saɪz/', en: 'lets out a long soft breath', zh: '嘆氣' },
      silk: { ipa: '/sɪlk/', en: 'soft smooth fancy cloth', zh: '絲綢' },
      silly: { ipa: '/ˈsɪl.i/', en: 'funny and a little goofy', zh: '迷糊可愛的' },
      slipper: { ipa: '/ˈslɪp.ər/', en: 'a light pretty shoe that slips on', zh: '玻璃鞋', k: 1 },
      slippers: { ipa: '/ˈslɪp.ərz/', en: 'a matching pair of light pretty shoes', zh: '玻璃鞋（一雙）' },
      smiles: { ipa: '/smaɪlz/', en: 'looks happy with curved lips', zh: '微笑' },
      smiled: { ipa: '/smaɪld/', en: 'looked happy (past of smile)', zh: '微笑了' },
      so: { ipa: '/soʊ/', en: 'very, very', zh: '如此、這麼' },
      sparkle: { ipa: '/ˈspɑːr.kəl/', en: 'a tiny flash of twinkling light', zh: '閃閃亮' },
      sparkles: { ipa: '/ˈspɑːr.kəlz/', en: 'many tiny dots of bright light', zh: '星光閃閃' },
      special: { ipa: '/ˈspeʃ.əl/', en: 'extra nice and important', zh: '特別的' },
      stays: { ipa: '/steɪz/', en: 'does not leave yet', zh: '留在家' },
      steps: { ipa: '/steps/', en: 'stairs leading up or down', zh: '階梯' },
      stepsisters: { ipa: '/ˈstep.sɪs.tərz/', en: 'sisters from a blended family', zh: '繼姊們' },
      strikes: { ipa: '/straɪks/', en: 'rings out the hour on a clock', zh: '敲響（鐘點）' },
      struck: { ipa: '/strʌk/', en: 'rang out the hour (past of strike)', zh: '敲響了' },
      sunny: { ipa: '/ˈsʌn.i/', en: 'bright with warm sunshine', zh: '晴朗的' },
      sweep: { ipa: '/swiːp/', en: 'clean a floor with a broom', zh: '掃地' },
      swept: { ipa: '/swept/', en: 'cleaned with a broom (past)', zh: '掃乾淨了' },
      sweet: { ipa: '/swiːt/', en: 'tasting sugary like candy or cake', zh: '甜甜的' },
      swirled: { ipa: '/swɜːrld/', en: 'spun around in pretty circles', zh: '旋轉起來' },
      swish: { ipa: '/swɪʃ/', en: 'a soft rushing magic sound', zh: '咻（魔法變身聲）' },
      tall: { ipa: '/tɔːl/', en: 'very high up', zh: '高高的' },
      thank: { ipa: '/θæŋk/', en: 'say you feel grateful', zh: '謝謝' },
      the: { ipa: '/ðə/', en: 'points to a specific thing', zh: '這、那' },
      their: { ipa: '/ðer/', en: 'belonging to them', zh: '她們的' },
      they: { ipa: '/ðeɪ/', en: 'more than one person', zh: '他們、她們' },
      this: { ipa: '/ðɪs/', en: 'the thing right here', zh: '這個' },
      tight: { ipa: '/taɪt/', en: 'too small and squeezes your toes', zh: '太緊的' },
      to: { ipa: '/tuː/', en: 'toward a place or time', zh: '去、到' },
      toes: { ipa: '/toʊz/', en: 'the little fingers on your feet', zh: '腳趾頭' },
      tonight: { ipa: '/təˈnaɪt/', en: 'this coming evening', zh: '今晚' },
      too: { ipa: '/tuː/', en: 'more than needed', zh: '太……' },
      tried: { ipa: '/traɪd/', en: 'tested to see if it fit (past)', zh: '試穿了' },
      tries: { ipa: '/traɪz/', en: 'tests to see if something fits', zh: '試穿' },
      turned: { ipa: '/tɜːrnd/', en: 'changed into something new', zh: '變成了' },
      two: { ipa: '/tuː/', en: 'the number 2', zh: '兩個' },
      until: { ipa: '/ənˈtɪl/', en: 'up to the moment when', zh: '直到' },
      us: { ipa: '/ʌs/', en: 'you and me together', zh: '我們' },
      wait: { ipa: '/weɪt/', en: 'stop for a quick moment', zh: '等一下' },
      wand: { ipa: '/wɑːnd/', en: 'a slim magic stick with a star', zh: '魔杖', k: 1 },
      watch: { ipa: '/wɑːtʃ/', en: 'look closely at something fun', zh: '看仔細' },
      wave: { ipa: '/weɪv/', en: 'a gentle swing through the air', zh: '揮動' },
      waves: { ipa: '/weɪvz/', en: 'swings gently through the air', zh: '揮動著' },
      way: { ipa: '/weɪ/', en: 'very much', zh: '實在、超級' },
      we: { ipa: '/wiː/', en: 'you and I together', zh: '我們' },
      while: { ipa: '/waɪl/', en: 'at the same time as', zh: '當……的時候' },
      wide: { ipa: '/waɪd/', en: 'broad from side to side', zh: '寬寬的' },
      with: { ipa: '/wɪð/', en: 'together using or beside', zh: '和、用' },
      wore: { ipa: '/wɔːr/', en: 'put on clothes (past of wear)', zh: '穿著' },
      you: { ipa: '/juː/', en: 'the person listening', zh: '你' },
      young: { ipa: '/jʌŋ/', en: 'not old yet', zh: '年輕的' }
    },
    quiz: [
      ['What did the fairy turn into a carriage?', '仙女教母把什麼變成了金色馬車？', [['A broom', '掃帚'], ['A pumpkin', '南瓜'], ['A cake', '蛋糕']], 1],
      ['When did Cinderella have to come home?', '灰姑娘必須在什麼時候前回家？', [['Midnight', '午夜十二點'], ['Morning', '早上'], ['Noon', '中午']], 0],
      ['What did Cinderella drop on the palace steps?', '灰姑娘在皇宮階梯上掉了什麼？', [['Her royal letter', '皇家信件'], ['Her wand', '魔杖'], ['One glass slipper', '一隻玻璃鞋']], 2],
      ['Why could the stepsisters not wear the slipper?', '為什麼兩位繼姊穿不下玻璃鞋？', [['It was too wet', '太濕了'], ['It was too tight', '太緊了'], ['It was too tall', '太高了']], 1],
      ['How did everyone celebrate at the end?', '故事最後大家怎麼一起慶祝？', [['Dancing and sharing cake', '跳舞並分享蛋糕'], ['Sweeping the floor', '掃地板'], ['Going to sleep', '去睡覺']], 0]
    ],
    plan: [
      ['Day 1', '大人唸、孩子聽。打開中文輔助，搭配溫暖的水粉風插圖邊唸邊指字，特別圈出 broom、pumpkin、carriage 等 12 個重點字。'],
      ['Day 2', '挑戰「Easy」短句：請孩子跟著擬聲詞（Sweep, sweep! / Knock, knock! / Ping! / Swish! / Dong, dong! / Oops!）一起大聲喊出來並做動作。'],
      ['Day 3', '不開中文試讀一次，每頁停下來請孩子點擊不熟的單字卡看發音與圖示，重點複習 slipper、midnight、palace 的念法。'],
      ['Day 4', '角色扮演時間！一人扮仙女教母揮筷子當魔杖喊「Ping!」，一人扮繼姊誇張喊「Oops! Too tight!」，最後王子與灰姑娘一起跳一小段舞。'],
      ['Day 5', '切換到「Challenge」版練習過去式敘事（lived / swept / brought / turned / danced / dropped），最後一起做完 5 題小測驗並擊掌慶祝！']
    ]
  });
})();
