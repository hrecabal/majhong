import { TILE_DEFINITIONS } from '../types/tiles';
import { renderTileFaceContent } from './tileArt';

export interface Render3DTileOptions {
  uid: number;
  faceId: string;
  x: number;
  y: number;
  z: number;
  isFree: boolean;
  isSelected: boolean;
  isHinted: boolean;
  dimBlocked: boolean;
}

/**
 * Renderiza una ficha 3D apilada dentro del lienzo SVG principal de Mahjong Solitaire.
 * Usa <use href="#face-..." /> para máximo rendimiento a 60fps en tablets.
 */
export function render3DSolitaireTile(opts: Render3DTileOptions): string {
  const { uid, faceId, x, y, z, isFree, isSelected, isHinted, dimBlocked } = opts;

  // Desplazamiento 3D por altura de capa (hacia arriba-izquierda al subir de nivel)
  const liftOffset = z * 11;
  const LiftSelect = isSelected ? -6 : 0;
  const tx = +(x - liftOffset).toFixed(1);
  const ty = +(y - liftOffset + LiftSelect).toFixed(1);

  // Grosor del bloque 3D (base de jade + bisel de marfil)
  const depth = 11;
  const w = 100;
  const h = 136;
  const r = 13;

  let faceFill = 'url(#tile-ivory-grad)';
  let strokeColor = '#cbbba0';
  let strokeWidth = 1.6;

  if (isSelected) {
    faceFill = 'url(#tile-selected-grad)';
    strokeColor = '#d97706';
    strokeWidth = 3.4;
  } else if (isHinted) {
    faceFill = 'url(#tile-hint-grad)';
    strokeColor = '#059669';
    strokeWidth = 3.4;
  }

  const blockedOverlay =
    dimBlocked && !isFree
      ? `<rect x="0" y="0" width="${w}" height="${h}" rx="${r}" fill="#0f172a" opacity="0.24" pointer-events="none"/>`
      : '';

  const cursorClass = isFree ? 'sol-tile sol-tile--free' : 'sol-tile sol-tile--locked';
  const stateClasses = [
    cursorClass,
    isSelected ? 'sol-tile--selected' : '',
    isHinted ? 'sol-tile--hinted' : ''
  ]
    .filter(Boolean)
    .join(' ');

  return `
    <g class="${stateClasses}" data-uid="${uid}" data-free="${isFree ? '1' : '0'}" transform="translate(${tx}, ${ty})">
      <!-- Sombra proyectada -->
      <rect x="${depth + 2}" y="${depth + 4}" width="${w}" height="${h}" rx="${r}" fill="#000000" opacity="0.28"/>
      <!-- Capa base inferior de jade (dorso de la ficha) -->
      <rect x="${depth}" y="${depth}" width="${w}" height="${h}" rx="${r}" fill="url(#tile-back-jade)" stroke="#093323" stroke-width="1.2"/>
      <!-- Capa intermedia de marfil (cuerpo 3D) -->
      <rect x="${+(depth * 0.5).toFixed(1)}" y="${+(depth * 0.5).toFixed(1)}" width="${w}" height="${h}" rx="${r}" fill="url(#tile-side-ivory)" stroke="#b5a485" stroke-width="1"/>
      <!-- Cara frontal superior -->
      <rect x="0" y="0" width="${w}" height="${h}" rx="${r}" fill="${faceFill}" stroke="${strokeColor}" stroke-width="${strokeWidth}"/>
      <!-- Brillo bisel interior -->
      <rect x="2.5" y="2.5" width="${w - 5}" height="${h - 5}" rx="${r - 2}" fill="none" stroke="#ffffff" stroke-width="1.2" opacity="0.65"/>
      <!-- Arte vectorial de la ficha -->
      <use href="#face-${faceId}"/>
      ${blockedOverlay}
    </g>
  `;
}

export interface StandaloneTileOptions {
  faceId?: string;
  concealed?: boolean;
  selected?: boolean;
  highlighted?: boolean;
  showCornerIndex?: boolean;
  className?: string;
  dataAttrs?: Record<string, string | number>;
}

/**
 * Renderiza una ficha SVG autónoma para el modo Tradicional de 4 Jugadores,
 * río de descartes, combinaciones expuestas o galería de reglas.
 */
export function renderStandaloneTileSvg(opts: StandaloneTileOptions): string {
  const {
    faceId,
    concealed = false,
    selected = false,
    highlighted = false,
    showCornerIndex = true,
    className = '',
    dataAttrs = {}
  } = opts;

  const attrs = Object.entries(dataAttrs)
    .map(([k, v]) => `data-${k}="${v}"`)
    .join(' ');

  if (concealed || !faceId) {
    return `
      <svg class="mj-standalone-tile mj-standalone-tile--back ${className}" ${attrs} viewBox="0 0 108 146" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Ficha oculta">
        <rect x="6" y="8" width="100" height="136" rx="13" fill="#07281c" opacity="0.38"/>
        <rect x="3" y="4" width="100" height="136" rx="13" fill="#dfd2b7"/>
        <rect x="1" y="1" width="100" height="136" rx="13" fill="#176949" stroke="#0c3f2b" stroke-width="2"/>
        <rect x="9" y="9" width="84" height="120" rx="8" fill="none" stroke="#eab308" stroke-width="1.3" opacity="0.55"/>
        <rect x="15" y="15" width="72" height="108" rx="5" fill="none" stroke="#eab308" stroke-width="0.9" stroke-dasharray="4 3" opacity="0.4"/>
        <circle cx="51" cy="69" r="14" fill="none" stroke="#eab308" stroke-width="1.4" opacity="0.55"/>
        <path d="M43 69 L51 61 L59 69 L51 77 Z" fill="#eab308" opacity="0.45"/>
      </svg>
    `;
  }

  const def = TILE_DEFINITIONS[faceId];
  const faceBg = selected ? '#fef3c7' : highlighted ? '#d1fae5' : '#fbf6ea';
  const stroke = selected ? '#d97706' : highlighted ? '#059669' : '#c8b89a';
  const sw = selected || highlighted ? 3.2 : 1.8;

  return `
    <svg class="mj-standalone-tile ${selected ? 'is-selected' : ''} ${highlighted ? 'is-highlighted' : ''} ${className}" ${attrs} viewBox="0 0 108 146" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${def?.nameEs ?? faceId}">
      <rect x="6" y="8" width="100" height="136" rx="13" fill="#092c1f" opacity="0.32"/>
      <rect x="4" y="5" width="100" height="136" rx="13" fill="#166546"/>
      <rect x="2" y="2.5" width="100" height="136" rx="13" fill="#d7c9ad"/>
      <g transform="translate(0.5, 0.5)">
        <rect x="0" y="0" width="100" height="136" rx="13" fill="${faceBg}" stroke="${stroke}" stroke-width="${sw}"/>
        <rect x="3" y="3" width="94" height="130" rx="10" fill="none" stroke="#ffffff" stroke-width="1.2" opacity="0.7"/>
        ${def ? renderTileFaceContent(def, showCornerIndex) : ''}
      </g>
    </svg>
  `;
}
