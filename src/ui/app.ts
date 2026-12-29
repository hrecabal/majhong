import { soundEngine } from '../services/audio';
import { pwaManager } from '../services/pwa';
import {
  TABLE_THEMES,
  addFreeModePointsToCareer,
  advanceToNextCareerLevel,
  awardCareerLevelWin,
  canAdvanceCareerLevel,
  listSavedCareerProfiles,
  loadActiveCareerProfile,
  loadSettings,
  loadSolitaireState,
  loadStats,
  recordSolitaireGameStart,
  recordSolitaireVictory,
  saveSettings,
  saveSolitaireState,
  selectOrCreateCareerProfile,
  startFreshCareerProfile,
  type CareerProfile,
  type TableThemeId,
  type UserSettings
} from '../services/storage';
import { CAREER_LEVELS, getCareerLevelDef } from '../solitaire/career';
import {
  calculateVictoryTotalScore,
  createNewSolitaireGame,
  getAvailableMatchingPairs,
  getFreeTileUids,
  getHintPenaltyForState,
  getRemainingTileCount,
  getSlotsForGame,
  getSortedRenderTiles,
  getStuckShufflePenaltyForState,
  requestSolitaireHint,
  shuffleSolitaireRemaining,
  tapSolitaireTile,
  undoSolitaireMove,
  type SolitaireGameState
} from '../solitaire/engine';
import { SOLITAIRE_LAYOUTS, getLayoutById } from '../solitaire/layouts';
import { buildSharedSvgDefs } from '../svg/tileArt';
import { render3DSolitaireTile, renderStandaloneTileSvg } from '../svg/tileRenderer';
import { uiIcon } from '../svg/uiIcons';
import { launchVictoryFireworks } from './fireworks';

type ScreenId = 'start' | 'solitaire';
type ModalId = 'none' | 'settings' | 'stats' | 'guide' | 'install';

const THEME_META_COLORS: Record<TableThemeId, string> = {
  jade: '#0b291e',
  wood: '#2a150d',
  night: '#0b1120',
  linen: '#dcd3c1'
};

const THEME_SWATCH_COLORS: Record<TableThemeId, string> = {
  jade: '#195941',
  wood: '#5c2f1e',
  night: '#1e293b',
  linen: '#dfd5c0'
};

