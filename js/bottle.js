// 병·쓰레기 SVG 생성. viewBox 0 0 60 120, 아래쪽 중앙(30,120)이 기준점.

export const GLASS = {
  clear: '#e9f1f5',
  green: '#cfe8c6',
  sky: '#cfe3f3',
  amber: '#ecd3a8',
  pink: '#f4d1dc',
  violet: '#dcd3f1',
  coral: '#f7cdb8',
  navy: '#b7c3e0',
};

const CORK = {
  cork: '#b88a5a',
  wax: '#b5523b',
  ribbon: '#5b8fc7',
  seaglass: '#8fd0c8',
  charm: '#c23b2e', // 합격 부적의 붉은 실·글씨
};

const GLASS_EDGE = '#8a98a5';

// 꾸미기 선택지 (06 화면). locked는 수집품으로 해금되는 항목.
export const OPTIONS = {
  shape: [
    { value: 'wine', label: '둥근 와인병' },
    { value: 'vial', label: '작은 약병' },
    { value: 'milk', label: '우유병' },
    { value: 'jam', label: '잼 병' },
  ],
  color: [
    { value: 'clear', label: '투명' },
    { value: 'green', label: '연두' },
    { value: 'sky', label: '하늘' },
    { value: 'amber', label: '호박색' },
    { value: 'pink', label: '분홍' },
    { value: 'violet', label: '라벤더' },
    { value: 'coral', label: '노을빛' },
    { value: 'navy', label: '밤바다' },
  ],
  cork: [
    { value: 'cork', label: '코르크' },
    { value: 'wax', label: '왁스 봉인' },
    { value: 'ribbon', label: '리본' },
    { value: 'seaglass', label: '바다유리 장식', locked: true },
    { value: 'charm', label: '합격 부적' },
  ],
  inside: [
    { value: 'none', label: '없음' },
    { value: 'flower', label: '말린 꽃' },
    { value: 'shell', label: '조개껍데기' },
    { value: 'stardust', label: '별모래', locked: true },
  ],
};

export const DEFAULT_LOOK = { shape: 'wine', color: 'clear', cork: 'cork', inside: 'none' };

export function optionLabel(part, value) {
  return OPTIONS[part].find((o) => o.value === value)?.label || '';
}

// mouth: 입구 y, neck: 목 좌우 x, body: 몸통 상자(종이·넣을 것 배치용), hl: 하이라이트 선
const SHAPES = {
  wine: {
    d: 'M25 16 L35 16 L35 46 C35 56 52 58 52 72 L52 112 Q52 118 46 118 L14 118 Q8 118 8 112 L8 72 C8 58 25 56 25 46 Z',
    mouth: 16, neck: [25, 35], body: { top: 66, bottom: 116, l: 8, r: 52 },
    hl: 'M14 76 C13 88 13 100 14 110',
  },
  vial: {
    d: 'M26 50 L34 50 L34 58 C34 62 42 62 42 68 L42 112 Q42 118 36 118 L24 118 Q18 118 18 112 L18 68 C18 62 26 62 26 58 Z',
    mouth: 50, neck: [26, 34], body: { top: 68, bottom: 116, l: 18, r: 42 },
    hl: 'M22 72 C21.5 86 21.5 100 22 110',
  },
  milk: {
    d: 'M22 28 L38 28 L38 38 C38 46 48 48 48 58 L48 112 Q48 118 42 118 L18 118 Q12 118 12 112 L12 58 C12 48 22 46 22 38 Z',
    mouth: 28, neck: [22, 38], body: { top: 58, bottom: 116, l: 12, r: 48 },
    hl: 'M17 62 C16 78 16 96 17 110',
  },
  jam: {
    d: 'M14 56 L46 56 L46 62 L50 66 L50 112 Q50 118 44 118 L16 118 Q10 118 10 112 L10 66 L14 62 Z',
    mouth: 56, neck: [14, 46], body: { top: 66, bottom: 116, l: 10, r: 50 },
    hl: 'M15 70 C14.5 84 14.5 98 15 110',
  },
};

let uid = 0;

