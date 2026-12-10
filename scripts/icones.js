#!/usr/bin/env node
/* Gestion des tâches — génération des icônes PNG de l'application.
   Rasterise le dessin d'icon.svg (fond radial sombre au gabarit de la
   famille, ampoule au globe coloré du dégradé d'accent, cône et culot
   blancs) en icon-192.png et
   icon-512.png, sans aucune dépendance : Node seul (module zlib).
   Exécuté par GitHub Actions (.github/workflows/icones.yml) pour que le
   dépôt contienne les icônes requises par le manifeste (installation en
   application).
   Régénération manuelle possible depuis l'onglet Actions du dépôt
   (workflow Icones PNG). */

"use strict";
const fs = require("fs");
const path = require("path");
const zlib = require("zlib");

/* ---------- Encodeur PNG ---------- */

const TABLE_CRC = (() => {
  const t = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    t[n] = c >>> 0;
  }
  return t;
})();

function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) c = TABLE_CRC[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}

function morceau(type, donnees) {
  const t = Buffer.from(type, "ascii");
  const l = Buffer.alloc(4);
  l.writeUInt32BE(donnees.length);
  const c = Buffer.alloc(4);
  c.writeUInt32BE(crc32(Buffer.concat([t, donnees])));
  return Buffer.concat([l, t, donnees, c]);
}

function png(largeur, hauteur, rgba) {
  const entete = Buffer.alloc(13);
  entete.writeUInt32BE(largeur, 0);
  entete.writeUInt32BE(hauteur, 4);
  entete[8] = 8;  /* profondeur : 8 bits */
  entete[9] = 6;  /* couleur : RGBA */
  entete[10] = 0; entete[11] = 0; entete[12] = 0;
  const brut = Buffer.alloc(hauteur * (1 + largeur * 4));
  for (let y = 0; y < hauteur; y++) {
    brut[y * (1 + largeur * 4)] = 0; /* filtre : aucun */
    rgba.copy(brut, y * (1 + largeur * 4) + 1, y * largeur * 4, (y + 1) * largeur * 4);
  }
  return Buffer.concat([
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    morceau("IHDR", entete),
    morceau("IDAT", zlib.deflateSync(brut, { level: 9 })),
    morceau("IEND", Buffer.alloc(0)),
  ]);
}

/* ---------- Géométrie et couleurs (espace de dessin 64 x 64) ---------- */

const F = 0.93; /* ampoule légèrement réduite : zone sûre des icônes maskable */
function p(v) { return 32 + (v - 32) * F; }

const FOND1 = [35, 41, 65];   /* #232941 */
const FOND2 = [11, 13, 20];   /* #0b0d14 */

function dansRect(x, y) {
  /* Carré arrondi plein cadre (0, 0, 64, 64, r 14) : négatif = intérieur. */
  const qx = Math.max(Math.abs(x - 32) - 18, 0);
  const qy = Math.max(Math.abs(y - 32) - 18, 0);
  return Math.sqrt(qx * qx + qy * qy) - 14;
}

function fond(x, y) {
  /* Dégradé radial du gabarit de la famille : centre 35 %, 28 %, rayon 110 %. */
  const t = Math.min(1, Math.max(0, Math.hypot(x - 22.4, y - 17.92) / 70.4));
  return [
    FOND1[0] + (FOND2[0] - FOND1[0]) * t,
    FOND1[1] + (FOND2[1] - FOND1[1]) * t,
    FOND1[2] + (FOND2[2] - FOND1[2]) * t,
  ];
}

/* Ampoule : globe, cône et culot — cf. icon.svg. */
const GLOBE = { cx: p(32), cy: p(28.125), r: 16.25 * F };
const CONE = [
  [p(21.925), p(39.875)], [p(42.075), p(39.875)],
  [p(38.825), p(51.375)], [p(25.175), p(51.375)],
];
const CULOT = { cx: p(32), cy: p(54.5), demiL: 7.25 * F, demiH: 3.625 * F, r: 1.25 * F };
/* Filets du culot : deux bandes où le fond de l'icône reste visible. */
const FILETS = [
  { x0: p(22.5), x1: p(41.5), y0: p(53.375), y1: p(54.375) },
  { x0: p(22.5), x1: p(41.5), y0: p(55.625), y1: p(56.625) },
];

