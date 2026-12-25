import { ORDERED_FACE_IDS, TILE_DEFINITIONS, type TileDefinition } from '../types/tiles';

const BLUE = '#1d4d8f';
const GREEN = '#157a4c';
const RED = '#c42828';
const GOLD = '#c68a1c';
const INK = '#1a2332';

/** Dibuja un medallón tradicional de Círculos (Tong) */
function drawDotMedallion(cx: number, cy: number, r: number, color: string, ornate = false): string {
  const innerR = +(r * 0.58).toFixed(2);
  const coreR = +(r * 0.24).toFixed(2);
  let petals = '';
  const count = ornate ? 8 : 6;
  for (let i = 0; i < count; i++) {
    const angle = (i * Math.PI * 2) / count;
    const px = +(cx + Math.cos(angle) * (r * 0.58)).toFixed(2);
    const py = +(cy + Math.sin(angle) * (r * 0.58)).toFixed(2);
    petals += `<circle cx="${px}" cy="${py}" r="${+(r * 0.13).toFixed(2)}" fill="#fffaf0" opacity="0.92"/>`;
  }

  if (ornate) {
    return `
      <g>
        <circle cx="${cx}" cy="${cy}" r="${r}" fill="${GREEN}" stroke="${INK}" stroke-width="1.8"/>
        <circle cx="${cx}" cy="${cy}" r="${+(r * 0.82).toFixed(2)}" fill="#fff9ee" stroke="${GOLD}" stroke-width="1.5"/>
        <circle cx="${cx}" cy="${cy}" r="${+(r * 0.68).toFixed(2)}" fill="${RED}"/>
        ${petals}
        <circle cx="${cx}" cy="${cy}" r="${+(r * 0.36).toFixed(2)}" fill="#fff9ee" stroke="${BLUE}" stroke-width="1.6"/>
        <circle cx="${cx}" cy="${cy}" r="${+(r * 0.2).toFixed(2)}" fill="${GOLD}"/>
      </g>
    `;
  }

  return `
    <g>
      <circle cx="${cx}" cy="${cy}" r="${r}" fill="${color}" stroke="#ffffff" stroke-width="1"/>
      <circle cx="${cx}" cy="${cy}" r="${+(r * 0.86).toFixed(2)}" fill="none" stroke="#fffaf0" stroke-width="1.3" opacity="0.75"/>
      ${petals}
      <circle cx="${cx}" cy="${cy}" r="${innerR}" fill="none" stroke="#fffaf0" stroke-width="1.1"/>
      <circle cx="${cx}" cy="${cy}" r="${coreR}" fill="#fffaf0"/>
    </g>
  `;
}

function renderDotsFace(val: number): string {
  switch (val) {
    case 1:
      return drawDotMedallion(50, 72, 31, RED, true);
    case 2:
      return (
        drawDotMedallion(50, 46, 18, GREEN) +
        drawDotMedallion(50, 96, 18, BLUE)
      );
    case 3:
      return (
        drawDotMedallion(28, 42, 14.5, BLUE) +
        drawDotMedallion(50, 71, 14.5, RED) +
        drawDotMedallion(72, 100, 14.5, GREEN)
      );
    case 4:
      return (
        drawDotMedallion(32, 47, 15, BLUE) +
        drawDotMedallion(68, 47, 15, GREEN) +
        drawDotMedallion(32, 95, 15, GREEN) +
        drawDotMedallion(68, 95, 15, BLUE)
      );
    case 5:
      return (
        drawDotMedallion(30, 44, 13.5, BLUE) +
        drawDotMedallion(70, 44, 13.5, GREEN) +
        drawDotMedallion(50, 71, 13.5, RED) +
        drawDotMedallion(30, 98, 13.5, GREEN) +
        drawDotMedallion(70, 98, 13.5, BLUE)
      );
    case 6:
      return (
        drawDotMedallion(33, 43, 12.5, GREEN) +
        drawDotMedallion(67, 43, 12.5, GREEN) +
        drawDotMedallion(33, 76, 12.5, RED) +
        drawDotMedallion(67, 76, 12.5, RED) +
        drawDotMedallion(33, 103, 12.5, RED) +
        drawDotMedallion(67, 103, 12.5, RED)
      );
    case 7:
      return (
        drawDotMedallion(26, 37, 10.5, GREEN) +
        drawDotMedallion(50, 46, 10.5, GREEN) +
        drawDotMedallion(74, 55, 10.5, GREEN) +
        drawDotMedallion(34, 80, 11.5, RED) +
        drawDotMedallion(66, 80, 11.5, RED) +
        drawDotMedallion(34, 105, 11.5, RED) +
        drawDotMedallion(66, 105, 11.5, RED)
      );
    case 8:
      return [38, 61, 84, 107]
        .map(
          (y) =>
            drawDotMedallion(34, y, 10.3, BLUE) +
            drawDotMedallion(66, y, 10.3, BLUE)
        )
        .join('');
    case 9: {
      const cols = [26, 50, 74];
      const rows = [
        { y: 42, c: BLUE },
        { y: 72, c: RED },
        { y: 102, c: GREEN }
      ];
      return rows
        .map((r) => cols.map((x) => drawDotMedallion(x, r.y, 10.5, r.c)).join(''))
        .join('');
    }
    default:
      return '';
  }
}

