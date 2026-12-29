import {
  TILE_DEFINITIONS,
  canMatchSolitaire,
  createFull144Deck,
  type TileDefinition,
  type TileInstance
} from '../types/tiles';
import { getCareerLevelDef } from './career';
import { getLayoutById, type BoardSlot } from './layouts';

export interface PlacedSolitaireTile {
  uid: number;
  faceId: string;
  gx: number;
  gy: number;
  gz: number;
  removed: boolean;
}

export interface SolitaireMoveRecord {
  uidA: number;
  uidB: number;
  pointsDelta: number;
}

export interface SolitaireGameState {
  layoutId: string;
  /** 1..10 en Modo Carrera (Tortuga Clásica), o null en tableros libres desbloqueados */
  careerLevel: number | null;
  tiles: PlacedSolitaireTile[];
  selectedUid: number | null;
  hintPair: [number, number] | null;
  undoStack: SolitaireMoveRecord[];
  moves: number;
  sessionScore: number;
  shufflesUsed: number;
  hintsUsed: number;
  elapsedSec: number;
  status: 'playing' | 'won' | 'stuck';
}

function shuffleInPlace<T>(arr: T[]): T[] {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = arr[i];
    arr[i] = arr[j];
    arr[j] = tmp;
  }
  return arr;
}

/** Comprueba si una ranura activa está libre según las reglas de Shanghai */
export function isSlotFreeInList(slot: BoardSlot, activeSlots: BoardSlot[]): boolean {
  let blockedLeft = false;
  let blockedRight = false;

  for (let i = 0; i < activeSlots.length; i++) {
    const other = activeSlots[i];
    if (other === slot) continue;

    if (other.gz > slot.gz) {
      if (Math.abs(other.gx - slot.gx) < 2 && Math.abs(other.gy - slot.gy) < 2) {
        return false;
      }
    }

    if (other.gz === slot.gz && Math.abs(other.gy - slot.gy) < 2) {
      if (other.gx === slot.gx - 2) {
        blockedLeft = true;
      } else if (other.gx === slot.gx + 2) {
        blockedRight = true;
      }
    }
  }

  return !blockedLeft || !blockedRight;
}

/**
 * Desmonta un conjunto par de ranuras en parejas legales (de arriba hacia abajo)
 * garantizando al 100% que existe una secuencia válida de resolución hasta 0 fichas.
 */
export function peelSlotsIntoPairs(slots: BoardSlot[]): [number, number][] | null {
  const n = slots.length;
  if (n % 2 !== 0) return null;

  for (let attempt = 0; attempt < 80; attempt++) {
    const remainingIndices = slots.map((_, idx) => idx);
    const pairs: [number, number][] = [];
    let deadEnd = false;

    while (remainingIndices.length > 0) {
      const activeSlots = remainingIndices.map((idx) => slots[idx]);
      const freeLocalIndices: number[] = [];

      for (let i = 0; i < activeSlots.length; i++) {
        if (isSlotFreeInList(activeSlots[i], activeSlots)) {
          freeLocalIndices.push(i);
        }
      }

      if (freeLocalIndices.length < 2) {
        deadEnd = true;
        break;
      }

      const weighted = freeLocalIndices.map((localIdx) => {
        const s = activeSlots[localIdx];
        const weight = s.gz * 3.2 + Math.abs(s.gx - 13) * 0.18 + Math.random() * 4.0;
        return { localIdx, weight };
      });
      weighted.sort((a, b) => b.weight - a.weight);

      const firstLocal = weighted[0].localIdx;
      const secondPool = weighted.slice(1, Math.min(weighted.length, 6));
      const pickB = secondPool[Math.floor(Math.random() * secondPool.length)].localIdx;

      const globalA = remainingIndices[firstLocal];
      const globalB = remainingIndices[pickB];
      pairs.push([globalA, globalB]);

      const hi = Math.max(firstLocal, pickB);
      const lo = Math.min(firstLocal, pickB);
      remainingIndices.splice(hi, 1);
      remainingIndices.splice(lo, 1);
    }

    if (!deadEnd) {
      return pairs;
    }
  }

  return null;
}

function partitionTilesIntoMatchingPairs(deck: TileInstance[]): [TileInstance, TileInstance][] {
  const buckets = new Map<string, TileInstance[]>();
  for (const t of deck) {
    const key = t.def.solitaireMatchKey;
    const list = buckets.get(key) ?? [];
    list.push(t);
    buckets.set(key, list);
  }

  const pairs: [TileInstance, TileInstance][] = [];
  for (const list of buckets.values()) {
    shuffleInPlace(list);
    for (let i = 0; i + 1 < list.length; i += 2) {
      pairs.push([list[i], list[i + 1]]);
    }
  }
  return shuffleInPlace(pairs);
}

export function getSlotsForGame(layoutId: string, careerLevel: number | null): BoardSlot[] {
  if (careerLevel !== null) {
    return getCareerLevelDef(careerLevel).slots;
  }
  return getLayoutById(layoutId).slots;
}

