import * as THREE from 'three';

const cache = new Map();

function makeCanvas(w, h, draw) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  // High-resolution canvas + mipmaps + max anisotropy: sharp at every distance.
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.generateMipmaps = true;
  tex.anisotropy = 16;
  tex.needsUpdate = true;
  return tex;
}

function get(key, w, h, draw) {
  if (!cache.has(key)) cache.set(key, makeCanvas(w, h, draw));
  return cache.get(key);
}

export function tileTexture(base = '#f0e2c6', alt = '#d8c8a6', grout = '#c4b392') {
  return get('tile_' + base + alt, 512, 512, (ctx, w, h) => {
    ctx.fillStyle = grout; ctx.fillRect(0, 0, w, h);
    const n = 4, s = w / n;
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
      ctx.fillStyle = (x + y) % 2 ? base : alt;
      ctx.fillRect(x * s + 3, y * s + 3, s - 6, s - 6);
      // subtle speckle
      for (let i = 0; i < 60; i++) {
        ctx.fillStyle = `rgba(90,70,40,${Math.random() * 0.04})`;
        ctx.fillRect(x * s + 4 + Math.random() * (s - 8), y * s + 4 + Math.random() * (s - 8), 2, 2);
      }
    }
  });
}

const toCss = (c) => typeof c === 'number' ? '#' + c.toString(16).padStart(6, '0') : c;

export function chalkSign(text, bg = '#253b3a', fg = '#f3e7d0', w = 2048, h = 384, fontPx = 108) {
  const B = toCss(bg), F = toCss(fg);
  return get('chalk_' + text + B + F, w, h, (ctx, W, H) => {
    ctx.fillStyle = B; ctx.fillRect(0, 0, W, H);
    // subtle chalk dust
    for (let i = 0; i < 800; i++) {
      ctx.fillStyle = `rgba(255,255,255,${Math.random() * 0.025})`;
      ctx.fillRect(Math.random() * W, Math.random() * H, 2, 2);
    }
    // Hand-lettered, NO rectangular frame — chalk smears + wavy underline + doodles
    for (let i = 0; i < 8; i++) {
      ctx.fillStyle = `rgba(255,255,255,${0.006 + Math.random() * 0.012})`;
      ctx.beginPath();
      ctx.ellipse(Math.random() * W, Math.random() * H, 50 + Math.random() * 120, 14, Math.random(), 0, Math.PI * 2);
      ctx.fill();
    }
    let size = fontPx;
    ctx.font = `${size}px "Patrick Hand", "Comic Sans MS", cursive`;
    while (ctx.measureText(text).width > W - 90 && size > 22) {
      size -= 3; ctx.font = `${size}px "Patrick Hand", "Comic Sans MS", cursive`;
    }
    const words = text.split(/\s+/);
    const widths = words.map(t => ctx.measureText(t).width);
    const total = widths.reduce((a, b) => a + b, 0) + (words.length - 1) * size * 0.26;
    let cx = W / 2 - total / 2;
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    words.forEach((word, i) => {
      ctx.save();
      ctx.translate(cx + widths[i] / 2, H / 2 + (Math.random() - 0.5) * size * 0.12);
      ctx.rotate((Math.random() - 0.5) * 0.09);
      ctx.lineWidth = Math.max(3, size * 0.10); ctx.lineJoin = 'round';
      ctx.strokeStyle = F; ctx.strokeText(word, 0, 0);
      ctx.fillStyle = F; ctx.fillText(word, 0, 0);
      ctx.restore();
      cx += widths[i] + size * 0.26;
    });
    ctx.strokeStyle = '#f4cd68'; ctx.lineWidth = 6; ctx.lineCap = 'round';
    ctx.beginPath();
    const uy = H * 0.78;
    ctx.moveTo(W * 0.18, uy);
    for (let x = W * 0.18; x <= W * 0.82; x += 24) ctx.lineTo(x, uy + Math.sin(x * 0.045) * 4);
    ctx.stroke();
  });
}

export function cerealTexture(brand, subtitle, bg, accent, motif = 'stars') {
  return get('cereal_' + brand, 512, 640, (ctx, w, h) => {
    ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
    // top banner
    ctx.fillStyle = accent; ctx.fillRect(0, 0, w, 110);
    ctx.strokeStyle = '#253b3a'; ctx.lineWidth = 10; ctx.strokeRect(6, 6, w - 12, h - 12);
    // border stripes
    ctx.fillStyle = '#f3e7d0'; ctx.fillRect(0, 100, w, 12); ctx.fillRect(0, h - 40, w, 12);
    // motif
    ctx.save();
    ctx.fillStyle = '#fff6df'; ctx.strokeStyle = '#253b3a'; ctx.lineWidth = 5;
    for (let i = 0; i < 11; i++) {
      const x = 60 + Math.random() * (w - 120);
      const y = 160 + Math.random() * (h - 260);
      const r = 10 + Math.random() * 16;
      if (motif === 'o') {
        ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.stroke();
      } else if (motif === 'wedges') {
        ctx.beginPath(); ctx.moveTo(x - r, y + r); ctx.lineTo(x + r, y + r); ctx.lineTo(x, y - r); ctx.closePath(); ctx.fill(); ctx.stroke();
      } else {
        ctx.beginPath();
        for (let p = 0; p < 10; p++) {
          const a = p * Math.PI / 5;
          const rr = p % 2 ? r * 0.45 : r;
          p ? ctx.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr) : ctx.moveTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr);
        }
        ctx.closePath(); ctx.fill(); ctx.stroke();
      }
    }
    ctx.restore();
    // brand title
    ctx.textAlign = 'center';
    ctx.fillStyle = '#fffdf0'; ctx.strokeStyle = '#253b3a'; ctx.lineWidth = 8;
    let fs = 74; ctx.font = `900 ${fs}px "Trebuchet MS", sans-serif`;
    while (ctx.measureText(brand).width > w - 40 && fs > 30) { fs -= 3; ctx.font = `900 ${fs}px "Trebuchet MS", sans-serif`; }
    ctx.strokeText(brand, w / 2, 78); ctx.fillText(brand, w / 2, 78);
    // bowl / product silhouette
    ctx.fillStyle = '#253b3a';
    ctx.beginPath(); ctx.moveTo(w * 0.22, h * 0.63); ctx.quadraticCurveTo(w * 0.5, h * 0.78, w * 0.78, h * 0.63);
    ctx.lineTo(w * 0.72, h * 0.72); ctx.quadraticCurveTo(w * 0.5, h * 0.80, w * 0.28, h * 0.72); ctx.closePath(); ctx.fill();
    // subtitle
    ctx.fillStyle = '#253b3a'; ctx.font = '900 32px "Trebuchet MS", sans-serif';
    ctx.fillText(subtitle, w / 2, h * 0.88);
  });
}