export function bottleSVG({ shape = 'wine', color = 'clear', cork = 'cork', inside = 'none' } = {}) {
  const s = SHAPES[shape] || SHAPES.wine;
  const glass = GLASS[color] || GLASS.clear;
  const clipId = `bclip${++uid}`;
  return `<svg viewBox="0 0 60 120" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <defs><clipPath id="${clipId}"><path d="${s.d}"/></clipPath></defs>
  <path d="${s.d}" fill="${glass}" fill-opacity=".6"/>
  <g clip-path="url(#${clipId})">${insideSVG(inside, s.body)}${paperSVG(s.body)}</g>
  <path d="${s.d}" fill="${glass}" fill-opacity=".3" stroke="${GLASS_EDGE}" stroke-width="1.6" stroke-linejoin="round"/>
  <path d="${s.hl}" fill="none" stroke="#fff" stroke-opacity=".75" stroke-width="3" stroke-linecap="round"/>
  ${corkSVG(cork, s)}
</svg>`;
}

// 돌돌 만 종이
function paperSVG(b) {
  const cx = (b.l + b.r) / 2;
  const h = (b.bottom - b.top) * 0.62;
  const w = Math.min(14, (b.r - b.l) * 0.42);
  const y = b.top + (b.bottom - b.top) * 0.12;
  const cy = y + h / 2;
  return `<g transform="rotate(-14 ${cx} ${cy})">
    <rect x="${cx - w / 2}" y="${y}" width="${w}" height="${h}" rx="${w / 2.4}" fill="#f6efdd" stroke="#d6c8aa" stroke-width="1"/>
    <path d="M${cx - w / 2 + 2} ${y + 3} L${cx - w / 2 + 2} ${y + h - 3}" stroke="#e2d6bb" stroke-width="1.2"/>
    <rect x="${cx - w / 2 - 0.5}" y="${cy - 1.5}" width="${w + 1}" height="3" fill="#a07a56"/>
  </g>`;
}

function insideSVG(kind, b) {
  const y = b.bottom - 1;
  const cx = (b.l + b.r) / 2;
  if (kind === 'flower') {
    return `<g stroke-linecap="round">
      <path d="M${cx - 6} ${y} Q${cx - 8} ${y - 10} ${cx - 10} ${y - 18}" stroke="#7c9a62" stroke-width="1.4" fill="none"/>
      <path d="M${cx + 4} ${y} Q${cx + 6} ${y - 8} ${cx + 9} ${y - 14}" stroke="#7c9a62" stroke-width="1.4" fill="none"/>
      <circle cx="${cx - 10}" cy="${y - 19}" r="3.2" fill="#d98fa0"/>
      <circle cx="${cx - 10}" cy="${y - 19}" r="1.2" fill="#f0c36b"/>
      <circle cx="${cx + 9}" cy="${y - 15}" r="2.6" fill="#c9a3d6"/>
      <circle cx="${cx + 9}" cy="${y - 15}" r="1" fill="#f0c36b"/>
    </g>`;
  }
  if (kind === 'shell') {
    const x = b.l + 6;
    return `<g>
      <path d="M${x} ${y} L${x + 12} ${y} Q${x + 13} ${y - 9} ${x + 6} ${y - 11} Q${x - 1} ${y - 9} ${x} ${y} Z" fill="#f2d4c4" stroke="#c89a86" stroke-width=".9"/>
      <path d="M${x + 6} ${y} L${x + 6} ${y - 10} M${x + 3} ${y} L${x + 4} ${y - 9} M${x + 9} ${y} L${x + 8} ${y - 9}" stroke="#c89a86" stroke-width=".7"/>
    </g>`;
  }
  if (kind === 'stardust') {
    const dots = [[-12, -3, 1.4], [-6, -6, 1], [-1, -2, 1.6], [5, -5, 1.1], [10, -2, 1.3], [-9, -9, .9], [7, -10, .9], [1, -8, 1.2]];
    return `<g>${dots.map(([dx, dy, r], i) =>
      `<circle cx="${cx + dx}" cy="${y + dy}" r="${r}" fill="${i % 3 === 0 ? '#ffffff' : '#e8c66a'}"/>`).join('')}
      <path d="M${cx + 2} ${y - 16} l1 2.4 2.4 1-2.4 1-1 2.4-1-2.4-2.4-1 2.4-1z" fill="#e8c66a"/>
    </g>`;
  }
  return '';
}

