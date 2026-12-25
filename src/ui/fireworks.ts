export interface FireworksOptions {
  container?: HTMLElement;
  durationMs?: number;
  onBurst?: () => void;
  onComplete: () => void;
}

interface Rocket {
  x: number;
  y: number;
  prevX: number;
  prevY: number;
  vx: number;
  vy: number;
  targetY: number;
  primaryColor: string;
  secondaryColor: string;
}

interface Spark {
  x: number;
  y: number;
  prevX: number;
  prevY: number;
  vx: number;
  vy: number;
  color: string;
  alpha: number;
  decay: number;
  radius: number;
  twinkle: boolean;
}

interface FlashRing {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  alpha: number;
  color: string;
}

const FIREWORK_PALETTES: [string, string][] = [
  ['#facc15', '#fef08a'], // Oro imperial
  ['#fb7185', '#fda4af'], // Rubí carmesí
  ['#38bdf8', '#bae6fd'], // Azul celeste
  ['#34d399', '#a7f3d0'], // Esmeralda jade
  ['#fb923c', '#fde047'], // Ámbar fuego
  ['#c084fc', '#f5d0fe']  // Violeta real
];

/**
 * Renderiza fuegos artificiales festivos a pantalla completa sobre un lienzo Canvas
 * y ejecuta `onComplete` al finalizar la celebración. Devuelve una función para cancelar.
 */