function formatTime(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function helpBtn(tip: string): string {
  return `<button type="button" class="help-btn" data-help-tip="${escapeHtml(
    tip
  )}" aria-label="Ayuda">${uiIcon('help', 15)}</button>`;
}

export class MahjongApp {
  private root: HTMLElement;
  private screen: ScreenId = 'start';
  private activeModal: ModalId = 'none';
  private settings: UserSettings;
  private career: CareerProfile | null = null;

  private solitaireState: SolitaireGameState | null = null;
  private solitaireNewRecord = false;
  private lastWinEarnedPoints = 0;
  private solitaireTimerId: number | null = null;
  private hintFxTimerId: number | null = null;
  private activeHelpBtn: HTMLElement | null = null;
  private isCelebratingWin = false;
  private cancelFireworks: (() => void) | null = null;
  private autoFullscreenEnabled = true;

  constructor(root: HTMLElement) {
    this.root = root;
    this.settings = loadSettings();
    soundEngine.setEnabled(this.settings.soundEnabled);
    this.applyTheme(this.settings.theme);

    this.career = loadActiveCareerProfile();

    pwaManager.subscribe(() => {
      if (this.screen === 'start' || this.activeModal === 'install') {
        this.render();
      }
    });

    this.bindEvents();
    this.render();
  }

  private applyTheme(theme: TableThemeId): void {
    document.documentElement.setAttribute('data-theme', theme);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', THEME_META_COLORS[theme] ?? '#0b291e');
    }
  }

  private closeHelpPopover(): void {
    const existing = this.root.querySelector('.help-popover');
    if (existing) existing.remove();
    if (this.activeHelpBtn) {
      this.activeHelpBtn.classList.remove('is-open');
      this.activeHelpBtn = null;
    }
  }

  private toggleHelpPopover(btn: HTMLElement): void {
    const tip = btn.dataset.helpTip;
    if (!tip) return;

    if (this.activeHelpBtn === btn) {
      this.closeHelpPopover();
      return;
    }

    this.closeHelpPopover();
    this.activeHelpBtn = btn;
    btn.classList.add('is-open');

    const pop = document.createElement('div');
    pop.className = 'help-popover';
    pop.setAttribute('role', 'tooltip');
    pop.textContent = tip;
    this.root.appendChild(pop);

    const btnRect = btn.getBoundingClientRect();
    const popRect = pop.getBoundingClientRect();

    let top = btnRect.bottom + 8;
    if (top + popRect.height > window.innerHeight - 12) {
      top = Math.max(12, btnRect.top - popRect.height - 8);
    }

    let left = btnRect.left + btnRect.width / 2 - popRect.width / 2;
    left = Math.max(12, Math.min(left, window.innerWidth - popRect.width - 12));

    pop.style.top = `${Math.round(top)}px`;
    pop.style.left = `${Math.round(left)}px`;
  }

  private startSolitaireClock(): void {
    this.stopSolitaireClock();
    this.solitaireTimerId = window.setInterval(() => {
      if (
        this.screen === 'solitaire' &&
        this.solitaireState &&
        this.solitaireState.status === 'playing' &&
        this.activeModal === 'none'
      ) {
        this.solitaireState.elapsedSec += 1;
        const el = document.getElementById('sol-timer-val');
        if (el) {
          el.textContent = formatTime(this.solitaireState.elapsedSec);
        }
        if (this.solitaireState.elapsedSec % 5 === 0) {
          saveSolitaireState(this.solitaireState);
        }
      }
    }, 1000);
  }

  private stopSolitaireClock(): void {
    if (this.solitaireTimerId !== null) {
      clearInterval(this.solitaireTimerId);
      this.solitaireTimerId = null;
    }
  }

  private stopWinCelebration(): void {
    if (this.cancelFireworks) {
      this.cancelFireworks();
      this.cancelFireworks = null;
    }
    this.isCelebratingWin = false;
  }

  private getFullscreenElement(): Element | null {
    if (typeof document === 'undefined') return null;
    const doc = document as Document & { webkitFullscreenElement?: Element | null };
    return doc.fullscreenElement ?? doc.webkitFullscreenElement ?? null;
  }

  /** Intenta activar pantalla completa inmersiva ocultando barras y menús de la tablet */
  public tryEnterFullscreen(): void {
    if (!this.autoFullscreenEnabled || typeof document === 'undefined') return;
    if (this.getFullscreenElement()) return;

    const docEl = document.documentElement as HTMLElement & {
      webkitRequestFullscreen?: () => Promise<void> | void;
    };
    if (!docEl) return;

    if (typeof docEl.requestFullscreen === 'function') {
      try {
        const res = docEl.requestFullscreen({ navigationUI: 'hide' });
        if (res && typeof res.catch === 'function') {
          res.catch(() => {});
        }
      } catch {
        // Ignorar si el navegador requiere un gesto directo adicional
      }
    } else if (typeof docEl.webkitRequestFullscreen === 'function') {
      try {
        const res = docEl.webkitRequestFullscreen();
        if (res && typeof (res as Promise<void>).catch === 'function') {
          (res as Promise<void>).catch(() => {});
        }
      } catch {
        // noop
      }
    }
  }

  private toggleFullscreenManual(): void {
    if (typeof document === 'undefined') return;
    const doc = document as Document & { webkitExitFullscreen?: () => Promise<void> | void };

    if (!this.getFullscreenElement()) {
      this.autoFullscreenEnabled = true;
      this.tryEnterFullscreen();
    } else {
      this.autoFullscreenEnabled = false;
      if (typeof doc.exitFullscreen === 'function') {
        void doc.exitFullscreen().catch(() => {});
      } else if (typeof doc.webkitExitFullscreen === 'function') {
        try {
          const res = doc.webkitExitFullscreen();
          if (res && typeof (res as Promise<void>).catch === 'function') {
            (res as Promise<void>).catch(() => {});
          }
        } catch {
          // noop
        }
      }
    }
  }

  /** Muestra durante 2 segundos exactos la animación grande con solo el signo menos y el número */
  private showHintPenaltyAnimation(penalty: number): void {
    if (penalty <= 0 || typeof document === 'undefined' || !document.body) return;
    const existing = document.querySelector('.hint-penalty-fx');
    if (existing) existing.remove();
    if (this.hintFxTimerId !== null) {
      clearTimeout(this.hintFxTimerId);
      this.hintFxTimerId = null;
    }

    const fx = document.createElement('div');
    fx.className = 'hint-penalty-fx';
    fx.setAttribute('aria-live', 'polite');
    fx.textContent = `-${penalty}`;
    document.body.appendChild(fx);

    this.hintFxTimerId = window.setTimeout(() => {
      fx.remove();
      this.hintFxTimerId = null;
    }, 2000);
  }

  private bindEvents(): void {
    this.root.addEventListener('submit', (ev) => {
      const form = (ev.target as HTMLElement | null)?.closest<HTMLFormElement>('#fresh-career-form');
      if (form) {
        ev.preventDefault();
        const input = form.querySelector<HTMLInputElement>('#nickname-input');
        if (input) {
          this.startFromScratchAndPlay(input.value);
        }
      }
    });

    this.root.addEventListener('click', (ev) => {
      const target = ev.target as HTMLElement | null;
      if (!target) return;

      if (
        this.screen === 'solitaire' &&
        !target.closest('[data-action="toggle-fullscreen"]') &&
        !target.closest('[data-action="install-pwa"]')
      ) {
        this.tryEnterFullscreen();
      }

      const hBtn = target.closest<HTMLElement>('[data-help-tip]');
      if (hBtn) {
        ev.stopPropagation();
        soundEngine.playSelect();
        this.toggleHelpPopover(hBtn);
        return;
      }

      if (!target.closest('.help-popover')) {
        this.closeHelpPopover();
      }

      const solTile = target.closest<SVGGElement>('.sol-tile');
      if (solTile && this.screen === 'solitaire' && this.solitaireState) {
        const uid = Number(solTile.dataset.uid);
        if (!Number.isNaN(uid)) {
          this.onTapSolitaireTile(uid);
        }
        return;
      }

      const actionEl = target.closest<HTMLElement>('[data-action]');
      if (!actionEl) return;
      const action = actionEl.dataset.action;
      if (!action) return;

      this.handleAction(action, actionEl);
    });
  }

  /** Inicia una partida nueva desde cero (Nivel 1) y entra DIRECTO al tablero sin pantalla intermedia */
  private startFromScratchAndPlay(rawNick: string): void {
    const profile = startFreshCareerProfile(rawNick);
    if (!profile) {
      soundEngine.playBlocked();
      return;
    }
    this.autoFullscreenEnabled = true;
    this.tryEnterFullscreen();
    this.stopWinCelebration();
    this.career = profile;
    this.solitaireState = createNewSolitaireGame('turtle', 1);
    this.solitaireNewRecord = false;
    this.lastWinEarnedPoints = 0;
    saveSolitaireState(this.solitaireState);
    this.activeModal = 'none';
    this.screen = 'solitaire';
    soundEngine.playCall();
    this.startSolitaireClock();
    this.render();
  }

  /** Reanuda la sesión elegida entrando DIRECTO al tablero (tablero a medias o nuevo tablero de su nivel actual) */
  private resumeSessionDirectly(rawNick: string): void {
    const profile = selectOrCreateCareerProfile(rawNick);
    if (!profile) {
      soundEngine.playBlocked();
      return;
    }
    this.autoFullscreenEnabled = true;
    this.tryEnterFullscreen();
    this.stopWinCelebration();
    this.career = profile;
    const savedBoard = loadSolitaireState<SolitaireGameState>();

    if (savedBoard && savedBoard.status !== 'won' && getRemainingTileCount(savedBoard) > 0) {
      this.solitaireState = savedBoard;
    } else {
      this.solitaireState = createNewSolitaireGame('turtle', profile.currentLevel);
      saveSolitaireState(this.solitaireState);
    }

    this.solitaireNewRecord = false;
    this.lastWinEarnedPoints = 0;
    this.activeModal = 'none';
    this.screen = 'solitaire';
    soundEngine.playCall();
    this.startSolitaireClock();
    this.render();
  }

  private startCurrentCareerLevel(): void {
    if (!this.career) return;
    this.tryEnterFullscreen();
    this.stopWinCelebration();
    this.solitaireState = createNewSolitaireGame('turtle', this.career.currentLevel);
    this.solitaireNewRecord = false;
    this.lastWinEarnedPoints = 0;
    saveSolitaireState(this.solitaireState);
    this.screen = 'solitaire';
    soundEngine.playSelect();
    this.startSolitaireClock();
    this.render();
  }

  private startExtraLayoutForProfile(rawNick: string | undefined, layoutId: string): void {
    if (rawNick) {
      const p = selectOrCreateCareerProfile(rawNick);
      if (p) this.career = p;
    }
    if (!this.career || (!this.career.extraModesUnlocked && layoutId !== 'turtle')) {
      soundEngine.playBlocked();
      return;
    }
    this.tryEnterFullscreen();
    this.stopWinCelebration();
    this.solitaireState = createNewSolitaireGame(layoutId, null);
    this.solitaireNewRecord = false;
    this.lastWinEarnedPoints = 0;
    recordSolitaireGameStart(layoutId);
    saveSolitaireState(this.solitaireState);
    this.screen = 'solitaire';
    soundEngine.playSelect();
    this.startSolitaireClock();
    this.render();
  }

  private onTapSolitaireTile(uid: number): void {
    if (!this.solitaireState) return;
    const res = tapSolitaireTile(this.solitaireState, uid);

    switch (res) {
      case 'selected':
      case 'switched':
      case 'deselected':
        soundEngine.playSelect();
        break;
      case 'blocked':
        soundEngine.playBlocked();
        return;
      case 'matched':
        if (this.solitaireState.status === 'won') {
          this.stopSolitaireClock();
          this.stopWinCelebration();

          const earned = calculateVictoryTotalScore(this.solitaireState);
          this.lastWinEarnedPoints = earned;

          if (this.solitaireState.careerLevel !== null) {
            const lvl = this.solitaireState.careerLevel;
            const prevBest = this.career?.levels[lvl]?.bestTimeSec ?? null;
            this.solitaireNewRecord =
              prevBest === null || this.solitaireState.elapsedSec < prevBest;
            const upd = awardCareerLevelWin(lvl, earned, this.solitaireState.elapsedSec);
            if (upd) {
              this.career = upd.profile;
            }
          } else {
            const prevBest =
              loadStats().solitaireByLayout[this.solitaireState.layoutId]?.bestTimeSec ?? null;
            recordSolitaireVictory(
              this.solitaireState.layoutId,
              this.solitaireState.elapsedSec,
              this.solitaireState.moves
            );
            this.solitaireNewRecord =
              prevBest === null || this.solitaireState.elapsedSec < prevBest;
            const updatedProfile = addFreeModePointsToCareer(earned);
            if (updatedProfile) {
              this.career = updatedProfile;
            }
          }

          saveSolitaireState(null);

          // Mostrar fuegos artificiales y sonido de triunfo antes de la pantalla de completado
          this.isCelebratingWin = true;
          soundEngine.playTriumph();
          this.render();

          this.cancelFireworks = launchVictoryFireworks({
            durationMs: 2600,
            onBurst: () => soundEngine.playFireworkBurst(),
            onComplete: () => {
              this.cancelFireworks = null;
              this.isCelebratingWin = false;
              if (this.screen === 'solitaire' && this.solitaireState?.status === 'won') {
                this.render();
              }
            }
          });
          return;
        } else {
          soundEngine.playMatch();
          saveSolitaireState(this.solitaireState);
        }
        break;
    }

    this.render();
  }

  private handleAction(action: string, el: HTMLElement): void {
    switch (action) {
      case 'go-start':
        this.stopWinCelebration();
        this.stopSolitaireClock();
        this.screen = 'start';
        this.render();
        break;

      case 'win-play':
        this.stopWinCelebration();
        if (this.solitaireState) {
          if (this.solitaireState.careerLevel !== null) {
            if (this.career && canAdvanceCareerLevel(this.career)) {
              const updated = advanceToNextCareerLevel();
              if (updated) {
                this.career = updated;
              }
            }
            this.startCurrentCareerLevel();
          } else {
            this.startExtraLayoutForProfile(undefined, this.solitaireState.layoutId);
          }
        }
        break;

      case 'resume-session': {
        const nick = el.dataset.nick;
        if (nick) {
          this.resumeSessionDirectly(nick);
        }
        break;
      }

      case 'advance-and-play-next': {
        const nick = el.dataset.nick;
        const updated = advanceToNextCareerLevel(nick);
        if (updated) {
          this.career = updated;
          this.startCurrentCareerLevel();
        } else {
          soundEngine.playBlocked();
        }
        break;
      }

      case 'start-extra-layout': {
        const layoutId = el.dataset.layout;
        const nick = el.dataset.nick;
        if (layoutId) {
          this.startExtraLayoutForProfile(nick, layoutId);
        }
        break;
      }

      case 'restart-current':
        this.stopWinCelebration();
        if (this.solitaireState) {
          if (this.solitaireState.status !== 'won' && this.solitaireState.sessionScore < 0) {
            const updated = addFreeModePointsToCareer(this.solitaireState.sessionScore);
            if (updated) this.career = updated;
          }
          if (this.solitaireState.careerLevel !== null) {
            this.startCurrentCareerLevel();
          } else {
            this.startExtraLayoutForProfile(undefined, this.solitaireState.layoutId);
          }
        }
        break;

      case 'sol-hint':
        if (this.solitaireState && this.solitaireState.status === 'playing') {
          const pair = requestSolitaireHint(this.solitaireState);
          if (pair) {
            const penalty = getHintPenaltyForState(this.solitaireState);
            saveSolitaireState(this.solitaireState);
            soundEngine.playCall();
            this.render();
            this.showHintPenaltyAnimation(penalty);
          } else {
            soundEngine.playBlocked();
          }
        }
        break;

      case 'sol-undo':
        if (
          this.solitaireState &&
          this.solitaireState.status !== 'won' &&
          undoSolitaireMove(this.solitaireState)
        ) {
          soundEngine.playSelect();
          saveSolitaireState(this.solitaireState);
          this.render();
        }
        break;

      case 'sol-shuffle':
        if (this.solitaireState && this.solitaireState.status !== 'won') {
          const wasStuck =
            this.solitaireState.status === 'stuck' ||
            getAvailableMatchingPairs(this.solitaireState).length === 0;
          const penalty = wasStuck ? getStuckShufflePenaltyForState(this.solitaireState) : 0;
          if (shuffleSolitaireRemaining(this.solitaireState)) {
            soundEngine.playCall();
            saveSolitaireState(this.solitaireState);
            this.render();
            if (penalty > 0) {
              this.showHintPenaltyAnimation(penalty);
            }
          }
        }
        break;

      case 'toggle-sound':
        this.settings.soundEnabled = !this.settings.soundEnabled;
        soundEngine.setEnabled(this.settings.soundEnabled);
        saveSettings(this.settings);
        if (this.settings.soundEnabled) soundEngine.playSelect();
        this.render();
        break;

      case 'toggle-free-highlight':
        this.settings.highlightFreeTiles = !this.settings.highlightFreeTiles;
        saveSettings(this.settings);
        soundEngine.playSelect();
        this.render();
        break;

      case 'toggle-corners':
        this.settings.showCornerIndices = !this.settings.showCornerIndices;
        saveSettings(this.settings);
        soundEngine.playSelect();
        this.render();
        break;

      case 'set-theme': {
        const theme = el.dataset.theme as TableThemeId | undefined;
        if (theme) {
          this.settings.theme = theme;
          this.applyTheme(theme);
          saveSettings(this.settings);
          soundEngine.playSelect();
          this.render();
        }
        break;
      }

      case 'toggle-fullscreen':
        this.toggleFullscreenManual();
        break;

      case 'install-pwa':
        soundEngine.playSelect();
        if (pwaManager.canTriggerNativePrompt()) {
          void pwaManager.triggerInstallPrompt().then((outcome) => {
            if (outcome === 'accepted') {
              this.activeModal = 'none';
              soundEngine.playVictory();
            }
            this.render();
          });
        } else {
          this.activeModal = 'install';
          this.render();
        }
        break;

      case 'open-modal': {
        const modal = el.dataset.modal as ModalId | undefined;
        if (modal) {
          this.activeModal = modal;
          soundEngine.playSelect();
          this.render();
        }
        break;
      }

      case 'close-modal':
        this.activeModal = 'none';
        soundEngine.playSelect();
        this.render();
        break;
    }
  }

  public render(): void {
    this.activeHelpBtn = null;
    const viewHtml =
      this.screen === 'start' ? this.renderStartScreen() : this.renderSolitaireScreen();
    const modalHtml = this.renderActiveModal();
    this.root.innerHTML = `${viewHtml}${modalHtml}`;

    if (
      this.screen === 'start' &&
      this.activeModal === 'none' &&
      listSavedCareerProfiles().length === 0
    ) {
      const inp = this.root.querySelector<HTMLInputElement>('#nickname-input');
      inp?.focus();
    }
  }

  /**
   * PANTALLA ÚNICA DE INICIO:
   * Muestra directamente el resumen de las Partidas anteriores (con entrada directa a jugar sin pantalla intermedia)
   * y el cuadro de nueva partida desde cero con el botón amarillo grande "Jugar".
   */
  private renderStartScreen(): string {
    const savedProfiles = listSavedCareerProfiles();
    const extraLayouts = SOLITAIRE_LAYOUTS.filter((l) => l.id !== 'turtle');
    const diag = pwaManager.getDiagnostics();
    const isInstalled = diag.isInstalled;

    const crestTile = renderStandaloneTileSvg({
      faceId: 'dragons-1',
      showCornerIndex: false,
      className: 'brand__crest'
    });

    // Tarjetas de resumen completo por cada sesión en "Partidas anteriores"
    const previousSessionsHtml =
      savedProfiles.length > 0
        ? `
          <section class="single-career-card">
            <div class="mode-card__header">
              <div style="display:flex; align-items:center; gap:0.45rem;">
                <h2 class="mode-card__title" style="font-size:1.25rem;">Partidas anteriores</h2>
                ${helpBtn(
                  'Resumen de tu carrera. Pulsa Reanudar para entrar directo al tablero o Siguiente cuando alcances los puntos.'
                )}
              </div>
            </div>

            <div class="session-list">
              ${savedProfiles
                .map((p) => {
                  const lvlDef = getCareerLevelDef(p.currentLevel);
                  const nextDef = p.currentLevel < 10 ? getCareerLevelDef(p.currentLevel + 1) : null;
                  const canGoNext = canAdvanceCareerLevel(p);
                  const lvlRec = p.levels[p.currentLevel];
                  const bestTime =
                    lvlRec?.bestTimeSec != null ? formatTime(lvlRec.bestTimeSec) : '—';
                  const wins = lvlRec?.wins ?? 0;

                  let pct = 100;
                  if (nextDef) {
                    const span = Math.max(1, nextDef.requiredPoints - lvlDef.requiredPoints);
                    pct = Math.max(
                      0,
                      Math.min(100, Math.round(((p.points - lvlDef.requiredPoints) / span) * 100))
                    );
                  }

                  const savedBoard = loadSolitaireState<SolitaireGameState>(p.nickname);
                  const inProgressCount =
                    savedBoard && savedBoard.status !== 'won'
                      ? getRemainingTileCount(savedBoard)
                      : 0;
                  const tilesSummary =
                    inProgressCount > 0
                      ? `${inProgressCount}/${lvlDef.tileCount}`
                      : `${lvlDef.tileCount}`;

                  const extraButtonsHtml = p.extraModesUnlocked
                    ? `
                      <div style="display:flex; gap:0.4rem; flex-wrap:wrap; padding-top:0.3rem; border-top:1px solid var(--border-subtle);">
                        ${extraLayouts
                          .map(
                            (l) => `
                            <button type="button" class="btn btn--sm" data-action="start-extra-layout" data-nick="${escapeHtml(
                              p.nickname
                            )}" data-layout="${l.id}">
                              ${l.name}
                            </button>
                          `
                          )
                          .join('')}
                      </div>
                    `
                    : '';

                  return `
                    <div class="session-item" style="flex-direction:column; align-items:stretch; gap:0.65rem;">
                      <div style="display:flex; align-items:center; justify-content:space-between; gap:0.5rem; flex-wrap:wrap;">
                        <strong style="font-size:1.05rem;">${uiIcon('user', 15)} ${escapeHtml(
                    p.nickname
                  )}</strong>
                        <span class="badge">Tortuga · ${lvlDef.name}/10</span>
                      </div>

                      <div style="display:flex; gap:0.45rem; flex-wrap:wrap;">
                        <span class="stat-pill">${uiIcon('tiles', 14)} <strong>${tilesSummary}</strong></span>
                        <span class="stat-pill">${uiIcon('clock', 14)} <strong>${bestTime}</strong></span>
                        <span class="stat-pill">${uiIcon('trophy', 14)} <strong>${wins}</strong></span>
                        <span class="stat-pill">${uiIcon('star', 14)} <strong>${p.points}${
                    nextDef ? ` / ${nextDef.requiredPoints}` : ''
                  } pts</strong></span>
                      </div>

                      <div class="progress-track">
                        <div class="progress-fill" style="width:${pct}%;"></div>
                      </div>

                      <div style="display:flex; gap:0.55rem; flex-wrap:wrap;">
                        <button type="button" class="btn btn--success" style="flex:1;" data-action="resume-session" data-nick="${escapeHtml(
                          p.nickname
                        )}">
                          Reanudar
                        </button>
                        ${
                          nextDef
                            ? `<button type="button" class="btn ${
                                canGoNext ? 'btn--primary' : ''
                              }" style="flex:1;" data-action="advance-and-play-next" data-nick="${escapeHtml(
                                p.nickname
                              )}" ${canGoNext ? '' : 'disabled'}>
                                ${canGoNext ? uiIcon('next', 16) : uiIcon('lock', 14)} ${
                                canGoNext
                                  ? `Siguiente (${nextDef.name})`
                                  : `${nextDef.name} (${nextDef.requiredPoints} pts)`
                              }
                              </button>`
                            : ''
                        }
                      </div>

                      ${extraButtonsHtml}
                    </div>
                  `;
                })
                .join('')}
            </div>
          </section>
        `
        : '';

    // Caja de nueva partida desde cero con botón amarillo grande "Jugar"
    const newGameBoxHtml = `
      <section class="single-career-card">
        <div class="mode-card__header">
          <div style="display:flex; align-items:center; gap:0.45rem;">
            <h2 class="mode-card__title" style="font-size:1.2rem;">Nueva partida</h2>
            ${helpBtn(
              'Escribe un seudónimo y pulsa Jugar para empezar una carrera desde el Nivel 1 (20 fichas).'
            )}
          </div>
          <span class="badge">Nivel 1 · 20 fichas</span>
        </div>

        <form id="fresh-career-form" class="nick-form">
          <input
            id="nickname-input"
            class="nick-input"
            type="text"
            maxlength="20"
            required
            autocomplete="off"
            placeholder="Tu seudónimo..."
          />
          <button type="submit" class="btn btn--primary btn--play-lg">
            Jugar
          </button>
        </form>
      </section>
    `;

    return `
      <header class="topbar">
        <div class="topbar__left">
          <span class="badge">Offline</span>
        </div>
        <div class="topbar__right">
          ${
            !isInstalled
              ? `<button type="button" class="btn btn--primary btn--sm" data-action="install-pwa" aria-label="Instalar">${uiIcon(
                  'install',
                  17
                )} <span class="hide-label-sm">Instalar</span></button>`
              : ''
          }
          <button type="button" class="btn btn--sm btn--icon" data-action="open-modal" data-modal="guide" aria-label="Reglas">${uiIcon(
            'book',
            18
          )}</button>
          <button type="button" class="btn btn--sm btn--icon" data-action="open-modal" data-modal="stats" aria-label="Récords">${uiIcon(
            'trophy',
            18
          )}</button>
          <button type="button" class="btn btn--sm btn--icon" data-action="open-modal" data-modal="settings" aria-label="Ajustes">${uiIcon(
            'palette',
            18
          )}</button>
          <button type="button" class="btn btn--sm btn--icon" data-action="toggle-sound" aria-label="Sonido">
            ${uiIcon(this.settings.soundEnabled ? 'volume-on' : 'volume-off', 18)}
          </button>
          <button type="button" class="btn btn--sm btn--icon" data-action="toggle-fullscreen" aria-label="Pantalla completa">${uiIcon(
            'fullscreen',
            18
          )}</button>
        </div>
      </header>

      <main class="lobby">
        <div class="brand">
          ${crestTile}
          <div style="display:flex; align-items:center; gap:0.55rem;">
            <h1 class="brand__title">Mahjong</h1>
            ${helpBtn(
              `Modo Carrera en Tortuga Clásica (10 niveles). Al llegar al Nivel 10 (${
                getCareerLevelDef(10).requiredPoints
              } pts) se desbloquean los demás tableros.`
            )}
          </div>
        </div>

        ${previousSessionsHtml}
        ${newGameBoxHtml}
      </main>
    `;
  }

  private renderSolitaireScreen(): string {
    const st = this.solitaireState;
    if (!st) return this.renderStartScreen();

    const boardLabel =
      st.careerLevel !== null
        ? `Nv. ${st.careerLevel}`
        : getLayoutById(st.layoutId).name;

    const slots = getSlotsForGame(st.layoutId, st.careerLevel);
    const remaining = getRemainingTileCount(st);
    const availablePairs = getAvailableMatchingPairs(st);
    const freeSet = getFreeTileUids(st);
    const sortedTiles = getSortedRenderTiles(st);

    let minX = Infinity;
    let minY = Infinity;
    let maxX = -Infinity;
    let maxY = -Infinity;

    for (const slot of slots) {
      const px = slot.gx * 49 - slot.gz * 11;
      const py = slot.gy * 67 - slot.gz * 11;
      if (px - 2 < minX) minX = px - 2;
      if (py - 8 < minY) minY = py - 8;
      if (px + 114 > maxX) maxX = px + 114;
      if (py + 152 > maxY) maxY = py + 152;
    }

    const pad = 12;
    const vbX = Math.floor(minX - pad);
    const vbY = Math.floor(minY - pad);
    const vbW = Math.ceil(maxX - minX + pad * 2);
    const vbH = Math.ceil(maxY - minY + pad * 2);

    const tilesSvg = sortedTiles
      .map((tile) =>
        render3DSolitaireTile({
          uid: tile.uid,
          faceId: tile.faceId,
          x: tile.gx * 49,
          y: tile.gy * 67,
          z: tile.gz,
          isFree: freeSet.has(tile.uid),
          isSelected: st.selectedUid === tile.uid,
          isHinted:
            st.hintPair !== null &&
            (st.hintPair[0] === tile.uid || st.hintPair[1] === tile.uid),
          dimBlocked: this.settings.highlightFreeTiles
        })
      )
      .join('');

    const stuckPenalty = st.status === 'stuck' ? getStuckShufflePenaltyForState(st) : 0;
    const stuckBanner =
      st.status === 'stuck'
        ? `
        <div class="floating-alert">
          <strong>Sin parejas libres</strong>
          <button type="button" class="btn btn--primary btn--sm" data-action="sol-shuffle">${uiIcon(
            'shuffle',
            16
          )} Mezclar (-${stuckPenalty} pts)</button>
          <button type="button" class="btn btn--sm" data-action="sol-undo" ${
            st.undoStack.length === 0 ? 'disabled' : ''
          }>${uiIcon('undo', 16)} Deshacer</button>
        </div>
      `
        : '';

    const canGoNext = this.career ? canAdvanceCareerLevel(this.career) : false;

    const winOverlay =
      st.status === 'won' && !this.isCelebratingWin
        ? `
        <div class="modal-backdrop" data-testid="win-overlay">
          <div class="modal-card win-modal-card">
            <h2 class="modal-card__title">🎉 ¡Completado!</h2>

            <div style="display:flex; justify-content:center; gap:0.5rem; flex-wrap:wrap;">
              <span class="badge">${uiIcon('star', 13)} ${
          this.lastWinEarnedPoints >= 0 ? '+' : ''
        }${this.lastWinEarnedPoints} pts</span>
              ${this.solitaireNewRecord ? '<span class="badge">🏆 Récord</span>' : ''}
              ${
                st.careerLevel !== null && canGoNext
                  ? `<span class="badge">🔓 Nivel ${(this.career?.currentLevel ?? 1) + 1} desbloqueado</span>`
                  : ''
              }
            </div>

            <div style="display:flex; justify-content:center; gap:0.6rem; flex-wrap:wrap;">
              <span class="stat-pill">${uiIcon('clock', 15)} <strong>${formatTime(
          st.elapsedSec
        )}</strong></span>
              <span class="stat-pill">${uiIcon('star', 15)} Total: <strong>${
          this.career?.points ?? 0
        }</strong></span>
            </div>

            <div class="win-actions">
              <button type="button" class="btn btn--primary btn--play-lg win-actions__btn" data-action="win-play">Jugar</button>
              <button type="button" class="btn btn--primary btn--play-lg win-actions__btn" data-action="go-start">Menu</button>
            </div>
          </div>
        </div>
      `
        : '';

    return `
      <div class="game-shell">
        <header class="topbar topbar--game">
          <div class="topbar__left">
            <button type="button" class="btn btn--sm btn--icon topbar__back-btn" data-action="go-start" aria-label="Inicio">${uiIcon(
              'back',
              18
            )}</button>
            <span class="stat-pill stat-pill--wide stat-pill--player" title="${escapeHtml(
              this.career?.nickname ?? ''
            )} · ${boardLabel}"><strong>${escapeHtml(
              this.career?.nickname ?? ''
            )} · ${boardLabel}</strong></span>
            <span class="stat-pill stat-pill--wide" aria-label="Fichas">${uiIcon('tiles', 15)} <span class="stat-pill__label">Fichas</span> <strong>${remaining}</strong></span>
            <span class="stat-pill stat-pill--wide" aria-label="Parejas">${uiIcon('pairs', 15)} <span class="stat-pill__label">Parejas</span> <strong>${
      availablePairs.length
    }</strong></span>
            <span class="stat-pill stat-pill--wide" aria-label="Puntos">${uiIcon('star', 14)} <strong>${
      st.sessionScore >= 0 ? '+' : ''
    }${st.sessionScore}</strong></span>
            <span class="stat-pill stat-pill--wide" aria-label="Tiempo">${uiIcon('clock', 15)} <strong id="sol-timer-val">${formatTime(
      st.elapsedSec
    )}</strong></span>
            ${helpBtn('Fichas restantes · Parejas libres · Puntos ganados · Tiempo')}
          </div>
          <div class="topbar__right">
            <button type="button" class="btn btn--sm topbar__hint-btn" data-action="sol-hint" aria-label="Pista" ${
              availablePairs.length === 0 ? 'disabled' : ''
            }>${uiIcon('hint', 17)} <span class="hide-label-sm">Pista</span></button>
            <button type="button" class="btn btn--sm btn--icon" data-action="sol-undo" aria-label="Deshacer" ${
              st.undoStack.length === 0 || st.status === 'won' ? 'disabled' : ''
            }>${uiIcon('undo', 17)}</button>
            <button type="button" class="btn btn--sm btn--icon" data-action="sol-shuffle" aria-label="Mezclar" ${
              remaining < 2 ? 'disabled' : ''
            }>${uiIcon('shuffle', 17)}</button>
            <button type="button" class="btn btn--sm btn--icon" data-action="restart-current" aria-label="Reiniciar">${uiIcon(
              'restart',
              17
            )}</button>
            <button type="button" class="btn btn--sm btn--icon" data-action="open-modal" data-modal="settings" aria-label="Ajustes">${uiIcon(
              'palette',
              17
            )}</button>
            <button type="button" class="btn btn--sm btn--icon" data-action="toggle-sound" aria-label="Sonido">${uiIcon(
              this.settings.soundEnabled ? 'volume-on' : 'volume-off',
              17
            )}</button>
            <button type="button" class="btn btn--sm btn--icon" data-action="toggle-fullscreen" aria-label="Pantalla completa">${uiIcon(
              'fullscreen',
              17
            )}</button>
          </div>
        </header>

        <main class="solitaire-stage">
          <svg class="solitaire-svg" viewBox="${vbX} ${vbY} ${vbW} ${vbH}" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg">
            ${buildSharedSvgDefs(this.settings.showCornerIndices)}
            ${tilesSvg}
          </svg>
          ${stuckBanner}
        </main>
      </div>
      ${winOverlay}
    `;
  }

  private renderActiveModal(): string {
    if (this.activeModal === 'none') return '';

    if (this.activeModal === 'install') {
      const diag = pwaManager.getDiagnostics();
      const canNative = diag.hasInstallPrompt;
      const isSecure = diag.isSecureContext;
      return `
        <div class="modal-backdrop">
          <div class="modal-card" style="max-width:520px;">
            <div class="modal-card__header">
              <h2 class="modal-card__title">Instalar en Android</h2>
              <button type="button" class="btn btn--sm btn--icon" data-action="close-modal" aria-label="Cerrar">${uiIcon(
                'close',
                18
              )}</button>
            </div>

            <div style="display:flex; gap:0.45rem; flex-wrap:wrap;">
              <span class="stat-pill">HTTPS: <strong>${isSecure ? '✅' : '❌'}</strong></span>
              <span class="stat-pill">Manifiesto: <strong>${
                diag.manifestLoaded ? '✅' : '⏳'
              }</strong></span>
              <span class="stat-pill">Offline: <strong>${
                diag.swActive ? '✅' : diag.isSslCertError ? '❌ SSL' : '⏳'
              }</strong></span>
              ${helpBtn(`Origen actual: ${diag.url}`)}
            </div>

            ${
              diag.isSslCertError
                ? `
                <div class="setting-row" style="border-color:var(--danger);">
                  <div style="display:flex; align-items:center; gap:0.45rem;">
                    <strong>Certificado local requerido</strong>
                    ${helpBtn(
                      'Descarga mahjong-ca.crt e instálalo en Ajustes → Seguridad → Cifrado y credenciales → Instalar certificado → Certificado de CA. Luego reinicia Chrome.'
                    )}
                  </div>
                  <a class="btn btn--primary btn--sm" href="/mahjong-ca.crt" download="mahjong-ca.crt">${uiIcon(
                    'install',
                    16
                  )} Certificado</a>
                </div>
              `
                : ''
            }

            ${
              !isSecure
                ? `
                <div class="setting-row" style="border-color:var(--danger);">
                  <div style="display:flex; align-items:center; gap:0.45rem;">
                    <strong>Abre la URL con HTTPS</strong>
                    ${helpBtn(
                      'Android oculta la instalación PWA en direcciones http://. Usa npm.cmd run preview:https o sube la carpeta dist/ a Netlify Drop.'
                    )}
                  </div>
                </div>
              `
                : ''
            }

            ${
              canNative
                ? `
                <button type="button" class="btn btn--primary" data-action="install-pwa">
                  ${uiIcon('install', 18)} Instalar Ahora
                </button>
              `
                : `
                <div class="setting-row">
                  <div style="display:flex; align-items:center; gap:0.45rem; flex-wrap:wrap;">
                    <span>Chrome: <strong>Menú ⋮ → Añadir a pantalla de inicio → Instalar</strong></span>
                    ${helpBtn(
                      'Si ya creaste antes un icono de prueba en la pantalla de inicio, bórralo primero para que Android vuelva a mostrar Instalar.'
                    )}
                  </div>
                </div>
              `
            }
          </div>
        </div>
      `;
    }

    if (this.activeModal === 'settings') {
      return `
        <div class="modal-backdrop">
          <div class="modal-card" style="max-width:500px;">
            <div class="modal-card__header">
              <h2 class="modal-card__title">Ajustes</h2>
              <button type="button" class="btn btn--sm btn--icon" data-action="close-modal" aria-label="Cerrar">${uiIcon(
                'close',
                18
              )}</button>
            </div>

            <div class="theme-grid">
              ${TABLE_THEMES.map(
                (t) => `
                <button type="button" class="layout-option ${
                  this.settings.theme === t.id ? 'is-active' : ''
                }" style="display:flex; align-items:center; gap:0.55rem;" data-action="set-theme" data-theme="${
                  t.id
                }">
                  <span class="theme-dot" style="background:${THEME_SWATCH_COLORS[t.id]};"></span>
                  <span class="layout-option__name">${t.name}</span>
                </button>
              `
              ).join('')}
            </div>

            <div class="setting-row">
              <div style="display:flex; align-items:center; gap:0.45rem;">
                <strong>Sonido</strong>
                ${helpBtn('Sonido táctil de fichas de marfil sintetizado sin conexión.')}
              </div>
              <button type="button" class="btn btn--sm ${
                this.settings.soundEnabled ? 'btn--primary' : ''
              }" data-action="toggle-sound">
                ${this.settings.soundEnabled ? 'Sí' : 'No'}
              </button>
            </div>

            <div class="setting-row">
              <div style="display:flex; align-items:center; gap:0.45rem;">
                <strong>Resaltar libres</strong>
                ${helpBtn('Oscurece suavemente las fichas que están bloqueadas por otras.')}
              </div>
              <button type="button" class="btn btn--sm ${
                this.settings.highlightFreeTiles ? 'btn--primary' : ''
              }" data-action="toggle-free-highlight">
                ${this.settings.highlightFreeTiles ? 'Sí' : 'No'}
              </button>
            </div>

            <div class="setting-row">
              <div style="display:flex; align-items:center; gap:0.45rem;">
                <strong>Guía en esquinas</strong>
                ${helpBtn('Muestra números (1-9) e iniciales (E/S/O/N) en la esquina de cada ficha.')}
              </div>
              <button type="button" class="btn btn--sm ${
                this.settings.showCornerIndices ? 'btn--primary' : ''
              }" data-action="toggle-corners">
                ${this.settings.showCornerIndices ? 'Sí' : 'No'}
              </button>
            </div>
          </div>
        </div>
      `;
    }

    if (this.activeModal === 'stats') {
      const targetProfile = this.career ?? listSavedCareerProfiles()[0] ?? null;
      const careerRows = CAREER_LEVELS.map((lvl) => {
        const rec = targetProfile?.levels[lvl.level];
        return `
          <li>
            <span><strong>${lvl.name}</strong> (${lvl.tileCount}) · ${uiIcon('trophy', 13)} ${
          rec?.wins ?? 0
        }</span>
            <strong>${rec?.bestTimeSec != null ? formatTime(rec.bestTimeSec) : '—'}</strong>
          </li>
        `;
      }).join('');

      return `
        <div class="modal-backdrop">
          <div class="modal-card" style="max-width:480px;">
            <div class="modal-card__header">
              <h2 class="modal-card__title">${escapeHtml(
                targetProfile?.nickname ?? 'Récords'
              )}</h2>
              <button type="button" class="btn btn--sm btn--icon" data-action="close-modal" aria-label="Cerrar">${uiIcon(
                'close',
                18
              )}</button>
            </div>

            <div style="display:flex; gap:0.5rem; flex-wrap:wrap;">
              <span class="stat-pill">${uiIcon('star', 14)} <strong>${
        targetProfile?.points ?? 0
      } pts</strong></span>
              <span class="stat-pill">Nivel: <strong>${
                targetProfile?.currentLevel ?? 1
              }/10</strong></span>
            </div>

            <ul class="fan-list">${careerRows}</ul>
          </div>
        </div>
      `;
    }

    const sampleTiles = (ids: string[]): string =>
      `<div class="guide-tiles-row">${ids
        .map((f) => renderStandaloneTileSvg({ faceId: f, showCornerIndex: true }))
        .join('')}</div>`;

    return `
      <div class="modal-backdrop">
        <div class="modal-card" style="max-width:520px;">
          <div class="modal-card__header">
            <h2 class="modal-card__title">Reglas</h2>
            <button type="button" class="btn btn--sm btn--icon" data-action="close-modal" aria-label="Cerrar">${uiIcon(
              'close',
              18
            )}</button>
          </div>

          <div class="setting-row">
            <div style="display:flex; align-items:center; gap:0.45rem;">
              <strong>1. Toca parejas libres</strong>
              ${helpBtn(
                'Una ficha está libre si no tiene ninguna otra encima y tiene el lado izquierdo o el derecho despejado.'
              )}
            </div>
            <span class="badge">Nv. 1–10</span>
          </div>

          <div>
            <div style="display:flex; align-items:center; gap:0.45rem;">
              <strong>2. Fichas idénticas</strong>
              ${helpBtn(
                'Círculos, Bambúes, Caracteres, Vientos y Dragones emparejan con otra ficha exactamente igual.'
              )}
            </div>
            ${sampleTiles(['dots-1', 'dots-1', 'bamboo-1', 'bamboo-1', 'dragons-1', 'dragons-1'])}
          </div>

          <div>
            <div style="display:flex; align-items:center; gap:0.45rem;">
              <strong>3. Flores y Estaciones</strong>
              ${helpBtn(
                'Cualquier Flor (F1–F4) vale con cualquier Flor; cualquier Estación (E1–E4) vale con cualquier Estación.'
              )}
            </div>
            ${sampleTiles(['flowers-1', 'flowers-3', 'seasons-1', 'seasons-4'])}
          </div>
        </div>
      </div>
    `;
  }
}
