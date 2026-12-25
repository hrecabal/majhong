import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';

// Tabla CRC32 estándar para chunks PNG
const crcTable = new Uint32Array(256);
for (let n = 0; n < 256; n++) {
  let c = n;
  for (let k = 0; k < 8; k++) {
    c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
  }
  crcTable[n] = c >>> 0;
}

function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) {
    c = crcTable[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  }
  return (c ^ 0xffffffff) >>> 0;
}

function makeChunk(type, data) {
  const typeBuf = Buffer.from(type, 'ascii');
  const lenBuf = Buffer.alloc(4);
  lenBuf.writeUInt32BE(data.length, 0);
  const crcInput = Buffer.concat([typeBuf, data]);
  const crcBuf = Buffer.alloc(4);
  crcBuf.writeUInt32BE(crc32(crcInput), 0);
  return Buffer.concat([lenBuf, typeBuf, data, crcBuf]);
}

function encodePng(width, height, rgba) {
  const signature = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 6; // color type RGBA
  ihdr[10] = 0;
  ihdr[11] = 0;
  ihdr[12] = 0;

  const stride = width * 4;
  const raw = Buffer.alloc((stride + 1) * height);
  for (let y = 0; y < height; y++) {
    const rowStart = y * (stride + 1);
    raw[rowStart] = 0; // filter None
    rgba.copy(raw, rowStart + 1, y * stride, (y + 1) * stride);
  }

  const compressed = zlib.deflateSync(raw, { level: 9 });
  return Buffer.concat([
    signature,
    makeChunk('IHDR', ihdr),
    makeChunk('IDAT', compressed),
    makeChunk('IEND', Buffer.alloc(0))
  ]);
}

