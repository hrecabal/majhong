export type TileSuit =
  | 'dots'
  | 'bamboo'
  | 'characters'
  | 'winds'
  | 'dragons'
  | 'flowers'
  | 'seasons';

export interface TileDefinition {
  /** Identificador canónico de la cara, ej: 'dots-1', 'winds-1', 'dragons-2' */
  faceId: string;
  suit: TileSuit;
  /** 1..9 para palos numéricos, 1..4 para vientos/flores/estaciones, 1..3 para dragones */
  value: number;
  /** Grupo de emparejamiento en Solitario (flores entre sí, estaciones entre sí) */
  solitaireMatchKey: string;
  /** Nombre legible en español */
  nameEs: string;
  /** Índice corto para esquina de ayuda visual */
  cornerLabel: string;
  /** Color del índice de esquina */
  cornerColor: string;
}

export interface TileInstance {
  /** ID único de ficha física (0..143) */
  uid: number;
  def: TileDefinition;
}

const WIND_NAMES = ['Este', 'Sur', 'Oeste', 'Norte'] as const;
const WIND_LABELS = ['E', 'S', 'O', 'N'] as const;

const DRAGON_NAMES = ['Dragón Rojo', 'Dragón Verde', 'Dragón Blanco'] as const;
const DRAGON_LABELS = ['DR', 'DV', 'DB'] as const;
const DRAGON_COLORS = ['#c0292b', '#157a4c', '#245299'] as const;

const FLOWER_NAMES = ['Flor de Ciruelo', 'Orquídea', 'Crisantemo', 'Bambú Noble'] as const;
const SEASON_NAMES = ['Primavera', 'Verano', 'Otoño', 'Invierno'] as const;

export const TILE_DEFINITIONS: Record<string, TileDefinition> = {};
export const ORDERED_FACE_IDS: string[] = [];

function registerDef(def: TileDefinition): void {
  TILE_DEFINITIONS[def.faceId] = def;
  ORDERED_FACE_IDS.push(def.faceId);
}

// Círculos (1..9)
for (let v = 1; v <= 9; v++) {
  registerDef({
    faceId: `dots-${v}`,
    suit: 'dots',
    value: v,
    solitaireMatchKey: `dots-${v}`,
    nameEs: `${v} de Círculos`,
    cornerLabel: `${v}`,
    cornerColor: '#1f4e8c'
  });
}

// Bambúes (1..9)
for (let v = 1; v <= 9; v++) {
  registerDef({
    faceId: `bamboo-${v}`,
    suit: 'bamboo',
    value: v,
    solitaireMatchKey: `bamboo-${v}`,
    nameEs: `${v} de Bambú`,
    cornerLabel: `${v}`,
    cornerColor: '#167044'
  });
}

// Caracteres (1..9)
for (let v = 1; v <= 9; v++) {
  registerDef({
    faceId: `characters-${v}`,
    suit: 'characters',
    value: v,
    solitaireMatchKey: `characters-${v}`,
    nameEs: `${v} de Caracteres`,
    cornerLabel: `${v}`,
    cornerColor: '#b32424'
  });
}

// Vientos (1..4)
for (let v = 1; v <= 4; v++) {
  registerDef({
    faceId: `winds-${v}`,
    suit: 'winds',
    value: v,
    solitaireMatchKey: `winds-${v}`,
    nameEs: `Viento ${WIND_NAMES[v - 1]}`,
    cornerLabel: WIND_LABELS[v - 1],
    cornerColor: '#1d2939'
  });
}

// Dragones (1..3)
for (let v = 1; v <= 3; v++) {
  registerDef({
    faceId: `dragons-${v}`,
    suit: 'dragons',
    value: v,
    solitaireMatchKey: `dragons-${v}`,
    nameEs: DRAGON_NAMES[v - 1],
    cornerLabel: DRAGON_LABELS[v - 1],
    cornerColor: DRAGON_COLORS[v - 1]
  });
}

// Flores (1..4)
for (let v = 1; v <= 4; v++) {
  registerDef({
    faceId: `flowers-${v}`,
    suit: 'flowers',
    value: v,
    solitaireMatchKey: 'flowers-any',
    nameEs: FLOWER_NAMES[v - 1],
    cornerLabel: `F${v}`,
    cornerColor: '#a62660'
  });
}

// Estaciones (1..4)
for (let v = 1; v <= 4; v++) {
  registerDef({
    faceId: `seasons-${v}`,
    suit: 'seasons',
    value: v,
    solitaireMatchKey: 'seasons-any',
    nameEs: SEASON_NAMES[v - 1],
    cornerLabel: `E${v}`,
    cornerColor: '#9c5711'
  });
}

/** Crea el mazo completo de 144 fichas para Mahjong Solitaire */
export function createFull144Deck(): TileInstance[] {
  const deck: TileInstance[] = [];
  let uid = 1;
  for (const faceId of ORDERED_FACE_IDS) {
    const def = TILE_DEFINITIONS[faceId];
    const copies = def.suit === 'flowers' || def.suit === 'seasons' ? 1 : 4;
    for (let c = 0; c < copies; c++) {
      deck.push({ uid: uid++, def });
    }
  }
  return deck;
}

export function canMatchSolitaire(a: TileDefinition, b: TileDefinition): boolean {
  return a.solitaireMatchKey === b.solitaireMatchKey;
}