/** Dibuja un tallo de bambú segmentado */
function drawBambooStalk(
  cx: number,
  cy: number,
  len: number,
  color: string,
  angleDeg = 0
): string {
  const half = len / 2;
  const w = Math.max(6.2, len * 0.24);
  const hw = w / 2;
  const transform = angleDeg !== 0 ? ` transform="rotate(${angleDeg} ${cx} ${cy})"` : '';
  return `
    <g${transform}>
      <rect x="${+(cx - hw).toFixed(2)}" y="${+(cy - half).toFixed(2)}" width="${+w.toFixed(2)}" height="${+len.toFixed(2)}" rx="${+(hw * 0.85).toFixed(2)}" fill="${color}"/>
      <ellipse cx="${cx}" cy="${+(cy - half + 1.6).toFixed(2)}" rx="${+(hw * 1.12).toFixed(2)}" ry="2.1" fill="${color}"/>
      <ellipse cx="${cx}" cy="${+(cy + half - 1.6).toFixed(2)}" rx="${+(hw * 1.12).toFixed(2)}" ry="2.1" fill="${color}"/>
      <line x1="${+(cx - hw * 0.35).toFixed(2)}" y1="${+(cy - half + 3).toFixed(2)}" x2="${+(cx - hw * 0.35).toFixed(2)}" y2="${+(cy + half - 3).toFixed(2)}" stroke="#ffffff" stroke-width="1.3" opacity="0.55" stroke-linecap="round"/>
      <rect x="${+(cx - hw * 1.12).toFixed(2)}" y="${+(cy - 1.6).toFixed(2)}" width="${+(w * 1.12).toFixed(2)}" height="3.2" rx="1.4" fill="#fffaf0"/>
      <rect x="${+(cx - hw * 1.12).toFixed(2)}" y="${+(cy - 0.7).toFixed(2)}" width="${+(w * 1.12).toFixed(2)}" height="1.4" rx="0.7" fill="${color}"/>
    </g>
  `;
}