export function labelTexture(title, sub, bg = '#f3e7d0', band = '#2f7d79') {
  return get('label_' + title, 256, 256, (ctx, w, h) => {
    ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = band; ctx.fillRect(0, 0, w, 54); ctx.fillRect(0, h - 34, w, 34);
    ctx.strokeStyle = '#253b3a'; ctx.lineWidth = 7; ctx.strokeRect(5, 5, w - 10, h - 10);
    ctx.fillStyle = '#fffdf0'; ctx.textAlign = 'center'; ctx.font = '900 28px "Trebuchet MS", sans-serif';
    ctx.fillText(title, w / 2, 38);
    ctx.fillStyle = '#253b3a'; ctx.font = '800 26px "Trebuchet MS", sans-serif';
    ctx.fillText(sub, w / 2, h * 0.58);
  });
}

export function woodTexture(base = '#c69a62') {
  return get('wood_' + base, 256, 256, (ctx, w, h) => {
    ctx.fillStyle = base; ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 50; i++) {
      ctx.strokeStyle = `rgba(80,50,20,${0.03 + Math.random() * 0.06})`;
      ctx.lineWidth = 1 + Math.random() * 3;
      ctx.beginPath();
      const y = Math.random() * h;
      ctx.moveTo(0, y); ctx.bezierCurveTo(w * 0.3, y + 6, w * 0.6, y - 6, w, y + 2);
      ctx.stroke();
    }
  });
}

/** Warm cedar plank wall — vertical panels with seams, nails and grain. */
export function woodPanelTexture(base = '#c99a68') {
  return get('woodpanel_' + base, 512, 512, (ctx, w, h) => {
    ctx.fillStyle = base; ctx.fillRect(0, 0, w, h);
    const planks = 12, pw = w / planks;
    for (let i = 0; i < planks; i++) {
      const shade = 0.92 + ((i * 7) % 5) * 0.035;
      ctx.fillStyle = `rgba(${Math.round(201 * shade)},${Math.round(154 * shade)},${Math.round(104 * shade)},1)`;
      ctx.fillRect(i * pw + 2, 0, pw - 4, h);
      // seam
      ctx.fillStyle = 'rgba(60,38,20,.45)';
      ctx.fillRect(i * pw, 0, 2, h);
      ctx.fillRect(i * pw + pw - 2, 0, 2, h);
      // grain streaks
      for (let g = 0; g < 10; g++) {
        ctx.strokeStyle = `rgba(80,48,22,${0.03 + Math.random() * 0.05})`;
        ctx.lineWidth = 1 + Math.random() * 2;
        const x = i * pw + 6 + Math.random() * (pw - 12);
        ctx.beginPath(); ctx.moveTo(x, 0);
        ctx.bezierCurveTo(x + 5, h * 0.3, x - 5, h * 0.7, x + 2, h); ctx.stroke();
      }
      // nail heads top and bottom
      ctx.fillStyle = 'rgba(50,34,20,.5)';
      for (const ny of [12, h - 12]) {
        ctx.beginPath(); ctx.arc(i * pw + pw / 2, ny, 2.5, 0, Math.PI * 2); ctx.fill();
      }
    }
  });
}

export function pinstripeTexture(base = '#2d3a4a', stripe = '#6a7686') {
  return get('pin_' + base + stripe, 256, 256, (ctx, w, h) => {
    ctx.fillStyle = base; ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = stripe; ctx.lineWidth = 3;
    for (let x = 10; x < w; x += 26) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke(); }
  });
}

export function awningTexture(a = '#d97a6c', b = '#f3e7d0') {
  return get('awning_' + a + b, 512, 256, (ctx, w, h) => {
    for (let x = 0; x < w; x += 64) {
      ctx.fillStyle = (x / 64) % 2 ? a : b;
      ctx.fillRect(x, 0, 64, h);
    }
    ctx.strokeStyle = '#253b3a'; ctx.lineWidth = 6;
    ctx.beginPath(); ctx.moveTo(0, h - 10); ctx.lineTo(w, h - 10); ctx.stroke();
  });
}

export function cheeseRindTexture() {
  return get('rind', 512, 512, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, w, h);
    g.addColorStop(0, '#f7c85c'); g.addColorStop(0.5, '#efb03b'); g.addColorStop(1, '#d99224');
    ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 900; i++) {
      ctx.fillStyle = `rgba(140,80,10,${Math.random() * 0.05})`;
      ctx.fillRect(Math.random() * w, Math.random() * h, 3, 3);
    }
  });
}