export function createNewSolitaireGame(
  layoutId: string,
  careerLevel: number | null = null
): SolitaireGameState {
  const effectiveLayoutId = careerLevel !== null ? 'turtle' : getLayoutById(layoutId).id;
  const targetSlots = getSlotsForGame(effectiveLayoutId, careerLevel);

  const deck = createFull144Deck();
  const allMatchingPairs = partitionTilesIntoMatchingPairs(deck);
  const neededPairCount = Math.floor(targetSlots.length / 2);
  const selectedTilePairs = allMatchingPairs.slice(0, neededPairCount);
  const slotPairs = peelSlotsIntoPairs(targetSlots);

  const assigned: TileInstance[] = new Array(targetSlots.length);

  if (slotPairs && slotPairs.length === selectedTilePairs.length) {
    for (let i = 0; i < slotPairs.length; i++) {
      const [idxA, idxB] = slotPairs[i];
      const [tileA, tileB] = selectedTilePairs[i];
      assigned[idxA] = tileA;
      assigned[idxB] = tileB;
    }
  } else {
    const flatPairs = shuffleInPlace(selectedTilePairs.flat());
    for (let i = 0; i < targetSlots.length; i++) {
      assigned[i] = flatPairs[i];
    }
  }

  const tiles: PlacedSolitaireTile[] = targetSlots.map((slot, i) => ({
    uid: assigned[i].uid,
    faceId: assigned[i].def.faceId,
    gx: slot.gx,
    gy: slot.gy,
    gz: slot.gz,
    removed: false
  }));

  return {
    layoutId: effectiveLayoutId,
    careerLevel,
    tiles,
    selectedUid: null,
    hintPair: null,
    undoStack: [],
    moves: 0,
    sessionScore: 0,
    shufflesUsed: 0,
    hintsUsed: 0,
    elapsedSec: 0,
    status: 'playing'
  };
}

export function getPointsPerPairForState(state: SolitaireGameState): number {
  if (state.careerLevel !== null) {
    return getCareerLevelDef(state.careerLevel).pointsPerPair;
  }
  return 22;
}

/**
 * Penalización por pista:
 * - Nivel 1: el doble de los puntos por pareja (15 * 2 = 30)
 * - Nivel 2..10: puntos por pareja multiplicados por el nivel
 */
export function getHintPenaltyForState(state: SolitaireGameState): number {
  const perPair = getPointsPerPairForState(state);
  const level = state.careerLevel ?? 10;
  const multiplier = level === 1 ? 2 : level;
  return perPair * multiplier;
}

/**
 * Penalización al mezclar cuando no quedan parejas libres:
 * resta la mitad de los puntos pendientes por ganar de las parejas que aún quedan en el tablero.
 */
export function getStuckShufflePenaltyForState(state: SolitaireGameState): number {
  const remainingPairs = Math.floor(getRemainingTileCount(state) / 2);
  const pendingPairPoints = remainingPairs * getPointsPerPairForState(state);
  return Math.round(pendingPairPoints / 2);
}

export function calculateVictoryTotalScore(state: SolitaireGameState): number {
  const clearBonus =
    state.careerLevel !== null ? getCareerLevelDef(state.careerLevel).clearBonus : 500;
  const cleanBonus = state.hintsUsed === 0 && state.shufflesUsed === 0 ? 40 : 0;
  return state.sessionScore + clearBonus + cleanBonus;
}

export function getFreeTileUids(state: SolitaireGameState): Set<number> {
  const active = state.tiles.filter((t) => !t.removed);
  const free = new Set<number>();
  for (const tile of active) {
    if (isSlotFreeInList(tile, active)) {
      free.add(tile.uid);
    }
  }
  return free;
}

export function getAvailableMatchingPairs(state: SolitaireGameState): [number, number][] {
  const freeSet = getFreeTileUids(state);
  const freeTiles = state.tiles.filter((t) => !t.removed && freeSet.has(t.uid));
  const pairs: { pair: [number, number]; score: number }[] = [];

  for (let i = 0; i < freeTiles.length; i++) {
    const defA: TileDefinition = TILE_DEFINITIONS[freeTiles[i].faceId];
    for (let j = i + 1; j < freeTiles.length; j++) {
      const defB: TileDefinition = TILE_DEFINITIONS[freeTiles[j].faceId];
      if (canMatchSolitaire(defA, defB)) {
        const heightScore = freeTiles[i].gz + freeTiles[j].gz;
        pairs.push({
          pair: [freeTiles[i].uid, freeTiles[j].uid],
          score: heightScore
        });
      }
    }
  }

  pairs.sort((a, b) => b.score - a.score);
  return pairs.map((p) => p.pair);
}

export function getRemainingTileCount(state: SolitaireGameState): number {
  return state.tiles.reduce((acc, t) => acc + (t.removed ? 0 : 1), 0);
}

