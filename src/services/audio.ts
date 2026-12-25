class SoundEngine {
  private ctx: AudioContext | null = null;
  private enabled = true;

  public setEnabled(enabled: boolean): void {
    this.enabled = enabled;
  }

  public isEnabled(): boolean {
    return this.enabled;
  }

  private ensureContext(): AudioContext | null {
    if (!this.enabled) return null;
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  /** Sonido crujiente de toque de ficha de marfil/bambú */
  public playSelect(): void {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(780, now);
    osc.frequency.exponentialRampToValueAtTime(340, now + 0.055);

    gain.gain.setValueAtTime(0.18, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.065);
  }

  /** Sonido doble de golpe de fichas de Mahjong al descartar o emparejar */
  public playTileClack(): void {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    [0, 0.032].forEach((offset, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      const baseFreq = idx === 0 ? 960 : 1240;
      osc.frequency.setValueAtTime(baseFreq, now + offset);
      osc.frequency.exponentialRampToValueAtTime(280, now + offset + 0.065);

      gain.gain.setValueAtTime(idx === 0 ? 0.22 : 0.16, now + offset);
      gain.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.07);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + offset);
      osc.stop(now + offset + 0.075);
    });
  }

  /** Acorde luminoso al eliminar una pareja en Solitario */
  public playMatch(): void {
    const ctx = this.ensureContext();
    if (!ctx) return;
    this.playTileClack();
    const now = ctx.currentTime;

    [523.25, 659.25].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      const t = now + 0.03 + i * 0.045;
      osc.frequency.setValueAtTime(freq, t);
      gain.gain.setValueAtTime(0.11, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.22);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.24);
    });
  }

  /** Sonido grave suave cuando una ficha está bloqueada */
  public playBlocked(): void {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(190, now);
    osc.frequency.exponentialRampToValueAtTime(125, now + 0.09);
    gain.gain.setValueAtTime(0.15, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.11);
  }

  /** Sonido para pista o llamada (Chow / Pong / Kong) */
  public playCall(): void {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    [440, 587.33, 880].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      const t = now + i * 0.055;
      osc.frequency.setValueAtTime(freq, t);
      gain.gain.setValueAtTime(0.14, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.25);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.26);
    });
  }

  /** Arpegio pentatónico oriental al ganar la partida */
  public playVictory(): void {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const notes = [523.25, 587.33, 659.25, 783.99, 1046.5];
    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      const t = now + idx * 0.09;
      osc.frequency.setValueAtTime(freq, t);
      gain.gain.setValueAtTime(0.18, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.55);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.58);
    });
  }

  /** Fanfarria triunfal completa al superar un nivel */
  public playTriumph(): void {
    const ctx = this.ensureContext();
    if (!ctx) return;
    this.playTileClack();
    const now = ctx.currentTime;

    const playFanfareChord = (
      freqs: number[],
      startOffset: number,
      duration: number,
      perNoteGain: number
    ): void => {
      const t = now + startOffset;
      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(2800, t);
      filter.frequency.exponentialRampToValueAtTime(1450, t + duration);

      const masterGain = ctx.createGain();
      masterGain.gain.setValueAtTime(0.001, t);
      masterGain.gain.linearRampToValueAtTime(1, t + 0.018);
      masterGain.gain.setValueAtTime(0.86, t + Math.min(0.09, duration * 0.35));
      masterGain.gain.exponentialRampToValueAtTime(0.001, t + duration);

      filter.connect(masterGain);
      masterGain.connect(ctx.destination);

      for (const freq of freqs) {
        const brass = ctx.createOscillator();
        const brassGain = ctx.createGain();
        brass.type = 'sawtooth';
        brass.frequency.setValueAtTime(freq, t);
        brass.detune.setValueAtTime(3, t);
        brassGain.gain.setValueAtTime(perNoteGain * 0.55, t);
        brass.connect(brassGain);
        brassGain.connect(filter);
        brass.start(t);
        brass.stop(t + duration + 0.03);

        const body = ctx.createOscillator();
        const bodyGain = ctx.createGain();
        body.type = 'triangle';
        body.frequency.setValueAtTime(freq, t);
        body.detune.setValueAtTime(-3, t);
        bodyGain.gain.setValueAtTime(perNoteGain * 0.75, t);
        body.connect(bodyGain);
        bodyGain.connect(filter);
        body.start(t);
        body.stop(t + duration + 0.03);
      }
    };

    // Motivo de fanfarria triunfal: Sol - Do - Mi - Sol! - Mi - ¡DO MAYOR!
    playFanfareChord([196.0, 392.0], 0.07, 0.13, 0.1);
    playFanfareChord([261.63, 523.25], 0.21, 0.13, 0.105);
    playFanfareChord([329.63, 659.25], 0.35, 0.13, 0.11);
    playFanfareChord([392.0, 523.25, 783.99], 0.49, 0.23, 0.1);
    playFanfareChord([329.63, 659.25], 0.74, 0.13, 0.1);
    playFanfareChord([261.63, 392.0, 523.25, 659.25, 783.99, 1046.5], 0.89, 1.3, 0.075);

    // Destello brillante de campanas sobre el acorde final
    [1046.5, 1318.51, 1567.98, 2093.0].forEach((freq, idx) => {
      const bell = ctx.createOscillator();
      const gain = ctx.createGain();
      bell.type = 'sine';
      const t = now + 0.92 + idx * 0.07;
      bell.frequency.setValueAtTime(freq, t);
      gain.gain.setValueAtTime(0.07, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.7);
      bell.connect(gain);
      gain.connect(ctx.destination);
      bell.start(t);
      bell.stop(t + 0.73);
    });
  }

  /** Estallido suave y chispeante sincronizado con cada fuego artificial */
  public playFireworkBurst(): void {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const duration = 0.26;
    const sampleCount = Math.max(1, Math.floor(ctx.sampleRate * duration));
    const buffer = ctx.createBuffer(1, sampleCount, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < sampleCount; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (sampleCount * 0.32));
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(920 + Math.random() * 380, now);
    filter.frequency.exponentialRampToValueAtTime(280, now + duration);
    filter.Q.setValueAtTime(0.85, now);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.14, now + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    noise.start(now);
    noise.stop(now + duration + 0.02);
  }
}

export const soundEngine = new SoundEngine();