function corkSVG(kind, s) {
  const [l, r] = s.neck;
  const w = r - l;
  const m = s.mouth;
  const c = CORK[kind] || CORK.cork;
  if (kind === 'wax') {
    return `<g>
      <path d="M${l - 2} ${m - 6} Q${l - 2} ${m - 9} ${l + 1} ${m - 9} L${r - 1} ${m - 9} Q${r + 2} ${m - 9} ${r + 2} ${m - 6}
        L${r + 2} ${m + 6} Q${r + 1} ${m + 10} ${r - 1} ${m + 6} L${r - 3} ${m + 3} Q${r - 6} ${m + 8} ${r - 8} ${m + 3}
        L${l + 4} ${m + 3} Q${l + 2} ${m + 12} ${l} ${m + 5} L${l - 2} ${m + 4} Z" fill="${c}"/>
      <ellipse cx="${(l + r) / 2}" cy="${m - 7}" rx="${w / 2 - 1}" ry="1.4" fill="#fff" fill-opacity=".25"/>
    </g>`;
  }
  if (kind === 'ribbon') {
    const by = m + 7;
    return `<g>
      <rect x="${l - 1}" y="${m - 9}" width="${w + 2}" height="12" rx="2" fill="${CORK.cork}"/>
      <rect x="${l - 0.5}" y="${by}" width="${w + 1}" height="4" fill="${c}"/>
      <path d="M${r} ${by + 2} q6 -6 9 -1 q-3 4 -9 1 z M${r} ${by + 2} q7 3 6 7 q-5 0 -6 -7 z" fill="${c}"/>
      <path d="M${r} ${by + 2} l3 10 M${r} ${by + 2} l7 8" stroke="${c}" stroke-width="1.6" stroke-linecap="round"/>
    </g>`;
  }
  if (kind === 'charm') {
    // 코르크 + 목에 감은 붉은 실 + 옆에 매달린 노란 부적(세로로 "합격")
    const ty = m + 9;
    const tx = r + 2;
    return `<g>
      <rect x="${l - 1}" y="${m - 9}" width="${w + 2}" height="12" rx="2" fill="${CORK.cork}"/>
      <rect x="${l - 0.5}" y="${m + 4}" width="${w + 1}" height="2.4" fill="${c}"/>
      <path d="M${r} ${m + 5.2} Q${tx + 4} ${m + 5} ${tx + 6} ${ty}" fill="none" stroke="${c}" stroke-width="1.2" stroke-linecap="round"/>
      <g transform="rotate(6 ${tx + 6} ${ty})">
        <rect x="${tx}" y="${ty}" width="12" height="21" rx="1" fill="#f3d36b" stroke="${c}" stroke-width="1"/>
        <rect x="${tx + 1.6}" y="${ty + 1.6}" width="8.8" height="17.8" fill="none" stroke="${c}" stroke-width=".6"/>
        <text x="${tx + 6}" y="${ty + 9.2}" text-anchor="middle" font-size="6.4" font-weight="700" fill="${c}"
          font-family="'Noto Sans KR', sans-serif">합</text>
        <text x="${tx + 6}" y="${ty + 16.6}" text-anchor="middle" font-size="6.4" font-weight="700" fill="${c}"
          font-family="'Noto Sans KR', sans-serif">격</text>
      </g>
    </g>`;
  }
  if (kind === 'seaglass') {
    return `<g>
      <rect x="${l - 1.5}" y="${m - 8}" width="${w + 3}" height="11" rx="4" fill="${c}" stroke="#5fa79e" stroke-width="1"/>
      <path d="M${(l + r) / 2 - 4} ${m - 8} L${(l + r) / 2 - 2} ${m - 14} L${(l + r) / 2 + 3} ${m - 13} L${(l + r) / 2 + 4} ${m - 8} Z" fill="#bfe6e1" stroke="#5fa79e" stroke-width="1"/>
      <path d="M${l + 1} ${m - 5} L${l + 4} ${m - 5}" stroke="#fff" stroke-opacity=".7" stroke-width="1.4" stroke-linecap="round"/>
    </g>`;
  }
  return `<g>
    <rect x="${l - 1}" y="${m - 9}" width="${w + 2}" height="12" rx="2" fill="${c}"/>
    <circle cx="${l + w * 0.3}" cy="${m - 5}" r=".9" fill="#946b44"/>
    <circle cx="${l + w * 0.7}" cy="${m - 2}" r=".8" fill="#946b44"/>
    <circle cx="${l + w * 0.55}" cy="${m - 7}" r=".6" fill="#946b44"/>
  </g>`;
}