// Utilidades de dibujo vectorial SDF con antialiasing para iconos PNG súper nítidos
function clamp(v, lo, hi) {
  return v < lo ? lo : v > hi ? hi : v;
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function sdRoundedBox(px, py, cx, cy, hw, hh, r) {
  const dx = Math.abs(px - cx) - hw + r;
  const dy = Math.abs(py - cy) - hh + r;
  const outDist = Math.hypot(Math.max(dx, 0), Math.max(dy, 0));
  const inDist = Math.min(Math.max(dx, dy), 0);
  return outDist + inDist - r;
}

function sdSegment(px, py, ax, ay, bx, by) {
  const pax = px - ax;
  const pay = py - ay;
  const bax = bx - ax;
  const bay = by - ay;
  const h = clamp((pax * bax + pay * bay) / (bax * bax + bay * bay || 1), 0, 1);
  return Math.hypot(pax - bax * h, pay - bay * h);
}

function blendPixel(buf, idx, r, g, b, alpha) {
  if (alpha <= 0) return;
  if (alpha >= 1) {
    buf[idx] = r;
    buf[idx + 1] = g;
    buf[idx + 2] = b;
    buf[idx + 3] = 255;
    return;
  }
  const inv = 1 - alpha;
  buf[idx] = Math.round(buf[idx] * inv + r * alpha);
  buf[idx + 1] = Math.round(buf[idx + 1] * inv + g * alpha);
  buf[idx + 2] = Math.round(buf[idx + 2] * inv + b * alpha);
  buf[idx + 3] = Math.round(clamp(buf[idx + 3] * inv + 255 * alpha, 0, 255));
}

/**
 * Renderiza el icono oficial de Mahjong Imperial (Ficha 3D de marfil y jade con el emblema Dragón Rojo 中)
 */
function renderAppIcon(size, maskable = false) {
  const buf = Buffer.alloc(size * size * 4);
  const s = size / 512;
  // Para maskable dejamos un margen seguro extra (safe zone 80% de Android Adaptive Icons)
  const tileScale = maskable ? 0.80 : 0.94;

  const cx = size * 0.5;
  const cy = size * 0.5;

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const idx = (y * size + x) * 4;

      // 1. Fondo tapete Jade Imperial (esquinas redondeadas para 'any', cuadrado completo para 'maskable')
      const bgDist = maskable
        ? -10
        : sdRoundedBox(x, y, cx, cy, size * 0.5, size * 0.5, 108 * s);
      const bgAlpha = clamp(0.5 - bgDist, 0, 1);
      if (bgAlpha <= 0) {
        buf[idx + 3] = 0;
        continue;
      }

      const gradT = (x + y) / (size * 2);
      const bgR = Math.round(lerp(23, 9, gradT));
      const bgG = Math.round(lerp(105, 45, gradT));
      const bgB = Math.round(lerp(73, 31, gradT));
      buf[idx] = bgR;
      buf[idx + 1] = bgG;
      buf[idx + 2] = bgB;
      buf[idx + 3] = Math.round(bgAlpha * 255);

      // Marco dorado interior sutil
      if (!maskable) {
        const frameDist = Math.abs(
          sdRoundedBox(x, y, cx, cy, 226 * s, 226 * s, 84 * s)
        ) - 3.5 * s;
        const fA = clamp(0.5 - frameDist, 0, 1) * 0.55;
        blendPixel(buf, idx, 234, 179, 8, fA);
      }

      // Coordenadas escaladas para la ficha 3D centrada
      const tx = (x - cx) / (s * tileScale) + 256;
      const ty = (y - cy) / (s * tileScale) + 256;
      const aa = 1 / (s * tileScale);

      // Sombra de ficha
      const shDist = sdRoundedBox(tx, ty, 274, 272, 128, 174, 36);
      blendPixel(buf, idx, 4, 22, 15, clamp(0.5 - shDist / (aa * 4), 0, 1) * 0.45);

      // Base 3D Jade de la ficha
      const jadeDist = sdRoundedBox(tx, ty, 266, 262, 128, 174, 36);
      blendPixel(buf, idx, 18, 92, 63, clamp(0.5 - jadeDist / aa, 0, 1));

      // Cuerpo intermedio marfil oscuro
      const sideDist = sdRoundedBox(tx, ty, 256, 252, 128, 174, 36);
      blendPixel(buf, idx, 214, 198, 169, clamp(0.5 - sideDist / aa, 0, 1));

      // Cara frontal marfil cálido
      const faceDist = sdRoundedBox(tx, ty, 246, 242, 128, 174, 36);
      const faceA = clamp(0.5 - faceDist / aa, 0, 1);
      if (faceA > 0) {
        const ft = clamp((tx - 118 + ty - 68) / 600, 0, 1);
        blendPixel(
          buf,
          idx,
          Math.round(lerp(255, 236, ft)),
          Math.round(lerp(253, 224, ft)),
          Math.round(lerp(248, 200, ft)),
          faceA
        );
      }

      // Borde de la cara frontal
      const borderDist = Math.abs(faceDist) - 2.6;
      blendPixel(buf, idx, 198, 181, 149, clamp(0.5 - borderDist / aa, 0, 1));

      // Medallón circular Dragón Rojo (中) en (246, 242)
      const dCircle = Math.hypot(tx - 246, ty - 242) - 88;
      blendPixel(buf, idx, 253, 242, 242, clamp(0.5 - dCircle / aa, 0, 1));
      const dRing = Math.abs(dCircle) - 3.2;
      blendPixel(buf, idx, 196, 40, 40, clamp(0.5 - dRing / aa, 0, 1));

      // Caligrafía geométrica limpia del carácter Dragón Rojo 中
      // Caja rectangular central + trazo vertical central
      const boxOuter = sdRoundedBox(tx, ty, 246, 236, 46, 27, 5);
      const boxInner = sdRoundedBox(tx, ty, 246, 236, 33, 15, 2);
      const boxStroke = Math.max(boxOuter, -boxInner);
      const vertSpine = sdSegment(tx, ty, 246, 174, 246, 308) - 7.5;
      const topCap = sdRoundedBox(tx, ty, 246, 174, 11, 5, 2);
      const charDist = Math.min(boxStroke, vertSpine, topCap);
      blendPixel(buf, idx, 196, 40, 40, clamp(0.5 - charDist / aa, 0, 1));
    }
  }

  return encodePng(size, size, buf);
}

/**
 * Renderiza capturas promocionales limpias para el cuadro enriquecido de instalación Android PWA
 */
