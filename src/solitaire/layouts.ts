export interface BoardSlot {
  /** Coordenada horizontal en unidades de media ficha (cada ficha ocupa 2x2) */
  gx: number;
  /** Coordenada vertical en unidades de media ficha (cada ficha ocupa 2x2) */
  gy: number;
  /** Nivel de altura 0..5 */
  gz: number;
}

export interface SolitaireLayout {
  id: string;
  name: string;
  difficulty: 'Clásico' | 'Media' | 'Alta' | 'Experto';
  description: string;
  slots: BoardSlot[];
}

function rectGrid(
  gxStart: number,
  cols: number,
  gyStart: number,
  rows: number,
  gz: number
): BoardSlot[] {
  const out: BoardSlot[] = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      out.push({ gx: gxStart + c * 2, gy: gyStart + r * 2, gz });
    }
  }
  return out;
}

/** 1. Tortuga Clásica (Shanghai 1986 auténtico: 87 + 36 + 16 + 4 + 1 = 144) */
function buildTurtleSlots(): BoardSlot[] {
  const slots: BoardSlot[] = [];
  const rowCounts = [12, 8, 10, 12, 12, 10, 8, 12];
  rowCounts.forEach((count, r) => {
    const startX = 2 + (12 - count); // centrado en torno a gx=13
    for (let c = 0; c < count; c++) {
      slots.push({ gx: startX + c * 2, gy: r * 2, gz: 0 });
    }
  });
  // Oreja izquierda y doble cola derecha centradas verticalmente (gy = 7)
  slots.push({ gx: 0, gy: 7, gz: 0 });
  slots.push({ gx: 26, gy: 7, gz: 0 });
  slots.push({ gx: 28, gy: 7, gz: 0 });

  // Capa 1: 6x6 (36)
  slots.push(...rectGrid(8, 6, 2, 6, 1));
  // Capa 2: 4x4 (16)
  slots.push(...rectGrid(10, 4, 4, 4, 2));
  // Capa 3: 2x2 (4)
  slots.push(...rectGrid(12, 2, 6, 2, 3));
  // Capa 4: Corona central (1)
  slots.push({ gx: 13, gy: 7, gz: 4 });

  return slots;
}

/** 2. Gran Pirámide (Zigurat de 6 niveles: 68 + 40 + 24 + 8 + 3 + 1 = 144) */
function buildPyramidSlots(): BoardSlot[] {
  const slots: BoardSlot[] = [];
  // Capa 0: 10x6 (60) + alas 1x4 a cada lado (8) = 68
  slots.push(...rectGrid(2, 10, 0, 6, 0));
  slots.push(...rectGrid(0, 1, 2, 4, 0));
  slots.push(...rectGrid(22, 1, 2, 4, 0));
  // Capa 1: 8x5 desplazada media ficha en Y (40)
  slots.push(...rectGrid(4, 8, 1, 5, 1));
  // Capa 2: 6x4 (24)
  slots.push(...rectGrid(6, 6, 2, 4, 2));
  // Capa 3: 4x2 (8)
  slots.push(...rectGrid(8, 4, 4, 2, 3));
  // Capa 4: 3x1 (3)
  slots.push(...rectGrid(9, 3, 5, 1, 4));
  // Capa 5: Cúspide (1)
  slots.push({ gx: 11, gy: 5, gz: 5 });

  return slots;
}

/** 3. Fortaleza Imperial (4 Torres + Patio Central: 76 + 40 + 20 + 8 = 144) */
function buildFortressSlots(): BoardSlot[] {
  const slots: BoardSlot[] = [];
  // Capa 0: Patio 10x6 (60) + almenas norte/sur (8) + puertas este/oeste (8) = 76
  slots.push(...rectGrid(2, 10, 2, 6, 0));
  for (const gx of [4, 6, 16, 18]) {
    slots.push({ gx, gy: 0, gz: 0 });
    slots.push({ gx, gy: 14, gz: 0 });
  }
  for (const gy of [4, 6, 8, 10]) {
    slots.push({ gx: 0, gy, gz: 0 });
    slots.push({ gx: 22, gy, gz: 0 });
  }

  // Capa 1: 4 torres de esquina 3x2 (24) + bastión central 4x4 (16) = 40
  slots.push(...rectGrid(2, 3, 2, 2, 1));
  slots.push(...rectGrid(16, 3, 2, 2, 1));
  slots.push(...rectGrid(2, 3, 10, 2, 1));
  slots.push(...rectGrid(16, 3, 10, 2, 1));
  slots.push(...rectGrid(8, 4, 4, 4, 1));

  // Capa 2: 4 torres 2x2 (16) + bastión central 2x2 (4) = 20
  slots.push(...rectGrid(3, 2, 2, 2, 2));
  slots.push(...rectGrid(17, 2, 2, 2, 2));
  slots.push(...rectGrid(3, 2, 10, 2, 2));
  slots.push(...rectGrid(17, 2, 10, 2, 2));
  slots.push(...rectGrid(10, 2, 6, 2, 2));

  // Capa 3: 4 pináculos de esquina (4) + 4 almenas altas del bastión (4) = 8
  slots.push({ gx: 4, gy: 3, gz: 3 });
  slots.push({ gx: 18, gy: 3, gz: 3 });
  slots.push({ gx: 4, gy: 11, gz: 3 });
  slots.push({ gx: 18, gy: 11, gz: 3 });
  slots.push(...rectGrid(10, 2, 6, 2, 3));

  return slots;
}