/** 1 de Bambú: Ave imperial (Gorrión / Pavo real tradicional) */
function drawBambooBird(): string {
  return `
    <g>
      <!-- Rama dorada -->
      <path d="M20 98 Q50 90 82 100" fill="none" stroke="${GOLD}" stroke-width="3.4" stroke-linecap="round"/>
      <circle cx="25" cy="95" r="3" fill="${RED}"/>
      <circle cx="77" cy="96" r="2.6" fill="${GREEN}"/>
      <!-- Cola de plumas -->
      <path d="M44 82 L22 108 Q30 114 42 104 L50 86 Z" fill="${GREEN}"/>
      <path d="M48 83 L32 112 Q42 116 51 102 L55 86 Z" fill="${BLUE}"/>
      <!-- Cuerpo del ave -->
      <ellipse cx="53" cy="72" rx="16" ry="20" transform="rotate(-14 53 72)" fill="${GREEN}"/>
      <!-- Pecho carmesí y dorado -->
      <path d="M45 62 Q63 64 64 81 Q52 88 43 76 Z" fill="${RED}"/>
      <path d="M47 67 Q59 69 59 79 Q51 83 46 75 Z" fill="${GOLD}" opacity="0.85"/>
      <!-- Ala detallada -->
      <path d="M39 64 Q54 58 61 77 Q46 82 38 71 Z" fill="${BLUE}"/>
      <path d="M42 68 L56 73" stroke="#fffaf0" stroke-width="1.5" stroke-linecap="round"/>
      <!-- Cabeza y cresta -->
      <circle cx="56" cy="47" r="10.5" fill="${GREEN}"/>
      <path d="M51 37 Q46 28 39 32 Q45 36 48 41" fill="none" stroke="${RED}" stroke-width="2.6" stroke-linecap="round"/>
      <path d="M55 37 Q53 26 46 28" fill="none" stroke="${GOLD}" stroke-width="2.2" stroke-linecap="round"/>
      <!-- Pico y ojo -->
      <polygon points="65,45 76,48 65,52" fill="${GOLD}"/>
      <circle cx="58" cy="46" r="2.6" fill="#fffaf0"/>
      <circle cx="58.7" cy="46" r="1.4" fill="${INK}"/>
      <!-- Patas -->
      <line x1="49" y1="89" x2="47" y2="96" stroke="${GOLD}" stroke-width="2.2" stroke-linecap="round"/>
      <line x1="58" y1="89" x2="59" y2="96" stroke="${GOLD}" stroke-width="2.2" stroke-linecap="round"/>
    </g>
  `;
}

function renderBambooFace(val: number): string {
  switch (val) {
    case 1:
      return drawBambooBird();
    case 2:
      return (
        drawBambooStalk(50, 49, 32, BLUE) +
        drawBambooStalk(50, 93, 32, GREEN)
      );
    case 3:
      return (
        drawBambooStalk(50, 48, 30, BLUE) +
        drawBambooStalk(34, 93, 30, GREEN) +
        drawBambooStalk(66, 93, 30, GREEN)
      );
    case 4:
      return (
        drawBambooStalk(34, 49, 31, BLUE) +
        drawBambooStalk(66, 49, 31, GREEN) +
        drawBambooStalk(34, 93, 31, GREEN) +
        drawBambooStalk(66, 93, 31, BLUE)
      );
    case 5:
      return (
        drawBambooStalk(28, 49, 29, GREEN) +
        drawBambooStalk(72, 49, 29, BLUE) +
        drawBambooStalk(50, 71, 29, RED) +
        drawBambooStalk(28, 93, 29, BLUE) +
        drawBambooStalk(72, 93, 29, GREEN)
      );
    case 6:
      return (
        [30, 50, 70].map((x) => drawBambooStalk(x, 49, 29, GREEN)).join('') +
        [30, 50, 70].map((x) => drawBambooStalk(x, 93, 29, BLUE)).join('')
      );
    case 7:
      return (
        drawBambooStalk(50, 39, 23, RED) +
        [30, 50, 70].map((x) => drawBambooStalk(x, 69, 23, GREEN)).join('') +
        [30, 50, 70].map((x) => drawBambooStalk(x, 99, 23, BLUE)).join('')
      );
    case 8:
      return (
        drawBambooStalk(26, 49, 28, GREEN) +
        drawBambooStalk(42, 50, 26, GREEN, 22) +
        drawBambooStalk(58, 50, 26, GREEN, -22) +
        drawBambooStalk(74, 49, 28, GREEN) +
        drawBambooStalk(26, 94, 28, BLUE) +
        drawBambooStalk(42, 93, 26, BLUE, -22) +
        drawBambooStalk(58, 93, 26, BLUE, 22) +
        drawBambooStalk(74, 94, 28, BLUE)
      );
    case 9: {
      const cols = [
        { x: 28, c: GREEN },
        { x: 50, c: RED },
        { x: 72, c: BLUE }
      ];
      const rows = [42, 71, 100];
      return rows
        .map((y) => cols.map((col) => drawBambooStalk(col.x, y, 23, col.c)).join(''))
        .join('');
    }
    default:
      return '';
  }
}