function renderPromoScreenshot(width, height) {
  const buf = Buffer.alloc(width * height * 4);
  const cx = width * 0.5;
  const cy = height * 0.5;

  // Fondo tapete Jade Imperial
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const idx = (y * width + x) * 4;
      const dist = Math.hypot((x - cx) / width, (y - cy) / height);
      const t = clamp(dist * 1.35, 0, 1);
      buf[idx] = Math.round(lerp(25, 9, t));
      buf[idx + 1] = Math.round(lerp(89, 36, t));
      buf[idx + 2] = Math.round(lerp(65, 26, t));
      buf[idx + 3] = 255;
    }
  }

  // Barra superior dorada/jade
  const barH = Math.round(height * 0.09);
  for (let y = 0; y < barH; y++) {
    for (let x = 0; x < width; x++) {
      const idx = (y * width + x) * 4;
      blendPixel(buf, idx, 8, 28, 20, 0.82);
      if (y === barH - 2 || y === barH - 1) {
        blendPixel(buf, idx, 234, 179, 8, 0.55);
      }
    }
  }

  // Dibujar una formación piramidal de fichas 3D de Mahjong en el centro
  const cols = width > height ? 7 : 5;
  const rows = width > height ? 4 : 5;
  const tileW = Math.round(Math.min(width / (cols + 3), height / (rows + 3)));
  const tileH = Math.round(tileW * 1.34);

  function paintMiniTile(tcx, tcy, accentType) {
    const hw = tileW * 0.46;
    const hh = tileH * 0.46;
    const r = tileW * 0.13;
    const minX = Math.max(0, Math.floor(tcx - hw - 14));
    const maxX = Math.min(width - 1, Math.ceil(tcx + hw + 18));
    const minY = Math.max(0, Math.floor(tcy - hh - 14));
    const maxY = Math.min(height - 1, Math.ceil(tcy + hh + 18));

    for (let y = minY; y <= maxY; y++) {
      for (let x = minX; x <= maxX; x++) {
        const idx = (y * width + x) * 4;
        const sh = sdRoundedBox(x, y, tcx + 8, tcy + 9, hw, hh, r);
        blendPixel(buf, idx, 0, 0, 0, clamp(0.5 - sh * 0.3, 0, 1) * 0.35);

        const jd = sdRoundedBox(x, y, tcx + 5, tcy + 5, hw, hh, r);
        blendPixel(buf, idx, 20, 102, 70, clamp(0.5 - jd, 0, 1));

        const fc = sdRoundedBox(x, y, tcx, tcy, hw, hh, r);
        blendPixel(buf, idx, 250, 244, 230, clamp(0.5 - fc, 0, 1));

        const bd = Math.abs(fc) - 1.2;
        blendPixel(buf, idx, 198, 181, 149, clamp(0.5 - bd, 0, 1));

        // Motivo interior de la ficha (Círculos o Bambú o Dragón)
        if (fc < -4) {
          if (accentType === 0) {
            const cDist = Math.hypot(x - tcx, y - tcy) - hw * 0.52;
            blendPixel(buf, idx, 196, 40, 40, clamp(0.5 - cDist, 0, 1));
            const cIn = Math.hypot(x - tcx, y - tcy) - hw * 0.24;
            blendPixel(buf, idx, 234, 179, 8, clamp(0.5 - cIn, 0, 1));
          } else if (accentType === 1) {
            const c1 = Math.hypot(x - tcx, y - (tcy - hh * 0.36)) - hw * 0.28;
            const c2 = Math.hypot(x - tcx, y - (tcy + hh * 0.36)) - hw * 0.28;
            blendPixel(buf, idx, 21, 122, 76, clamp(0.5 - c1, 0, 1));
            blendPixel(buf, idx, 29, 77, 143, clamp(0.5 - c2, 0, 1));
          } else {
            const st = sdRoundedBox(x, y, tcx, tcy, hw * 0.5, hh * 0.54, 4);
            const stIn = sdRoundedBox(x, y, tcx, tcy, hw * 0.34, hh * 0.38, 2);
            blendPixel(buf, idx, 29, 77, 143, clamp(0.5 - Math.max(st, -stIn), 0, 1));
          }
        }
      }
    }
  }

  // Capa 0
  const startX0 = cx - ((cols - 1) * tileW) / 2;
  const startY0 = cy + barH * 0.35 - ((rows - 1) * tileH) / 2;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      paintMiniTile(startX0 + c * tileW, startY0 + r * tileH, (r + c) % 3);
    }
  }
  // Capa 1 elevada
  const cols1 = Math.max(3, cols - 2);
  const rows1 = Math.max(2, rows - 2);
  const startX1 = cx - ((cols1 - 1) * tileW) / 2 - 7;
  const startY1 = cy + barH * 0.35 - ((rows1 - 1) * tileH) / 2 - 7;
  for (let r = 0; r < rows1; r++) {
    for (let c = 0; c < cols1; c++) {
      paintMiniTile(startX1 + c * tileW, startY1 + r * tileH, (r * 2 + c + 1) % 3);
    }
  }
  // Corona central
  paintMiniTile(cx - 14, cy + barH * 0.35 - 14, 0);

  return encodePng(width, height, buf);
}

const iconsDir = path.resolve('public', 'icons');
fs.mkdirSync(iconsDir, { recursive: true });

for (const size of [72, 96, 128, 144, 192, 384, 512]) {
  fs.writeFileSync(path.join(iconsDir, `icon-${size}.png`), renderAppIcon(size, false));
}
fs.writeFileSync(path.join(iconsDir, 'icon-maskable-192.png'), renderAppIcon(192, true));
fs.writeFileSync(path.join(iconsDir, 'icon-maskable-512.png'), renderAppIcon(512, true));
fs.writeFileSync(path.join(iconsDir, 'apple-touch-icon.png'), renderAppIcon(180, false));
fs.writeFileSync(path.join(iconsDir, 'screenshot-wide.png'), renderPromoScreenshot(1280, 800));
fs.writeFileSync(path.join(iconsDir, 'screenshot-narrow.png'), renderPromoScreenshot(720, 1280));

console.log('Generated all Android tablet density PNG icons & screenshots in public/icons/');
