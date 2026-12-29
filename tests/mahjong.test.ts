import fs from 'node:fs';
import path from 'node:path';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { soundEngine } from '../src/services/audio';
import {
  advanceToNextCareerLevel,
  awardCareerLevelWin,
  canAdvanceCareerLevel,
  loadActiveCareerProfile,
  selectOrCreateCareerProfile,
  startFreshCareerProfile
} from '../src/services/storage';
import { CAREER_LEVELS } from '../src/solitaire/career';
import {
  calculateVictoryTotalScore,
  createNewSolitaireGame,
  getAvailableMatchingPairs,
  getHintPenaltyForState,
  getRemainingTileCount,
  getStuckShufflePenaltyForState,
  peelSlotsIntoPairs,
  requestSolitaireHint,
  shuffleSolitaireRemaining,
  tapSolitaireTile,
  undoSolitaireMove
} from '../src/solitaire/engine';
import { SOLITAIRE_LAYOUTS } from '../src/solitaire/layouts';
import { buildSharedSvgDefs } from '../src/svg/tileArt';
import { renderStandaloneTileSvg } from '../src/svg/tileRenderer';
import { uiIcon } from '../src/svg/uiIcons';
import { ORDERED_FACE_IDS, createFull144Deck } from '../src/types/tiles';
import { MahjongApp } from '../src/ui/app';
import { launchVictoryFireworks } from '../src/ui/fireworks';

// Mock simple de localStorage para entorno Node en Vitest
const memStore = new Map<string, string>();
Object.defineProperty(globalThis, 'localStorage', {
  value: {
    getItem: (k: string) => memStore.get(k) ?? null,
    setItem: (k: string, v: string) => {
      memStore.set(k, v);
    },
    removeItem: (k: string) => {
      memStore.delete(k);
    },
    clear: () => memStore.clear()
  },
  configurable: true
});

describe('Mazo y Arte SVG de Fichas', () => {
  it('genera exactamente 42 caras distintas y el mazo completo de 144 fichas de Solitario', () => {
    expect(ORDERED_FACE_IDS.length).toBe(42);
    expect(createFull144Deck().length).toBe(144);
  });

  it('renderiza defs SVG compartidos, iconos UI y fichas autónomas válidas para las 42 caras', () => {
    const defs = buildSharedSvgDefs(true);
    expect(defs).toContain('<defs>');
    expect(uiIcon('help')).toContain('<svg');
    expect(uiIcon('lock')).toContain('<svg');
    for (const faceId of ORDERED_FACE_IDS) {
      expect(defs).toContain(`id="face-${faceId}"`);
      const svg = renderStandaloneTileSvg({ faceId });
      expect(svg).toContain('<svg');
      expect(svg).toContain('</svg>');
    }
  });
});

