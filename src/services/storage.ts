import { computeUnlockedLevelForPoints, getCareerLevelDef } from '../solitaire/career';

export type TableThemeId = 'jade' | 'wood' | 'night' | 'linen';

export interface TableTheme {
  id: TableThemeId;
  name: string;
  description: string;
  accent: string;
}

export const TABLE_THEMES: TableTheme[] = [
  {
    id: 'jade',
    name: 'Jade',
    description: 'Tapete clásico verde esmeralda',
    accent: '#eab308'
  },
  {
    id: 'wood',
    name: 'Cerezo',
    description: 'Mesa cálida de caoba oriental',
    accent: '#f59e0b'
  },
  {
    id: 'night',
    name: 'Noche',
    description: 'Azul pizarra profundo',
    accent: '#38bdf8'
  },
  {
    id: 'linen',
    name: 'Seda',
    description: 'Tono pergamino de alto contraste',
    accent: '#0f766e'
  }
];

export interface UserSettings {
  theme: TableThemeId;
  soundEnabled: boolean;
  highlightFreeTiles: boolean;
  showCornerIndices: boolean;
}

export interface LayoutRecord {
  gamesWon: number;
  gamesPlayed: number;
  bestTimeSec: number | null;
  bestMoves: number | null;
}

export interface AppStats {
  solitaireByLayout: Record<string, LayoutRecord>;
}

export interface CareerLevelProgress {
  wins: number;
  bestTimeSec: number | null;
  bestScore: number;
}

export interface CareerProfile {
  nickname: string;
  points: number;
  /** Nivel activo que se muestra actualmente en la caja única (1..10) */
  currentLevel: number;
  /** Máximo nivel desbloqueable según los puntos actuales (1..10) */
  unlockedLevel: number;
  /** true una vez alcanzado el Nivel 10 */
  extraModesUnlocked: boolean;
  updatedAt: number;
  levels: Record<number, CareerLevelProgress>;
}

interface CareerStore {
  activeKey: string | null;
  profiles: Record<string, CareerProfile>;
}

const KEYS = {
  SETTINGS: 'majhong_offline_settings_v1',
  STATS: 'majhong_offline_stats_v1',
  SOLITAIRE_SAVE: 'majhong_offline_solitaire_save_v2',
  CAREER_STORE: 'majhong_offline_career_v1'
} as const;

const DEFAULT_SETTINGS: UserSettings = {
  theme: 'jade',
  soundEnabled: true,
  highlightFreeTiles: true,
  showCornerIndices: true
};

const DEFAULT_STATS: AppStats = {
  solitaireByLayout: {}
};

const DEFAULT_CAREER_STORE: CareerStore = {
  activeKey: null,
  profiles: {}
};

function normalizeNickKey(nick: string): string {
  return nick.trim().toLowerCase();
}

function safeReadJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return { ...fallback, ...JSON.parse(raw) };
  } catch {
    return fallback;
  }
}

function safeWriteJson(key: string, data: unknown): void {
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch {
    // noop
  }
}

export function loadSettings(): UserSettings {
  return safeReadJson<UserSettings>(KEYS.SETTINGS, DEFAULT_SETTINGS);
}

export function saveSettings(settings: UserSettings): void {
  safeWriteJson(KEYS.SETTINGS, settings);
}

export function loadStats(): AppStats {
  const s = safeReadJson<AppStats>(KEYS.STATS, DEFAULT_STATS);
  return {
    solitaireByLayout: s.solitaireByLayout ?? {}
  };
}

export function recordSolitaireGameStart(layoutId: string): void {
  const stats = loadStats();
  const prev = stats.solitaireByLayout[layoutId] ?? {
    gamesWon: 0,
    gamesPlayed: 0,
    bestTimeSec: null,
    bestMoves: null
  };
  stats.solitaireByLayout[layoutId] = {
    ...prev,
    gamesPlayed: prev.gamesPlayed + 1
  };
  safeWriteJson(KEYS.STATS, stats);
}

export function recordSolitaireVictory(
  layoutId: string,
  elapsedSec: number,
  moves: number
): LayoutRecord {
  const stats = loadStats();
  const prev = stats.solitaireByLayout[layoutId] ?? {
    gamesWon: 0,
    gamesPlayed: 1,
    bestTimeSec: null,
    bestMoves: null
  };
  const updated: LayoutRecord = {
    gamesPlayed: Math.max(1, prev.gamesPlayed),
    gamesWon: prev.gamesWon + 1,
    bestTimeSec:
      prev.bestTimeSec === null ? elapsedSec : Math.min(prev.bestTimeSec, elapsedSec),
    bestMoves: prev.bestMoves === null ? moves : Math.min(prev.bestMoves, moves)
  };
  stats.solitaireByLayout[layoutId] = updated;
  safeWriteJson(KEYS.STATS, stats);
  return updated;
}

// ============================================================================
// Gestión de Sesiones y Modo Carrera por Seudónimo
// ============================================================================

function readCareerStore(): CareerStore {
  const store = safeReadJson<CareerStore>(KEYS.CAREER_STORE, DEFAULT_CAREER_STORE);
  const profiles = store.profiles ?? {};
  for (const p of Object.values(profiles)) {
    const maxByPts = computeUnlockedLevelForPoints(p.points ?? 0);
    p.unlockedLevel = maxByPts;
    if (!p.currentLevel || p.currentLevel < 1) {
      p.currentLevel = 1;
    } else if (p.currentLevel > maxByPts) {
      p.currentLevel = maxByPts;
    }
    p.extraModesUnlocked = p.currentLevel >= 10;
    p.updatedAt = p.updatedAt ?? 0;
  }
  return {
    activeKey: store.activeKey ?? null,
    profiles
  };
}

