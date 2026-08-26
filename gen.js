/* eslint-disable */
// LINE sticker generator — chibi avatar set.
// Signature props from the reference photo: narrow black sunglasses, red crewneck
// with a dalmatian print, cream shorts, white crew socks, cream sneakers, iced coffee.
const fs = require('fs');
const path = require('path');

const OUT = path.join(__dirname, 'svg');
fs.mkdirSync(OUT, { recursive: true });

const C = {
  skin:     '#F2C69C',
  skinDk:   '#DCA97E',
  hair:     '#221C18',
  shirt:    '#C62A32',
  shirtDk:  '#9C1E25',
  shorts:   '#F0E8D9',
  shoe:     '#EFE7DC',
  shoeRed:  '#D93A3A',
  sock:     '#FDFDFB',
  glass:    '#1A1A1E',
  cupIce:   '#E8F4F8',
  coffee:   '#C79A6B',
  print:    '#F6F1E8',
  printInk: '#2A2A2C',
  line:     '#241F1C',
  blush:    '#E08D80',
  ink:      '#241F1C',
};

const FONT = "'Sarabun','Thonburi','Noto Sans Thai',sans-serif";
const S = (w) => `stroke="${C.line}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"`;

// ---------------- head ----------------
const EYE_L = 166, EYE_R = 204, EYE_Y = 76;

function eye(cx, kind) {
  switch (kind) {
    case 'sleepy':
      return `<path d="M${cx - 10},${EYE_Y - 2} q10,8 20,0" fill="none" ${S(4.5)}/>`;
    case 'happy':
      return `<path d="M${cx - 10},${EYE_Y + 4} q10,-12 20,0" fill="none" ${S(4.5)}/>`;
    case 'wide':
      return `<ellipse cx="${cx}" cy="${EYE_Y}" rx="9" ry="11" fill="${C.line}"/>` +
             `<circle cx="${cx + 3}" cy="${EYE_Y - 4}" r="3" fill="#FFFFFF"/>`;
    default:
      return `<ellipse cx="${cx}" cy="${EYE_Y}" rx="6.5" ry="9" fill="${C.line}"/>` +
             `<circle cx="${cx + 2.5}" cy="${EYE_Y - 3.5}" r="2.6" fill="#FFFFFF"/>`;
  }
}

function shades(t, onHair = false) {
  const rim = onHair ? '#A8A8B4' : C.line;
  // two wedge lenses (taller at the nose, tapering outward) joined by a keyhole bridge
  const lensL = `M142,${t + 2} L181,${t + 5} L181,${t + 18} L144,${t + 14} Z`;
  const lensR = `M228,${t + 2} L189,${t + 5} L189,${t + 18} L226,${t + 14} Z`;
  return `
  <g stroke-linejoin="round" stroke-linecap="round">
    <path d="M142,${t + 4} L129,${t + 11} M228,${t + 4} L241,${t + 11}"
          fill="none" stroke="${rim}" stroke-width="5"/>
    <path d="M181,${t + 10} Q185,${t + 6} 189,${t + 10}"
          fill="none" stroke="${rim}" stroke-width="5"/>
    <path d="${lensL}" fill="${C.glass}" stroke="${rim}" stroke-width="4.5"/>
    <path d="${lensR}" fill="${C.glass}" stroke="${rim}" stroke-width="4.5"/>
    <path d="M150,${t + 14} L164,${t + 7}" fill="none" stroke="#6E6E7C" stroke-width="3.5"/>
    <path d="M196,${t + 14} L206,${t + 9}" fill="none" stroke="#6E6E7C" stroke-width="3"/>
  </g>`;
}

function mouth(kind) {
  switch (kind) {
    case 'open':
      return `<ellipse cx="185" cy="110" rx="11" ry="9" fill="${C.line}"/>`;
    case 'yawn':
      return `<ellipse cx="185" cy="112" rx="12" ry="17" fill="${C.line}"/>` +
             `<ellipse cx="185" cy="122" rx="7" ry="6" fill="#E8737F"/>`;
    case 'flat':
      return `<path d="M175,109 h20" fill="none" ${S(4.5)}/>`;
    case 'grin':
      return `<path d="M170,103 q15,15 30,0 z" fill="${C.line}"/>`;
    case 'oh':
      return `<ellipse cx="185" cy="110" rx="7" ry="9" fill="${C.line}"/>`;
    default:
      return `<path d="M173,104 q12,13 24,0" fill="none" ${S(4.5)}/>`;
  }
}