function refreshGameStatus(state: SolitaireGameState): void {
  const remaining = getRemainingTileCount(state);
  if (remaining === 0) {
    state.status = 'won';
    return;
  }
  const available = getAvailableMatchingPairs(state);
  state.status = available.length === 0 ? 'stuck' : 'playing';
}

export type TapResult = 'selected' | 'deselected' | 'switched' | 'matched' | 'blocked';

export function tapSolitaireTile(state: SolitaireGameState, uid: number): TapResult {
  if (state.status === 'won') return 'blocked';
  const tile = state.tiles.find((t) => t.uid === uid && !t.removed);
  if (!tile) return 'blocked';

  const freeSet = getFreeTileUids(state);
  if (!freeSet.has(uid)) {
    return 'blocked';
  }

  state.hintPair = null;

  if (state.selectedUid === null) {
    state.selectedUid = uid;
    return 'selected';
  }

  if (state.selectedUid === uid) {
    state.selectedUid = null;
    return 'deselected';
  }

  const prevTile = state.tiles.find((t) => t.uid === state.selectedUid && !t.removed);
  if (!prevTile) {
    state.selectedUid = uid;
    return 'selected';
  }

  const defA = TILE_DEFINITIONS[prevTile.faceId];
  const defB = TILE_DEFINITIONS[tile.faceId];

  if (canMatchSolitaire(defA, defB)) {
    prevTile.removed = true;
    tile.removed = true;
    const pts = getPointsPerPairForState(state);
    state.sessionScore += pts;
    state.undoStack.push({ uidA: prevTile.uid, uidB: tile.uid, pointsDelta: pts });
    state.selectedUid = null;
    state.moves += 1;
    refreshGameStatus(state);
    return 'matched';
  }

  state.selectedUid = uid;
  return 'switched';
}

export function undoSolitaireMove(state: SolitaireGameState): boolean {
  const last = state.undoStack.pop();
  if (!last) return false;

  const tA = state.tiles.find((t) => t.uid === last.uidA);
  const tB = state.tiles.find((t) => t.uid === last.uidB);
  if (tA) tA.removed = false;
  if (tB) tB.removed = false;

  state.sessionScore -= last.pointsDelta ?? 0;
  state.selectedUid = null;
  state.hintPair = null;
  refreshGameStatus(state);
  return true;
}

export function requestSolitaireHint(state: SolitaireGameState): [number, number] | null {
  const pairs = getAvailableMatchingPairs(state);
  if (pairs.length === 0) {
    state.hintPair = null;
    return null;
  }
  const penalty = getHintPenaltyForState(state);
  state.hintsUsed += 1;
  state.sessionScore -= penalty;
  state.hintPair = pairs[0];
  state.selectedUid = pairs[0][0];
  return pairs[0];
}

export function shuffleSolitaireRemaining(state: SolitaireGameState): boolean {
  const activeTiles = state.tiles.filter((t) => !t.removed);
  if (activeTiles.length < 2) return false;

  const wasStuck = state.status === 'stuck' || getAvailableMatchingPairs(state).length === 0;
  const penalty = wasStuck ? getStuckShufflePenaltyForState(state) : 0;

  const currentSlots: BoardSlot[] = activeTiles.map((t) => ({
    gx: t.gx,
    gy: t.gy,
    gz: t.gz
  }));

  const currentInstances: TileInstance[] = activeTiles.map((t) => ({
    uid: t.uid,
    def: TILE_DEFINITIONS[t.faceId]
  }));

  const tilePairs = partitionTilesIntoMatchingPairs(currentInstances);
  const slotPairs = peelSlotsIntoPairs(currentSlots);

  if (slotPairs && slotPairs.length === tilePairs.length) {
    for (let i = 0; i < slotPairs.length; i++) {
      const [idxA, idxB] = slotPairs[i];
      const [instA, instB] = tilePairs[i];
      activeTiles[idxA].uid = instA.uid;
      activeTiles[idxA].faceId = instA.def.faceId;
      activeTiles[idxB].uid = instB.uid;
      activeTiles[idxB].faceId = instB.def.faceId;
    }
  } else {
    shuffleInPlace(currentInstances);
    for (let i = 0; i < activeTiles.length; i++) {
      activeTiles[i].uid = currentInstances[i].uid;
      activeTiles[i].faceId = currentInstances[i].def.faceId;
    }
  }

  state.selectedUid = null;
  state.hintPair = null;
  state.shufflesUsed += 1;
  if (penalty > 0) {
    state.sessionScore -= penalty;
  }
  refreshGameStatus(state);
  return true;
}

export function getSortedRenderTiles(state: SolitaireGameState): PlacedSolitaireTile[] {
  return state.tiles
    .filter((t) => !t.removed)
    .sort((a, b) => {
      if (a.gz !== b.gz) return a.gz - b.gz;
      if (a.gy !== b.gy) return a.gy - b.gy;
      return a.gx - b.gx;
    });
}