describe('Modo Carrera (10 Niveles en Tortuga Clásica) y Perfil por Seudónimo', () => {
  beforeEach(() => {
    memStore.clear();
  });

  it('define 10 niveles crecientes desde 20 hasta 144 fichas sin fichas flotantes y 100% resolubles', () => {
    expect(CAREER_LEVELS.length).toBe(10);
    expect(CAREER_LEVELS[0].tileCount).toBe(20);
    expect(CAREER_LEVELS[9].tileCount).toBe(144);

    for (let idx = 0; idx < CAREER_LEVELS.length; idx++) {
      const lvl = CAREER_LEVELS[idx];
      expect(lvl.slots.length).toBe(lvl.tileCount);
      expect(lvl.tileCount % 2).toBe(0);
      if (idx > 0) {
        expect(lvl.tileCount).toBeGreaterThan(CAREER_LEVELS[idx - 1].tileCount);
        expect(lvl.requiredPoints).toBeGreaterThan(CAREER_LEVELS[idx - 1].requiredPoints);
      }

      // Ninguna ficha en capa gz > 0 puede flotar sin soporte debajo
      for (const s of lvl.slots) {
        if (s.gz > 0) {
          const supported = lvl.slots.some(
            (base) =>
              base.gz === s.gz - 1 &&
              Math.abs(base.gx - s.gx) < 2 &&
              Math.abs(base.gy - s.gy) < 2
          );
          expect(supported).toBe(true);
        }
      }

      // Desmontaje garantizado hasta 0 fichas
      for (let run = 0; run < 3; run++) {
        const peeled = peelSlotsIntoPairs(lvl.slots);
        expect(peeled).not.toBeNull();
        expect(peeled!.length).toBe(lvl.tileCount / 2);
      }

      // Crear partida real del nivel y comprobar parejas válidas
      const game = createNewSolitaireGame('turtle', lvl.level);
      expect(getRemainingTileCount(game)).toBe(lvl.tileCount);
      expect(getAvailableMatchingPairs(game).length).toBeGreaterThan(0);
    }
  });

  it('permite iniciar desde cero, avanzar de nivel con el botón al lograr los puntos y retomar sesiones anteriores', () => {
    const p1 = startFreshCareerProfile('MaestroJade')!;
    expect(p1.currentLevel).toBe(1);
    expect(p1.extraModesUnlocked).toBe(false);
    expect(canAdvanceCareerLevel(p1)).toBe(false);
    expect(advanceToNextCareerLevel()).toBeNull();

    const g1 = createNewSolitaireGame('turtle', 1);
    expect(getHintPenaltyForState(g1)).toBe(30); // Nivel 1: el doble de 15 = 30
    const hint = requestSolitaireHint(g1)!;
    expect(g1.sessionScore).toBe(-30);
    expect(tapSolitaireTile(g1, hint[1])).toBe('matched');
    expect(g1.sessionScore).toBe(-15);
    expect(undoSolitaireMove(g1)).toBe(true);
    expect(g1.sessionScore).toBe(-30); // Deshacer no borra la penalización de la pista

    // Comprobar fórmula de penalización de pistas en niveles superiores (puntosPorPar * nivel)
    expect(getHintPenaltyForState(createNewSolitaireGame('turtle', 2))).toBe(15 * 2);
    expect(getHintPenaltyForState(createNewSolitaireGame('turtle', 3))).toBe(16 * 3);
    expect(getHintPenaltyForState(createNewSolitaireGame('turtle', 5))).toBe(17 * 5);
    expect(getHintPenaltyForState(createNewSolitaireGame('turtle', 10))).toBe(22 * 10);

    // Con 600 pts se habilita el botón para avanzar a Nivel 2 (540 pts)
    const upd1 = awardCareerLevelWin(1, 600, 45)!;
    expect(upd1.readyForNextLevel).toBe(true);
    expect(upd1.profile.currentLevel).toBe(1); // Sigue en Nivel 1 hasta pulsar Siguiente Nivel

    const stepped2 = advanceToNextCareerLevel()!;
    expect(stepped2.currentLevel).toBe(2);
    expect(stepped2.extraModesUnlocked).toBe(false);

    // Lograr 21.000 pts y avanzar paso a paso hasta el Nivel 10 desbloquea los otros 4 modos
    awardCareerLevelWin(2, 20500, 120);
    for (let targetLvl = 3; targetLvl <= 10; targetLvl++) {
      const nextProf = advanceToNextCareerLevel()!;
      expect(nextProf.currentLevel).toBe(targetLvl);
    }
    expect(loadActiveCareerProfile()!.extraModesUnlocked).toBe(true);

    // Jugar desde cero con otro seudónimo empieza en Nivel 1 con 0 puntos
    const p2 = startFreshCareerProfile('Aprendiz')!;
    expect(p2.currentLevel).toBe(1);
    expect(p2.points).toBe(0);
    expect(p2.extraModesUnlocked).toBe(false);

    // Retomar sesión anterior recupera MaestroJade en Nivel 10 con modos extra
    const restored = selectOrCreateCareerProfile('maestrojade')!;
    expect(restored.currentLevel).toBe(10);
    expect(restored.points).toBe(21100);
    expect(restored.extraModesUnlocked).toBe(true);
    expect(calculateVictoryTotalScore(g1)).toBeGreaterThan(0);
  });
});