const HEAD_PATH =
  'M185,22 C218,22 233,40 233,64 C233,82 228,96 218,106' +
  ' C207,117 196,126 185,129 C174,126 163,117 152,106' +
  ' C142,96 137,82 137,64 C137,40 152,22 185,22 Z';

const HAIR = `
  <path d="M185,4 C218,4 236,30 233,80 C230,62 226,50 218,44 C206,55 186,59 164,54
           C154,51 147,47 141,42 C136,52 138,66 137,80 C134,30 152,4 185,4 Z"
        fill="${C.hair}" ${S(4.5)}/>
  <path d="M197,17 C210,21 217,31 219,43" fill="none" stroke="#4A413A" stroke-width="5" stroke-linecap="round"/>`;

function head(o) {
  const { glasses = 'on', eyes = 'normal', mouthKind = 'smile', blush = true } = o;
  const eyesVisible = glasses !== 'on';
  return `
  <ellipse cx="134" cy="82" rx="8" ry="12" fill="${C.skin}" ${S(4)}/>
  <ellipse cx="236" cy="82" rx="8" ry="12" fill="${C.skin}" ${S(4)}/>
  <path d="${HEAD_PATH}" fill="${C.skin}" ${S(5)}/>
  ${HAIR}
  ${blush ? `<ellipse cx="153" cy="99" rx="10" ry="6" fill="${C.blush}" opacity="0.45"/>
             <ellipse cx="217" cy="99" rx="10" ry="6" fill="${C.blush}" opacity="0.45"/>` : ''}
  ${eyesVisible ? eye(EYE_L, eyes) + eye(EYE_R, eyes) : ''}
  <path d="M185,90 l5,7 h-8" fill="none" ${S(3.5)}/>
  ${glasses === 'off' ? '' : shades(glasses === 'up' ? 32 : 68, glasses === 'up')}
  ${mouth(mouthKind)}`;
}

// ---------------- body ----------------
const LEGS = `
  <rect x="141" y="238" width="33" height="58" rx="13" fill="${C.skin}" ${S(5)}/>
  <rect x="196" y="238" width="33" height="58" rx="13" fill="${C.skin}" ${S(5)}/>
  <rect x="139" y="272" width="36" height="24" rx="7" fill="${C.sock}" ${S(5)}/>
  <rect x="195" y="272" width="36" height="24" rx="7" fill="${C.sock}" ${S(5)}/>`;

function shoe(cx) {
  return `
  <g>
    <path d="M${cx - 28},308 C${cx - 30},296 ${cx - 20},290 ${cx},290
             C${cx + 22},290 ${cx + 30},298 ${cx + 30},308
             C${cx + 30},316 ${cx + 18},319 ${cx},319
             C${cx - 18},319 ${cx - 28},316 ${cx - 28},308 Z" fill="${C.shoe}" ${S(5)}/>
    <path d="M${cx + 6},292 C${cx + 16},296 ${cx + 23},301 ${cx + 26},309"
          fill="none" stroke="${C.shoeRed}" stroke-width="6" stroke-linecap="round"/>
    <path d="M${cx - 20},310 C${cx - 12},303 ${cx - 2},301 ${cx + 8},305"
          fill="none" stroke="${C.printInk}" stroke-width="5" stroke-linecap="round"/>
    <path d="M${cx - 28},312 C${cx - 8},318 ${cx + 16},318 ${cx + 30},311" fill="none" ${S(3.5)}/>
  </g>`;
}

const SHORTS = `
  <path d="M124,216 L246,216 L250,262 L200,262 L185,236 L170,262 L120,262 Z"
        fill="${C.shorts}" ${S(5)}/>`;