export function listSavedCareerProfiles(): CareerProfile[] {
  const store = readCareerStore();
  return Object.values(store.profiles).sort((a, b) => (b.updatedAt ?? 0) - (a.updatedAt ?? 0));
}

export function loadActiveCareerProfile(): CareerProfile | null {
  const store = readCareerStore();
  if (!store.activeKey) return null;
  return store.profiles[store.activeKey] ?? null;
}

/** Inicia una carrera totalmente desde cero (Nivel 1, 0 puntos) con el seudónimo indicado */
export function startFreshCareerProfile(rawNickname: string): CareerProfile | null {
  const trimmed = rawNickname.trim().slice(0, 20);
  if (!trimmed) return null;

  const key = normalizeNickKey(trimmed);
  const store = readCareerStore();

  const fresh: CareerProfile = {
    nickname: trimmed,
    points: 0,
    currentLevel: 1,
    unlockedLevel: 1,
    extraModesUnlocked: false,
    updatedAt: Date.now(),
    levels: {}
  };

  store.profiles[key] = fresh;
  store.activeKey = key;
  safeWriteJson(KEYS.CAREER_STORE, store);

  try {
    localStorage.removeItem(`${KEYS.SOLITAIRE_SAVE}_${key}`);
  } catch {
    // noop
  }

  return fresh;
}

/** Retoma una sesión anterior existente (o la crea si no existía) */
export function selectOrCreateCareerProfile(rawNickname: string): CareerProfile | null {
  const trimmed = rawNickname.trim().slice(0, 20);
  if (!trimmed) return null;

  const key = normalizeNickKey(trimmed);
  const store = readCareerStore();
  const existing = store.profiles[key];

  if (existing) {
    existing.nickname = trimmed;
    existing.updatedAt = Date.now();
    store.activeKey = key;
    safeWriteJson(KEYS.CAREER_STORE, store);
    return existing;
  }

  return startFreshCareerProfile(trimmed);
}

export function canAdvanceCareerLevel(profile: CareerProfile): boolean {
  if (profile.currentLevel >= 10) return false;
  const nextReq = getCareerLevelDef(profile.currentLevel + 1).requiredPoints;
  return profile.points >= nextReq;
}

/** Avanza manualmente al siguiente nivel una vez logrados los puntos requeridos */
export function advanceToNextCareerLevel(forNickname?: string): CareerProfile | null {
  const store = readCareerStore();
  const key = forNickname ? normalizeNickKey(forNickname) : store.activeKey;
  if (!key || !store.profiles[key]) return null;

  store.activeKey = key;
  const profile = store.profiles[key];
  if (!canAdvanceCareerLevel(profile)) return null;

  profile.currentLevel += 1;
  profile.unlockedLevel = Math.max(profile.unlockedLevel, profile.currentLevel);
  if (profile.currentLevel >= 10) {
    profile.extraModesUnlocked = true;
  }
  profile.updatedAt = Date.now();

  safeWriteJson(KEYS.CAREER_STORE, store);
  try {
    localStorage.removeItem(`${KEYS.SOLITAIRE_SAVE}_${key}`);
  } catch {
    // noop
  }
  return profile;
}

export interface CareerWinUpdate {
  profile: CareerProfile;
  readyForNextLevel: boolean;
}

export function awardCareerLevelWin(
  level: number,
  earnedPoints: number,
  elapsedSec: number
): CareerWinUpdate | null {
  const store = readCareerStore();
  if (!store.activeKey || !store.profiles[store.activeKey]) return null;

  const profile = store.profiles[store.activeKey];
  profile.points = Math.max(0, profile.points + Math.round(earnedPoints));
  profile.unlockedLevel = computeUnlockedLevelForPoints(profile.points);
  profile.updatedAt = Date.now();

  const prevRec = profile.levels[level] ?? {
    wins: 0,
    bestTimeSec: null,
    bestScore: 0
  };

  profile.levels[level] = {
    wins: prevRec.wins + 1,
    bestTimeSec:
      prevRec.bestTimeSec === null ? elapsedSec : Math.min(prevRec.bestTimeSec, elapsedSec),
    bestScore: Math.max(prevRec.bestScore, earnedPoints)
  };

  safeWriteJson(KEYS.CAREER_STORE, store);

  return {
    profile,
    readyForNextLevel: canAdvanceCareerLevel(profile)
  };
}

export function addFreeModePointsToCareer(earnedPoints: number): CareerProfile | null {
  const store = readCareerStore();
  if (!store.activeKey || !store.profiles[store.activeKey]) return null;
  const profile = store.profiles[store.activeKey];
  profile.points = Math.max(0, profile.points + Math.round(earnedPoints));
  profile.updatedAt = Date.now();
  safeWriteJson(KEYS.CAREER_STORE, store);
  return profile;
}

export function saveSolitaireState<T>(state: T | null): void {
  try {
    const store = readCareerStore();
    const suffix = store.activeKey ? `_${store.activeKey}` : '';
    const key = `${KEYS.SOLITAIRE_SAVE}${suffix}`;
    if (state === null) {
      localStorage.removeItem(key);
    } else {
      localStorage.setItem(key, JSON.stringify(state));
    }
  } catch {
    // noop
  }
}

export function loadSolitaireState<T>(forNickname?: string): T | null {
  try {
    const store = readCareerStore();
    const key = forNickname ? normalizeNickKey(forNickname) : store.activeKey;
    const suffix = key ? `_${key}` : '';
    const raw = localStorage.getItem(`${KEYS.SOLITAIRE_SAVE}${suffix}`);
    return raw ? (JSON.parse(raw) as T) : null;
  } catch {
    return null;
  }
}