// 바다가 보낸 병 전용: 목이 긴 둥근 플라스크, 깊은 청록 유리, 금색 밧줄·매듭, 빨간 밀랍 인장, 별 마개, 떠다니는 빛 구슬.
// 일반 병과 같은 viewBox(0 0 60 120, 아래쪽 가운데 기준). 바다에서는 1.6배 크게 그린다.
export function seaBottleSVG() {
  const n = ++uid;
  // 몸통: 목(x 25.5~34.5) → 반지름 27인 구(중심 30, 86)
  const body = 'M25.5 22 L34.5 22 L34.5 59.4 A27 27 0 1 1 25.5 59.4 Z';
  const orbs = [[21, 96, 2.2, 5.2], [37, 100, 1.6, 6.4], [30, 78, 1.8, 4.6], [40, 84, 1.3, 7]]
    .map(([cx, cy, r, dur], i) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="url(#sOrb${n})">
      <animate attributeName="cy" values="${cy};${cy - 7};${cy}" dur="${dur}s" begin="${-i * 1.3}s" repeatCount="indefinite"/>
      <animate attributeName="opacity" values=".55;1;.55" dur="${dur * 0.7}s" begin="${-i}s" repeatCount="indefinite"/>
    </circle>`).join('');
  return `<svg viewBox="0 0 60 120" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <defs>
    <linearGradient id="sGlass${n}" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#3a9ea4" stop-opacity=".78"/>
      <stop offset=".55" stop-color="#1d6f78" stop-opacity=".86"/>
      <stop offset="1" stop-color="#0b3e46" stop-opacity=".95"/>
    </linearGradient>
    <radialGradient id="sOrb${n}">
      <stop offset="0" stop-color="#fffbe6"/>
      <stop offset=".5" stop-color="#ffe7a3" stop-opacity=".8"/>
      <stop offset="1" stop-color="#ffd27a" stop-opacity="0"/>
    </radialGradient>
    <clipPath id="sClip${n}"><path d="${body}"/></clipPath>
  </defs>
  <path d="${body}" fill="url(#sGlass${n})"/>
  <g clip-path="url(#sClip${n})">
    <g transform="rotate(-18 30 88)">
      <rect x="25" y="70" width="10" height="30" rx="4" fill="#f3e6c4" stroke="#cdb88a" stroke-width=".8"/>
      <rect x="24.6" y="83.5" width="10.8" height="2.4" fill="#b98a3c"/>
    </g>
    ${orbs}
  </g>
  <path d="${body}" fill="none" stroke="#0a3a40" stroke-width="1.4" stroke-linejoin="round"/>
  <path d="M10 80 C8 92 12 104 20 109" fill="none" stroke="#e8fbff" stroke-opacity=".55" stroke-width="2.6" stroke-linecap="round"/>
  <path d="M27.5 26 L27.5 52" stroke="#e8fbff" stroke-opacity=".45" stroke-width="1.6" stroke-linecap="round"/>
  <!-- 입구 테두리 -->
  <rect x="24.3" y="19.5" width="11.4" height="4" rx="1.6" fill="#1d6f78" stroke="#0a3a40" stroke-width="1"/>
  <!-- 금색 밧줄과 매듭 -->
  <g stroke="#d9a441" stroke-width="2.1" stroke-linecap="round" fill="none">
    <path d="M24.8 41 L35.2 44.5 M24.8 44.5 L35.2 48 M24.8 48 L35.2 51.5"/>
    <path d="M35.4 46 q6 1 5 7 q-1 5 -4 9 M35.4 46 q3 4 7 5"/>
  </g>
  <circle cx="35.8" cy="46.2" r="2.3" fill="#e9b858" stroke="#a87a26" stroke-width=".8"/>
  <!-- 빨간 밀랍 인장 (가운데 물결 문양) -->
  <path d="M30 82.5 q4.2 -.6 6.3 2.6 q2 3.4 -.3 6.6 q-2.6 3 -6.4 2.4 q-4.1 -.9 -5.3 -4.6 q-.8 -4 2.3 -6.1 q1.6 -.9 3.4 -.9 z" fill="#b5302a" stroke="#8a1f1a" stroke-width=".8"/>
  <path d="M25.8 88.4 q1.4 -1.6 2.8 0 t2.8 0 t2.8 0" fill="none" stroke="#f3c7b8" stroke-width="1.1" stroke-linecap="round"/>
  <!-- 별 마개 -->
  <path d="M30 4.5 l2.2 4.6 5 .7 -3.6 3.5 .9 5 -4.5 -2.4 -4.5 2.4 .9 -5 -3.6 -3.5 5 -.7 z" fill="#f0c860" stroke="#a87a26" stroke-width=".9" stroke-linejoin="round"/>
</svg>`;
}

// 크리스마스 밤에 산타가 떨어뜨리는 병: 깊은 초록 유리, 산타 모자 마개, 빨간 리본과 호랑가시잎,
// 안에는 반짝이는 꼬마전구 줄과 돌돌 만 편지. viewBox는 일반 병과 같고 바다에서는 1.6배 크게 그린다.
export function xmasBottleSVG() {
  const n = ++uid;
  const body = 'M25 30 L35 30 L35 44 Q50 50 50 66 L50 106 Q50 116 40 116 L20 116 Q10 116 10 106 L10 66 Q10 50 25 44 Z';
  const bulbs = [[15, 70, '#ff6b5e'], [22, 75, '#ffd76a'], [29, 72, '#fff4d6'], [36, 77, '#7fe0a8'], [43, 73, '#ff6b5e'],
    [16, 96, '#ffd76a'], [24, 100, '#7fe0a8'], [33, 97, '#ff6b5e'], [41, 101, '#fff4d6']]
    .map(([cx, cy, c], i) => `<circle cx="${cx}" cy="${cy}" r="1.9" fill="${c}">
      <animate attributeName="opacity" values="1;.35;1" dur="${(1.4 + (i % 3) * 0.5).toFixed(1)}s" begin="${(-i * 0.37).toFixed(2)}s" repeatCount="indefinite"/>
    </circle>`).join('');
  return `<svg viewBox="0 0 60 120" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <defs>
    <linearGradient id="xGlass${n}" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#3f9a72" stop-opacity=".8"/>
      <stop offset=".6" stop-color="#1f6b4c" stop-opacity=".88"/>
      <stop offset="1" stop-color="#0f3f2c" stop-opacity=".95"/>
    </linearGradient>
    <clipPath id="xClip${n}"><path d="${body}"/></clipPath>
  </defs>
  <path d="${body}" fill="url(#xGlass${n})"/>
  <g clip-path="url(#xClip${n})">
    <path d="M8 68 Q15 74 22 73 T36 75 T52 71 M8 94 Q16 100 24 98 T40 99 T52 97" fill="none" stroke="#183a2a" stroke-width=".9"/>
    <g transform="rotate(-12 30 86)">
      <rect x="24" y="74" width="12" height="26" rx="4.5" fill="#f6ecd2" stroke="#cdb88a" stroke-width=".8"/>
      <rect x="23.6" y="85" width="12.8" height="3" fill="#c23b2e"/>
    </g>
    ${bulbs}
  </g>
  <path d="${body}" fill="none" stroke="#0d3324" stroke-width="1.4" stroke-linejoin="round"/>
  <path d="M14 66 C13 80 13 94 15 106" fill="none" stroke="#eafff3" stroke-opacity=".5" stroke-width="2.6" stroke-linecap="round"/>
  <path d="M27.4 32 L27.4 42" stroke="#eafff3" stroke-opacity=".45" stroke-width="1.5" stroke-linecap="round"/>
  <!-- 어깨에 쌓인 눈 -->
  <path d="M25.4 44.6 Q19 47 14 54 Q18 51.5 21 53 Q23 50 26.5 50.5 Z M34.6 44.6 Q41 47 46 54 Q42 51.5 39 53 Q37 50 33.5 50.5 Z" fill="#ffffff" fill-opacity=".92"/>
  <!-- 빨간 리본과 호랑가시잎 -->
  <rect x="24.2" y="36" width="11.6" height="3.6" rx="1" fill="#c23b2e"/>
  <path d="M30 37.8 q-7 -6 -9.5 -1.5 q-1.4 4 9.5 1.5 z M30 37.8 q7 -6 9.5 -1.5 q1.4 4 -9.5 1.5 z" fill="#d8443a" stroke="#8f2219" stroke-width=".7"/>
  <path d="M29 38.6 l-3.5 8.5 l2.2 -1 l.6 2.4 z M31 38.6 l3.5 8.5 l-2.2 -1 l-.6 2.4 z" fill="#c23b2e" stroke="#8f2219" stroke-width=".6"/>
  <path d="M30 40 q-5.5 -1 -8.5 3 q2.4 -.3 2.4 1.4 q2.4 -1.6 6.1 -4.4 z M30 40 q5.5 -1 8.5 3 q-2.4 -.3 -2.4 1.4 q-2.4 -1.6 -6.1 -4.4 z" fill="#2f7a3f" stroke="#1d4f28" stroke-width=".5"/>
  <circle cx="28.6" cy="38.6" r="1.5" fill="#e2312b"/><circle cx="31.4" cy="38.6" r="1.5" fill="#e2312b"/><circle cx="30" cy="36.6" r="1.5" fill="#e2312b"/>
  <!-- 산타 모자 마개 -->
  <path d="M23.6 28 Q24 14 33 9 Q38 7 41.5 12 Q36 12 35.5 17 Q35.6 22 36.6 28 Z" fill="#cf3a2f" stroke="#8f2219" stroke-width=".8" stroke-linejoin="round"/>
  <rect x="22.4" y="26" width="15.2" height="5.4" rx="2.7" fill="#fbf7ee" stroke="#d9d2c2" stroke-width=".7"/>
  <circle cx="42" cy="12.6" r="3.2" fill="#fbf7ee" stroke="#d9d2c2" stroke-width=".7"/>
</svg>`;
}

// 산타 썰매: 앞(오른쪽)에 순록 둘, 뒤에 썰매와 산타. 밤하늘에서도 보이게 따뜻한 색으로.
export function santaSVG() {
  const deer = (x) => `<g transform="translate(${x} 0)">
    <path d="M0 30 q10 -6 22 -2 q4 1 6 -3 l2 -6 q1 -2 3 -1 l3 1 q2 1 0 3 l-3 2 q-2 5 -4 9 q-3 6 -12 6 q-10 0 -17 -5 z" fill="#a8744a"/>
    <path d="M4 34 l-5 9 M10 35 l-2 10 M22 34 l4 9 M26 32 l6 7" stroke="#7d5232" stroke-width="2.2" stroke-linecap="round"/>
    <path d="M31 19 l-2 -7 m1 3 l-4 -2 M33 19 l3 -7 m-1.5 3.5 l4 -1.5" stroke="#d9b98a" stroke-width="1.6" stroke-linecap="round" fill="none"/>
  </g>`;
  return `<svg viewBox="0 0 170 60" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <path d="M60 36 Q90 30 104 30 M60 38 Q100 38 140 30" stroke="#f1c760" stroke-width="1.2" fill="none"/>
  ${deer(96)}${deer(128)}
  <circle cx="166.5" cy="17.5" r="2.6" fill="#ff4a3d"><animate attributeName="opacity" values="1;.5;1" dur="1s" repeatCount="indefinite"/></circle>
  <circle cx="30" cy="22" r="9" fill="#8a6440"/>
  <circle cx="42" cy="24" r="6" fill="#d44134"/>
  <circle cx="44" cy="15" r="4.4" fill="#f4d3b5"/>
  <path d="M40 17 q4 8 8 0 z" fill="#fbf7ee"/>
  <path d="M39.6 13 q3 -8 9 -3 q2 2 3.6 4.6 z" fill="#d44134"/><circle cx="52" cy="15" r="1.8" fill="#fbf7ee"/>
  <path d="M14 26 L62 26 Q66 26 64 34 Q61 44 46 44 L22 44 Q12 44 12 34 Z" fill="#c23b2e" stroke="#8f2219" stroke-width="1"/>
  <path d="M15 30 L61 30" stroke="#f1c760" stroke-width="1.6"/>
  <path d="M8 50 L60 50 Q68 50 70 44" stroke="#f1c760" stroke-width="2.2" fill="none" stroke-linecap="round"/>
  <path d="M22 44 L22 50 M50 44 L50 50" stroke="#f1c760" stroke-width="1.8"/>
</svg>`;
}

// 바다·편지·보관함·카드에서 특별한 병 그리기 (key: 바다가 보낸 병 단계 또는 'xmas')
export function specialBottleSVG(key) {
  return key === 'xmas' ? xmasBottleSVG() : seaBottleSVG();
}

export const TRASH_KINDS = ['pet', 'vinyl', 'can'];

export const TRASH_NAMES = { pet: '페트병', vinyl: '비닐', can: '녹슨 캔' };

export function trashSVG(kind) {
  if (kind === 'vinyl') {
    return `<svg viewBox="0 0 60 120" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <path d="M12 72 Q10 66 16 62 L18 54 Q20 46 24 54 L24 62 L36 62 L36 54 Q40 46 42 54 L44 62 Q50 66 48 74
    L50 104 Q46 116 36 112 Q30 118 22 112 Q12 116 10 104 Z" fill="#f4f6f8" fill-opacity=".8" stroke="#b8c2cb" stroke-width="1.4" stroke-linejoin="round"/>
  <path d="M18 80 Q24 86 22 98 M36 78 Q32 90 38 100" stroke="#cfd6dd" stroke-width="1.2" fill="none"/>
  <path d="M15 76 C14 86 15 96 17 104" stroke="#fff" stroke-width="2.4" stroke-linecap="round" fill="none"/>
</svg>`;
  }
  if (kind === 'can') {
    return `<svg viewBox="0 0 60 120" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <path d="M17 66 L43 66 L45 112 Q45 118 30 118 Q15 118 15 112 Z" fill="#a2683f"/>
  <ellipse cx="30" cy="66" rx="13" ry="3.5" fill="#8c8f93"/>
  <ellipse cx="30" cy="66" rx="9" ry="2" fill="#6f7276"/>
  <path d="M22 80 q4 -3 7 1 q3 4 -2 6 q-6 1 -5 -7z M33 96 q5 -2 7 3 q0 5 -6 3z M19 104 q3 0 3 4 q-3 2 -4 -1z" fill="#7c4a2a"/>
  <path d="M20 72 L19 110" stroke="#fff" stroke-opacity=".35" stroke-width="2.4" stroke-linecap="round"/>
  <path d="M16 84 L44 86" stroke="#7c4a2a" stroke-width="1"/>
</svg>`;
  }
  return `<svg viewBox="0 0 60 120" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <rect x="25" y="40" width="10" height="7" rx="1.5" fill="#3f7fb5"/>
  <path d="M26 47 L34 47 L35 54 Q44 58 43 68 L41 78 L45 86 L42 96 L44 112 Q44 118 30 118 Q16 118 16 112 L19 98 L15 88 L19 78 L17 68 Q16 58 25 54 Z"
    fill="#dfeef5" fill-opacity=".85" stroke="#8fb0c4" stroke-width="1.4" stroke-linejoin="round"/>
  <path d="M17.5 82 L43.5 84 L42 96 L18.5 94 Z" fill="#7fb2d6" fill-opacity=".7"/>
  <path d="M21 62 C20 72 21 80 20 90" stroke="#fff" stroke-width="2.4" stroke-linecap="round" fill="none" stroke-opacity=".8"/>
</svg>`;
}