const PRINT = `
  <g>
    <path d="M152,158 q33,-9 66,0" fill="none" stroke="${C.printInk}" stroke-width="4.5" stroke-linecap="round"/>
    <ellipse cx="190" cy="184" rx="21" ry="11" fill="${C.print}" stroke="${C.printInk}" stroke-width="3.5"/>
    <circle cx="167" cy="177" r="10" fill="${C.print}" stroke="${C.printInk}" stroke-width="3.5"/>
    <path d="M160,169 q-6,-8 -1,-11 q6,2 8,8" fill="${C.print}" stroke="${C.printInk}" stroke-width="3"/>
    <path d="M210,178 l11,-7 -2,11 z" fill="${C.printInk}"/>
    <circle cx="185" cy="181" r="3" fill="${C.printInk}"/>
    <circle cx="197" cy="187" r="2.4" fill="${C.printInk}"/>
    <circle cx="204" cy="179" r="2" fill="${C.printInk}"/>
    <path d="M154,204 q32,9 64,0" fill="none" stroke="${C.printInk}" stroke-width="4.5" stroke-linecap="round"/>
  </g>`;

const TORSO = `
  <rect x="173" y="118" width="24" height="28" rx="5" fill="${C.skin}" ${S(5)}/>
  <path d="M136,140 C120,148 116,178 118,212 L124,228 C160,238 210,238 246,228
           L252,212 C254,178 250,148 234,140 C216,132 154,132 136,140 Z"
        fill="${C.shirt}" ${S(5)}/>
  <path d="M161,139 C172,154 198,154 209,139" fill="none" stroke="${C.shirtDk}" stroke-width="8" stroke-linecap="round"/>
  <path d="M124,222 C160,232 210,232 246,222" fill="none" stroke="${C.shirtDk}" stroke-width="9" stroke-linecap="round"/>
  ${PRINT}`;

function limb(d) {
  return `<path d="${d}" fill="none" stroke="${C.line}" stroke-width="27" stroke-linecap="round"/>` +
         `<path d="${d}" fill="none" stroke="${C.shirt}" stroke-width="19" stroke-linecap="round"/>`;
}
const hand = (x, y, r = 12) =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${C.skin}" ${S(4.5)}/>`;

const ARM_L_REST = limb('M132,150 C116,174 114,202 120,222') + hand(121, 230);
const ARM_R_REST = limb('M238,150 C254,174 256,202 250,222') + hand(249, 230);

function arms(kind) {
  switch (kind) {
    case 'wave':
      return ARM_L_REST + limb('M238,150 C264,140 276,116 274,96') + hand(274, 86, 13);
    case 'thumbsup':
      return ARM_L_REST + limb('M238,152 C252,176 248,198 228,198') +
             hand(220, 196, 13) + `<ellipse cx="218" cy="180" rx="6" ry="10" fill="${C.skin}" ${S(4)}/>`;
    case 'wai':
      return limb('M132,152 C138,178 158,192 172,190') + limb('M238,152 C232,178 212,192 198,190') +
             `<ellipse cx="177" cy="182" rx="11" ry="21" transform="rotate(-14 177 182)" fill="${C.skin}" ${S(4.5)}/>` +
             `<ellipse cx="193" cy="182" rx="11" ry="21" transform="rotate(14 193 182)" fill="${C.skin}" ${S(4.5)}/>`;
    case 'cup':
      return limb('M132,152 C138,180 152,202 166,208') + limb('M238,152 C232,180 218,202 204,208');
    case 'yawn':
      return ARM_L_REST + limb('M238,152 C252,140 238,118 216,112') + hand(208, 110, 13);
    case 'shrug':
      return limb('M132,150 C108,158 98,178 100,194') + hand(99, 202, 13) +
             limb('M238,150 C262,158 272,178 270,194') + hand(271, 202, 13);
    case 'wait':
      return ARM_L_REST + limb('M238,152 C250,178 240,200 220,202') + hand(210, 200, 16);
    case 'beckon':
      return ARM_L_REST + limb('M238,150 C262,146 270,128 264,112') + hand(262, 104, 13);
    default:
      return ARM_L_REST + ARM_R_REST;
  }
}

// ---------------- props ----------------
const CUP = `
  <g>
    <path d="M190,166 L196,142" fill="none" ${S(9)}/>
    <path d="M190,166 L196,142" fill="none" stroke="#F7F7F5" stroke-width="5" stroke-linecap="round"/>
    <path d="M167,186 L203,186 L198,230 C197,236 173,236 172,230 Z" fill="${C.cupIce}" ${S(4.5)}/>
    <path d="M170,206 L200,206 L197,229 C196,235 174,235 173,229 Z" fill="${C.coffee}"/>
    <ellipse cx="185" cy="186" rx="18" ry="5.5" fill="#F4FBFD" ${S(4)}/>
  </g>`;