describe('Diseños Completos de 144 Fichas', () => {
  for (const layout of SOLITAIRE_LAYOUTS) {
    it(`el tablero "${layout.name}" (${layout.id}) tiene 144 fichas sin solapamiento y es resoluble`, () => {
      expect(layout.slots.length).toBe(144);
      for (let i = 0; i < layout.slots.length; i++) {
        for (let j = i + 1; j < layout.slots.length; j++) {
          const a = layout.slots[i];
          const b = layout.slots[j];
          if (a.gz === b.gz) {
            const overlaps = Math.abs(a.gx - b.gx) < 2 && Math.abs(a.gy - b.gy) < 2;
            expect(overlaps).toBe(false);
          }
        }
      }
      const peeled = peelSlotsIntoPairs(layout.slots);
      expect(peeled).not.toBeNull();
      expect(peeled!.length).toBe(72);
    });
  }

  it('mezclar fichas mantiene parejas válidas disponibles y resta la mitad de los puntos pendientes cuando no quedan parejas libres', () => {
    const game = createNewSolitaireGame('turtle', null);
    expect(shuffleSolitaireRemaining(game)).toBe(true);
    expect(getAvailableMatchingPairs(game).length).toBeGreaterThan(0);
    expect(game.sessionScore).toBe(0); // Había parejas disponibles: no aplica penalización por bloqueo

    // Nivel 1 (15 pts por pareja): simular bloqueo con 8 fichas (4 parejas = 60 pts pendientes -> mitad = 30 pts)
    const lvl1 = createNewSolitaireGame('turtle', 1);
    let pairsMatched = 0;
    while (pairsMatched < 6) {
      const avail = getAvailableMatchingPairs(lvl1);
      if (avail.length === 0) break;
      tapSolitaireTile(lvl1, avail[0][0]);
      tapSolitaireTile(lvl1, avail[0][1]);
      pairsMatched += 1;
    }
    expect(getRemainingTileCount(lvl1)).toBe(8);
    expect(lvl1.sessionScore).toBe(90);

    lvl1.status = 'stuck';
    expect(getStuckShufflePenaltyForState(lvl1)).toBe(30);

    expect(shuffleSolitaireRemaining(lvl1)).toBe(true);
    expect(lvl1.sessionScore).toBe(60); // 90 - 30 = 60
    expect(getAvailableMatchingPairs(lvl1).length).toBeGreaterThan(0);
  });
});

describe('Configuración PWA Instalable en Android (WebAPK)', () => {
  it('incluye manifest.json válido para Android con iconos PNG any y maskable separados', () => {
    const manifestPath = path.resolve('public', 'manifest.json');
    const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));

    expect(manifest.start_url).toBe('./');
    expect(manifest.scope).toBe('./');
    expect(manifest.display).toBe('fullscreen');
    expect(manifest.display_override).toEqual(['fullscreen', 'standalone']);
    expect(manifest.prefer_related_applications).toBe(false);

    for (const icon of manifest.icons) {
      expect(icon.type).toBe('image/png');
    }

    const any192 = manifest.icons.find(
      (i: { sizes: string; type: string; purpose: string }) =>
        i.sizes === '192x192' && i.type === 'image/png' && i.purpose === 'any'
    );
    const any512 = manifest.icons.find(
      (i: { sizes: string; type: string; purpose: string }) =>
        i.sizes === '512x512' && i.type === 'image/png' && i.purpose === 'any'
    );
    const maskable512 = manifest.icons.find(
      (i: { sizes: string; type: string; purpose: string }) =>
        i.sizes === '512x512' && i.type === 'image/png' && i.purpose === 'maskable'
    );

    expect(any192).toBeDefined();
    expect(any512).toBeDefined();
    expect(maskable512).toBeDefined();
    expect(manifest.shortcuts.length).toBe(1);
  });
});