export function launchVictoryFireworks(options: FireworksOptions): () => void {
  const durationMs = options.durationMs ?? 2600;

  if (typeof document === 'undefined' || typeof window === 'undefined') {
    const timer = setTimeout(() => options.onComplete(), durationMs);
    return () => clearTimeout(timer);
  }

  const host = options.container ?? document.body;
  const canvas = document.createElement('canvas');
  canvas.className = 'victory-fireworks-canvas';
  canvas.setAttribute('aria-hidden', 'true');
  host.appendChild(canvas);

  const ctx = canvas.getContext('2d');
  let finished = false;
  let rafId: number | null = null;
  const scheduledTimers: number[] = [];

  const cleanup = (): void => {
    if (rafId !== null) {
      window.cancelAnimationFrame(rafId);
      rafId = null;
    }
    for (const id of scheduledTimers) {
      window.clearTimeout(id);
    }
    scheduledTimers.length = 0;
    window.removeEventListener('resize', resizeCanvas);
    canvas.remove();
  };

  let width = Math.max(320, window.innerWidth || 800);
  let height = Math.max(240, window.innerHeight || 600);

  const resizeCanvas = (): void => {
    width = Math.max(320, window.innerWidth || 800);
    height = Math.max(240, window.innerHeight || 600);
    if (!ctx) return;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };

  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);

  const finishTimer = window.setTimeout(() => {
    if (finished) return;
    finished = true;
    cleanup();
    options.onComplete();
  }, durationMs);
  scheduledTimers.push(finishTimer);

  if (!ctx) {
    return () => {
      if (finished) return;
      finished = true;
      cleanup();
    };
  }

  const rockets: Rocket[] = [];
  const sparks: Spark[] = [];
  const rings: FlashRing[] = [];
  const startTime = performance.now();

  const explodeAt = (x: number, y: number, primary: string, secondary: string): void => {
    options.onBurst?.();

    rings.push({
      x,
      y,
      radius: 4,
      maxRadius: 75 + Math.random() * 35,
      alpha: 0.75,
      color: secondary
    });

    const outerCount = 56;
    for (let i = 0; i < outerCount; i++) {
      const angle = (Math.PI * 2 * i) / outerCount + (Math.random() - 0.5) * 0.14;
      const speed = 2.6 + Math.random() * 4.8;
      sparks.push({
        x,
        y,
        prevX: x,
        prevY: y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        color: i % 3 === 0 ? secondary : primary,
        alpha: 1,
        decay: 0.013 + Math.random() * 0.011,
        radius: 2 + Math.random() * 1.7,
        twinkle: i % 4 === 0
      });
    }

    const innerCount = 22;
    for (let i = 0; i < innerCount; i++) {
      const angle = (Math.PI * 2 * i) / innerCount + Math.random() * 0.2;
      const speed = 1.1 + Math.random() * 2.1;
      sparks.push({
        x,
        y,
        prevX: x,
        prevY: y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        color: '#ffffff',
        alpha: 0.95,
        decay: 0.02 + Math.random() * 0.012,
        radius: 1.5 + Math.random() * 1.1,
        twinkle: true
      });
    }
  };

  const spawnRocket = (normX: number, normTargetY: number, paletteIdx: number): void => {
    const [primaryColor, secondaryColor] =
      FIREWORK_PALETTES[paletteIdx % FIREWORK_PALETTES.length];
    const startX = width * (0.25 + (normX - 0.25) * 0.85);
    const targetX = width * normX;
    const targetY = height * normTargetY;
    const startY = height + 10;
    const travelFrames = 22;

    rockets.push({
      x: startX,
      y: startY,
      prevX: startX,
      prevY: startY,
      vx: (targetX - startX) / travelFrames,
      vy: (targetY - startY) / travelFrames,
      targetY,
      primaryColor,
      secondaryColor
    });
  };

  // Estallido inmediato inicial para impacto visual instantáneo al limpiar la última pareja
  explodeAt(width * 0.5, height * 0.36, FIREWORK_PALETTES[0][0], FIREWORK_PALETTES[0][1]);

  const launchSchedule: { delay: number; x: number; y: number; palette: number; direct?: boolean }[] = [
    { delay: 170, x: 0.28, y: 0.34, palette: 1, direct: true },
    { delay: 330, x: 0.72, y: 0.32, palette: 2, direct: true },
    { delay: 380, x: 0.42, y: 0.26, palette: 3 },
    { delay: 650, x: 0.64, y: 0.38, palette: 4 },
    { delay: 920, x: 0.24, y: 0.42, palette: 5 },
    { delay: 1180, x: 0.78, y: 0.29, palette: 0 },
    { delay: 1420, x: 0.5, y: 0.28, palette: 1 }
  ];

  for (const item of launchSchedule) {
    if (item.delay >= durationMs - 350) continue;
    const tid = window.setTimeout(() => {
      if (finished) return;
      if (item.direct) {
        const [p, s] = FIREWORK_PALETTES[item.palette % FIREWORK_PALETTES.length];
        explodeAt(width * item.x, height * item.y, p, s);
      } else {
        spawnRocket(item.x, item.y, item.palette);
      }
    }, item.delay);
    scheduledTimers.push(tid);
  }

  let lastFrameTime = startTime;

  const step = (now: number): void => {
    if (finished) return;
    const dt = Math.min(2.2, Math.max(0.5, (now - lastFrameTime) / 16.67));
    lastFrameTime = now;

    const elapsed = now - startTime;
    const fadeOut =
      elapsed > durationMs - 360
        ? Math.max(0, (durationMs - elapsed) / 360)
        : 1;

    ctx.clearRect(0, 0, width, height);
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';

    // Actualizar y dibujar cohetes ascendentes
    for (let i = rockets.length - 1; i >= 0; i--) {
      const r = rockets[i];
      r.prevX = r.x;
      r.prevY = r.y;
      r.x += r.vx * dt;
      r.y += r.vy * dt;

      ctx.strokeStyle = r.secondaryColor;
      ctx.globalAlpha = 0.85 * fadeOut;
      ctx.lineWidth = 2.6;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(r.prevX, r.prevY);
      ctx.lineTo(r.x, r.y);
      ctx.stroke();

      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(r.x, r.y, 2.8, 0, Math.PI * 2);
      ctx.fill();

      if (r.y <= r.targetY) {
        rockets.splice(i, 1);
        explodeAt(r.x, r.y, r.primaryColor, r.secondaryColor);
      }
    }

    // Actualizar y dibujar ondas luminosas de explosión
    for (let i = rings.length - 1; i >= 0; i--) {
      const ring = rings[i];
      ring.radius += (ring.maxRadius - ring.radius) * 0.18 * dt;
      ring.alpha -= 0.042 * dt;
      if (ring.alpha <= 0.01) {
        rings.splice(i, 1);
        continue;
      }
      ctx.strokeStyle = ring.color;
      ctx.globalAlpha = ring.alpha * fadeOut;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(ring.x, ring.y, ring.radius, 0, Math.PI * 2);
      ctx.stroke();
    }

    // Actualizar y dibujar chispas
    for (let i = sparks.length - 1; i >= 0; i--) {
      const sp = sparks[i];
      sp.prevX = sp.x;
      sp.prevY = sp.y;
      const drag = Math.pow(0.972, dt);
      sp.vx *= drag;
      sp.vy = sp.vy * drag + 0.078 * dt;
      sp.x += sp.vx * dt;
      sp.y += sp.vy * dt;
      sp.alpha -= sp.decay * dt;

      if (sp.alpha <= 0.015) {
        sparks.splice(i, 1);
        continue;
      }

      const flicker = sp.twinkle ? 0.65 + 0.35 * Math.sin(now * 0.04 + i) : 1;
      const alpha = Math.max(0, sp.alpha * flicker * fadeOut);

      ctx.strokeStyle = sp.color;
      ctx.globalAlpha = alpha * 0.78;
      ctx.lineWidth = sp.radius * 1.15;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(sp.prevX, sp.prevY);
      ctx.lineTo(sp.x, sp.y);
      ctx.stroke();

      ctx.fillStyle = sp.color;
      ctx.globalAlpha = alpha;
      ctx.beginPath();
      ctx.arc(sp.x, sp.y, sp.radius, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();
    rafId = window.requestAnimationFrame(step);
  };

  rafId = window.requestAnimationFrame(step);

  return () => {
    if (finished) return;
    finished = true;
    cleanup();
  };
}