/** 4. Puente de Jade (Dos pagodas unidas por un arco elevado sobre el río: 144 fichas) */
function buildBridgeSlots(): BoardSlot[] {
  const slots: BoardSlot[] = [];
  // Capa 0: Pagoda Izquierda 4x7 (28) + Pagoda Derecha 4x7 (28) + riberas y puente base 4x5 (20) + extremos (4) = 80
  slots.push(...rectGrid(2, 4, 0, 7, 0));
  slots.push(...rectGrid(18, 4, 0, 7, 0));
  slots.push(...rectGrid(10, 4, 2, 5, 0));
  slots.push({ gx: 0, gy: 4, gz: 0 }, { gx: 0, gy: 8, gz: 0 });
  slots.push({ gx: 26, gy: 4, gz: 0 }, { gx: 26, gy: 8, gz: 0 });

  // Capa 1: Torres laterales 3x5 (15 x 2 = 30) + pasarela central 4x3 (12) = 42 (Total 122)
  slots.push(...rectGrid(3, 3, 2, 5, 1));
  slots.push(...rectGrid(19, 3, 2, 5, 1));
  slots.push(...rectGrid(10, 4, 4, 3, 1));

  // Capa 2: Cúpulas laterales 2x3 (6 x 2 = 12) + arco central 3x2 (6) = 18 (Total 140)
  slots.push(...rectGrid(4, 2, 4, 3, 2));
  slots.push(...rectGrid(20, 2, 4, 3, 2));
  slots.push(...rectGrid(11, 3, 5, 2, 2));

  // Capa 3: 2 remates de pagoda + 2 faroles centrales del puente = 4 (Total 144)
  slots.push({ gx: 5, gy: 6, gz: 3 });
  slots.push({ gx: 21, gy: 6, gz: 3 });
  slots.push({ gx: 12, gy: 6, gz: 3 });
  slots.push({ gx: 14, gy: 6, gz: 3 });

  return slots;
}