function dansPolygone(x, y, s) {
  let dedans = false;
  for (let i = 0, j = s.length - 1; i < s.length; j = i++) {
    if ((s[i][1] > y) !== (s[j][1] > y) &&
        x < ((s[j][0] - s[i][0]) * (y - s[i][1])) / (s[j][1] - s[i][1]) + s[i][0]) {
      dedans = !dedans;
    }
  }
  return dedans;
}

function sdCulot(x, y) {
  const qx = Math.abs(x - CULOT.cx) - (CULOT.demiL - CULOT.r);
  const qy = Math.abs(y - CULOT.cy) - (CULOT.demiH - CULOT.r);
  const ax = Math.max(qx, 0), ay = Math.max(qy, 0);
  return Math.min(Math.max(qx, qy), 0) + Math.hypot(ax, ay) - CULOT.r;
}

function dansFilet(x, y) {
  for (const f of FILETS) {
    if (x >= f.x0 && x <= f.x1 && y >= f.y0 && y <= f.y1) return true;
  }
  return false;
}

/* ---------- Scène (calques composés de l'arrière vers l'avant) ---------- */

const ACCENT1 = [167, 139, 250];  /* #a78bfa : dégradé d'accent de la famille */
const ACCENT2 = [109, 90, 224];   /* #6d5ae0 */
const GLOBE_BBOX = [
  GLOBE.cx - GLOBE.r, GLOBE.cy - GLOBE.r,
  GLOBE.cx + GLOBE.r, GLOBE.cy + GLOBE.r,
];

function accent(x, y) {
  /* Dégradé linéaire d'accent du gabarit (diagonale de la boîte, cf. #lbl d'icon.svg). */
  const t = Math.min(1, Math.max(0,
    ((x - GLOBE_BBOX[0]) / (GLOBE_BBOX[2] - GLOBE_BBOX[0]) +
     (y - GLOBE_BBOX[1]) / (GLOBE_BBOX[3] - GLOBE_BBOX[1])) / 2));
  return [
    ACCENT1[0] + (ACCENT2[0] - ACCENT1[0]) * t,
    ACCENT1[1] + (ACCENT2[1] - ACCENT1[1]) * t,
    ACCENT1[2] + (ACCENT2[2] - ACCENT1[2]) * t,
  ];
}

function couleur(x, y) {
  if (dansRect(x, y) > 0) return [0, 0, 0, 0];
  const dansGlobe = Math.hypot(x - GLOBE.cx, y - GLOBE.cy) <= GLOBE.r;
  const ampoule =
    dansGlobe ||
    dansPolygone(x, y, CONE) ||
    (sdCulot(x, y) <= 0);
  if (ampoule && !dansFilet(x, y)) return dansGlobe ? [...accent(x, y), 255] : [255, 255, 255, 255];
  return [...fond(x, y), 255];
}

/* ---------- Rendu ---------- */

function rendre(taille) {
  const SS = 4;
  const f = (taille * SS) / 64;
  const rgba = Buffer.alloc(taille * taille * 4);
  for (let py = 0; py < taille; py++) {
    for (let px = 0; px < taille; px++) {
      let rs = 0, gs = 0, bs = 0, as = 0;
      for (let sy = 0; sy < SS; sy++) {
        for (let sx = 0; sx < SS; sx++) {
          const c = couleur((px * SS + sx + 0.5) / f, (py * SS + sy + 0.5) / f);
          rs += c[0]; gs += c[1]; bs += c[2]; as += c[3];
        }
      }
      const k = (py * taille + px) * 4;
      rgba[k] = Math.round(rs / 16);
      rgba[k + 1] = Math.round(gs / 16);
      rgba[k + 2] = Math.round(bs / 16);
      rgba[k + 3] = Math.round(as / 16);
    }
  }
  return png(taille, taille, rgba);
}

/* ---------- Programme ---------- */

const racine = path.join(__dirname, "..");
fs.writeFileSync(path.join(racine, "icon-192.png"), rendre(192));
fs.writeFileSync(path.join(racine, "icon-512.png"), rendre(512));
console.log("icon-192.png et icon-512.png générés.");