describe('Celebración con Fuegos Artificiales, Sonido de Triunfo y Pantalla de Completado', () => {
  it('reproduce sonido de triunfo y estallidos de fuegos artificiales en AudioContext', () => {
    let oscStarted = 0;
    let bufferStarted = 0;
    const makeParam = () => ({
      setValueAtTime: vi.fn(),
      linearRampToValueAtTime: vi.fn(),
      exponentialRampToValueAtTime: vi.fn()
    });

    class MockAudioContext {
      public state = 'running';
      public currentTime = 0;
      public sampleRate = 22050;
      public destination = {};
      public resume = vi.fn();
      public createGain() {
        return { gain: makeParam(), connect: vi.fn() };
      }
      public createBiquadFilter() {
        return { type: 'lowpass', frequency: makeParam(), Q: makeParam(), connect: vi.fn() };
      }
      public createOscillator() {
        return {
          type: 'sine',
          frequency: makeParam(),
          detune: makeParam(),
          connect: vi.fn(),
          start: () => {
            oscStarted += 1;
          },
          stop: vi.fn()
        };
      }
      public createBuffer(_channels: number, length: number) {
        return { getChannelData: () => new Float32Array(length) };
      }
      public createBufferSource() {
        return {
          buffer: null,
          connect: vi.fn(),
          start: () => {
            bufferStarted += 1;
          },
          stop: vi.fn()
        };
      }
    }

    const prevWindow = (globalThis as Record<string, unknown>).window;
    (globalThis as Record<string, unknown>).window = { AudioContext: MockAudioContext };
    try {
      soundEngine.setEnabled(true);
      soundEngine.playTriumph();
      soundEngine.playFireworkBurst();
      expect(oscStarted).toBeGreaterThan(10);
      expect(bufferStarted).toBe(1);
    } finally {
      (soundEngine as unknown as { ctx: unknown }).ctx = null;
      (globalThis as Record<string, unknown>).window = prevWindow;
    }
  });

  it('ejecuta fuegos artificiales antes de mostrar la pantalla de completado con los dos botones iguales Jugar y Menu', () => {
    vi.useFakeTimers();
    memStore.clear();

    const prevWindow = (globalThis as Record<string, unknown>).window;
    const prevDocument = (globalThis as Record<string, unknown>).document;

    let canvasMounted = false;
    const fakeBody = {
      appendChild: (el: { className?: string }) => {
        if (el.className === 'victory-fireworks-canvas') {
          canvasMounted = true;
        }
      }
    };

    (globalThis as Record<string, unknown>).window = {
      innerWidth: 1024,
      innerHeight: 768,
      devicePixelRatio: 1,
      isSecureContext: true,
      navigator: {},
      location: { origin: 'https://localhost', protocol: 'https:', hostname: 'localhost' },
      matchMedia: () => ({ matches: false }),
      setTimeout: globalThis.setTimeout.bind(globalThis),
      clearTimeout: globalThis.clearTimeout.bind(globalThis),
      setInterval: globalThis.setInterval.bind(globalThis),
      clearInterval: globalThis.clearInterval.bind(globalThis),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      requestAnimationFrame: (cb: (t: number) => void) =>
        globalThis.setTimeout(() => cb(Date.now()), 16),
      cancelAnimationFrame: (id: number) => globalThis.clearTimeout(id)
    };

    (globalThis as Record<string, unknown>).document = {
      documentElement: { setAttribute: vi.fn() },
      querySelector: () => null,
      body: fakeBody,
      createElement: () => ({
        className: '',
        style: {},
        setAttribute: vi.fn(),
        getContext: () => null,
        remove: () => {
          canvasMounted = false;
        }
      })
    };

    try {
      const root = {
        innerHTML: '',
        addEventListener: vi.fn(),
        querySelector: vi.fn(() => null),
        appendChild: vi.fn()
      } as unknown as HTMLElement;

      const triumphSpy = vi.spyOn(soundEngine, 'playTriumph');
      const app = new MahjongApp(root) as unknown as {
        startFromScratchAndPlay: (nick: string) => void;
        solitaireState: ReturnType<typeof createNewSolitaireGame>;
        onTapSolitaireTile: (uid: number) => void;
        handleAction: (action: string, el: HTMLElement) => void;
        screen: string;
      };

      app.startFromScratchAndPlay('Campeon');

      // Dejar solo una última pareja libre en el tablero para completar el nivel
      const st = app.solitaireState;
      const [uidA, uidB] = getAvailableMatchingPairs(st)[0];
      for (const t of st.tiles) {
        if (t.uid !== uidA && t.uid !== uidB) {
          t.removed = true;
        }
      }

      app.onTapSolitaireTile(uidA);
      app.onTapSolitaireTile(uidB);

      expect(st.status).toBe('won');
      expect(triumphSpy).toHaveBeenCalledTimes(1);
      expect(canvasMounted).toBe(true);
      // Antes de terminar los fuegos artificiales NO debe mostrarse la pantalla de completado
      expect(root.innerHTML).not.toContain('data-testid="win-overlay"');

      // Al finalizar los fuegos artificiales aparece la pantalla de completado
      vi.advanceTimersByTime(2700);
      expect(canvasMounted).toBe(false);
      expect(root.innerHTML).toContain('data-testid="win-overlay"');

      // Extraer los botones dentro de .win-actions
      const winActionsMatch = root.innerHTML.match(
        /<div class="win-actions">([\s\S]*?)<\/div>/
      );
      expect(winActionsMatch).not.toBeNull();
      const buttons = [
        ...winActionsMatch![1].matchAll(
          /<button[^>]*class="([^"]+)"[^>]*data-action="([^"]+)"[^>]*>([^<]+)<\/button>/g
        )
      ];

      expect(buttons.length).toBe(2);
      // Ambos botones tienen exactamente la misma clase (iguales uno abajo del otro)
      expect(buttons[0][1]).toBe(buttons[1][1]);
      expect(buttons[0][1]).toContain('win-actions__btn');

      // Primero "Jugar" y debajo "Menu"
      expect(buttons[0][3].trim()).toBe('Jugar');
      expect(buttons[0][2]).toBe('win-play');
      expect(buttons[1][3].trim()).toBe('Menu');
      expect(buttons[1][2]).toBe('go-start');

      // Pulsar Jugar inicia un nuevo tablero
      app.handleAction('win-play', { dataset: {} } as unknown as HTMLElement);
      expect(app.screen).toBe('solitaire');
      expect(app.solitaireState.status).toBe('playing');

      // Pulsar Menu envía a la pantalla de inicio
      app.handleAction('go-start', { dataset: {} } as unknown as HTMLElement);
      expect(app.screen).toBe('start');
      expect(root.innerHTML).toContain('Nueva partida');
    } finally {
      vi.restoreAllMocks();
      vi.useRealTimers();
      (globalThis as Record<string, unknown>).window = prevWindow;
      (globalThis as Record<string, unknown>).document = prevDocument;
    }
  });

  it('permite cancelar launchVictoryFireworks sin disparar onComplete', () => {
    vi.useFakeTimers();
    const onComplete = vi.fn();
    const cancel = launchVictoryFireworks({ durationMs: 1500, onComplete });
    cancel();
    vi.advanceTimersByTime(2000);
    expect(onComplete).not.toHaveBeenCalled();
    vi.useRealTimers();
  });
});