const KANJI_NUMS = ['一', '二', '三', '四', '五', '六', '七', '八', '九'];

function renderCharactersFace(val: number): string {
  const numChar = KANJI_NUMS[val - 1] ?? '';
  return `
    <g>
      <text x="50" y="57" text-anchor="middle" dominant-baseline="central"
        font-family="'Noto Serif SC', 'Microsoft YaHei', 'SimSun', Georgia, serif"
        font-size="34" font-weight="800" fill="${INK}">${numChar}</text>
      <line x1="28" y1="74" x2="72" y2="74" stroke="${GOLD}" stroke-width="1.2" opacity="0.6"/>
      <text x="50" y="98" text-anchor="middle" dominant-baseline="central"
        font-family="'Noto Serif SC', 'Microsoft YaHei', 'SimSun', Georgia, serif"
        font-size="34" font-weight="800" fill="${RED}">萬</text>
    </g>
  `;
}

const WIND_KANJI = ['東', '南', '西', '北'];
const WIND_ES = ['ESTE', 'SUR', 'OESTE', 'NORTE'];

function renderWindsFace(val: number): string {
  const char = WIND_KANJI[val - 1] ?? '東';
  const label = WIND_ES[val - 1] ?? 'ESTE';
  return `
    <g>
      <circle cx="50" cy="68" r="31" fill="none" stroke="${GOLD}" stroke-width="1.2" stroke-dasharray="3 2" opacity="0.65"/>
      <text x="50" y="67" text-anchor="middle" dominant-baseline="central"
        font-family="'Noto Serif SC', 'Microsoft YaHei', 'SimSun', Georgia, serif"
        font-size="44" font-weight="800" fill="${INK}">${char}</text>
      <text x="50" y="111" text-anchor="middle"
        font-family="system-ui, -apple-system, sans-serif"
        font-size="9.5" font-weight="700" letter-spacing="1.2" fill="#526075">${label}</text>
    </g>
  `;
}

function renderDragonsFace(val: number): string {
  if (val === 1) {
    // Dragón Rojo (中)
    return `
      <g>
        <circle cx="50" cy="70" r="30" fill="#fdf2f2" stroke="${RED}" stroke-width="1.5" opacity="0.9"/>
        <text x="50" y="70" text-anchor="middle" dominant-baseline="central"
          font-family="'Noto Serif SC', 'Microsoft YaHei', 'SimSun', Georgia, serif"
          font-size="46" font-weight="800" fill="${RED}">中</text>
        <text x="50" y="113" text-anchor="middle" font-family="system-ui, sans-serif"
          font-size="8.5" font-weight="700" letter-spacing="1" fill="${RED}">ROJO</text>
      </g>
    `;
  }
  if (val === 2) {
    // Dragón Verde (發)
    return `
      <g>
        <circle cx="50" cy="70" r="30" fill="#effaf4" stroke="${GREEN}" stroke-width="1.5" opacity="0.9"/>
        <text x="50" y="70" text-anchor="middle" dominant-baseline="central"
          font-family="'Noto Serif SC', 'Microsoft YaHei', 'SimSun', Georgia, serif"
          font-size="44" font-weight="800" fill="${GREEN}">發</text>
        <text x="50" y="113" text-anchor="middle" font-family="system-ui, sans-serif"
          font-size="8.5" font-weight="700" letter-spacing="1" fill="${GREEN}">VERDE</text>
      </g>
    `;
  }
  // Dragón Blanco (Po / Marco azul tradicional)
  return `
    <g>
      <rect x="22" y="34" width="56" height="72" rx="7" fill="none" stroke="${BLUE}" stroke-width="3.2"/>
      <rect x="28" y="40" width="44" height="60" rx="4" fill="none" stroke="${BLUE}" stroke-width="1.5" stroke-dasharray="6 3"/>
      <circle cx="28" cy="40" r="2.5" fill="${BLUE}"/>
      <circle cx="72" cy="40" r="2.5" fill="${BLUE}"/>
      <circle cx="28" cy="100" r="2.5" fill="${BLUE}"/>
      <circle cx="72" cy="100" r="2.5" fill="${BLUE}"/>
      <path d="M42 70 L50 62 L58 70 L50 78 Z" fill="none" stroke="${BLUE}" stroke-width="1.8" opacity="0.55"/>
    </g>
  `;
}

