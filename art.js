/* 共用繪圖庫：所有書的插圖都由這些函式產生（扁平 SVG，原創造型）。
   新角色：在這裡加一個函式，並加到最下面的 return。 */
window.ART = (function () {
const T='#f28c1b',K='#1d1d1d',F='#d9531e',W='#fff6e8';
const tiger=(x,y,s=1,f=1,scared=0)=>`<g transform="translate(${x} ${y}) scale(${s*f} ${s})">
<path d="M-52 -5 q-34 -6 -40 -40" stroke="${T}" stroke-width="9" fill="none" stroke-linecap="round"/>
<path d="M-86 -38 l8 -6" stroke="${K}" stroke-width="9" stroke-linecap="round"/>
${[-36,-16,16,36].map(l=>`<rect x="${l-7}" y="8" width="14" height="38" rx="6" fill="${T}"/>`).join('')}
<ellipse cx="0" cy="0" rx="56" ry="30" fill="${T}"/>
<ellipse cx="6" cy="14" rx="36" ry="12" fill="${W}"/>
<path d="M-34 -27 l7 20 M-14 -30 l5 22 M6 -30 l3 20 M-46 -16 l9 14 M26 -26 l2 16" stroke="${K}" stroke-width="5" stroke-linecap="round"/>
<circle cx="40" cy="-48" r="10" fill="${T}"/><circle cx="74" cy="-48" r="10" fill="${T}"/>
<circle cx="40" cy="-48" r="4" fill="${K}"/><circle cx="74" cy="-48" r="4" fill="${K}"/>
<circle cx="57" cy="-24" r="30" fill="${T}"/>
<path d="M46 -50 l3 9 M57 -53 v10 M68 -50 l-3 9" stroke="${K}" stroke-width="4" stroke-linecap="round"/>
<ellipse cx="63" cy="-12" rx="17" ry="12" fill="${W}"/>
${scared?`<circle cx="49" cy="-28" r="6" fill="#fff"/><circle cx="68" cy="-28" r="6" fill="#fff"/><circle cx="49" cy="-28" r="3" fill="${K}"/><circle cx="68" cy="-28" r="3" fill="${K}"/><path d="M88 -40 q6 10 0 14 q-6 -4 0 -14z" fill="#7cc7ff"/>`:`<circle cx="49" cy="-28" r="4" fill="${K}"/><circle cx="68" cy="-28" r="4" fill="${K}"/>`}
<path d="M58 -17 l7 0 l-3.5 5z" fill="${K}"/>
<path d="M54 -6 q8 6 16 0" stroke="${K}" stroke-width="2.5" fill="none" stroke-linecap="round"/>
</g>`;
const fox=(x,y,s=1,f=1,happy=0)=>`<g transform="translate(${x} ${y}) scale(${s*f} ${s})">
<g transform="rotate(-28 -30 -4)"><ellipse cx="-48" cy="-4" rx="28" ry="12" fill="${F}"/><ellipse cx="-70" cy="-4" rx="9" ry="8" fill="#fff"/></g>
${[-16,14].map(l=>`<rect x="${l-4}" y="6" width="8" height="30" rx="4" fill="#7a2e10"/>`).join('')}
<ellipse cx="0" cy="0" rx="30" ry="17" fill="${F}"/>
<ellipse cx="16" cy="6" rx="14" ry="9" fill="#fff"/>
<path d="M18 -40 l6 -22 l10 18z M38 -40 l12 -20 l2 22z" fill="${F}"/>
<path d="M22 -44 l3 -11 l5 9z M41 -43 l7 -10 l1 11z" fill="#4a1c0a"/>
<circle cx="32" cy="-24" r="17" fill="${F}"/>
<path d="M36 -30 L66 -18 L36 -10z" fill="${F}"/>
<path d="M30 -16 L64 -17 L38 -8z" fill="#fff"/>
<circle cx="66" cy="-18" r="3.5" fill="${K}"/>
${happy?`<path d="M30 -28 q4 -5 8 0" stroke="${K}" stroke-width="2.5" fill="none" stroke-linecap="round"/>`:`<circle cx="35" cy="-27" r="3" fill="${K}"/>`}
</g>`;
const rabbit=(x,y,f=1)=>`<g transform="translate(${x} ${y}) scale(${f} 1)"><ellipse cx="0" cy="0" rx="18" ry="13" fill="#e9e4da"/><circle cx="16" cy="-12" r="10" fill="#e9e4da"/><ellipse cx="13" cy="-34" rx="4" ry="14" fill="#e9e4da"/><ellipse cx="21" cy="-33" rx="4" ry="13" fill="#e9e4da"/><circle cx="20" cy="-14" r="2" fill="${K}"/><circle cx="-18" cy="-2" r="5" fill="#fff"/></g>`;
const deer=(x,y,f=1)=>`<g transform="translate(${x} ${y}) scale(${f} 1)">${[-16,14].map(l=>`<rect x="${l-3}" y="6" width="6" height="30" fill="#8a5a2b"/>`).join('')}<ellipse cx="0" cy="0" rx="26" ry="13" fill="#b07a40"/><path d="M18 -4 l10 -24" stroke="#b07a40" stroke-width="10" stroke-linecap="round"/><ellipse cx="34" cy="-30" rx="12" ry="8" fill="#b07a40"/><path d="M28 -36 l-4 -16 m4 8 l-8 -4 M34 -37 l4 -15 m-2 7 l7 -4" stroke="#5a3a18" stroke-width="3" stroke-linecap="round"/><circle cx="38" cy="-32" r="2" fill="${K}"/></g>`;
const monkey=(x,y,f=1)=>`<g transform="translate(${x} ${y}) scale(${f} 1)"><path d="M-14 6 q-24 4 -18 -20 q4 -10 10 -4" stroke="#6b4423" stroke-width="5" fill="none" stroke-linecap="round"/><ellipse cx="0" cy="0" rx="15" ry="18" fill="#6b4423"/><circle cx="2" cy="-26" r="13" fill="#6b4423"/><ellipse cx="5" cy="-23" rx="9" ry="7" fill="#e2c29a"/><circle cx="1" cy="-26" r="2" fill="${K}"/><circle cx="9" cy="-26" r="2" fill="${K}"/><path d="M12 -6 l16 -18" stroke="#6b4423" stroke-width="6" stroke-linecap="round"/></g>`;
const tree=(x,h=1)=>`<g transform="translate(${x} 200)"><rect x="-9" y="${-70*h}" width="18" height="${70*h}" fill="#6e4a2b"/><circle cx="0" cy="${-90*h}" r="${34*h}" fill="#2f7a4a"/><circle cx="-22" cy="${-70*h}" r="${22*h}" fill="#276a3f"/><circle cx="22" cy="${-72*h}" r="${24*h}" fill="#3a8a55"/></g>`;
const bubble=(x,y,t)=>{const w=t.length*10+28;return `<g transform="translate(${x} ${y})"><path d="M12 0 h${w-12} a12 12 0 0 1 12 12 v14 a12 12 0 0 1 -12 12 h-${w-26} l-12 12 l2 -12 h-4 a12 12 0 0 1 -12 -12 v-14 a12 12 0 0 1 12 -12z" fill="#fff" stroke="${K}" stroke-width="2"/><text x="${w/2}" y="25" text-anchor="middle" font-family="Andika,sans-serif" font-size="18" font-weight="700" fill="${K}">${t}</text></g>`};
const speed=(x,y,f=1)=>`<path d="M${x} ${y} h${24*f} M${x+6*f} ${y+12} h${30*f} M${x} ${y+24} h${22*f}" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".8"/>`;
const scene=(...g)=>`<svg viewBox="0 0 400 260" role="img" aria-hidden="true"><rect width="400" height="260" fill="#f6e3a8"/><circle cx="345" cy="45" r="24" fill="#ffd25a"/><path d="M0 150 q100 -30 200 0 t200 0 v110 h-400z" fill="#9fcf8a"/><rect y="200" width="400" height="60" fill="#5d9d58"/>${g.join('')}</svg>`;

/* ---- 三隻小豬 ---- */
const PK='#ffb3c6',PD='#f497b6',HF='#5c4742';
/* 小豬：c=背心顏色；m=0 開心、1 害怕、2 跳舞（張嘴笑） */
const pig=(x,y,s=1,f=1,c='#4ea8de',m=0)=>`<g transform="translate(${x} ${y}) scale(${s*f} ${s})">
<path d="M-31 -4 q-12 -6 -7 -13 q7 -4 4 5" stroke="${PD}" stroke-width="3" fill="none" stroke-linecap="round"/>
${[-20,-9,7,18].map(l=>`<rect x="${l-4}" y="8" width="9" height="22" rx="4" fill="${PK}"/><rect x="${l-4}" y="26" width="9" height="5" rx="2" fill="${HF}"/>`).join('')}
<ellipse cx="0" cy="0" rx="33" ry="22" fill="${PK}"/>
<path d="M-8 -21 Q2 -23 12 -21 L13 20 Q2 23 -9 20Z" fill="${c}"/>
<circle cx="-2" cy="-6" r="2.2" fill="#ffd166"/><circle cx="-2" cy="6" r="2.2" fill="#ffd166"/>
<path d="M18 -30 l-2 -14 l12 8z M34 -32 l4 -13 l6 12z" fill="${PD}"/>
<circle cx="31" cy="-15" r="17" fill="${PK}"/>
<ellipse cx="47" cy="-11" rx="7" ry="6" fill="${PD}"/>
<circle cx="45.5" cy="-11" r="1.4" fill="#8c3b56"/><circle cx="49" cy="-11" r="1.4" fill="#8c3b56"/>
${m===1?`<circle cx="34" cy="-20" r="5" fill="#fff"/><circle cx="35" cy="-20" r="2.5" fill="${K}"/><path d="M14 -30 q5 8 0 11 q-5 -3 0 -11z" fill="#7cc7ff"/><ellipse cx="38" cy="-3" rx="3" ry="3.5" fill="#8c3b56"/>`
:m===2?`<path d="M30 -20 q4 -5 8 0" stroke="${K}" stroke-width="2.2" fill="none" stroke-linecap="round"/><path d="M33 -4 q5 6 10 0z" fill="#8c3b56"/>`
:`<circle cx="35" cy="-20" r="2.6" fill="${K}"/><path d="M34 -4 q4 4 8 0" stroke="#8c3b56" stroke-width="2" fill="none" stroke-linecap="round"/>`}
</g>`;
/* 大野狼：m=0 得意、1 吹氣、2 燙到 */
const WG='#7b8794',WD='#5c6773',WL='#c9d1d9';
const wolf=(x,y,s=1,f=1,m=0)=>`<g transform="translate(${x} ${y}) scale(${s*f} ${s})">
<g transform="rotate(-25 -44 -4)"><ellipse cx="-62" cy="-4" rx="24" ry="10" fill="${WG}"/><ellipse cx="-80" cy="-4" rx="8" ry="7" fill="${WL}"/></g>
${[-32,-18,18,31].map((l,i)=>`<rect x="${l-5}" y="8" width="10" height="34" rx="5" fill="${i%2?WG:WD}"/>`).join('')}
<ellipse cx="0" cy="0" rx="46" ry="24" fill="${WG}"/>
<ellipse cx="6" cy="12" rx="30" ry="10" fill="${WL}"/>
<path d="M34 -38 l4 -22 l12 16z M50 -40 l10 -20 l4 22z" fill="${WD}"/>
<circle cx="48" cy="-24" r="20" fill="${WG}"/>
<path d="M54 -34 L84 -24 Q88 -16 80 -13 L54 -12Z" fill="${WG}"/>
<path d="M54 -16 L80 -14 Q70 -6 56 -8Z" fill="${WL}"/>
<circle cx="83" cy="-21" r="4.5" fill="${K}"/>
${m===1?`<circle cx="50" cy="-28" r="3" fill="${K}"/><path d="M42 -34 l12 3" stroke="${K}" stroke-width="2.5" stroke-linecap="round"/><circle cx="62" cy="-14" r="8" fill="${WL}"/><circle cx="86" cy="-12" r="4" fill="${K}"/><path d="M94 -22 q18 -6 36 0 M96 -12 q20 0 40 0 M94 -2 q18 6 36 0" stroke="#7cc7ff" stroke-width="4" fill="none" stroke-linecap="round"/>`
:m===2?`<circle cx="50" cy="-28" r="7" fill="#fff"/><circle cx="51" cy="-28" r="3" fill="${K}"/><path d="M60 -10 q10 10 18 -2z" fill="#e63946"/><path d="M-30 -30 q-4 -10 2 -16 M-16 -32 q-4 -10 2 -16 M-2 -30 q-4 -10 2 -16" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>`
:`<path d="M44 -30 q6 -4 12 0" stroke="${K}" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="50" cy="-27" r="2.5" fill="${K}"/><path d="M62 -10 q8 4 16 -2" stroke="${K}" stroke-width="2.5" fill="none" stroke-linecap="round"/>`}
</g>`;
/* 房子：t='straw'|'stick'|'brick'；down=1 倒塌成一堆 */
const HS={straw:['#e9c46a','#c99700','#d4a838'],stick:['#b07d62','#6f4518','#8d5524'],brick:['#c84b31','#8b2e1b','#540b0e']};
const house=(x,t='straw',s=1,down=0)=>{const [w,l,r]=HS[t];
 if(down){return `<g transform="translate(${x} 200) scale(${s})">${[-50,-30,-10,10,30,50].map((d,i)=>`<path d="M${d-14} ${-4-i%3*5} l28 ${i%2?-10:8}" stroke="${i%2?l:w}" stroke-width="${t==='straw'?5:8}" stroke-linecap="round"/>`).join('')}${[-40,-20,0,20,40].map((d,i)=>`<path d="M${d} -2 l${i%2?16:-14} ${-14-i*2}" stroke="${r}" stroke-width="${t==='straw'?4:7}" stroke-linecap="round"/>`).join('')}</g>`;}
 const lines=t==='straw'?[-40,-26,-12,2,16,30,44].map(d=>`<path d="M${d} -70 V0" stroke="${l}" stroke-width="2"/>`).join('')
  :t==='stick'?[-56,-42,-28,-14].map(d=>`<path d="M-55 ${d} H55" stroke="${l}" stroke-width="3"/>`).join('')
  :[-56,-42,-28,-14].map((d,i)=>`<path d="M-55 ${d} H55" stroke="${l}" stroke-width="2"/>`+[-40,-15,10,35].map(b=>`<path d="M${b+(i%2?12:0)} ${d} v-14" stroke="${l}" stroke-width="2"/>`).join('')).join('');
 return `<g transform="translate(${x} 200) scale(${s})">
${t==='brick'?`<rect x="22" y="-122" width="18" height="40" fill="${l}"/><circle cx="34" cy="-132" r="8" fill="#fff" opacity=".8"/><circle cx="42" cy="-146" r="10" fill="#fff" opacity=".7"/>`:''}
<rect x="-55" y="-70" width="110" height="70" fill="${w}"/>${lines}
<path d="M-68 -66 L0 -118 L68 -66Z" fill="${r}"/>
${t==='straw'?[-40,-20,0,20,40].map(d=>`<path d="M${d*0.7} -108 L${d} -68" stroke="#c99700" stroke-width="2"/>`).join(''):''}
<rect x="-14" y="-40" width="28" height="40" rx="12" fill="${t==='brick'?'#6f4518':'#7a4a24'}"/><circle cx="8" cy="-20" r="2.5" fill="#ffd166"/>
<rect x="-46" y="-56" width="20" height="18" rx="3" fill="#cdeffd" stroke="${l}" stroke-width="2"/><rect x="26" y="-56" width="20" height="18" rx="3" fill="#cdeffd" stroke="${l}" stroke-width="2"/>
</g>`;};
/* 室內：磚牆、地板、壁爐（燒水的鍋子在壁爐裡） */
const room=(...g)=>`<svg viewBox="0 0 400 260" role="img" aria-hidden="true"><rect width="400" height="260" fill="#f3d9b1"/>${[30,70,110,150].map((y,i)=>`<path d="M0 ${y} H400" stroke="#e5c08f" stroke-width="2"/>`).join('')}<rect y="205" width="400" height="55" fill="#a47148"/><path d="M120 205 V70 H280 V205 H250 V110 Q200 90 150 110 V205Z" fill="#c84b31"/><rect x="110" y="60" width="180" height="16" rx="4" fill="#6f4518"/>${g.join('')}</svg>`;
const pot=(x,y)=>`<g transform="translate(${x} ${y})"><path d="M-22 0 q-6 -14 4 -12 q6 -18 18 -4 q10 -16 18 2 q10 -4 4 14z" fill="#ff8c42"/><path d="M-14 0 q4 -10 8 -2 q6 -12 12 0 q6 -6 8 2z" fill="#ffd166"/><rect x="-38" y="-46" width="76" height="40" rx="16" fill="#343a40"/><ellipse cx="0" cy="-46" rx="38" ry="8" fill="#4ea8de"/><path d="M-16 -58 q-6 -12 0 -22 M0 -60 q6 -12 0 -24 M16 -58 q-6 -12 0 -22" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" opacity=".9"/></g>`;

return { scene, tree, tiger, fox, rabbit, deer, monkey, bubble, speed, pig, wolf, house, room, pot };
})();
