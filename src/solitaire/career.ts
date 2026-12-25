import { getLayoutById, type BoardSlot } from './layouts';

export interface CareerLevelDef {
  level: number; // 1..10
  name: string;
  tileCount: number; // Número par creciente hasta 144
  requiredPoints: number; // Puntos acumulados necesarios para desbloquear
  pointsPerPair: number;
  clearBonus: number;
  slots: BoardSlot[];
}

const LEVEL_SPECS: Omit<CareerLevelDef, 'slots'>[] = [
  { level: 1, name: 'Nivel 1', tileCount: 20, requiredPoints: 0, pointsPerPair: 15, clearBonus: 50 },
  { level: 2, name: 'Nivel 2', tileCount: 32, requiredPoints: 540, pointsPerPair: 15, clearBonus: 80 },
  { level: 3, name: 'Nivel 3', tileCount: 44, requiredPoints: 1440, pointsPerPair: 16, clearBonus: 110 },
  { level: 4, name: 'Nivel 4', tileCount: 58, requiredPoints: 2700, pointsPerPair: 16, clearBonus: 140 },
  { level: 5, name: 'Nivel 5', tileCount: 72, requiredPoints: 4350, pointsPerPair: 17, clearBonus: 170 },
  { level: 6, name: 'Nivel 6', tileCount: 86, requiredPoints: 6600, pointsPerPair: 17, clearBonus: 200 },
  { level: 7, name: 'Nivel 7', tileCount: 100, requiredPoints: 9300, pointsPerPair: 18, clearBonus: 240 },
  { level: 8, name: 'Nivel 8', tileCount: 116, requiredPoints: 12600, pointsPerPair: 19, clearBonus: 280 },
  { level: 9, name: 'Nivel 9', tileCount: 130, requiredPoints: 16500, pointsPerPair: 20, clearBonus: 350 },
  { level: 10, name: 'Nivel 10', tileCount: 144, requiredPoints: 21000, pointsPerPair: 22, clearBonus: 500 }
];

function hasSupportUnderneath(slot: BoardSlot, chosen: BoardSlot[]): boolean {
  if (slot.gz === 0) return true;
  return chosen.some(
    (base) =>
      base.gz === slot.gz - 1 &&
      Math.abs(base.gx - slot.gx) < 2 &&
      Math.abs(base.gy - slot.gy) < 2
  );
}

/**
 * Extrae `tileCount` ranuras centradas y simétricas del tablero Tortuga Clásica
 * garantizando que ninguna ficha superior quede flotando sin base debajo.
 */
function buildTurtleSubLayout(tileCount: number): BoardSlot[] {
  const fullTurtle = getLayoutById('turtle').slots;
  if (tileCount >= fullTurtle.length) {
    return [...fullTurtle];
  }

  // Ordenar desde el núcleo central (gx=13, gy=7) hacia afuera y de capas bajas a altas
  const candidates = [...fullTurtle].sort((a, b) => {
    const scoreA = a.gz * 3.1 + Math.hypot((a.gx - 13) * 0.45, (a.gy - 7) * 0.62);
    const scoreB = b.gz * 3.1 + Math.hypot((b.gx - 13) * 0.45, (b.gy - 7) * 0.62);
    if (Math.abs(scoreA - scoreB) > 1e-6) return scoreA - scoreB;
    if (a.gz !== b.gz) return a.gz - b.gz;
    if (a.gy !== b.gy) return a.gy - b.gy;
    return a.gx - b.gx;
  });

  const chosen: BoardSlot[] = [];
  const used = new Set<BoardSlot>();

  while (chosen.length < tileCount) {
    let added = false;
    for (const slot of candidates) {
      if (used.has(slot)) continue;
      if (hasSupportUnderneath(slot, chosen)) {
        chosen.push(slot);
        used.add(slot);
        added = true;
        break;
      }
    }
    if (!added) break;
  }

  return chosen;
}

export const CAREER_LEVELS: CareerLevelDef[] = LEVEL_SPECS.map((spec) => ({
  ...spec,
  slots: buildTurtleSubLayout(spec.tileCount)
}));

export function getCareerLevelDef(level: number): CareerLevelDef {
  return CAREER_LEVELS.find((l) => l.level === level) ?? CAREER_LEVELS[0];
}

export function computeUnlockedLevelForPoints(points: number): number {
  let unlocked = 1;
  for (const lvl of CAREER_LEVELS) {
    if (points >= lvl.requiredPoints) {
      unlocked = lvl.level;
    }
  }
  return unlocked;
}