function renderFlowerFace(val: number): string {
  const kanji = ['梅', '蘭', '菊', '竹'][val - 1] ?? '梅';
  const petalColors = ['#d43f6a', '#7c3aed', '#d97706', '#15803d'];
  const c = petalColors[val - 1] ?? '#d43f6a';

  let petals = '';
  const count = val === 3 ? 10 : 5;
  for (let i = 0; i < count; i++) {
    const a = (i * 360) / count;
    petals += `<ellipse cx="50" cy="64" rx="${val === 3 ? 5 : 8.5}" ry="17" transform="rotate(${a} 50 76)" fill="${c}" opacity="0.88"/>`;
  }

  return `
    <g>
      <!-- Sello imperial -->
      <rect x="66" y="16" width="18" height="18" rx="3" fill="${RED}"/>
      <text x="75" y="25.5" text-anchor="middle" dominant-baseline="central"
        font-family="'Noto Serif SC', Georgia, serif" font-size="12" font-weight="700" fill="#fffaf0">${kanji}</text>
      <!-- Tallo y hojas -->
      <path d="M50 78 Q48 98 38 112" fill="none" stroke="${GREEN}" stroke-width="2.6" stroke-linecap="round"/>
      <ellipse cx="58" cy="96" rx="9" ry="4.5" transform="rotate(-24 58 96)" fill="${GREEN}"/>
      <ellipse cx="40" cy="94" rx="8" ry="4" transform="rotate(25 40 94)" fill="${GREEN}"/>
      <!-- Flor -->
      ${petals}
      <circle cx="50" cy="76" r="6.5" fill="${GOLD}" stroke="#fffaf0" stroke-width="1.4"/>
    </g>
  `;
}

function renderSeasonFace(val: number): string {
  const kanji = ['春', '夏', '秋', '冬'][val - 1] ?? '春';
  const sub = ['PRIMAVERA', 'VERANO', 'OTOÑO', 'INVIERNO'][val - 1] ?? '';
  let motif = '';

  if (val === 1) {
    // Primavera: Sol cálido y brote
    motif = `
      <circle cx="50" cy="72" r="18" fill="#f59e0b" opacity="0.22"/>
      <circle cx="50" cy="72" r="11" fill="#ef4444"/>
      <path d="M34 94 Q50 82 66 94" fill="none" stroke="${GREEN}" stroke-width="3" stroke-linecap="round"/>
      <circle cx="38" cy="88" r="4" fill="#ec4899"/>
      <circle cx="62" cy="88" r="4" fill="#ec4899"/>
    `;
  } else if (val === 2) {
    // Verano: Loto sobre olas
    motif = `
      <path d="M26 94 Q38 88 50 94 T74 94" fill="none" stroke="${BLUE}" stroke-width="2.6" stroke-linecap="round"/>
      <path d="M50 54 Q60 68 50 86 Q40 68 50 54 Z" fill="#e11d48"/>
      <path d="M50 86 Q68 74 66 58 Q54 66 50 86 Z" fill="#f43f5e" opacity="0.88"/>
      <path d="M50 86 Q32 74 34 58 Q46 66 50 86 Z" fill="#f43f5e" opacity="0.88"/>
    `;
  } else if (val === 3) {
    // Otoño: Hoja de arce carmesí/ámbar
    motif = `
      <polygon points="50,48 57,62 72,60 62,73 70,85 54,83 50,98 46,83 30,85 38,73 28,60 43,62"
        fill="#d97706" stroke="${RED}" stroke-width="1.6" stroke-linejoin="round"/>
      <line x1="50" y1="60" x2="50" y2="102" stroke="${RED}" stroke-width="2" stroke-linecap="round"/>
    `;
  } else {
    // Invierno: Cristal de nieve azul cobalto
    motif = `
      <g stroke="${BLUE}" stroke-width="2.6" stroke-linecap="round">
        <line x1="50" y1="50" x2="50" y2="96"/>
        <line x1="30" y1="61" x2="70" y2="85"/>
        <line x1="70" y1="61" x2="30" y2="85"/>
      </g>
      <circle cx="50" cy="73" r="6" fill="#eff6ff" stroke="${BLUE}" stroke-width="2"/>
    `;
  }

  return `
    <g>
      <rect x="66" y="16" width="18" height="18" rx="3" fill="${GOLD}"/>
      <text x="75" y="25.5" text-anchor="middle" dominant-baseline="central"
        font-family="'Noto Serif SC', Georgia, serif" font-size="12" font-weight="700" fill="#fffaf0">${kanji}</text>
      ${motif}
      <text x="50" y="115" text-anchor="middle" font-family="system-ui, sans-serif"
        font-size="7.5" font-weight="700" letter-spacing="0.9" fill="#6b5235">${sub}</text>
    </g>
  `;
}

