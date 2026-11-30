/* GÃ©nÃ©ration des icÃ´nes PNG de l'application (sans dÃ©pendance externe).
   UtilisÃ© par le workflow GitHub Pages : node tools/generate-icons.js
   Ãcrit les fichiers dans icons/ Ã  la racine du dÃ©pÃ´t. */

const fs = require("fs");
const path = require("path");
const zlib = require("zlib");

/* ---------- Encodeur PNG minimal (RGBA 8 bits) ---------- */
function crc32(buf) {
  let table = crc32.table;
  if (!table) {
    table = crc32.table = [];
    for (let n = 0; n < 256; n++) {
      let c = n;
      for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
      table[n] = c >>> 0;
    }
  }
  let crc = 0xffffffff;
  for (let i = 0; i < buf.length; i++) crc = table[(crc ^ buf[i]) & 0xff] ^ (crc >>> 8);
  return (crc ^ 0xffffffff) >>> 0;
}

function chunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length);
  const typeBuf = Buffer.from(type, "ascii");
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(Buffer.concat([typeBuf, data])));
  return Buffer.concat([len, typeBuf, data, crc]);
}

function encodePNG(width, height, rgba) {
  const sig = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8;  // profondeur
  ihdr[9] = 6;  // RGBA
  const stride = width * 4;
  const raw = Buffer.alloc((stride + 1) * height);
  for (let y = 0; y < height; y++) {
    raw[y * (stride + 1)] = 0; // filtre neutre
    rgba.copy(raw, y * (stride + 1) + 1, y * stride, y * stride + stride);
  }
  const idat = zlib.deflateSync(raw, { level: 9 });
  return Buffer.concat([sig, chunk("IHDR", ihdr), chunk("IDAT", idat), chunk("IEND", Buffer.alloc(0))]);
}

/* ---------- GÃ©omÃ©trie ---------- */
function inRoundedRect(x, y, w, h, r) {
  if (x < 0 || y < 0 || x > w || y > h) return false;
  const cx = Math.min(Math.max(x, r), w - r);
  const cy = Math.min(Math.max(y, r), h - r);
  const dx = x - cx, dy = y - cy;
  return dx * dx + dy * dy <= r * r;
}
function inCircle(x, y, cx, cy, r) {
  const dx = x - cx, dy = y - cy;
  return dx * dx + dy * dy <= r * r;
}
function inRect(x, y, x0, y0, x1, y1) {
  return x >= x0 && x <= x1 && y >= y0 && y <= y1;
}
function inTrapezoid(x, y, topY, botY, topHalf, botHalf, cx) {
  if (y < topY || y > botY) return false;
  const t = (y - topY) / (botY - topY);
  const half = topHalf + (botHalf - topHalf) * t;
  return Math.abs(x - cx) <= half;
}

/* ---------- Dessin de l'icÃ´ne (ampoule sur fond dÃ©gradÃ© bleu) ---------- */
const BG_HAUT = [59, 130, 246];  // bleu-500
const BG_BAS = [29, 78, 216];    // bleu-700
const BLANC = [255, 255, 255];

function drawIcon(size, maskable) {
  const ss = 3; // surÃ©chantillonnage
  const rgba = Buffer.alloc(size * size * 4);
  const unit = size / 512;
  const cornerR = (maskable ? 0 : 115) * unit;
  const scale = maskable ? 0.72 : 1.0;

  const bulbCx = 256 * unit;
  const bulbCy = (maskable ? 256 : 225) * unit;
  const bulbR = 130 * unit * scale;
  const neckTop = bulbCy + bulbR * 0.72;
  const neckBot = neckTop + 92 * unit * scale;
  const baseW = 58 * unit * scale;
  const baseTop = neckBot - 4 * unit;
  const baseBot = neckBot + 58 * unit * scale;
  const line1Y = baseTop + 20 * unit * scale;
  const line2Y = baseTop + 38 * unit * scale;
  const lineH = 8 * unit * scale;

  for (let py = 0; py < size; py++) {
    for (let px = 0; px < size; px++) {
      let fg = 0, bg = 0;
      for (let sy = 0; sy < ss; sy++) {
        for (let sx = 0; sx < ss; sx++) {
          const x = px + (sx + 0.5) / ss;
          const y = py + (sy + 0.5) / ss;
          const inBg = maskable ? true : inRoundedRect(x, y, size, size, cornerR);
          const inBulb =
            inCircle(x, y, bulbCx, bulbCy, bulbR) ||
            inTrapezoid(x, y, neckTop, neckBot, bulbR * 0.62, bulbR * 0.42, bulbCx);
          const inBase = inRect(x, y, bulbCx - baseW, baseTop, bulbCx + baseW, baseBot);
          const inLine =
            inRect(x, y, bulbCx - baseW, line1Y, bulbCx + baseW, line1Y + lineH) ||
            inRect(x, y, bulbCx - baseW, line2Y, bulbCx + baseW, line2Y + lineH);
          if (inBulb || (inBase && !inLine)) fg++;
          else if (inBg) bg++;
        }
      }
      const total = ss * ss;
      const fgA = fg / total, bgA = bg / total;
      const t = py / size;
      const outA = fgA + bgA * (1 - fgA);
      const off = (py * size + px) * 4;
      if (outA > 0) {
        rgba[off] = Math.round((BLANC[0] * fgA + (BG_BAS[0] + (BG_HAUT[0] - BG_BAS[0]) * (1 - t)) * bgA * (1 - fgA)) / outA);
        rgba[off + 1] = Math.round((BLANC[1] * fgA + (BG_BAS[1] + (BG_HAUT[1] - BG_BAS[1]) * (1 - t)) * bgA * (1 - fgA)) / outA);
        rgba[off + 2] = Math.round((BLANC[2] * fgA + (BG_BAS[2] + (BG_HAUT[2] - BG_BAS[2]) * (1 - t)) * bgA * (1 - fgA)) / outA);
      } else {
        rgba[off] = rgba[off + 1] = rgba[off + 2] = 0;
      }
      rgba[off + 3] = Math.round(outA * 255);
    }
  }
  return encodePNG(size, size, rgba);
}

/* ---------- Ãcriture ---------- */
const dossier = path.join(process.cwd(), "icons");
fs.mkdirSync(dossier, { recursive: true });

const fichiers = {
  "favicon.png": drawIcon(64, false),
  "icon-192.png": drawIcon(192, false),
  "icon-512.png": drawIcon(512, false),
  "icon-maskable-512.png": drawIcon(512, true),
  "apple-touch-icon.png": drawIcon(180, true),
};

for (const [nom, buf] of Object.entries(fichiers)) {
  fs.writeFileSync(path.join(dossier, nom), buf);
  console.log("icons/" + nom + " : " + buf.length + " octets");
}
