import * as THREE from 'three';

/**
 * Hand-lettered, borderless signage — the Trader Joe's lesson:
 * cream chalkboards and kraft paper, imperfect thick marker lettering,
 * doodles (waves, stars, arrows, tape), no uniform rectangular frame.
 * All original shapes/palette; no third-party marks.
 */

const cache = new Map();
const rnd = (s) => () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };

const FONT_HAND = '"Patrick Hand", "Comic Sans MS", cursive';
const FONT_TYPE = '"Special Elite", "Courier New", monospace';

function makeTex(key, w, h, draw) {
  if (cache.has(key)) return cache.get(key);
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  // Mipmaps are required for anisotropic filtering to work at oblique angles.
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.generateMipmaps = true;
  tex.anisotropy = 16;
  tex.needsUpdate = true;
  cache.set(key, tex);
  return tex;
}

function paperGrain(ctx, w, h, dark = false) {
  for (let i = 0; i < 900; i++) {
    ctx.fillStyle = `rgba(${dark ? '255,255,255' : '90,65,35'},${Math.random() * 0.035})`;
    ctx.fillRect(Math.random() * w, Math.random() * h, 2, 2);
  }
}

function handText(ctx, text, x, y, maxW, size, color, seed = 1) {
  const random = rnd(seed + text.length * 31);
  const words = text.split(/\s+/);
  // Fit size first
  ctx.font = `${size}px ${FONT_HAND}`;
  while (ctx.measureText(text).width > maxW && size > 26) {
    size -= 3;
    ctx.font = `${size}px ${FONT_HAND}`;
  }
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  const widths = words.map(word => ctx.measureText(word).width);
  const total = widths.reduce((a, b) => a + b, 0) + (words.length - 1) * size * 0.28;
  let cx = x - total / 2;
  words.forEach((word, i) => {
    ctx.save();
    ctx.translate(cx + widths[i] / 2, y + (random() - 0.5) * size * 0.13);
    ctx.rotate((random() - 0.5) * 0.10);
    ctx.lineWidth = Math.max(3, size * 0.10);
    ctx.strokeStyle = color;
    ctx.lineJoin = 'round';
    ctx.strokeText(word, 0, 0);
    ctx.fillStyle = color;
    ctx.fillText(word, 0, 0);
    ctx.restore();
    cx += widths[i] + size * 0.28;
  });
  return size;
}

function doodles(ctx, w, h, colors, seed = 3) {
  const random = rnd(seed);
  // little waves, stars, circles and arrows around the edges
  const n = 5;
  for (let i = 0; i < n; i++) {
    const x = 30 + random() * (w - 60);
    const y = i % 2 ? 20 + random() * 22 : h - 22 - random() * 20;
    ctx.strokeStyle = colors[i % colors.length];
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    if (i % 3 === 0) {
      ctx.beginPath();
      ctx.moveTo(x - 14, y); ctx.quadraticCurveTo(x - 7, y - 8, x, y);
      ctx.quadraticCurveTo(x + 7, y + 8, x + 14, y); ctx.stroke();
    } else if (i % 3 === 1) {
      ctx.beginPath();
      ctx.arc(x, y, 8, 0.4, Math.PI * 1.7); ctx.stroke();
    } else {
      ctx.beginPath();
      for (let p = 0; p < 8; p++) {
        const a = p * Math.PI / 4;
        const r = p % 2 ? 4 : 10;
        p ? ctx.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r)
          : ctx.moveTo(x + Math.cos(a) * r, y + Math.sin(a) * r);
      }
      ctx.closePath(); ctx.stroke();
    }
  }
}

/** Cream chalkboard sign: no border, hand lettering, wavy underline, doodles. */
export function chalkBoardTexture(text, opts = {}) {
  const {
    bg = '#2f5d4a', ink = '#f7f1df', accent = '#f4cd68', w = 1024, h = 256,
  } = opts;
  return makeTex(`chalk_${text}_${bg}_${ink}`, w, h, (ctx) => {
    ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
    paperGrain(ctx, w, h, true);
    // soft chalk smears
    for (let i = 0; i < 10; i++) {
      ctx.fillStyle = `rgba(255,255,255,${0.008 + Math.random() * 0.012})`;
      ctx.beginPath();
      ctx.ellipse(Math.random() * w, Math.random() * h, 60 + Math.random() * 140, 18, Math.random(), 0, Math.PI * 2);
      ctx.fill();
    }
    handText(ctx, text, w / 2, h * 0.48, w - 90, Math.min(88, h * 0.42), ink, text.length);
    // hand-drawn wavy underline, not a frame
    ctx.strokeStyle = accent; ctx.lineWidth = 6; ctx.lineCap = 'round';
    ctx.beginPath();
    const y = h * 0.72;
    ctx.moveTo(w * 0.18, y);
    for (let x = w * 0.18; x <= w * 0.82; x += 22) {
      ctx.lineTo(x, y + Math.sin(x * 0.05) * 4);
    }
    ctx.stroke();
    doodles(ctx, w, h, [accent, ink, '#d97a6c'], text.length + 7);
  });
}