const WAVE_LINES = `
  <g fill="none" ${S(4.5)}>
    <path d="M292,80 q9,-10 0,-20"/>
    <path d="M304,86 q13,-14 0,-28"/>
  </g>`;

const BECKON_LINES = `
  <g fill="none" ${S(4.5)}>
    <path d="M284,96 q9,-8 0,-16"/>
    <path d="M296,100 q13,-12 0,-24"/>
  </g>`;

const ZZZ = `
  <g fill="${C.line}" font-family="${FONT}" font-weight="800">
    <text x="252" y="56" font-size="30">z</text>
    <text x="276" y="28" font-size="22">z</text>
  </g>`;

const QMARK = `
  <text x="256" y="60" font-family="${FONT}" font-weight="800" font-size="52"
        fill="${C.line}" stroke="#FFFFFF" stroke-width="9" paint-order="stroke">?</text>`;

// ---------------- assembly ----------------
function person(o = {}) {
  const { armKind = 'rest', back = '', front = '', headOnly = false } = o;
  if (headOnly) return `${back}${head(o)}${front}`;
  return `
  ${back}
  ${LEGS}
  ${shoe(157)}
  ${shoe(213)}
  ${SHORTS}
  ${TORSO}
  ${arms(armKind)}
  ${head(o)}
  ${front}`;
}

// artwork bbox: x 85..310, y 8..320
const FIT = 'translate(185,6) scale(0.76) translate(-200.5,-4)';

function caption(txt, size) {
  return `<text x="185" y="300" text-anchor="middle" font-family="${FONT}" font-weight="800"
    font-size="${size}" fill="${C.ink}" stroke="#FFFFFF" stroke-width="11"
    paint-order="stroke" stroke-linejoin="round">${txt}</text>`;
}

function stickerSvg(item) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="370" height="320" viewBox="0 0 370 320">
  <g transform="${FIT}">${person(item)}</g>
  ${caption(item.text, item.size || 38)}
</svg>`;
}

const items = [
  { file: '01-sawasdee',  text: 'สวัสดีครับ',    size: 40, armKind: 'wave',     mouthKind: 'grin',  front: WAVE_LINES },
  { file: '02-ok-loei',   text: 'โอเคเลย',       size: 42, armKind: 'thumbsup', mouthKind: 'smile' },
  { file: '03-khob-khun', text: 'ขอบคุณครับ',    size: 40, armKind: 'wai',      mouthKind: 'smile' },
  { file: '04-kafae',     text: 'ขอกาแฟก่อน',    size: 38, armKind: 'cup',      mouthKind: 'smile', front: CUP },
  { file: '05-nguang',    text: 'ง่วงแล้ว',      size: 42, armKind: 'yawn',     mouthKind: 'yawn',  glasses: 'up', eyes: 'sleepy', front: ZZZ },
  { file: '06-eh-yangai', text: 'เอ๊ะ ยังไงนะ',  size: 38, armKind: 'shrug',    mouthKind: 'oh',    glasses: 'up', eyes: 'wide',   front: QMARK },
  { file: '07-ror-paep',  text: 'รอแป๊บนึง',     size: 40, armKind: 'wait',     mouthKind: 'flat' },
  { file: '08-pai-kin',   text: 'ไปกินข้าวกัน',  size: 38, armKind: 'beckon',   mouthKind: 'grin',  front: BECKON_LINES },
];

items.forEach((it) => fs.writeFileSync(path.join(OUT, `${it.file}.svg`), stickerSvg(it)));

fs.writeFileSync(path.join(OUT, 'main.svg'),
  `<svg xmlns="http://www.w3.org/2000/svg" width="240" height="240" viewBox="34 4 320 320">` +
  `${person({ armKind: 'wave', mouthKind: 'grin' })}</svg>`);

fs.writeFileSync(path.join(OUT, 'tab.svg'),
  `<svg xmlns="http://www.w3.org/2000/svg" width="96" height="74" viewBox="99 -2 173 133">` +
  `${person({ headOnly: true, mouthKind: 'smile' })}</svg>`);

console.log(`generated ${items.length + 2} svg files -> ${OUT}`);