describe('Barra Lateral en Horizontal y Pantalla Completa Inmersiva en Tablet', () => {
  it('estructura el juego con .game-shell + .topbar--game lateral en CSS landscape y solicita fullscreen inmersivo', () => {
    const css = fs.readFileSync(path.resolve('src', 'styles', 'main.css'), 'utf8');
    expect(css).toContain('@media (orientation: landscape)');
    expect(css).toContain('.topbar--game');
    expect(css).toContain('flex-direction: row');

    const prevWindow = (globalThis as Record<string, unknown>).window;
    const prevDocument = (globalThis as Record<string, unknown>).document;

    let fsEl: unknown = null;
    const requestFullscreen = vi.fn((opts?: { navigationUI?: string }) => {
      expect(opts).toEqual({ navigationUI: 'hide' });
      fsEl = docElement;
      return Promise.resolve();
    });
    const exitFullscreen = vi.fn(() => {
      fsEl = null;
      return Promise.resolve();
    });

    const docElement = {
      setAttribute: vi.fn(),
      requestFullscreen
    };

    (globalThis as Record<string, unknown>).window = {
      innerWidth: 1280,
      innerHeight: 800,
      devicePixelRatio: 1,
      isSecureContext: true,
      navigator: {},
      location: { origin: 'https://localhost', protocol: 'https:', hostname: 'localhost' },
      matchMedia: () => ({ matches: false }),
      setTimeout: globalThis.setTimeout.bind(globalThis),
      clearTimeout: globalThis.clearTimeout.bind(globalThis),
      setInterval: globalThis.setInterval.bind(globalThis),
      clearInterval: globalThis.clearInterval.bind(globalThis),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn()
    };

    (globalThis as Record<string, unknown>).document = {
      get fullscreenElement() {
        return fsEl;
      },
      documentElement: docElement,
      exitFullscreen,
      querySelector: () => null,
      body: { appendChild: vi.fn() }
    };

    try {
      const root = {
        innerHTML: '',
        addEventListener: vi.fn(),
        querySelector: vi.fn(() => null),
        appendChild: vi.fn()
      } as unknown as HTMLElement;

      const app = new MahjongApp(root) as unknown as {
        startFromScratchAndPlay: (nick: string) => void;
        handleAction: (action: string, el: HTMLElement) => void;
        tryEnterFullscreen: () => void;
      };

      app.startFromScratchAndPlay('TabletPlayer');

      expect(requestFullscreen).toHaveBeenCalledTimes(1);
      expect(root.innerHTML).toContain('class="game-shell"');
      expect(root.innerHTML).toContain('class="topbar topbar--game"');
      expect(root.innerHTML).toContain('data-action="toggle-fullscreen"');
      expect(root.innerHTML).toMatch(
        /class="stat-pill stat-pill--wide" aria-label="Fichas">[\s\S]*?<span class="stat-pill__label">Fichas<\/span>/
      );
      expect(root.innerHTML).toMatch(
        /class="stat-pill stat-pill--wide" aria-label="Parejas">[\s\S]*?<span class="stat-pill__label">Parejas<\/span>/
      );

      // Si el usuario sale manualmente de pantalla completa, no se fuerza hasta que vuelva a activarla o iniciar juego
      app.handleAction('toggle-fullscreen', { dataset: {} } as unknown as HTMLElement);
      expect(exitFullscreen).toHaveBeenCalledTimes(1);
      app.tryEnterFullscreen();
      expect(requestFullscreen).toHaveBeenCalledTimes(1);

      // Volver a pulsar el botón de pantalla completa la reactiva
      app.handleAction('toggle-fullscreen', { dataset: {} } as unknown as HTMLElement);
      expect(requestFullscreen).toHaveBeenCalledTimes(2);
    } finally {
      (globalThis as Record<string, unknown>).window = prevWindow;
      (globalThis as Record<string, unknown>).document = prevDocument;
    }
  });

  it('garantiza que todas las fichas caben íntegramente en el viewBox SVG y el lienzo no desborda la pantalla', () => {
    const css = fs.readFileSync(path.resolve('src', 'styles', 'main.css'), 'utf8');
    expect(css).toMatch(/#app\s*\{[\s\S]*?position:\s*fixed;/);
    expect(css).toMatch(/\.solitaire-stage\s*\{[\s\S]*?position:\s*relative;[\s\S]*?overflow:\s*hidden;/);
    expect(css).toMatch(/\.solitaire-svg\s*\{[\s\S]*?position:\s*absolute;/);

    const prevWindow = (globalThis as Record<string, unknown>).window;
    const prevDocument = (globalThis as Record<string, unknown>).document;

    (globalThis as Record<string, unknown>).window = {
      innerWidth: 1280,
      innerHeight: 720,
      devicePixelRatio: 1,
      isSecureContext: true,
      navigator: {},
      location: { origin: 'https://localhost', protocol: 'https:', hostname: 'localhost' },
      matchMedia: () => ({ matches: false }),
      setTimeout: globalThis.setTimeout.bind(globalThis),
      clearTimeout: globalThis.clearTimeout.bind(globalThis),
      setInterval: globalThis.setInterval.bind(globalThis),
      clearInterval: globalThis.clearInterval.bind(globalThis),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn()
    };

    (globalThis as Record<string, unknown>).document = {
      documentElement: { setAttribute: vi.fn() },
      querySelector: () => null,
      body: { appendChild: vi.fn() }
    };

    try {
      const root = {
        innerHTML: '',
        addEventListener: vi.fn(),
        querySelector: vi.fn(() => null),
        appendChild: vi.fn()
      } as unknown as HTMLElement;

      const app = new MahjongApp(root) as unknown as {
        startFromScratchAndPlay: (nick: string) => void;
        solitaireState: ReturnType<typeof createNewSolitaireGame>;
        render: () => void;
      };

      app.startFromScratchAndPlay('FitTest');

      const statesToCheck = [
        ...CAREER_LEVELS.map((l) => createNewSolitaireGame('turtle', l.level)),
        ...SOLITAIRE_LAYOUTS.map((l) => createNewSolitaireGame(l.id, null))
      ];

      for (const st of statesToCheck) {
        // Seleccionar la ficha más alta/superior para incluir el desplazamiento LiftSelect (-6)
        const topTile = [...st.tiles].sort((a, b) => a.gy * 67 - a.gz * 11 - (b.gy * 67 - b.gz * 11))[0];
        st.selectedUid = topTile.uid;
        app.solitaireState = st;
        app.render();

        const vbMatch = root.innerHTML.match(
          /<svg class="solitaire-svg" viewBox="([-\d.]+) ([-\d.]+) ([-\d.]+) ([-\d.]+)"/
        );
        expect(vbMatch).not.toBeNull();
        const vbX = Number(vbMatch![1]);
        const vbY = Number(vbMatch![2]);
        const vbRight = vbX + Number(vbMatch![3]);
        const vbBottom = vbY + Number(vbMatch![4]);

        for (const t of st.tiles) {
          const tx = t.gx * 49 - t.gz * 11;
          const ty = t.gy * 67 - t.gz * 11 + (st.selectedUid === t.uid ? -6 : 0);
          // Borde izquierdo/superior con trazo (1.7) y derecho/inferior con sombra 3D (+113, +151)
          expect(tx - 1.7).toBeGreaterThanOrEqual(vbX);
          expect(ty - 1.7).toBeGreaterThanOrEqual(vbY);
          expect(tx + 113).toBeLessThanOrEqual(vbRight);
          expect(ty + 151).toBeLessThanOrEqual(vbBottom);
        }
      }
    } finally {
      (globalThis as Record<string, unknown>).window = prevWindow;
      (globalThis as Record<string, unknown>).document = prevDocument;
    }
  });
});
