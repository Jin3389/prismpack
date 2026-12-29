var Le=Object.defineProperty;var ke=(e,t,s)=>t in e?Le(e,t,{enumerable:!0,configurable:!0,writable:!0,value:s}):e[t]=s;var w=(e,t,s)=>ke(e,typeof t!="symbol"?t+"":t,s);import{k as ye}from"./BgmPlayer-B3KQUpjw.js";import{bV as yt,bW as Wt,$ as we,r as be,bZ as ve,bX as xe,bS as Xt}from"./index-w1zegzWq.js";import{f as Qe}from"./cardFrame-B2TL8B3O.js";let _t=0;function Vt(e,t,s,a="meet"){return`<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"
    width="100%" height="100%" viewBox="0 0 ${e} ${t}" preserveAspectRatio="xMidYMid ${a}"
    aria-hidden="true" focusable="false" fill="none" stroke-linecap="round" stroke-linejoin="round">
    ${s}</svg>`}const C=(e,t)=>Array.from({length:e},(s,a)=>t(a)).join(""),g=e=>"url(#"+e+")";function V(e,t,s='x2="0" y2="1"'){const a=t.split(" ");return`<linearGradient id="${e}" ${s}>${a.map((o,i)=>`<stop offset="${(i/(a.length-1)).toFixed(3)}" stop-color="#${o}"/>`).join("")}</linearGradient>`}function lt(e,t){return`<radialGradient id="${e}"><stop stop-color="#${t}"/>
    <stop offset=".34" stop-color="#${t}" stop-opacity=".55"/>
    <stop offset="1" stop-color="#${t}" stop-opacity="0"/></radialGradient>`}function m(e,t,s,a="#ffedbb"){return`<path fill="${a}" transform="translate(${e} ${t}) scale(${s})"
    d="M0-7Q.6-.5 5 0Q.6 .5 0 7Q-.6 .5-5 0Q-.6-.5 0-7Z"/>`}const I=(e,t)=>`<use xlink:href="#${e}" transform="${t}"/>`,Tt=e=>V(e,"fff2bb f5c077 ac6337 ffe2a4 b37849",'x2=".18" y2="1"'),Kt="#ffdd94",b="#150d22",Ut=[["282059","9463ab","cda2ff","b386fa","4f4075"],["101947","516ca5","adbafd","7899db","31386c"],["21154f","b0709e","f6bff7","cf76c1","613c70"],["160f37","533980","a989ff","866acb","342756"],["26124a","bf6876","efbdfa","e27d9a","713858"]];function wt(e,t,s,a){return`<g>${C(13,i=>{const n=i*24+21,r=t-(i*i*17+e*29+i*7)%51,c=15+(e+3*i)%27,l=C(6,p=>{const y=3+7*(p%3),M=7+11*(p>>1);return(i*3+p*p+e)%4===1?"":`M${y} ${M}h3v5h-3Z`});return`<g transform="translate(${n} ${r})">
      <path fill="${s}" d="M0 180V0L-3 2L12 -${c}L19 -10V-21H23V-4L28 2L24 1V180Z"/>
      <path fill="${a}" opacity=".25" d="M1 0L12 -${c}L9 -4L17-1Z"/>
      <path fill="${a}" opacity="${(i%3+1)*.17}" d="${l}"/>
    </g>`})}</g>`}function He(e){const t=C(12,s=>`<path transform="rotate(${30*s})" d="M0-10V-8"/>`);return`<g transform="translate(237 230)">
    <path fill="#191637" d="M-18 126V-17L-23-20L-17-24L-13-44L-9-46L0-98L8-46L13-44L17-24L23-20L18-17V126Z"/>
    <path fill="#58427c" d="M-18-17H-12V93H-18ZM-20-21L-13-26L-9-45L-3-47L0-93L-10-45L-13-44L-17-24Z"/>
    <path stroke="#c49cce" d="M-22-20L-17-24L-13-44L-10-45L0-93M-17-17V78"/>
    <path fill="#0a0c29" d="M-21-17V-36L-24-35L-19-51L-15-36H-17V-17ZM15-17V-36L19-51L24-36H21V-17Z"/>
    <path stroke="#181633" stroke-width="1.5" d="M0-105V-89M-5-99H5"/>
    <path fill="#352b55" d="M-17-22L0-37L19-22ZM-20 17H20L17 21H-17Z"/>
    <path fill="#f0ac6d" d="M-10 46V29L-7 25L-4 29V46ZM-2 46V29L1 25L4 29V46ZM6 46V29L9 25L12 29V46Z"/>
    <circle r="30" fill="${g(e+"amber")}" opacity=".44"/>
    <circle r="14" fill="#fee4aa" stroke="#332138" stroke-width="3"/>
    <circle r="11.2" stroke="#dc8d57"/>
    <g stroke="#5a3544" stroke-width="1.25">${t}
      <path d="M-4-6L0 0L1-8" stroke-width="2"/><circle r="1.5" fill="#451935"/>
    </g>${m(0,-100,.48)}
  </g>`}function Ze(e,t,s){const a=C(57,n=>`M${56+n*107%248} ${30+n*n*7%211}h.1`),o=C(2,n=>`<path stroke="#e4e1ff" d="${C(69,c=>{const l=45+(c*91+n*37)%286,p=69+(c*53+n*19)%399;return`M${l} ${p}l-${2+c%5} ${8+2*(c%9)}`})}" stroke-width="${n?.63:.95}" opacity="${n?.24:.12}"/>`),i=144+t*5;return`<path fill="${g(e+"sky")}" d="M0 0H360V495H0Z"/>
    <path d="${a}" stroke="#ffe9ff" stroke-width="1.2" opacity=".6"/>
    <g transform="translate(${i} 157)">
      <circle r="148" fill="${g(e+"mist")}"/>
      <circle r="52" stroke="#eebfed" stroke-width=".6" opacity=".54"/>
      <circle r="45" stroke="#ece5ff" stroke-dasharray="1 6.06" opacity=".45"/>
      <circle r="38" fill="${g(e+"moon")}" stroke="#f9ddff" stroke-width="1.2"/>
      <path fill="#ac76c7" opacity=".4"
        d="M-33-7Q-33-25-17-29L-23-18L-13-21L-8-8L-22 1L-26 14ZM8 14L25 10L31 3L33 13L22 25L17 21L5 29L-8 27Z"/>
      <path d="M-26-24Q-16-35-1-35" stroke="#fff7ff" stroke-width="1.6"/>
      <circle cx="20" cy="-17" r="5.8" fill="#c194db" opacity=".44"/>
      <circle cx="13" cy="-9" r="2.2" fill="#ae85cd" opacity=".4"/>
    </g>
    <path fill="#d6c8f6" opacity=".52" d="M18 157Q39 145 68 149Q86 137 107 148L146 154L120 155L109 160L53 158Z
      M151 179L183 174Q192 166 206 170Q212 163 230 166L271 171L251 177L216 176L209 180Z"/>
    <path fill="#453875" opacity=".51" d="M42 161Q74 148 107 157L129 159L110 162L98 166L68 163Z
      M192 184L235 173L257 174L280 167L317 174L300 185L257 182Z"/>
    <path stroke="#ebd2ff" opacity=".8" d="M89 145Q96 143 109 148L128 151M164 176L188 173M258 127L296 121"/>
    ${wt(t,288,"#"+s,"#ffa58c")}
    <path fill="#22173f" d="M82 360V217L76 220L90 179L95 189L100 147L108 189L113 173L123 219L117 216V359Z"/>
    <path stroke="#eab183" stroke-width="3" d="M93 212V202M100 212V202M107 212V202"/>
    ${He(e)}
    ${wt(t+1,343,"#211839","#ffbe82")}
    <ellipse cx="175" cy="325" rx="253" ry="91" fill="${g(e+"mist")}" opacity=".47"/>
    ${wt(15-t,390,"#130e28","#f99c63")}
    ${o}
    <path fill="${g(e+"vault")}" d="M0 0H360V481H0Z"/>`}function _e(e){const t=C(6,s=>{const a=122+s*66;return`${C(6,i=>{const n=i*9-2,r=30+(s*17+i*i+7*i)%24,c=["62394b","2e3651","42253b","533157","2d4246","6a392a"][(s*5+i)%6];return`<g transform="translate(${n} ${a}) rotate(${i===4?-6:0})">
        <rect y="-${r}" width="8.6" height="${r}" rx="1.3" fill="#${c}"/>
        <path d="M1-3V-${r-1}" stroke="#d5a17b" opacity=".38"/>
        <path d="M1-5H8M1-8H8M1-${r-5}H8" stroke="#bf8257" opacity=".75"/>
        <path d="M4-15L6-18L4-21L2-18Z" fill="#c48e5c" opacity=".52"/>
      </g>`})}<path d="M-5 ${a}h62v10H-5Z" fill="${g(e+"shelf")}"/>
      <path d="M0 ${a}h52" stroke="#ae7653" stroke-width="1.3"/>`});return`<g id="${e}case">
    <path fill="#100b1c" d="M0 0H57V473H0Z"/>${t}
    <path fill="${g(e+"edge")}" d="M39 10H60V470H39Z"/>
    <path fill="#1d111f" stroke="#8f593e" d="M45 459V100L50 91L54 100V459Z"/>
    <path fill="${g(e+"shelf")}" d="M33 462H64V485H33ZM32 104H64V127H32Z"/>
    <path fill="${g(e+"shelf")}" d="M0 44H77V66H0Z"/>
    <path d="M0 42H65M0 68H65M41 131H58M40 457H60" stroke="#c79257" opacity=".56"/>
    <path d="M12 14Q48 31 36 65T39 100M-3 87Q50 80 28 40" stroke="#67513e" stroke-width="2"/>
    <path d="M33 48Q15 42 19 23Q34 31 33 48M33 76Q48 68 42 53Q33 64 33 76M24 78Q6 80 8 64Q20 66 24 78" fill="#7a6046"/>
  </g>`}function Ve(e){return`<g id="${e}arch">
    <path fill="#151023" d="M47 0H180V39C127 62 60 128 60 212V471H47Z"/>
    <path stroke="#4c2b38" stroke-width="15" d="M53 464V208C50 113 131 54 181 31"/>
    <path stroke="#ca8e5b" stroke-width="2.3" d="M58 465V203C58 132 113 73 180 38"/>
    <path stroke="#926440" stroke-width="1.3" d="M45 460V206C44 112 132 40 180 24"/>
    <path stroke="#674651" stroke-width="1" d="M62 460V200C62 125 131 67 180 43"/>
    <path stroke="#15132f" stroke-width="4.5" d="M67 471V215Q67 166 121 111Q121 76 180 47
      M121 111Q66 266 180 280M125 471V255Q115 230 91 209V471M61 275H180"/>
    <path stroke="#cd915a" stroke-width=".85" d="M69 471V215Q69 167 122 112M61 273H180M123 470V256L93 214V470"/>
    <path stroke="#624561" stroke-width="2" d="M89 203Q109 188 108 149Q80 166 89 203ZM86 212Q64 219 80 257Q91 246 86 212Z"/>
    <path fill="#de9b58" opacity=".76" d="M93 190Q101 183 104 162Q90 177 93 190ZM80 248L76 231L80 225L84 232Z"/>
    <path fill="#76588c" opacity=".41" d="M96 210Q107 199 107 179Q112 213 126 229Z"/>
    <path stroke="#594269" stroke-width="1.5" d="M66 394C68 318 96 349 110 278Q125 310 128 318Q130 376 180 406"/>
    <path fill="#a97a45" d="M53 136Q38 128 35 101Q51 110 53 136M48 149Q22 139 21 119Q38 127 48 149"/>
    <path stroke="#cfa05d" d="M49 164Q47 144 63 118C102 59 85 45 57 63Q44 81 65 87Q84 88 76 71"/>
    <path stroke="#b57b53" d="M74 82Q80 66 68 60Q56 54 52 68C53 92 107 27 151 18"/>
    <path fill="#986543" d="M79 57Q76 28 113 26Q109 49 79 57ZM121 25Q135 9 155 10L121 25Z"/>
    <path fill="#e8b174" d="M65 64L69 72L64 79L60 72ZM84 51L97 34L101 32Z"/>
  </g>`}function Te(e){const t=g(e+"gold");return`<g id="${e}lamp">
    <ellipse rx="84" ry="107" fill="${g(e+"amber")}" opacity=".73"/>
    <path fill="#261325" stroke="#8b5736" stroke-width="2" d="M3-51L12-33L10 37L0 51L-8 30L-10-37Z"/>
    <path stroke="${t}" stroke-width="2" d="M4 30C31 28 26 49 12 44Q8 42 11 38M4 37Q16 57 12 68"/>
    <path fill="${t}" stroke="#311420" stroke-width="1.7" d="M0-56L4-48L2-40L19-30L15-24L20 1L11 24L13 30L3 36L3 42L0 50L-3 42L-3 36L-13 30L-11 24L-20 1L-15-24L-19-30L-3-40L-5-47Z"/>
    <path fill="#632f28" d="M-17-28H17L13-23L18 0L10 26H-10L-18 0L-13-23Z"/>
    <path fill="${g(e+"pane")}" d="M-11-22H11L16 0L8 23H-8L-16 0Z"/>
    <ellipse cy="-2" rx="18" ry="33" fill="${g(e+"flame")}"/>
    <path stroke="#713826" stroke-width="1.8" d="M-9-24L-8 0L-4 23M9-24L8 0L4 23M-17 0L-8 7L0-4L8 7L17 0M-11-21L0-10L11-21"/>
    <path stroke="#ffdb76" stroke-width="1.3" d="M-10-23H10M-8 25H8M-12 29H12"/>
    <path fill="#ffefbc" d="M-5-28L0-37L5-28ZM-4 28L0 32L4 28Z"/>
    ${m(-5,-12,.78)}${m(13,13,.45)}
    <ellipse rx="41" ry="51" fill="${g(e+"amber")}" opacity=".38"/>
  </g>`}function Ce(e){const t=C(34,a=>{const o=a*79%385-23,i=464+a*47%242;return`M${o} ${i}q14 -3 37 0t62 1`}),s=`<path d="M5 33Q6 9 32 5Q12 22 33 20Q42 15 34 10M4 45Q27 7 54 10" stroke="#ce9b69" stroke-width="1.5"/>
    <path d="M9 9Q23 8 23 2Q3 2 0 24Q9 23 9 9M31 16L35 12L39 16L35 20Z" fill="#d4a05e"/>`;return`<path fill="${g(e+"shelf")}" d="M0 427H360V474H0Z"/>
    <path stroke="#b17d54" stroke-width="2" d="M0 427H360M0 456H360"/>
    <path fill="${g(e+"wood")}" d="M0 461H360V700H0Z"/>
    <path d="M0 490H360M0 542H360M0 624H360" stroke="#130d1a" stroke-width="3.2"/>
    <path d="M0 488H360M0 539H360M0 621H360" stroke="#b56a41" opacity=".6"/>
    <path stroke="#e0a173" stroke-width="1.2" opacity=".21" d="${t}"/>
    <ellipse cx="185" cy="486" rx="169" ry="34" fill="${g(e+"mist")}" opacity=".32"/>
    <ellipse cx="27" cy="500" rx="133" ry="82" fill="${g(e+"amber")}" opacity=".34"/>
    <ellipse cx="333" cy="500" rx="136" ry="76" fill="${g(e+"amber")}" opacity=".39"/>
    <path fill="${g(e+"leather")}" stroke="#1c101d" stroke-width="8" d="M45 509H315L366 696H-6Z"/>
    <path stroke="#c4905d" stroke-width="1.6" d="M45 509H315L366 696H-6Z"/>
    <path stroke="#a6704c" stroke-dasharray="4 3" stroke-width="1.1" d="M50 515H310L358 690H2Z"/>
    <path stroke="#a6704c" stroke-width=".7" d="M54 519H306L350 685H10Z"/>
    <g transform="translate(55 520) skewX(-14)">${s}</g>
    <g transform="translate(305 520) scale(-1 1) skewX(-14)">${s}</g>
    <path d="M0 690L47 520M360 690L313 520" stroke="#fbca86" opacity=".58"/>
    <path fill="#0d0818" opacity=".32" d="M0 545Q180 587 360 545V700H0Z"/>`}function Ae(e){const t="proof-o"+ ++_t+"-",s=Number.isInteger(e)&&e>=1&&e<=Ut.length?e-1:0,[a,o,i,n,r]=Ut[s],c=C(36,l=>`M${(53*l+l*l*7)%360} ${(83*l+33)%542}h.1`);return Vt(360,700,`<defs>
    ${Tt(t+"gold")}
    ${V(t+"sky",`0e0c27 ${a} ${o} 26172e`)}
    ${V(t+"moon",`fff2ff ${i} 9562cf`,'x2=".42" y2=".93"')}
    ${V(t+"shelf","925438 552933 311728 99553b 1a0d1c")}
    ${V(t+"edge","211024 99523f 381a2a 86432f 150f24",'x2="1" y2="0"')}
    ${V(t+"pane","ffa336 fff8bc fcb03c")}
    ${V(t+"wood","613134 814337 502334 301629 170c1f")}
    ${V(t+"leather","4c2635 3a1c32 281528 211426")}
    ${lt(t+"mist",n)}${lt(t+"amber","ff8b2e")}${lt(t+"flame","fffbc6")}
    <linearGradient id="${t}vault" x2="0" y2="1">
      <stop stop-color="#0b071b" stop-opacity=".8"/><stop offset=".25" stop-color="#180c31" stop-opacity="0"/>
      <stop offset=".52" stop-color="#120d25" stop-opacity=".04"/><stop offset="1" stop-color="#0c0819" stop-opacity=".86"/>
    </linearGradient>
    <linearGradient id="${t}lintel" x2="0" y2="1">
      <stop stop-color="#080718"/><stop offset=".62" stop-color="#130e24" stop-opacity=".61"/><stop offset="1" stop-color="#160f26" stop-opacity="0"/>
    </linearGradient>
    ${_e(t)}${Ve(t)}${Te(t)}
  </defs>
  ${Ze(t,s,r)}
  ${I(t+"case","translate(0 0)")}${I(t+"case","translate(360 0) scale(-1 1)")}
  ${I(t+"arch","translate(0 0)")}${I(t+"arch","translate(360 0) scale(-1 1)")}
  <path fill="${g(t+"gold")}" stroke="#332336" stroke-width="1.5" d="M180 256L185 272L198 277L185 282L180 300L175 282L162 277L175 272Z"/>
  <path fill="#9769ee" d="M180 266L184 277L180 286L176 277Z"/>
  <path fill="${g(t+"lintel")}" d="M0 0H360V126H0Z"/>
  ${I(t+"lamp","translate(42 208)")}${I(t+"lamp","translate(318 208) scale(-1 1)")}
  ${Ce(t)}
  <path stroke="#ffe2ae" opacity=".62" stroke-width="1.45" d="${c}"/>
  ${m(26,273,.59)}${m(72,157,.54)}${m(261,143,.51)}${m(299,351,.63)}
  ${m(317,488,.66)}${m(75,453,.46)}`,"slice")}const Ie=(e,t)=>C(12,s=>`<path transform="rotate(${30*s} ${e} ${t})" d="M${e} ${t-17}v${s%3?2:4}"/>`);function Ee(e,t){switch(e){case"uv":return`<g transform="rotate(-34 32 32)">
        <path fill="${t("ray")}" d="M22 20L13-3H51L42 20Z"/>
        <path stroke="#cba5ff" stroke-width="1.6" d="M24 14L20 5M32 12V2M40 14L44 5"/>
        <rect x="23" y="25" width="18" height="35" rx="6" fill="${t("velvet")}" stroke="${b}" stroke-width="2.6"/>
        <path fill="${t("gold")}" stroke="${b}" stroke-width="2.5" d="M17 20H47L45 29L39 35H25L19 29Z"/>
        <path fill="#462259" d="M19 22H45L43 27H21Z"/>
        <ellipse cx="32" cy="19" rx="15" ry="6" fill="${t("glass")}" stroke="${Kt}" stroke-width="2"/>
        <ellipse cx="32" cy="18" rx="9" ry="3" fill="#f8dcff"/>
        <path d="M23 39H41M23 54H41M24 57H40" stroke="#f5ba79" stroke-width="3"/>
        <path d="M31 44L35 47L31 50L28 47Z" fill="#d295ff" stroke="#fbdeff"/>
      </g>${m(49,12,1.22,"#ffeaff")}${m(37,8,.65)}`;case"scale":{const s=`<path d="M0-11L-9 8H9Z" stroke="#c38642" stroke-width="3"/>
        <path d="M0-11L-9 8M0-11L9 8" stroke="#fff0b1" stroke-width="1.2"/>
        <path d="M-11 8H11Q8 17 0 17Q-8 17-11 8Z" fill="${t("gold")}" stroke="${b}" stroke-width="2"/>
        <path d="M-7 10H7" stroke="#fff7b5" stroke-width="1.5"/>`;return`<path d="M28 14L32 3L36 14L35 47L47 53L49 58H15L17 53L29 47Z"
        stroke="${b}" stroke-width="2.5" fill="${t("gold")}"/>
        <path d="M10 21Q14 14 19 17Q33 23 44 17Q51 14 54 21" stroke="${b}" stroke-width="7"/>
        <path d="M10 21Q14 14 19 17Q33 23 44 17Q51 14 54 21" stroke="${t("gold")}" stroke-width="4.2"/>
        <g transform="translate(13 30)">${s}</g><g transform="translate(51 30)">${s}</g>
        <path d="M32 11L39 20L32 29L25 20Z" stroke="#542f2c" stroke-width="1.7" fill="${t("gold")}"/>
        <path d="M32 15L36 20L32 25L28 20Z" fill="${t("glass")}"/>
        <path stroke="#fff3bd" d="M31 30V45M20 54H44"/>${m(10,17,.66)}`}case"book":return`<path d="M3 15Q18 11 32 22Q42 12 61 15V53Q48 47 32 57Q19 48 3 53Z"
        fill="${t("velvet")}" stroke="${b}" stroke-width="2.5"/>
        <path d="M4 18V51Q17 47 32 54Q47 47 60 51V18" stroke="${t("gold")}" stroke-width="1.9"/>
        <path d="M6 12Q23 10 32 18Q42 9 58 12V46Q41 43 32 51Q22 44 6 47Z" fill="#bd8048" stroke="${b}" stroke-width="1.6"/>
        <path d="M9 8Q21 7 32 16Q44 7 55 8V43Q41 40 32 49Q22 40 9 43Z" fill="${t("ivory")}" stroke="#7e4e3a" stroke-width="1.3"/>
        <path d="M32 16V49L26 43V13ZM35 17L36 44L32 49V16Z" fill="#946546" opacity=".65"/>
        <path stroke="#885242" stroke-width="1.5" d="M13 17Q20 16 25 21M13 32L24 34M13 36L24 38M39 29L51 26M39 34L51 31M39 39L51 36"/>
        <path d="M41 12L48 9V29L45 25L41 30Z" fill="${t("wax")}" stroke="#672337"/>
        ${m(18,25,1,"#93494a")}${m(45,7,.87)}`;case"seal":return`<path fill="${t("wax")}" stroke="${b}" stroke-width="2" d="M18 32L8 59L19 55L25 62L32 40L41 62L46 54L56 59L44 31Z"/>
        <path fill="${t("wax")}" stroke="${b}" stroke-width="2.5"
          d="M25 7Q33 1 39 7Q49 6 50 14Q60 18 56 28Q61 37 51 42Q49 52 39 51Q33 58 24 51Q14 53 12 43Q2 40 7 29Q2 19 13 15Q12 7 25 7Z"/>
        <circle cx="32" cy="29" r="18" fill="#92203a" stroke="#ff8758" stroke-width="2"/>
        <circle cx="32" cy="29" r="14" stroke="#d8483d" stroke-width="2"/>
        <path d="M32 14L36 24L46 29L36 33L32 44L28 33L18 29L28 24Z" fill="${t("gold")}"/>
        <path d="M32 24L35 29L32 34L29 29Z" fill="#bd2934"/>
        ${m(16,13,.9)}`;case"watch":return`<circle cx="32" cy="8" r="6" stroke="${b}" stroke-width="5.8"/>
        <circle cx="32" cy="8" r="6" stroke="${t("gold")}" stroke-width="3.2"/>
        <path d="M26 14H38" stroke="#e1a35d" stroke-width="6"/>
        <circle cx="32" cy="37" r="24" stroke="${b}" stroke-width="2.5" fill="${t("gold")}"/>
        <circle cx="32" cy="37" r="19" stroke="#663f2a" stroke-width="2" fill="${t("ivory")}"/>
        <g stroke="#532e31" stroke-width="2.1">${Ie(32,37)}<path d="M23 31L32 37L38 25"/></g>
        <path d="M27 45L35 33" stroke="#b13a2c" stroke-width="1.4"/>
        <circle cx="32" cy="37" r="2.6" fill="#532e31"/>${m(50,21,1)}`;case"ink":return`<path fill="${t("gold")}" stroke="${b}" stroke-width="2.6" d="M20 7H44L41 24H23Z"/>
        <path fill="${t("glass")}" stroke="${b}" stroke-width="2.6"
          d="M21 15H43V23L54 29L59 43L53 55L32 60L11 55L5 43L10 29L21 23Z"/>
        <path fill="#211336" d="M10 35L22 36L41 32L54 37L50 52L32 57L14 52Z"/>
        <path stroke="#ecbcff" stroke-width="2" d="M19 27L12 31L10 41M49 30L55 41L51 50"/>
        <rect x="17" y="15" width="30" height="7" rx="3" fill="${t("gold")}" stroke="${b}" stroke-width="1.8"/>
        <path stroke="#aa7ac8" opacity=".8" d="M13 36L18 51L32 55L45 51L51 36"/>
        <path d="M32 27Q43 39 40 45Q32 55 24 45Q21 39 32 27Z" fill="${t("gold")}"/>
        <path d="M32 34Q42 45 32 45Q22 45 32 34Z" fill="#582d75"/>${m(11,32,1)}`;case"key":return`<g transform="translate(32 32) rotate(43)">
        <path d="M-4-5H4V14H13V20H9V25H13V31H-4Z" fill="${t("gold")}" stroke="${b}" stroke-width="2.7"/>
        <path stroke="#fff1b1" stroke-width="1.6" d="M-1 2V28M5 17H10"/>
        <path stroke="${b}" stroke-width="2.6" fill="${t("gold")}" fill-rule="evenodd"
          d="M-8-24C-7-35 8-34 9-24C21-24 20-8 9-8Q0 4-9-8C-20-8-20-24-8-24Z
          M-5-19C-3-29 4-29 5-19C13-19 12-13 5-13Q0-4-5-13C-12-13-12-19-5-19Z"/>
        <path fill="${t("glass")}" stroke="#ffcb74" stroke-width="1.8" d="M0-23L6-17L0-10L-6-17Z"/>
        <rect x="-7" y="-6" width="14" height="5" rx="2" stroke="${b}" fill="${t("gold")}"/>
      </g>${m(42,11,.92)}`;case"feather":return`<path stroke="${b}" stroke-width="2.6" fill="${t("ivory")}"
        d="M13 50Q7 34 23 18L23 27L28 14Q40 5 59 4L54 20L43 26L52 25L43 36L33 38L38 40Q27 48 18 48L8 60L4 59Z"/>
        <path fill="#765591" d="M15 47L23 36L31 21L24 35L49 13L31 35L39 35L31 37L32 39L18 47Z"/>
        <path stroke="#57293d" stroke-width="4" d="M7 57L21 41L48 16"/>
        <path stroke="${t("gold")}" stroke-width="2.3" d="M7 57L21 41L48 16"/>
        <path stroke="#fff6d5" stroke-width="1.4" d="M16 39L19 29M25 38L38 31M28 27L35 16M37 26L46 23"/>
        ${m(51,9,.98)}`;case"shield":return`<path fill="${t("gold")}" stroke="${b}" stroke-width="2.4"
        d="M32 3Q44 12 58 12L55 36Q50 53 32 61Q12 51 9 36L6 12Q20 12 32 3Z"/>
        <path fill="${t("velvet")}" stroke="#5f342c" stroke-width="1.8"
          d="M32 10Q42 16 52 16L50 34Q46 47 32 55Q17 46 14 34L12 16Q22 16 32 10Z"/>
        <path fill="#a68bd0" opacity=".38" d="M32 12V53Q17 43 15 32L13 18Z"/>
        <path d="M18 23L27 26L32 16L37 26L46 23L41 31L46 39L37 36L32 47L27 36L18 39L23 31Z" fill="${t("gold")}"/>
        <path fill="${t("glass")}" stroke="#57284a" stroke-width="1.6" d="M32 22L39 31L32 40L25 31Z"/>
        ${m(15,15,.78)}`;default:return`<path fill="${t("velvet")}" stroke="${b}" stroke-width="2.8" d="M34 40L41 34L60 51Q64 60 53 61Z"/>
        <path d="M39 44L44 39M49 55L55 50M53 59L59 53" stroke="${t("gold")}" stroke-width="3.4"/>
        <circle cx="25" cy="25" r="22" fill="${t("gold")}" stroke="${b}" stroke-width="2.5"/>
        <circle cx="25" cy="25" r="16.7" fill="${t("glass")}" stroke="#432133" stroke-width="2.1"/>
        <path fill="#fff6ff" opacity=".3" d="M10 22Q16 3 36 13L15 33Q10 29 10 22Z"/>
        <path d="M12 22Q13 15 22 12M29 38Q36 36 38 29" stroke="#fff4dc" stroke-width="2.1"/>
        ${m(29,22,1.22,"#fff6ff")}${m(8,13,.69)}`}}function Se(e){const t="proof-i"+ ++_t+"-",s={gold:()=>Tt(t+"gold"),glass:()=>V(t+"glass","f0dbff c38af5 6246ac 412576 9971db",'x2=".24" y2=".93"'),ivory:()=>V(t+"ivory","fffce0 f2dec0 ecd5ab d09665 fff2cc"),velvet:()=>V(t+"velvet","a65780 64335c 3a1841 1e1531"),wax:()=>V(t+"wax","ff9265 da332f a42635 6d1736"),ray:()=>`<linearGradient id="${t}ray" x2="0" y2="1">
      <stop stop-color="#c883ff" stop-opacity="0"/><stop offset="1" stop-color="#d690ff"/></linearGradient>`},a=new Set,o=Ee(e,i=>(a.add(i),g(t+i)));return Vt(64,64,"<defs>"+[...a].map(i=>s[i]()).join("")+"</defs>"+o)}const Ot=[["ember","fe8a60","762541","23,53 34,32 35,43 44,39 50,55 37,67 25,60 23,53"],["tide","77d8ff","164c7b","19,52 29,39 42,35 49,46 44,54 36,49 31,54 42,65 52,59"],["verdant","93eba4","205945","22,63 26,43 37,36 52,35 46,53 35,61 22,63 36,48 52,35"],["volt","ffd653","72411e","26,49 39,32 46,32 38,47 50,47 29,68 34,52 26,49"],["void","d08aff","512b7d","23,52 28,38 40,33 53,46 45,61 32,64 26,54 37,44 41,52 36,54"],["relic","f3dfbc","60507a","36,31 52,48 36,67 20,48 36,31 41,49 36,67 31,49 36,31"]];function ht(e){const t="proof-f"+ ++_t+"-",[,s,a,o]=Ot.find(c=>c[0]===e)??Ot[5],i=C(51,c=>`M${9+c*31%55} ${11+c*c*23%79}h.1`),n=`<path d="M0 0H24Q15 9 8 8Q8 15 0 24Z" fill="${g(t+"gold")}"/>
    <path d="M3 3L16 2L7 6L3 15Z" fill="#30182c"/>
    <path d="M2 28Q12 12 28 4M11 4Q24 16 4 21" stroke="#e7b574" stroke-width=".65"/>
    ${m(12,13,.47,"#"+s)}`,r=[...new Set(o.split(" "))].map((c,l)=>{const[p,y]=c.split(",");return l%3===0?m(Number(p),Number(y),.69):`<circle cx="${p}" cy="${y}" r="1.45" stroke="#fff5d3" stroke-width=".7" fill="#${s}"/>`}).join("");return Vt(72,100,`<defs>${Tt(t+"gold")}${V(t+"sky",`121329 ${a} 100d23`)}
    ${lt(t+"haze",s)}<g id="${t}corner">${n}</g></defs>
    <rect x="1" y="1" width="70" height="98" rx="4" fill="${g(t+"sky")}" stroke="${g(t+"gold")}" stroke-width="2"/>
    <rect x="4" y="4" width="64" height="92" rx="3" stroke="#986047" stroke-width=".7"/>
    <circle cx="36" cy="50" r="36" fill="${g(t+"haze")}" opacity=".35"/>
    <path d="${i}" stroke="#fff7d4" opacity=".65" stroke-width=".92"/>
    <g transform="translate(36 50)" stroke-width=".62" stroke="#${s}" opacity=".74">
      <circle r="27" stroke="${Kt}"/><circle r="25" stroke-dasharray=".8 2.47" stroke-width="1.6"/>
      <circle r="22"/><ellipse rx="14" ry="32" transform="rotate(-31)"/>
      <ellipse rx="12" ry="31" transform="rotate(42)"/>
      <path d="M0-38L28 0L0 38L-28 0Z" stroke="#ffdd92"/>
      <circle r="20" fill="#0f1127" stroke="#b2805d"/>
    </g>
    ${I(t+"corner","translate(4 4)")}${I(t+"corner","translate(68 4) scale(-1 1)")}
    ${I(t+"corner","translate(4 96) scale(1 -1)")}${I(t+"corner","translate(68 96) scale(-1 -1)")}
    <polyline points="${o}" stroke="#${s}" stroke-width="1.1"/>${r}
    ${m(36,14,.93)}${m(36,86,.93)}${m(9,50,.56)}${m(63,50,.56)}`)}const Re={tap:"tick",lens:"tick",uv:"light",scale:"light",hint:"tick",stamp:"medium",wrong:"warning",safe:"light",upgrade:"success",win:"climax",loss:"error"},ze={tap:.055,paper:.108,lens:.11,uv:.21,scale:.25,hint:.2,stamp:.21,right:.29,wrong:.31,safe:.32,upgrade:.31,win:1.08,loss:.82},rt=30/82,bt=22,Jt=e=>2**(e/12),xt=e=>440*Jt(e-69),ct=[[40,47,55,62,0,0,71,74,0,66,67,0],[39,47,55,63,0,0,71,75,0,66,67,0],[38,47,55,62,0,0,71,74,0,0,69,67],[37,45,55,61,66,0,0,0,64,0,0,0],[36,43,59,64,0,67,71,0,74,0,71,0],[35,42,57,63,72,0,0,69,66,0,63,0],[40,47,55,62,64,0,67,66,0,0,0,0],[35,39,57,63,0,0,0,0,0,0,63,64],[45,40,55,60,0,64,67,71,0,72,71,0],[38,45,60,66,69,0,0,66,64,62,0,0],[43,38,59,66,0,62,66,69,0,71,69,67],[36,43,59,64,64,0,0,0,0,0,0,0],[42,45,57,64,0,66,69,72,0,76,74,72],[35,42,57,63,71,0,0,69,66,0,63,0],[40,47,55,62,0,64,66,67,0,71,0,70],[45,39,55,61,69,0,0,0,0,0,0,0],[40,47,55,62,0,0,71,74,0,66,67,0],[39,47,55,63,0,0,71,75,0,76,75,0],[38,47,55,62,74,0,0,71,69,0,67,0],[37,45,55,61,66,0,0,64,61,0,0,0],[36,43,59,64,0,64,67,71,0,74,76,0],[35,42,57,63,75,0,72,71,0,69,66,63],[40,47,55,62,64,0,0,0,0,0,0,0],[35,39,57,63,0,0,0,0,0,0,0,0]];function Ne(e,t){const s=Math.min(e.sampleRate,24e3),a={piano:1.19,rain:2.36,clock:.09,paper:.26,seal:.23,lever:.14}[t],o=e.createBuffer(1,Math.ceil(s*a),s),i=o.getChannelData(0),n=2*Math.PI,r=xt(65);let c=13031,l=0,p=0,y=0,M=0,x=0;function v(){return c=Math.imul(c,1664525)+1013904223>>>0,c/2147483648-1}for(let Q=0;Q<i.length;Q++){const f=Q/s,q=v();l+=.086*(q-l),p+=.67*(q-p);const T=p-l;let H;switch(t){case"piano":{const k=n*r*f;H=(.38*Math.sin(k)+.28*Math.sin(k*1.0022))*Math.exp(-3.8*f)+.24*Math.sin(k*2.002)*Math.exp(-6.4*f)+.11*Math.sin(k*3.008)*Math.exp(-11*f)+.06*Math.sin(k*4.019)*Math.exp(-16*f)+.055*T*Math.exp(-76*f);break}case"rain":v()>1-26/s&&(y=.21+Math.abs(v())*.51,M=0,x=n*(980+v()*560)/s),M+=x,H=(.33*T+.26*l+y*(.41*T+.36*Math.sin(M)))*Math.min(1,f*2.4,(a-f)*2.4),y*=.994;break;case"clock":H=(.43*Math.sin(n*f*808)+.22*Math.sin(n*f*1294)+.37*T)*Math.exp(-83*f);break;case"paper":{const k=Math.sin(Math.PI*f/a),S=Math.abs(Math.sin(2*Math.PI*f/a+.43));H=k*(.65*T*S+.38*l)+.23*T*Math.exp(-175*Math.abs(f-.178));break}case"seal":{const k=Math.max(f-.027,0),S=Math.max(f-.113,0);H=(k>0?T*.54*Math.exp(-k*119):0)+.51*Math.sin(n*k*(174-396*k))*Math.exp(-33*k)+.29*Math.sin(n*k*357)*Math.exp(-61*k)+.26*Math.sin(n*S*617)*Math.exp(-55*S)+.15*l*Math.exp(-48*f);break}case"lever":{const k=Math.max(0,f-.038);H=(.34*T+.39*Math.sin(n*f*613))*Math.exp(-111*f)+.57*Math.sin(n*k*442)*Math.exp(-57*k)+.32*Math.sin(n*k*1278)*Math.exp(-81*k);break}}i[Q]=Math.max(-1,Math.min(1,H))*Math.min(1,f*1100,(a-f)*80)}return o}class Ge{constructor(t,s){w(this,"ctx",null);w(this,"music",null);w(this,"room");w(this,"clips",new Map);w(this,"voices",new Set);w(this,"last",{});w(this,"releaseGallery");w(this,"timer");w(this,"step",0);w(this,"next",0);w(this,"page",0);w(this,"lastTouch",-1/0);w(this,"disposed",!1);this.host=t,this.isMuted=s}inactive(){return this.disposed||this.host?.isSuspended()||typeof document<"u"&&document.hidden}start(){const t=this.host;if(!t||this.inactive()||this.isMuted()||t.isMuted()){this.pause();return}try{if(this.ctx!==t.getContext()||this.ctx?.state!=="running"){this.pause(),t.unlock();const a=t.ensureRunning();if(!a||a.state==="closed")return;this.ctx=a}if(t.isBgmMuted?.()){this.stopMusic();return}if(this.music)return;const s=t.getSfxBus();if(!s)return;this.music=this.ctx.createGain(),this.room=this.ctx.createBiquadFilter(),this.room.type="lowpass",this.room.Q.value=.57,this.room.frequency.value=3080,this.music.connect(this.room),this.room.connect(s),this.releaseGallery??(this.releaseGallery=t.holdGalleryMusic?.()),this.next=this.ctx.currentTime+.035,this.timer=window.setInterval(()=>this.schedule(),78),this.schedule()}catch{this.pause()}}schedule(){const t=this.ctx,s=this.music;if(!t||!s)return;if(this.inactive()||this.isMuted()||this.host?.isMuted()||this.host?.getContext()!==t||t.state==="closed"){this.pause();return}if(this.host.isBgmMuted?.()){this.stopMusic();return}if(t.state!=="running")return;const a=t.currentTime;if(a>this.next+rt){const o=Math.ceil((a-this.next)/rt);this.step+=o,this.next+=o*rt}for(;this.next<a+.26;){const o=Math.floor(this.step/8)%ct.length,i=this.step%8,n=ct[o],r=Math.max(a,this.next+(i%2?.103:0));if(i===0||i===4){const l=xt(n[i===0?0:1]);this.tone(s,r,1.013*l,1.38,.056,l,"triangle"),this.tone(s,r+.006,2*l,.81,.021),this.sample(s,r,"rain",.024,[.95,1.04,.88,1.08][(o*2+i/4)%4])}i%2===0&&this.sample(s,r,"clock",.038,i%4?.81:1.12),(i===1||i===6&&o%4!==3)&&(this.key(s,r,n[2],.032),this.key(s,r+.018,n[3],.027));const c=n[i+4];if(c&&this.key(s,r,c,i%2?.047:.061),o%4===3&&i===7){const l=xt(ct[(o+1)%ct.length][0]-1);this.tone(s,r,l,.38,.039,l,"triangle")}this.step++,this.next+=rt}}release(t,s=!1){if(t.source.onended=null,s)try{t.source.stop()}catch{}t.source.disconnect(),t.gain.disconnect(),this.voices.delete(t)}route(t,s,a,o,i,n=!1){const r=this.ctx.createGain(),c={source:t,gain:r,music:s===this.music};r.gain.setValueAtTime(0,a),r.gain.linearRampToValueAtTime(i,a+.004),n||r.gain.exponentialRampToValueAtTime(1e-4,a+o),t.connect(r),r.connect(s),t.onended=()=>this.release(c),this.voices.add(c),t.start(a),t.stop(a+o+.005)}tone(t,s,a,o,i,n=a,r="sine"){if(!this.ctx||this.voices.size>=(t===this.music?13:bt))return;const c=this.ctx.createOscillator();c.type=r,c.frequency.setValueAtTime(a,s),n!==a&&c.frequency.exponentialRampToValueAtTime(n,s+o),this.route(c,t,s,o,i)}sample(t,s,a,o,i=1){if(!this.ctx||this.voices.size>=(t===this.music?13:bt))return;const n=this.clips.get(a)??Ne(this.ctx,a);this.clips.set(a,n);const r=this.ctx.createBufferSource();r.buffer=n,r.playbackRate.value=i,this.route(r,t,s,n.duration/i,o,!0)}key(t,s,a,o){this.sample(t,s,"piano",o,Jt(a-65))}play(t,s=.5){if(this.inactive())return;const a=Number.isFinite(s)?Math.max(0,Math.min(1,s)):.5,o=t==="stamp"&&a>.8?"heavy":Re[t];if(o){const M=performance.now();M-this.lastTouch>95&&(ye(o),this.lastTouch=M)}const i=this.host;if(!i||!this.ctx||this.isMuted()||i.isMuted()||((i.getContext()!==this.ctx||!!this.music==!!i.isBgmMuted?.())&&this.start(),!this.ctx||this.ctx.state!=="running"))return;const n=this.ctx.currentTime;if(n-(this.last[t]??-1/0)<ze[t])return;const r=t==="win"||t==="loss",l=r?i.getRevealBus():t==="tap"||t==="hint"?i.getUiBus():i.getSfxBus();if(!l)return;if(r){for(const x of this.voices){if(this.voices.size<=bt-8)break;x.music||this.release(x,!0)}const M=this.music?.gain;M?.cancelScheduledValues(n),M?.setTargetAtTime(.17,n,.03),M?.setTargetAtTime(1,n+1.2,.32)}else if(this.voices.size>=(t==="stamp"?21:18))return;this.last[t]=n;const p=(M,x,v)=>M.forEach((Q,f)=>this.key(l,n+x*f,Q,v)),y=(M,x,v)=>{this.tone(l,M,x,.51,v),this.tone(l,M,x*2.32,.26,v*.37)};switch(t){case"tap":this.sample(l,n,"clock",.097,.77);break;case"paper":this.sample(l,n,"paper",.143+a*.091,.86+this.page++%4*.053+a*.14);break;case"lens":this.sample(l,n,"lever",.083,.74),this.tone(l,n+.033,533,.17,.032,827);break;case"uv":this.sample(l,n,"lever",.135,1.04),this.tone(l,n+.042,106,.62,.043,122,"triangle"),this.tone(l,n+.072,497,.22,.025,933),this.tone(l,n+.107,872,.28,.015,908);break;case"scale":this.sample(l,n,"lever",.102,.62),y(n+.063,784,.044),y(n+.194,717,.034),this.tone(l,n+.31,784,.21,.022);break;case"hint":p([64,71],.087,.083);break;case"stamp":this.sample(l,n,"seal",.232+a*.123,1.04-a*.15);break;case"right":p([67,71,76],.065,.084),y(n+.128,987,.025);break;case"wrong":this.tone(l,n,159,.31,.061,118,"triangle"),p([60,59,54],.105,.076);break;case"safe":this.sample(l,n,"lever",.098,.8),p([64,67,74],.086,.089);break;case"upgrade":p([59,64,67,71,78],.072,.092);break;case"win":p([52,59,64,68,71,76],.122,.111),y(n+.64,988,.043);break;case"loss":p([64,63,62,59,52],.148,.099),this.tone(l,n+.57,106,.92,.064,62,"triangle");break}}stopMusic(){this.timer!==void 0&&window.clearInterval(this.timer),this.timer=void 0;for(const t of this.voices)t.music&&this.release(t,!0);this.music?.disconnect(),this.room?.disconnect(),this.music=null,this.room=void 0}pause(){this.stopMusic();for(const t of this.voices)this.release(t,!0);this.ctx=null,this.last={}}destroy(){this.disposed=!0,this.pause(),this.releaseGallery?.(),this.releaseGallery=void 0,this.clips.clear()}}const pt=20,tt=10,te=13,dt=20,ee=30,ft=40,D=["收馆","暂扣","销毁"],se=["见习生","值夜人"],Ct=["放大镜","紫外灯","天平"],je=["lens","uv","scale"],ae=["卡号","派系","稀有度","网点","暗纹","克重"],oe=["初夜交接","月下水印","天平启封","双重暗记","黎明终审"],Qt=["月桂","星芒","菱镜","弯月"],ut=[{name:"定焦镜",icon:"lens",text:"每张自动查网点，不耗灯油。"},{name:"冷光管",icon:"uv",text:"每张自动查暗纹，不耗灯油。"},{name:"游丝秤",icon:"scale",text:"每张自动称重，不耗灯油。"},{name:"长明灯",icon:"ink",text:"每夜开始多得 3 格灯油。"},{name:"批注簿",icon:"book",text:"每夜额外复核两张，标出已查差异。"},{name:"馆长信",icon:"feather",text:"信誉上限加 1，立即恢复 2 点。"},{name:"特许印",icon:"seal",text:"自动豁免下一次误判。"},{name:"银怀表",icon:"watch",text:"每连对三张，恢复 1 点信誉。"},{name:"库房钥匙",icon:"key",text:"每夜首次判对，补 2 格灯油。"}];function $t(e,t){let s=e+Math.imul(t,2654435769);return s=Math.imul(s^s>>>16,2146121005),s=Math.imul(s^s>>>15,2221713035),((s^s>>>16)>>>0)/4294967296}const Y=e=>(e.stage-1)*3+e.round-1,E=(e,t)=>$t(e.seed,100+Y(e)*32+t),U=(e,t)=>e.perks.includes(t),At=e=>(e.style?3:4)+Number(U(e,5)),O=e=>Math.min(e.stage,3),Be=e=>[3,6,9,7,6][e.stage-1]+e.style+3*Number(U(e,3)),et=e=>e.stage===1,G=e=>O(e)-e.opened.length,ie=(e,t)=>t<3||e.opened.includes(t-3)||e.phase==="report",qe=e=>e.oil<0;function ne(e){const t=ut.map((o,i)=>i).filter(o=>!U(e,o)),s=[],a=t.filter(o=>[0,1,2,3,8].includes(o));if(a.length){const o=a[Math.floor(E(e,21)*a.length)];s.push(o),t.splice(t.indexOf(o),1)}for(;s.length<3;)s.push(t.splice(Math.floor(E(e,22+s.length)*t.length),1)[0]);return s}function re(e){return e.phase="inspect",e.last=null,e.checked=!1,e.opened=[0,1,2].filter(t=>t<O(e)&&U(e,t)),e}function ce(e){return e.round=1,e.nightRight=0,e.oil=Be(e),e.reviews=1+e.style+2*Number(U(e,4)),re(e)}function It(e,t){return ce({seed:e>>>0,style:t,trace:[],stage:1,round:1,phase:"inspect",hp:t?3:4,oil:0,reviews:0,opened:[],checked:!1,shield:!1,perks:[],right:0,streak:0,best:0,nightRight:0,last:null})}function st(e){if(e.stage===1)return[[3],[],[0,3]][e.round-1].slice();const t=E(e,0),s=t<.31?0:t<.66?1:t<.91||e.stage<4?2:3,a=Array.from({length:3+O(e)},(i,n)=>n),o=[];for(let i=0;i<s;i++)o.push(a.splice(Math.floor(E(e,1+i)*a.length),1)[0]);return o.sort((i,n)=>i-n)}const Pe=e=>Math.min(2,st(e).length),le=e=>st(e).filter(t=>ie(e,t));function mt(e){const t=Math.floor($t(e.seed,30+e.stage)*4),s=[0,0,4,3,2][e.stage-1],a=4+Math.floor(E(e,8)*5),o=161+Math.floor(E(e,9)*39);return{stamp:t,tolerance:s,dots:a,weight:o}}function he(e){const t=st(e),s=mt(e),a=E(e,11)<.5?-1:1;return{dots:t.includes(3)?s.dots+(s.dots>=7?-1:1):s.dots,stamp:t.includes(4)?(s.stamp+1+Math.floor(E(e,10)*3))%4:s.stamp,weight:s.weight+a*(t.includes(5)?s.tolerance+1+Math.floor(E(e,12)*5):Math.floor(E(e,13)*(s.tolerance+1)))}}function We(e,t){const s=Pe(e),a=s===t,o=!a&&(e.stage===1||e.shield),i=e.hp;a?(e.right++,e.streak++,e.best=Math.max(e.streak,e.best),!e.nightRight&&U(e,8)&&(e.oil+=2),e.nightRight++,U(e,7)&&e.streak%3===0&&(e.hp=Math.min(At(e),e.hp+1))):(e.streak=0,o?e.stage>1&&(e.shield=!1):e.hp--);const n=Math.max(0,e.hp-i),r=Number(e.round===3&&qe(e)&&e.hp>0);e.hp-=r,e.last={stamp:t,expected:s,correct:a,shield:o,cost:r,healed:n},e.phase="report"}function Et(e,t){if(!Number.isSafeInteger(t))return null;const s={...e,trace:[...e.trace,t]};if(s.phase==="inspect")if(t>=tt&&t<tt+O(s)&&!s.opened.includes(t-tt))s.opened=[...s.opened,t-tt],s.oil--;else if(t===te&&!s.checked&&(et(s)||s.reviews>0))s.checked=!0,et(s)||s.reviews--;else if(t>=dt&&t<dt+3)We(s,t-dt);else return null;else if(s.phase==="report"&&t===ee)s.hp?s.round<3?(s.round++,re(s)):s.phase=s.stage===5?"won":"upgrade":s.phase="lost";else if(s.phase==="upgrade"&&t>=ft&&t<ft+3){const a=ne(s)[t-ft];s.perks=[...s.perks,a],a===5&&(s.hp=Math.min(At(s),s.hp+2)),a===6&&(s.shield=!0),s.stage++,ce(s)}else return null;return s}function Ue(e){const t=e;if(t?.version!==1||typeof t.seed!="number"||t.seed!==t.seed>>>0||t.style!==0&&t.style!==1||!Array.isArray(t.trace)||t.trace.length>94)return null;let s=It(t.seed,t.style);for(const a of t.trace){const o=Et(s,a);if(!o)return null;s=o}return s}function de(e){return e.phase==="won"?{chips:32,tickets:1}:{chips:e.phase==="lost"?[0,3,6,10,14][e.stage-1]:0,tickets:0}}function Oe(e,t){const s=new Map,a=new Set;for(const c of e){if(!/^[-._a-z0-9]{1,128}$/i.test(c.id)||a.has(c.id))continue;a.add(c.id);const l=s.get(c.franchiseId)??[];l.push(c.id),s.set(c.franchiseId,l)}const o=[...s.values()],i=[];let n=4e3;for(;o.length&&i.length<15;){const c=Math.floor($t(t,n++)*o.length);for(let l=0;l<o.length&&i.length<15;l++){const p=o[(l+c)%o.length];i.push(p.splice(Math.floor($t(t,n++)*p.length),1)[0])}for(let l=o.length-1;l>=0;l--)o[l].length||o.splice(l,1)}const r=i.length;for(let c=r;r&&c<15;c++)i.push(i[c%r]);return i}function De(e){return/[0-9]/.test(e)?e.replace(/\d(?!.*\d)/,t=>String((Number(t)+1)%10)):e+"A"}const W=e=>(e/100).toFixed(2);function Ye(e,t){const s=Y(e),a=st(e),o=mt(e),i=he(e),n=t?.serial?.trim()||"PP-"+(100+s),r=t?.factions[0]??yt[s%6],c=yt[(yt.indexOf(r)+1)%6],l=t?.rarity??"T2",p=[n,Wt[r].name,l,o.dots+" 点",Qt[o.stamp],W(o.weight)+" g"],y=[a.includes(0)?De(n):n,Wt[a.includes(1)?c:r].name,a.includes(2)?"T"+(Number(l.slice(1))%4+1):l,i.dots+" 点",Qt[i.stamp],W(i.weight)+" g"];return{rows:ae.slice(0,3+O(e)).map((x,v)=>{const Q=ie(e,v);return{label:x,ref:p[v],copy:Q?y[v]:null,mismatch:Q&&(e.checked||e.phase==="report")?a.includes(v):null}}),faction:r,serial:n,grade:l}}const Fe="pp_overlay_10xw0",Xe="pp_frame_Wts7X",Ke="pp_scene_Q1mmR",Je="pp_nav_7vhYl",ts="pp_body_9HP4n",es="pp_page_2CQt2",ss="pp_title_6SgIz",as="pp_hero_gJfoT",os="pp_icon_zL3Tg",is="pp_sleeve_G5KTZ",ns="pp_intro_Ej31z",rs="pp_note_3lLV7",cs="pp_line_LRlWK",ls="pp_options_9uubQ",hs="pp_option_Uz-39",ds="pp_actions_-DbLa",fs="pp_main_ZgQBR",ps="pp_soft_rDLEQ",us="pp_hud_iYDCa",$s="pp_caption_zdDqP",ms="pp_advice_Wl8-U",gs="pp_pair_--1Ya",Ms="pp_mat_c54n4",Ls="pp_tag_fT2qp",ks="pp_rank_9IRI8",ys="pp_chart_ddTSH",ws="pp_row_zbUKW",bs="pp_tolerance_aLiAk",vs="pp_bench_aNzP-",xs="pp_stamps_D1hCK",Qs="pp_used_YQnJk",Hs="pp_verdict_g06Cx",Zs="pp_summary_Iqdhf",_s="pp_seal_UY2WU",Vs="pp_route_-zVQG",Ts="pp_shade_PvLaL",Cs="pp_sheet_YqHMF",As="pp_scroll_Y3OOY",Is="pp_glass_Fqe02",Es="pp_readings_lWbeb",d={overlay:Fe,frame:Xe,scene:Ke,nav:Je,body:ts,page:es,title:ss,hero:as,icon:os,sleeve:is,intro:ns,note:rs,line:cs,options:ls,option:hs,actions:ds,main:fs,soft:ps,hud:us,caption:$s,advice:ms,pair:gs,mat:Ms,tag:Ls,rank:ks,chart:ys,row:ws,tolerance:bs,bench:vs,stamps:xs,used:Qs,verdict:Hs,summary:Zs,seal:_s,route:Vs,shade:Ts,sheet:Cs,scroll:As,glass:Is,readings:Es},B=e=>e.replace(/&/g,"&amp;").replace(/"/g,"&quot;").replace(/</g,"&lt;").replace(/>/g,"&gt;"),Ss={T1:"#c4d4d7",T2:"#75d9eb",T3:"#cca0ff",T4:"#ffce76"};function Rs(e,t){const s=Ye(e,t),a=t?Qe(t.name):"备用鉴定样本 "+(Y(e)+1),o=Array.from(a),i=o.length>20?o.slice(0,19).join("")+"…":a,n=t?ve(t.franchiseId):"本地档案",r=t?xe(t.franchiseId).aspectRatio:.716;return{...s,name:i,museum:n,ratio:r,card:t}}function Dt(e,t,s){const a=e.rows[2][t?"copy":"ref"],o=s?510:326;return`<div class="${d.mat}" style="--foil:${Ss[a]??"#dcc394"}">
    <div class="${d.sleeve}" style="--ratio:${e.ratio}">
      ${ht(e.faction)}
      <canvas width="${Math.round(o*e.ratio)}" height="${o}" data-proof-image data-size="${s?"large":"thumb"}"></canvas>
    </div>
    <span class="${d.tag}">${t?"送检":"馆藏"}</span>
    <span class="${d.rank}">${B(e.rows[1][t?"copy":"ref"])} · ${B(a)}</span>
  </div>`}function fe(e,t=!1){return`<div class="${d.pair}" data-pair>${Dt(e,!1,t)}${Dt(e,!0,t)}</div>`}function zs(e,t,s){const a=e.getContext("2d");if(!a||!t.naturalWidth||!t.naturalHeight)return;const o=e.width/e.height,i=Math.min(e.height,Math.max(1,e.clientHeight*2)),n=Math.max(1,Math.round(i*o));e.width=n,e.height=i;const r=document.createElement("canvas");r.width=18,r.height=24;const c=r.getContext("2d");c&&(c.drawImage(t,0,0,18,24),a.drawImage(r,0,0,n,i)),a.fillStyle="#1511299e",a.fillRect(0,0,n,i),a.save(),a.translate(n/2,i/2),s&&a.rotate(s*Math.PI/2);const l=Math.min((s?i:n)/t.naturalWidth,(s?n:i)/t.naturalHeight),p=t.naturalWidth*l,y=t.naturalHeight*l;a.imageSmoothingQuality="high",a.drawImage(t,-p/2,-y/2,p,y),a.restore(),e.dataset.ready="1"}class Ns{constructor(t,s){w(this,"current");w(this,"cache",new Map);w(this,"byId");this.root=t,this.byId=new Map(s.map(a=>[a.id,a]))}dossier(t,s){const a=this.byId.get(s[Y(t)]);return this.current!==a&&(this.clear(),this.current=a),Rs(t,a)}clear(){for(const{img:t}of this.cache.values())t.onload=null,t.onerror=null;this.cache.clear()}source(t){let s=this.cache.get(t);if(s||!t)return s;const a=new Image;return s={img:a,loaded:!1,failed:!1},this.cache.set(t,s),we(a,t),a.decoding="async",a.onload=()=>{s.loaded=!0,this.hydrate()},a.onerror=()=>{s.failed=!0,this.hydrate()},a.src=t,s}hydrate(){const t=this.current;if(!t)return;const s=this.root.querySelectorAll("canvas[data-proof-image]");if(!s.length)return;const a=this.source(t.thumbUrl||t.artUrl),o=be(t.subtitle);for(const n of s){const c=n.dataset.size==="large"?this.source(t.artUrl||t.thumbUrl):void 0,l=c?.loaded?c:a;l?.loaded&&n.dataset.rendered!==l.img.src&&(zs(n,l.img,o),n.dataset.rendered=l.img.src)}const i=this.root.querySelector("[data-image-state]");if(i){const n=this.cache.get(t.artUrl||t.thumbUrl);i.textContent=n?.loaded?"图鉴原图 · 送检标记另行核对":n?.failed?a?.loaded?"原图未载入，当前为缩略图":"原图未载入，星图占位不影响判定":"正在读取原图…"}}destroy(){this.clear(),this.current=void 0,this.byId.clear()}}const Yt=['<path d="M50 77Q18 66 31 31M50 77Q82 66 69 31M35 55L22 44M39 65L24 58M65 55L78 44M61 65L76 58M31 44L40 35M69 44L60 35M50 32V51M41 41H59"/>','<path d="M50 20L57 43 80 50 57 57 50 80 43 57 20 50 43 43Z M31 31L37 37M69 31L63 37M69 69L63 63M31 69L37 63"/>','<path d="M50 18L75 50 50 82 25 50Z M25 50H75M50 18L41 50 50 82 59 50Z"/>','<path d="M56 23A28 28 0 1 0 76 63A25 25 0 0 1 56 23Z M68 28V46M59 37H77"/>'],Gs=Array.from({length:40},(e,t)=>`<path transform="rotate(${9*t} 50 50)" d="M50 7v${t%5?3:6}"/>`).join("");function js(e){return`<svg viewBox="0 0 100 100" aria-hidden="true">
    <circle cx="50" cy="50" r="48" fill="#59391e" stroke="#ffe5aa" stroke-width="2"/>
    <circle cx="50" cy="50" r="44" fill="#151325" stroke="#b7875c" stroke-width="2"/>
    <circle cx="50" cy="50" r="35" fill="#ead9ae" stroke="#826149"/>
    <path d="M20 45H80M20 55H80M45 20V80M55 20V80" stroke="#d0bc8c" fill="none"/>
    <g fill="#34273e">${Array.from({length:e},(s,a)=>{const o=a*Math.PI*2/e;return`<circle cx="${50+19*Math.sin(o)}" cy="${50-19*Math.cos(o)}" r="4.4"/>`}).join("")}</g>
    <path d="M21 42Q32 13 60 20" fill="none" stroke="#fff9db" stroke-width="4" stroke-linecap="round" opacity=".8"/>
    <g stroke="#fdd58c" stroke-width="1">${Gs}</g></svg>`}function Bs(e){return`<svg viewBox="0 0 100 100" aria-hidden="true">
    <rect x="3" y="3" width="94" height="94" rx="12" fill="#190f39" stroke="#9263e4"/>
    <g stroke="#9162de" opacity=".55" fill="none">
      ${[0,30,60,90,120,150].map(t=>`<ellipse cx="50" cy="50" rx="40" ry="29" transform="rotate(${t} 50 50)"/>`).join("")}
    </g><circle cx="50" cy="50" r="30" fill="#412177"/>
    <g fill="none" stroke="#a964ff" stroke-width="8" opacity=".52">${Yt[e]}</g>
    <g fill="none" stroke="#cffaff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">${Yt[e]}</g>
    </svg>`}function qs(e,t){const s=i=>i*Math.PI/16,a=s(t),o=s(e);return`<svg viewBox="0 0 100 100" aria-hidden="true">
    <circle cx="50" cy="50" r="47" fill="#251d30" stroke="#e9bc80" stroke-width="3"/>
    <circle cx="50" cy="50" r="41" fill="#efdfbd" stroke="#b69869" stroke-width="2"/>
    <path d="M50 60L${50-37*Math.sin(a)} ${60-37*Math.cos(a)} A37 37 0 0 1 ${50+37*Math.sin(a)} ${60-37*Math.cos(a)}Z" fill="#8cc6a2"/>
    ${Array.from({length:17},(i,n)=>`<path transform="rotate(${(n-8)*11.25} 50 60)" d="M50 23v${n%4?4:9}" stroke="#4b3840" stroke-width="1.8"/>`).join("")}
    <path d="M50 60L${50+35*Math.sin(o)} ${60-35*Math.cos(o)}" stroke="#a92e25" stroke-linecap="round" stroke-width="3"/>
    <circle cx="50" cy="60" r="5" fill="#31253c"/><path d="M35 72H65" stroke="#967651" stroke-width="2"/>
    </svg>`}function Ps(e,t){const s=mt(e),a=he(e),o=n=>{const r=n?a:s,c=t===0?js(r.dots):t===1?Bs(r.stamp):qs(r.weight-s.weight,s.tolerance),l=t===0?r.dots+" 点":t===1?Qt[r.stamp]:W(r.weight)+" g";return`<div><span>${n?"送检读数":"馆藏基准"}</span>${c}<b>${l}</b></div>`},i=["数清镜内的深色网点。数量不同，记一处异常。","对照中心的荧光图案。暗纹不同，记一处异常。",`本夜允许偏差 ±${W(s.tolerance)} g，落在 ${W(s.weight-s.tolerance)} 至 ${W(s.weight+s.tolerance)} g 之间（含两端）均合格。`];return`<div class="${d.readings}" data-test="${t}">${o(!1)}${o(!0)}</div>
    <p>${i[t]}</p><p>${Ct[t]}读数已记录。再次查看不耗灯油。</p>`}class Ws{constructor(t){w(this,"pointer",-1);w(this,"source",null);w(this,"glass",null);w(this,"down",t=>{if(this.pointer!==-1||t.button!==0)return;const s=t.target;!(s instanceof HTMLCanvasElement)||s.dataset.ready!=="1"||(t.preventDefault(),this.pointer=t.pointerId,this.source=s,this.glass=document.createElement("canvas"),this.glass.width=this.glass.height=200,this.glass.className=d.glass,this.sheet.append(this.glass),this.move(t))});w(this,"move",t=>{const{source:s,glass:a}=this;if(!s||!a||t.pointerId!==this.pointer)return;const o=s.getBoundingClientRect(),i=this.sheet.getBoundingClientRect(),n=Math.max(0,Math.min(t.clientX-o.left,o.width)),r=Math.max(0,Math.min(t.clientY-o.top,o.height));a.style.left=Math.max(4,Math.min(o.left-i.left+n-54,i.width-112))+"px",a.style.top=Math.max(3,Math.min(o.top-i.top+r-116,i.height-112))+"px";const c=a.getContext("2d");c&&(c.fillStyle="#1f1928",c.fillRect(0,0,200,200),c.drawImage(s,100-n*5,100-r*5,o.width*5,o.height*5))});w(this,"up",t=>{this.pointer===t.pointerId&&this.reset()});this.sheet=t,t.addEventListener("pointerdown",this.down),window.addEventListener("pointermove",this.move),window.addEventListener("pointercancel",this.up),window.addEventListener("pointerup",this.up)}reset(){this.glass?.remove(),this.pointer=-1,this.source=null,this.glass=null}destroy(){this.reset(),this.sheet.removeEventListener("pointerdown",this.down),window.removeEventListener("pointermove",this.move),window.removeEventListener("pointercancel",this.up),window.removeEventListener("pointerup",this.up)}}const vt=e=>typeof e=="number"&&Number.isSafeInteger(e)&&e>=0?e:0;function St(e){if(!Array.isArray(e)||e.length!==15)return!1;for(const t of e)if(typeof t!="string"||!/^[-._a-z0-9]{1,128}$/i.test(t))return!1;return!0}function pe(e){const t=Xt(e).proofBook,s=vt(t?.played),a=Ue(t?.run);return{played:s,won:Math.min(s,vt(t?.won)),best:Math.min(5,vt(t?.best)),run:a,ids:a&&St(t?.ids)?[...t.ids]:[]}}function Ft(e){return pe(e.getArcadeData())}function Us({played:e,won:t,best:s,run:a,ids:o}){return{played:e,won:t,best:s,ids:a&&St(o)?[...o]:[],run:a&&{version:1,seed:a.seed,style:a.style,trace:[...a.trace],stage:a.stage,phase:a.phase}}}function Os(e,t){if(e.played!==t.played||e.won!==t.won||e.best!==t.best||e.ids.length!==t.ids.length||e.ids.some((o,i)=>o!==t.ids[i]))return!1;const s=e.run,a=t.run;return!s||!a?s===a:s.seed===a.seed&&s.style===a.style&&s.trace.length===a.trace.length&&s.trace.every((o,i)=>o===a.trace[i])}function Ds(e,t,s,a=0,o,i){const n=e.getArcadeData(),r=pe(n);if(!Os(r,t))return null;const c=r.run;if(s==="start"){if(c||a!==0&&a!==1||!St(i)||e.getWallet().chips<pt)return null;const p=o??Math.random()*4294967296>>>0;if(p!==p>>>0)return null;r.run=It(p,a),r.ids=[...i],e.debitChips(pt)}else if(c)if(s==="claim"){if(c.phase!=="won"&&c.phase!=="lost")return null;const{chips:p,tickets:y}=de(c);r.played=Math.min(Number.MAX_SAFE_INTEGER,r.played+1),c.phase==="won"&&(r.won=Math.min(r.played,r.won+1)),r.best=Math.max(r.best,c.phase==="won"?5:c.stage-1),r.run=null,r.ids=[],(p||y)&&e.creditRewards(p,y)}else{if(!Number.isSafeInteger(s))return null;const p=Et(c,s);if(!p)return null;r.run=p}else return null;const l=n&&typeof n=="object"&&!Array.isArray(n)?n:Xt(null);return e.setArcadeData({...l,proofBook:Us(r)}),r}const A=(e,t,s="",a=!1,o)=>`<button type="button" data-proof="${e}" class="${s}"${a?" disabled":""}${o===void 0?"":` aria-pressed="${o}"`}>${t}</button>`,N=(e,t,s=!1)=>A(e,t,d.main,s),Ht=(e,t)=>A(e,t,d.soft),Zt=(...e)=>`<div class="${d.actions}">${e.join("")}</div>`,at=e=>`<i class="${d.icon}">${Se(e)}</i>`,Rt=e=>`<p class="${d.note}">${e}</p>`,j=(e,t)=>`<div class="${d.line}"><span>${e}</span><strong>${t}</strong></div>`,zt=(e,t)=>`<div class="${d.title}"><small>${e}</small><h1>${t}</h1></div>`,ue=["无异常","1 处异常","至少 2 处"],Ys=`<div class="${d.frame}">
  <div class="${d.scene}" data-scene></div>
  <header class="${d.nav}">${A("exit","‹ 游艺")}<b data-title></b>${A("mute","静音")}${A("guide","玩法")}</header>
  <div class="${d.body}" data-body></div>
</div>
<div data-shade class="${d.shade}" hidden>
  <div data-sheet tabindex="-1" role="dialog" aria-modal="true" aria-label="鉴真档案" class="${d.sheet}"></div>
</div>`;function gt(e,t,s=0){return`<div data-phase="${e}" data-hp="${s}" class="${d.page}">${t}</div>`}function $e(e){return`<div class="${d.hero}" aria-hidden="true">
    <div>${ht("ember")}</div><div>${ht("tide")}</div><div>${ht("relic")}</div>${at(e)}</div>`}function Fs(e,t,s,a,o){return gt("entry",`
    ${zt("秘库鉴宝阁　·　五夜值守","午夜伪卡鉴真师")}
    ${$e("lens")}
    <div class="${d.intro}">从 ${o.toLocaleString("en-US")} 张馆藏中抽查 15 张送检副本</div>
    ${j("选择身份",s?"免费练习 · 离开重置":`通关 ${e.won} 次 · 最远 ${e.best} 夜`)}
    <div class="${d.options}">${se.map((i,n)=>A("kit-"+n,`${at(n?"watch":"feather")}<div><b>${i}</b><small>${n?"3 点信誉，每夜多 1 格灯油和 1 次复核":"4 点信誉，首夜误判不扣信誉"}</small></div>
      <span>${n?"进阶":"新手推荐"}</span>`,d.option,!1,n===t)).join("")}</div>
    ${Rt(s?"所有处置只影响送检副本，不消耗真实藏卡。":`现有 ${a} 卡尘 · 通关得 32 卡尘和 1 金券`)}
    ${N("start",s?"开始练习":a<pt?"卡尘不足，可回大厅练习":"开始值守　·　20 卡尘",!s&&a<pt)}
  `)}function Xs(e){return`<div class="${d.hud}">
    <div><b>第 ${e.stage} 夜</b><span>${e.round} / 3</span></div>
    <span>信誉 <strong>${e.hp}</strong>/${At(e)}</span>
    <span data-low="${e.oil<=0}">${e.oil<0?"加班":"灯油"} <strong>${e.oil<0?"中":e.oil}</strong></span>
    ${A("bag",at("book")+"手册")}
  </div>`}function me(e,t){return`<div class="${d.chart}">
    <div class="${d.row}"><span>馆藏标准</span><b>比对项</b><span>送检读数</span></div>
    ${t.rows.map((s,a)=>`<div class="${d.row}" data-diff="${s.mismatch}" data-evidence="${a}">
      <span>${B(s.ref)}</span><b>${s.label}</b><span>${s.copy===null?"<em>待查</em>":B(s.copy)}${s.mismatch?"<i>异</i>":""}</span>
    </div>`).join("")}
    ${e.stage>=3?`<div class="${d.tolerance}">本夜克重允许偏差 ±${W(mt(e).tolerance)} g，含边界</div>`:""}
  </div>`}function Ks(e){if(e.checked){const t=le(e).length;return!G(e)||t>=2?`已查出 ${t} 处异常 · 建议${D[Math.min(2,t)]}`:`已查出 ${t} 处异常 · 还有 ${G(e)} 项待查`}return e.stage===1?G(e)?"先用放大镜检查网点，首夜误判不扣信誉。":"对比两列读数，数一数有几处不同。":e.oil<0?"加班中 · 夜末灯油仍为负会扣 1 点信誉。":!e.oil&&G(e)?"灯油用尽，继续检测将进入加班。":G(e)?`剩 ${G(e)} 项待查 · 每项耗 1 格灯油`:"检查完毕，请按异常项数盖章。"}function Js(e){return`<div class="${d.bench}">${Ct.map((t,s)=>{const a=s>=O(e),o=e.opened.includes(s),i=a?`第 ${s+1} 夜`:o?"查看":"查验";return A("tool-"+s,`${at(je[s])}<div><b>${t}</b><small>${i}</small></div>`,o?d.used:"",a)}).join("")}</div>`}function ta(){return`<div class="${d.stamps}">${D.map((e,t)=>A("stamp-"+t,`<b>${e}</b><small>${ue[t]}</small>`)).join("")}</div>`}function ea(e){const t=e.last,s=+(!t.correct&&!t.shield)+t.cost-t.healed,a=t.correct?"判断正确":t.shield?"误判已保护":"判断有误",o=st(e);return`<div class="${d.verdict}" data-correct="${t.correct}">
    <div><b>${a}</b><strong>${s>0?"信誉 −"+s:s<0?"信誉 +1":"信誉不变"}</strong></div>
    <p>${o.length?o.map(i=>ae[i]).join("、")+"异常":"全部符合标准"} · 应${D[t.expected]}${t.healed?" · 连对 +1":""}${t.cost?" · 加班 −1":""}</p>
    <span class="${d.seal}">${D[t.stamp]}</span></div>`}function sa(e,t){const s=e.phase==="report",a=!e.hp||e.round===3&&e.stage===5?"本局结算":e.round===3?"挑选强化":"下一张",o=et(e)?"免费复核":"复核 × "+e.reviews;return gt(e.phase,`
    ${Xs(e)}
    <div class="${d.caption}"><span>${B(t.museum)}</span><b>${B(t.name)}</b>${A("zoom","放大 ›")}</div>
    ${fe(t)}
    ${me(e,t)}
    ${s?ea(e)+N("next",a):Js(e)+`<div class="${d.advice}"><span>${Ks(e)}</span>${A("review",e.checked?"已复核":o,"",e.checked||!e.reviews&&!et(e))}</div>`+ta()}
  `,e.hp)}function ge(e){return`<div class="${d.route}">${oe.map((t,s)=>`<span data-done="${s<e}"><i></i>${t}</span>`).join("")}</div>`}function aa(e,t){return gt("upgrade",`
    ${zt(`第 ${e.stage} 夜 · 判对 ${e.nightRight} / 3 张 · 信誉 ${e.hp}`,"挑选一件强化")}
    ${ge(e.stage)}
    <div class="${d.options}">${ne(e).map((s,a)=>{const o=ut[s];return A("up-"+a,`${at(o.icon)}<div><b>${o.name}</b><small>${o.text}</small></div>`,d.option,!1,t===a)}).join("")}</div>
    ${Rt(["下一夜启用紫外灯，核对荧光暗纹。","下一夜启用天平，克重允许偏差 ±0.04 g。","下一夜误差收紧到 ±0.03 g，留意灯油。","最后一夜误差仅 ±0.02 g，留意灯油。"][e.stage-1])}
    ${N("upgrade",t<0?"请先选择强化":"收下并进入第 "+(e.stage+1)+" 夜",t<0)}
  `)}function oa(e,t){const s=e.phase==="won",a=de(e);return gt(e.phase,`
    ${zt(s?"五夜值守完成":"信誉耗尽 · 第 "+e.stage+" 夜",s?"黎明归档":"提前交班")}
    ${ge(s?5:e.stage-1)}
    ${$e(s?"seal":"watch")}
    <div class="${d.summary}">
      ${j("正确判单",e.right+" / "+(Y(e)+1)+" 张")}
      ${j("最高连续正确",e.best+" 张")}
      ${j(t?"练习结束":"本局奖励",t?"不扣费，不发奖":a.chips+" 卡尘"+(a.tickets?" · 1 金券":""))}
    </div>
    ${Rt("本局只核验送检副本，馆藏保持原样。")}
    ${N("claim",t?"结束练习":a.chips?"领取奖励":"结清本局")}`)}const z=(e,t,s=N("dismiss","知道了"))=>`<h2>${e}</h2><div class="${d.scroll}" data-scroll>${t}</div>${s}`;function ia(e,t){return z("藏卡精查",`<p>${B(t.card?.name??t.name)} · ${B(t.museum)}</p>
    ${fe(t,!0)}${me(e,t)}<p data-image-state>星图占位不影响判定。</p>
    <p>按住已载入的原图可移动放大镜。真伪以表内读数为准，画面只作图鉴参考。</p>`,N("dismiss","返回鉴定台"))}function na(e,t){return z("盖章 · "+D[t],`<p>你选择了「${D[t]}」，对应${ue[t]}。</p>
    ${G(e)?`<p>还有 ${G(e)} 项未查。盖章后无法改判。</p>`:""}
    ${e.checked?`<p>已查项目中有 ${le(e).length} 处异常。</p>`:""}
    ${e.oil<0&&e.round===3?"<p>本夜灯油为负，夜末会结算加班。</p>":""}
    <p>只处置游戏副本，不会消耗或删除馆藏。</p>`,Zt(Ht("dismiss","再看看"),N("confirm","确认盖章")))}function ra(e){return z("值班手册",`${j(se[e.style],oe[e.stage-1])}
    ${j("本夜已判对",e.nightRight+" 张")}${j("连续正确",e.streak+" 张")}
    ${j("复核余量",et(e)?"首夜免费":e.reviews+" 次")}
    <p>手动检查每项耗 1 格灯油，复看免费。加班仍可查验，夜末灯油为负时扣 1 点信誉。</p>
    <h3>携带强化</h3>${e.perks.map(t=>`<p><b>${ut[t].name}</b>　${t===6&&!e.shield?"已使用":ut[t].text}</p>`).join("")||"<p>过夜后从三件强化里选一件。</p>"}`)}function ca(){return z("鉴真指南",`
    <h3>怎样盖章</h3><p>左边是馆藏标准，右边是送检副本。逐行比较卡号、派系、稀有度和仪器读数。每行最多算一处异常。无异常收馆，一处暂扣，至少两处销毁。卡图、拥有数量和评级均不影响判单。</p>
    <h3>如何查验</h3><p>先用放大镜数网点。第二夜起用紫外灯照暗纹，第三夜起用天平称重。克重在当夜允许范围内均合格。未解锁项目不计异常。</p>
    <p>复核会标出已查项目的异常，这张卡后续新读数也会标记。第一夜免费复核，误判不扣信誉。之后每次误判扣 1 点，信誉归零就要交班。</p>
    <h3>灯油和强化</h3><p>每查一项耗 1 格灯油，再次查看免费。灯油用完还可加班，夜末余量为负时扣 1 点信誉。发现两处异常就可以提前盖章。过夜可选自动仪器、补油或信誉保护。</p>
    <h3>奖励与安全</h3><p>每夜三张，共五夜。练习不扣费，离开重置。正式开局花费 20 卡尘，暂离可续玩。通关得 32 卡尘和 1 金券。止步第一至第五夜分别得 0、3、6、10、14 卡尘。</p>
    <p>所有鉴定、称重和处置均为游戏模拟，不会影响真实藏卡。</p>`)}function pa(e){const t=document.createElement("section");t.className=d.overlay,t.dataset.proofRoot="",t.setAttribute("role","dialog"),t.setAttribute("aria-modal","true"),t.setAttribute("aria-label","午夜伪卡鉴真师"),t.innerHTML=Ys;const s=h=>t.querySelector(h),a=h=>s('[data-proof="'+h+'"]'),o=t.firstElementChild,i=s("[data-body]"),n=s("[data-scene]"),r=s("[data-shade]"),c=s("[data-sheet]"),l=a("mute"),p=a("exit"),y=document.activeElement,M=!!e.practice,x=matchMedia("(prefers-reduced-motion: reduce)"),v=new Ns(t,e.pool),Q=new Ws(c);let f=M?{played:0,won:0,best:0,run:null,ids:[]}:Ft(e.vault),q=f.run?.style??0,T=-1,H=-1,k=-1,S=-1,F=!1,X=e.isMuted(),Nt=0,Mt=-1,Lt=null;const Z=new Ge(e.audioHost,()=>X);function ot(){l.textContent=X?"开声音":"静音",document.hidden&&(Q.reset(),t.getAnimations?.({subtree:!0}).forEach(h=>h.cancel())),X||document.hidden?Z.pause():Z.start()}function it(h,$,u){!x.matches&&!document.hidden&&h?.animate?.($,{duration:u,easing:"ease-out"})}function R(h){Q.reset(),r.hidden&&(Lt=document.activeElement),o.inert=!0,c.innerHTML=h,c.setAttribute("aria-label",c.querySelector("h2")?.textContent||"鉴真档案"),r.hidden=!1,v.hydrate(),c.focus({preventScroll:!0})}function kt(){r.hidden||(k=S=-1,Q.reset(),r.hidden=!0,o.inert=!1,c.replaceChildren(),Lt?.focus({preventScroll:!0}),Lt=null)}function K(){const h=f.run;p.textContent=h&&!M?"‹ 暂离":"‹ 游艺",s("[data-title]").textContent=(h?"午夜鉴真":"秘库鉴宝阁")+(M?" · 练习":""),T!==(h?.stage??1)&&(T=h?.stage??1,n.innerHTML=Ae(T));const $=i.contains(document.activeElement)&&document.activeElement.dataset.proof,u=h&&(h.phase==="report"||h.phase==="inspect")?Y(h):-1,L=u>=0&&u===Mt?i.querySelector("[data-pair]"):null;if(Mt=u,h?u>=0?i.innerHTML=sa(h,v.dossier(h,f.ids)):h.phase==="upgrade"?i.innerHTML=aa(h,H):i.innerHTML=oa(h,M):i.innerHTML=Fs(f,q,M,e.vault.getWallet().chips,e.pool.length),L?s("[data-pair]").replaceWith(L):u>=0&&it(s("[data-pair]"),[{transform:"translateY(-9px)",opacity:.45},{transform:"none",opacity:1}],190),v.hydrate(),$){const _=a($);(_&&!_.matches(":disabled")?_:i.querySelector("button:not(:disabled)"))?.focus({preventScroll:!0})}}function P(h,$=0,u=[]){if(kt(),M){if(h==="claim")return nt(),!0;if(h==="start")f={...f,run:It($,q),ids:u};else{const L=f.run&&Et(f.run,h);if(!L)return!1;f.run=L}}else{const L=Ds(e.vault,f,h,q,$,u);if(!L)return f=Ft(e.vault),Mt=H=-1,K(),R(z("档案已刷新","<p>进度或余额已变化，本次操作未执行。请核对当前档案后继续。</p>")),!1;f=L,(h==="start"||h==="claim")&&e.onWalletChange()}return H=-1,K(),!0}function Gt(h,$,u=!1){if(!(h.phase!=="inspect"||$<0||$>=O(h))){if(!h.opened.includes($)){if(!h.oil&&!u){S=$,R(z("要加班查验吗？","<p>灯油已用完。如果本夜结束时灯油仍为负数，会扣 1 点信誉。本夜只扣一次。</p>",Zt(Ht("dismiss","再想想"),N("burn","继续查验"))));return}if(!P(tt+$))return}Z.play($===0?"lens":$===1?"uv":"scale"),R(z(Ct[$],Ps(f.run,$)));for(const L of c.querySelectorAll("[data-test] svg"))it(L,$===2?[{transform:"rotate(-7deg)"},{transform:"rotate(4deg)"},{transform:"none"}]:$===1?[{filter:"brightness(.3)"},{filter:"brightness(1.7)"},{filter:"none"}]:[{transform:"scale(.8)",opacity:.3},{transform:"none",opacity:1}],420)}}function Me(){if(k<0||!P(dt+k))return;const h=f.run.last;Z.play("stamp"),Z.play(h.correct?"right":h.shield?"safe":"wrong"),it(s("."+d.seal),[{transform:"translateY(-50%) rotate(-8deg) scale(2.1)",opacity:.1},{transform:"translateY(-50%) rotate(-15deg) scale(.92)",opacity:1,offset:.65},{transform:"translateY(-50%) rotate(-13deg) scale(1)"}],245),h.correct||it(s("."+d.verdict),[{transform:"translateX(0)"},{transform:"translateX(-4px)"},{transform:"translateX(3px)"},{transform:"none"}],220)}function jt(){if(!r.hidden){kt();return}const h=f.run;M&&h&&h.phase!=="won"&&h.phase!=="lost"?R(z("结束练习？","<p>离开会重置练习，正式值守的进度不受影响。</p>",Zt(Ht("dismiss","继续练习"),N("leave","离开")))):nt()}function Bt(h){if(F||document.hidden||!(h.target instanceof Element))return;const $=h.target.closest("[data-proof]");if($?.disabled)return;const u=$?.dataset.proof??(h.target.closest("[data-pair]")?"zoom":""),L=f.run;if(!r.hidden){if(!$||!c.contains($))return;u==="dismiss"?kt():u==="leave"?nt():u==="confirm"?Me():u==="burn"&&L&&S>=0&&Gt(L,S,!0);return}if(u==="exit")return jt();if(u==="mute"){X=e.onToggleMute?.()??!X,ot();return}if(u==="guide")return R(ca());const _=Number(u.split("-")[1]);if(L)if(L.phase==="inspect"||L.phase==="report"){if(u==="bag")return R(ra(L));if(u==="zoom")return R(ia(L,v.dossier(L,f.ids)));if(L.phase==="inspect"){if(u.startsWith("tool-"))return Gt(L,_);u==="review"&&P(te)&&Z.play("hint"),u.startsWith("stamp-")&&(k=_,R(na(L,_)))}else if(u==="next"&&P(ee)){const J=f.run.phase;Z.play(J==="won"?"win":J==="lost"?"loss":"paper")}}else L.phase==="upgrade"?(u.startsWith("up-")&&(H=_,Z.play("tap"),K()),u==="upgrade"&&H>=0&&P(ft+H)&&Z.play("upgrade")):u==="claim"&&(Nt=performance.now()+600,P("claim")&&!M&&Z.play("tap"));else if((u==="kit-0"||u==="kit-1")&&(q=_,Z.play("tap"),K()),u==="start"&&performance.now()>=Nt){const J=Math.random()*4294967296>>>0,Pt=Oe(e.pool,J);if(Pt.length<15)return R(z("暂无样本","<p>卡库尚未就绪，未扣除卡尘。请返回游艺厅重试。</p>"));P("start",J,Pt)&&Z.play("paper")}}function qt(h){if(F)return;if(h.key==="Escape"){h.preventDefault(),h.stopPropagation(),h.repeat||jt();return}if(h.key!=="Tab")return;const $=r.hidden?o:c,u=$.querySelectorAll("button:not(:disabled)"),L=u[0],_=u[u.length-1];!L||!_||(!$.contains(document.activeElement)||document.activeElement===$||document.activeElement===(h.shiftKey?L:_))&&(h.preventDefault(),(h.shiftKey?_:L).focus({preventScroll:!0}))}function nt(){F||(F=!0,document.removeEventListener("keydown",qt,!0),document.removeEventListener("visibilitychange",ot),t.removeEventListener("click",Bt),Z.destroy(),Q.destroy(),v.destroy(),t.remove(),e.onClose(),y?.focus({preventScroll:!0}))}return document.body.append(t),t.addEventListener("click",Bt),document.addEventListener("keydown",qt,!0),document.addEventListener("visibilitychange",ot),K(),ot(),p.focus({preventScroll:!0}),{close:nt}}export{pa as openProofOverlay};