/** Kraft price card: torn paper, tape strips, marker lettering, no frame. */
export function paperCardTexture(text, opts = {}) {
  const {
    bg = '#e8d6b2', ink = '#253b3a', accent = '#d97a6c', sub = '', w = 640, h = 180,
  } = opts;
  return makeTex(`paper_${text}_${sub}_${bg}`, w, h, (ctx) => {
    // slightly irregular paper silhouette
    ctx.fillStyle = bg;
    ctx.beginPath();
    ctx.moveTo(8, 14);
    ctx.lineTo(w - 16, 7); ctx.lineTo(w - 6, h - 18);
    ctx.lineTo(w * 0.6, h - 5); ctx.lineTo(w * 0.3, h - 9); ctx.lineTo(6, h - 12);
    ctx.closePath(); ctx.fill();
    paperGrain(ctx, w, h);
    // tape strips, no border
    ctx.save();
    ctx.translate(58, 10); ctx.rotate(-0.35);
    ctx.fillStyle = 'rgba(244,237,214,.65)'; ctx.fillRect(-30, -8, 60, 16); ctx.restore();
    ctx.save();
    ctx.translate(w - 60, h - 10); ctx.rotate(0.3);
    ctx.fillStyle = 'rgba(244,237,214,.6)'; ctx.fillRect(-30, -8, 60, 16); ctx.restore();

    const size = handText(ctx, text, w / 2, h * (sub ? 0.42 : 0.5), w - 70,
      Math.min(72, h * 0.42), ink, text.length + 2);
    if (sub) {
      ctx.font = `26px ${FONT_TYPE}`;
      ctx.fillStyle = accent; ctx.textAlign = 'center';
      ctx.fillText(sub, w / 2, h * 0.78);
    }
    doodles(ctx, w, h, [accent, ink], text.length + 11);
    return size;
  });
}

/** Pink ribbon banner with notched ends, hand lettering, transparent surround. */
export function ribbonTexture(text, opts = {}) {
  const { bg = '#d97a6c', ink = '#fffdf0', accent = '#f4cd68', w = 1024, h = 256 } = opts;
  return makeTex(`ribbon_${text}_${bg}`, w, h, (ctx) => {
    ctx.clearRect(0, 0, w, h);
    const notch = 34;
    // main ribbon body with swallowtail notches on both ends
    ctx.fillStyle = bg;
    ctx.beginPath();
    ctx.moveTo(notch, 20);
    ctx.lineTo(w - notch, 20);
    ctx.lineTo(w - notch, h - 20);
    ctx.lineTo(notch, h - 20);
    ctx.closePath();
    ctx.fill();
    // folded tails behind the body
    ctx.fillStyle = '#a84f56';
    ctx.beginPath();
    ctx.moveTo(notch, 20); ctx.lineTo(4, 52); ctx.lineTo(38, 80); ctx.lineTo(notch, 70); ctx.closePath(); ctx.fill();
    ctx.beginPath();
    ctx.moveTo(w - notch, 20); ctx.lineTo(w - 4, 52); ctx.lineTo(w - 38, 80); ctx.lineTo(w - notch, 70); ctx.closePath(); ctx.fill();
    // stitched highlight, not a hard frame
    ctx.strokeStyle = 'rgba(255,253,240,.5)'; ctx.lineWidth = 3; ctx.setLineDash([10, 8]);
    ctx.strokeRect(notch + 12, 32, w - (notch + 12) * 2, h - 64);
    ctx.setLineDash([]);
    // hand lettering
    handText(ctx, text, w / 2, h / 2 + 4, w - 140, Math.min(74, h * 0.42), ink, text.length + 5);
    // little stars in the corners
    ctx.strokeStyle = accent; ctx.lineWidth = 4;
    for (const x of [70, w - 70]) {
      ctx.beginPath();
      for (let p = 0; p < 8; p++) {
        const a = p * Math.PI / 4, r = p % 2 ? 4 : 11;
        p ? ctx.lineTo(x + Math.cos(a) * r, h / 2 + Math.sin(a) * r)
          : ctx.moveTo(x + Math.cos(a) * r, h / 2 + Math.sin(a) * r);
      }
      ctx.closePath(); ctx.stroke();
    }
  });
}

/** Hand-painted table mat: transparent ground, dashed hand ring + lettering. */
export function tableMatTexture(text = 'SLAP HERE · MATCH WINS THE PILE') {
  return makeTex('tablemat_' + text, 1024, 512, (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h);
    ctx.strokeStyle = 'rgba(243,231,208,.85)';
    ctx.lineWidth = 10;
    ctx.setLineDash([26, 18]);
    ctx.beginPath();
    ctx.ellipse(w / 2, h / 2, w * 0.45, h * 0.42, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
    // hand lettering on the mat
    handText(ctx, text, w / 2, h / 2, w * 0.78, 76, '#f4cd68', text.length);
    // chalk stars & sparkles
    doodles(ctx, w, h, ['#f4cd68', '#f3e7d0', '#d97a6c'], 21);
  });
}
