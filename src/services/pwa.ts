import { Capacitor } from '@capacitor/core';

export interface BeforeInstallPromptEvent extends Event {
  readonly platforms: string[];
  readonly userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
  prompt(): Promise<void>;
}

export interface PwaDiagnostics {
  url: string;
  isSecureContext: boolean;
  swSupported: boolean;
  swActive: boolean;
  swError: string | null;
  isSslCertError: boolean;
  manifestLoaded: boolean;
  hasInstallPrompt: boolean;
  isInstalled: boolean;
}

type PwaChangeListener = () => void;

class PwaManager {
  private deferredPrompt: BeforeInstallPromptEvent | null = null;
  private installed = false;
  private offlineReady = false;
  private swError: string | null = null;
  private manifestLoaded = false;
  private listeners = new Set<PwaChangeListener>();

  constructor() {
    if (typeof window === 'undefined') return;

    this.installed = this.detectStandalone();

    window.addEventListener('beforeinstallprompt', (e: Event) => {
      e.preventDefault();
      this.deferredPrompt = e as BeforeInstallPromptEvent;
      this.notify();
    });

    window.addEventListener('appinstalled', () => {
      this.deferredPrompt = null;
      this.installed = true;
      this.notify();
    });

    const mql = window.matchMedia?.('(display-mode: standalone)');
    mql?.addEventListener?.('change', (ev) => {
      if (ev.matches) {
        this.installed = true;
        this.deferredPrompt = null;
        this.notify();
      }
    });

    window.addEventListener('online', () => this.notify());
    window.addEventListener('offline', () => this.notify());
  }

  public detectStandalone(): boolean {
    if (typeof window === 'undefined') return false;
    if (Capacitor.isNativePlatform()) return true;
    const isStandaloneDisplay =
      window.matchMedia?.('(display-mode: standalone)').matches ||
      window.matchMedia?.('(display-mode: fullscreen)').matches;
    const isIosStandalone = Boolean(
      (window.navigator as Navigator & { standalone?: boolean }).standalone
    );
    return Boolean(isStandaloneDisplay || isIosStandalone);
  }

  public isInstalled(): boolean {
    return this.installed || this.detectStandalone();
  }

  public canTriggerNativePrompt(): boolean {
    return !this.isInstalled() && this.deferredPrompt !== null;
  }

  public isOfflineReady(): boolean {
    return this.offlineReady || Capacitor.isNativePlatform();
  }

  public isCurrentlyOffline(): boolean {
    if (typeof navigator === 'undefined') return false;
    return navigator.onLine === false;
  }

  public isSecureContextAvailable(): boolean {
    if (typeof window === 'undefined') return true;
    return Boolean(window.isSecureContext);
  }

  public getDiagnostics(): PwaDiagnostics {
    const err = this.swError ?? '';
    const isSslCertError = /ssl|certificate|cert|security/i.test(err);
    return {
      url: typeof window !== 'undefined' ? window.location.origin : '',
      isSecureContext: this.isSecureContextAvailable(),
      swSupported: typeof navigator !== 'undefined' && 'serviceWorker' in navigator,
      swActive: this.offlineReady,
      swError: this.swError,
      isSslCertError,
      manifestLoaded: this.manifestLoaded,
      hasInstallPrompt: this.deferredPrompt !== null,
      isInstalled: this.isInstalled()
    };
  }

  public async triggerInstallPrompt(): Promise<'accepted' | 'dismissed' | 'unavailable'> {
    if (!this.deferredPrompt) {
      return 'unavailable';
    }
    const promptEvent = this.deferredPrompt;
    this.deferredPrompt = null;
    try {
      await promptEvent.prompt();
      const choice = await promptEvent.userChoice;
      if (choice.outcome === 'accepted') {
        this.installed = true;
      }
      this.notify();
      return choice.outcome;
    } catch {
      this.notify();
      return 'unavailable';
    }
  }

  public registerServiceWorker(): void {
    if (typeof window === 'undefined') return;
    if (Capacitor.isNativePlatform()) return;

    // Verificar carga del manifiesto PWA
    fetch('./manifest.json')
      .then((r) => {
        if (r.ok) {
          this.manifestLoaded = true;
          this.notify();
        }
      })
      .catch(() => {});

    if (!('serviceWorker' in navigator)) {
      this.swError = 'Service Worker bloqueado por falta de HTTPS válido.';
      this.notify();
      return;
    }

    const doRegister = () => {
      navigator.serviceWorker
        .register('./sw.js', { scope: './' })
        .then((reg) => {
          this.swError = null;
          if (reg.active) {
            this.offlineReady = true;
            this.notify();
          }
          reg.addEventListener('updatefound', () => {
            const installing = reg.installing;
            if (!installing) return;
            installing.addEventListener('statechange', () => {
              if (installing.state === 'activated' || installing.state === 'installed') {
                this.offlineReady = true;
                this.notify();
              }
            });
          });
        })
        .catch((err: unknown) => {
          this.swError = err instanceof Error ? err.message : String(err);
          this.notify();
        });

      navigator.serviceWorker.ready
        .then(() => {
          this.swError = null;
          this.offlineReady = true;
          this.notify();
        })
        .catch(() => {});
    };

    if (document.readyState === 'complete') {
      doRegister();
    } else {
      window.addEventListener('load', doRegister, { once: true });
    }
  }

  public subscribe(listener: PwaChangeListener): () => void {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  private notify(): void {
    for (const cb of this.listeners) {
      cb();
    }
  }
}

export const pwaManager = new PwaManager();