/** 5. Dragón Imperial (Silueta sinuosa con espinazo escalonado: 144 fichas) */
function buildDragonSlots(): BoardSlot[] {
  const slots: BoardSlot[] = [];
  // Capa 0: Cuerpo sinuoso (82 fichas)
  // Cabeza izquierda (3x4 = 12) + bigotes (2) = 14
  slots.push(...rectGrid(2, 3, 3, 4, 0));
  slots.push({ gx: 0, gy: 4, gz: 0 }, { gx: 0, gy: 8, gz: 0 });
  // Primer arco superior (4x4 = 16) + lomo central (4x6 = 24) + segundo arco inferior (4x4 = 16) = 56
  slots.push(...rectGrid(8, 4, 0, 4, 0));
  slots.push(...rectGrid(12, 4, 2, 6, 0));
  slots.push(...rectGrid(16, 4, 6, 4, 0));
  // Cola derecha (3x4 = 12) -> 14 + 16 + 24 + 16? Ojo: rectGrid(8,4,0,4) tiene gx=8,10,12,14!
  // Evitemos cualquier solapamiento en la misma capa usando columnas disjuntas:
  slots.length = 0;

  // Columnas limpias sin solapamiento en Capa 0:
  // Cols gx=0: 2 bigotes (gy=4, 8) -> 2
  slots.push({ gx: 0, gy: 4, gz: 0 }, { gx: 0, gy: 8, gz: 0 });
  // Cabeza gx=2,4,6 (3 cols x 5 rows, gy=2..10) -> 15
  slots.push(...rectGrid(2, 3, 2, 5, 0));
  // Cuello alto gx=8,10 (2 cols x 6 rows, gy=0..10) -> 12
  slots.push(...rectGrid(8, 2, 0, 6, 0));
  // Tronco central gx=12,14,16 (3 cols x 7 rows, gy=0..12) -> 21
  slots.push(...rectGrid(12, 3, 0, 7, 0));
  // Espiral baja gx=18,20 (2 cols x 6 rows, gy=2..12) -> 12
  slots.push(...rectGrid(18, 2, 2, 6, 0));
  // Cola gx=22,24,26 (3 cols x 5 rows, gy=2..10) -> 15
  slots.push(...rectGrid(22, 3, 2, 5, 0));
  // Punta de cola gx=28 (3 plumas gy=4,6,8) -> 3
  slots.push({ gx: 28, gy: 4, gz: 0 }, { gx: 28, gy: 6, gz: 0 }, { gx: 28, gy: 8, gz: 0 });
  // Total Capa 0 = 2 + 15 + 12 + 21 + 12 + 15 + 3 = 80 fichas!

  // Capa 1 (40 fichas):
  // Cabeza 2x3 (gy=4..8, gx=3,5) -> 6
  slots.push(...rectGrid(3, 2, 4, 3, 1));
  // Cuello 2x4 (gy=2..8, gx=8,10) -> 8
  slots.push(...rectGrid(8, 2, 2, 4, 1));
  // Tronco 3x4 (gy=3..9, gx=12,14,16) -> 12
  slots.push(...rectGrid(12, 3, 3, 4, 1));
  // Espiral 2x4 (gy=4..10, gx=18,20) -> 8
  slots.push(...rectGrid(18, 2, 4, 4, 1));
  // Cola 2x3 (gy=4..8, gx=23,25) -> 6
  slots.push(...rectGrid(23, 2, 4, 3, 1));
  // Total Capa 1 = 6 + 8 + 12 + 8 + 6 = 40 (Acumulado: 120)

  // Capa 2 (18 fichas):
  // Corona cabeza 1x2 (gx=4, gy=5,7) -> 2
  slots.push(...rectGrid(4, 1, 5, 2, 2));
  // Espinazo 5x2 (gx=10,12,14,16,18, gy=4,6) -> 10
  slots.push(...rectGrid(10, 5, 4, 2, 2));
  // Cresta trasera 2x2 (gx=20,22, gy=5,7) -> 4
  slots.push(...rectGrid(20, 2, 5, 2, 2));
  // Cola alta 1x2 (gx=24, gy=5,7) -> 2
  slots.push(...rectGrid(24, 1, 5, 2, 2));
  // Total Capa 2 = 2 + 10 + 4 + 2 = 18 (Acumulado: 138)

  // Capa 3 (5 fichas: espinazo dorsal) + Capa 4 (1 perla del dragón) = 6 (Acumulado: 144!)
  slots.push({ gx: 4, gy: 6, gz: 3 });
  slots.push({ gx: 11, gy: 5, gz: 3 });
  slots.push({ gx: 13, gy: 5, gz: 3 });
  slots.push({ gx: 15, gy: 5, gz: 3 });
  slots.push({ gx: 21, gy: 6, gz: 3 });
  // Perla imperial en Capa 4
  slots.push({ gx: 13, gy: 5, gz: 4 });

  return slots;
}

export const SOLITAIRE_LAYOUTS: SolitaireLayout[] = [
  {
    id: 'turtle',
    name: 'Tortuga Clásica',
    difficulty: 'Clásico',
    description: 'La formación tradicional de Shanghai de 5 alturas equilibrada.',
    slots: buildTurtleSlots()
  },
  {
    id: 'pyramid',
    name: 'Gran Pirámide',
    difficulty: 'Media',
    description: 'Zigurat imperial escalonado de 6 niveles hasta la cúspide.',
    slots: buildPyramidSlots()
  },
  {
    id: 'fortress',
    name: 'Fortaleza Imperial',
    difficulty: 'Media',
    description: 'Cuatro torres vigías en las esquinas rodeando el bastión central.',
    slots: buildFortressSlots()
  },
  {
    id: 'bridge',
    name: 'Puente de Jade',
    difficulty: 'Alta',
    description: 'Dos pagodas gemelas conectadas por un arco elevado sobre el agua.',
    slots: buildBridgeSlots()
  },
  {
    id: 'dragon',
    name: 'Dragón Imperial',
    difficulty: 'Experto',
    description: 'Silueta sinuosa de espinazo alto con la perla imperial en la cima.',
    slots: buildDragonSlots()
  }
];

export function getLayoutById(id: string): SolitaireLayout {
  return SOLITAIRE_LAYOUTS.find((l) => l.id === id) ?? SOLITAIRE_LAYOUTS[0];
}