export function renderTileFaceContent(def: TileDefinition, showCornerIndex = true): string {
  let art = '';
  switch (def.suit) {
    case 'dots':
      art = renderDotsFace(def.value);
      break;
    case 'bamboo':
      art = renderBambooFace(def.value);
      break;
    case 'characters':
      art = renderCharactersFace(def.value);
      break;
    case 'winds':
      art = renderWindsFace(def.value);
      break;
    case 'dragons':
      art = renderDragonsFace(def.value);
      break;
    case 'flowers':
      art = renderFlowerFace(def.value);
      break;
    case 'seasons':
      art = renderSeasonFace(def.value);
      break;
  }

  const corner = showCornerIndex
    ? `<text x="14" y="23" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="800" fill="${def.cornerColor}">${def.cornerLabel}</text>`
    : '';

  return `${corner}${art}`;
}

/**
 * Construye el bloque <defs> con gradientes 3D de marfil/jade y los 42 símbolos de caras de fichas
 * para reutilización instantánea mediante <use href="#face-..." />
 */
export function buildSharedSvgDefs(showCornerIndex = true): string {
  const symbols = ORDERED_FACE_IDS.map((faceId) => {
    const def = TILE_DEFINITIONS[faceId];
    return `<g id="face-${faceId}">${renderTileFaceContent(def, showCornerIndex)}</g>`;
  }).join('');

  return `
    <defs>
      <!-- Cara frontal de marfil cálido -->
      <linearGradient id="tile-ivory-grad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#fffdf8"/>
        <stop offset="65%" stop-color="#f8f1e1"/>
        <stop offset="100%" stop-color="#ebe0c8"/>
      </linearGradient>
      <!-- Cara frontal seleccionada (dorado cálido) -->
      <linearGradient id="tile-selected-grad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#fffbeb"/>
        <stop offset="100%" stop-color="#fde68a"/>
      </linearGradient>
      <!-- Cara frontal pista (esmeralda brillante) -->
      <linearGradient id="tile-hint-grad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#ecfdf5"/>
        <stop offset="100%" stop-color="#a7f3d0"/>
      </linearGradient>
      <!-- Dorso y base 3D de jade/bambú -->
      <linearGradient id="tile-back-jade" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#1e7b56"/>
        <stop offset="100%" stop-color="#0f4c35"/>
      </linearGradient>
      <!-- Bisel lateral 3D -->
      <linearGradient id="tile-side-ivory" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#dfd2b7"/>
        <stop offset="100%" stop-color="#bfb092"/>
      </linearGradient>
      <filter id="tile-drop-shadow" x="-15%" y="-15%" width="140%" height="145%">
        <feDropShadow dx="3" dy="5" stdDeviation="3.2" flood-color="#000000" flood-opacity="0.38"/>
      </filter>
      ${symbols}
    </defs>
  `;
}
