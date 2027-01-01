import * as THREE from 'three';

const loader = new THREE.TextureLoader();
const images = {};
const textureCache = new Map();

const TPL_URLS = {
  fortune: '/assets/templates/fortune_blank.png',
  vice: '/assets/templates/vice_blank.png',
  vice_n10: '/assets/templates/vice_n10.png',
  badbreak: '/assets/templates/badbreak_blank.png',
  life_p25: '/assets/templates/lifestyle_p25.png',
  life_p20: '/assets/templates/lifestyle_p20.png',
  life_p10: '/assets/templates/lifestyle_p10.png',
  life_n10: '/assets/templates/lifestyle_n10.png',
  life_n15: '/assets/templates/lifestyle_n15.png',
  wild_trade: '/assets/templates/wild_trade.png',
  wild_hijack: '/assets/templates/wild_hijack.png',
  wild_pass: '/assets/templates/wild_pass.png',
  wild_virtue: '/assets/templates/wild_virtue.png',
  wild_bury: '/assets/templates/wild_bury.png',
  back: '/assets/templates/docx_image3.png',
};

export function loadTemplates() {
  return Promise.all(Object.entries(TPL_URLS).map(([key, url]) => new Promise((resolve) => {
    loader.load(url, (tex) => {
      tex.colorSpace = THREE.SRGBColorSpace;
      images[key] = tex.image;
      resolve();
    }, undefined, () => resolve());
  })));
}

function pickLifeTemplate(points) {
  if (points >= 25) return 'life_p25';
  if (points >= 18) return 'life_p20';
  if (points >= 5) return 'life_p10';
  if (points >= -12) return 'life_n10';
  return 'life_n15';
}

function pickWildTemplate(text = '') {
  const t = text.toLowerCase();
  if (t.includes('swap')) return 'wild_trade';
  if (t.includes('hijack')) return 'wild_hijack';
  if (t.includes('pass')) return 'wild_pass';
  if (t.includes('virtue')) return 'wild_virtue';
  if (t.includes('bury')) return 'wild_bury';
  return 'wild_trade';
}

function sampleHex(img, x, y) {
  const c = document.createElement('canvas');
  c.width = 1; c.height = 1;
  const ctx = c.getContext('2d');
  ctx.drawImage(img, Math.floor(x), Math.floor(y), 1, 1, 0, 0, 1, 1);
  const d = ctx.getImageData(0, 0, 1, 1).data;
  return `rgb(${d[0]},${d[1]},${d[2]})`;
}

function fitLines(ctx, text, maxWidth, maxLines, startY, lineHeight, centerX) {
  const words = text.toUpperCase().split(/\s+/);
  const lines = [];
  let line = '';
  for (const word of words) {
    const test = line ? `${line} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && line) { lines.push(line); line = word; }
    else line = test;
  }
  if (line) lines.push(line);
  if (lines.length > maxLines) {
    const kept = lines.slice(0, maxLines);
    let last = kept[maxLines - 1];
    while (ctx.measureText(last + '…').width > maxWidth && last.length > 4) last = last.slice(0, -1);
    kept[maxLines - 1] = last + '…';
    lines.length = 0;
    lines.push(...kept);
  }
  lines.forEach((l, i) => ctx.fillText(l, centerX, startY + i * lineHeight));
}

function drawPoints(ctx, w, h, text, boxSpec, ink = '#253b3a') {
  const [bx, by, bw, bh] = boxSpec;
  ctx.save();
  ctx.font = `900 ${Math.round(w * 0.082)}px 'Trebuchet MS', sans-serif`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.lineWidth = w * 0.010;
  ctx.strokeStyle = ink;
  ctx.strokeText(text, bx + bw / 2, by + bh / 2);
  ctx.fillStyle = '#fffdf0';
  ctx.fillText(text, bx + bw / 2, by + bh / 2);
  ctx.restore();
}

function makeCustomCanvas(card) {
  const src = images.fortune;
  if (!src) return null;
  const w = src.width, h = src.height;
  const canvas = document.createElement('canvas');
  canvas.width = w; canvas.height = h;
  const ctx = canvas.getContext('2d');
  ctx.drawImage(src, 0, 0);
  // Clean text & banner regions with sampled original paper/banner colors
  const paper = sampleHex(src, w * 0.5, h * 0.53);
  const banner = sampleHex(src, w * 0.20, h * 0.10);
  ctx.fillStyle = paper;
  ctx.fillRect(w * 0.14, h * 0.54, w * 0.72, h * 0.20);
  for (let i = 0; i < 500; i++) {
    ctx.fillStyle = `rgba(0,0,0,${Math.random() * 0.025})`;
    ctx.fillRect(w * 0.14 + Math.random() * w * 0.72, h * 0.54 + Math.random() * h * 0.20, 3, 3);
  }
  ctx.fillStyle = banner;
  ctx.fillRect(w * 0.05, h * 0.055, w * 0.38, h * 0.115);
  const pts = `${card.points >= 0 ? '+' : ''}${card.points} pts`;
  drawPoints(ctx, w, h, pts, [w * 0.05, h * 0.055, w * 0.38, h * 0.115]);
  ctx.fillStyle = '#1b2222';
  ctx.font = `800 ${Math.round(w * 0.052)}px 'Trebuchet MS', sans-serif`;
  ctx.textAlign = 'center';
  fitLines(ctx, card.text, w * 0.66, 4, h * 0.60, h * 0.050, w / 2);
  return canvas;
}

function renderCardCanvas(card) {
  // Wild / Action cards are complete finished designs from WILD CARDS.xcf
  if (card.type === 'action') {
    const key = pickWildTemplate(card.text);
    if (images[key]) return images[key];
  }

  let key = 'fortune';
  if (card.type === 'lifestyle') key = pickLifeTemplate(card.points);
  else if (card.type === 'vice') key = card.points >= -10 ? 'vice_n10' : 'vice';
  else if (card.type === 'badbreak') key = 'badbreak';

  const src = images[key] || images.fortune;
  if (!src) return makeCustomCanvas(card);

  const w = src.width, h = src.height;
  const canvas = document.createElement('canvas');
  canvas.width = w; canvas.height = h;
  const ctx = canvas.getContext('2d');
  ctx.drawImage(src, 0, 0);

  // Point-banner placement differs per card family
  let bannerBox, paperSample, textBox, paperBox, ink;
  if (card.type === 'fortune') {
    bannerBox = [w * 0.04, h * 0.05, w * 0.40, h * 0.13];
    paperBox = [w * 0.14, h * 0.54, w * 0.72, h * 0.21];
    paperSample = [w * 0.5, h * 0.52];
    textBox = [h * 0.60, h * 0.052];
    ink = '#1b2222';
  } else if (card.type === 'lifestyle') {
    bannerBox = [w * 0.26, h * 0.85, w * 0.48, h * 0.105];
    paperBox = [w * 0.14, h * 0.55, w * 0.72, h * 0.22];
    paperSample = [w * 0.5, h * 0.52];
    textBox = [h * 0.60, h * 0.054];
    ink = '#1b2222';
  } else if (card.type === 'badbreak') {
    // Bad Break template has a grey ribbon in the top-left corner
    bannerBox = [w * 0.04, h * 0.05, w * 0.40, h * 0.13];
    paperBox = [w * 0.15, h * 0.55, w * 0.70, h * 0.22];
    paperSample = [w * 0.5, h * 0.52];
    textBox = [h * 0.60, h * 0.054];
    ink = '#1b2222';
  } else {
    // Vice: magenta ribbon in the bottom-right corner
    bannerBox = [w * 0.54, h * 0.855, w * 0.42, h * 0.115];
    paperBox = [w * 0.15, h * 0.55, w * 0.70, h * 0.22];
    paperSample = [w * 0.5, h * 0.52];
    textBox = [h * 0.60, h * 0.054];
    ink = '#f7f3ea';
  }

  // Repaint banner with sampled color and write correct point value
  const bannerColor = sampleHex(src, bannerBox[0] + 12, bannerBox[1] + 12);
  ctx.fillStyle = bannerColor;
  ctx.fillRect(...bannerBox);
  const pts = `${card.points >= 0 ? '+' : ''}${card.points} pts`;
  drawPoints(ctx, w, h, pts, bannerBox, card.type === 'vice' ? '#1b2222' : '#253b3a');

  // Repaint central text area with sampled paper texture + grain
  ctx.fillStyle = sampleHex(src, paperSample[0], paperSample[1]);
  ctx.fillRect(...paperBox);
  for (let i = 0; i < 600; i++) {
    ctx.fillStyle = `rgba(0,0,0,${Math.random() * 0.025})`;
    ctx.fillRect(paperBox[0] + Math.random() * paperBox[2], paperBox[1] + Math.random() * paperBox[3], 3, 3);
  }
  ctx.fillStyle = ink;
  ctx.font = `800 ${Math.round(w * 0.052)}px 'Trebuchet MS', sans-serif`;
  ctx.textAlign = 'center';
  fitLines(ctx, card.text, w * 0.68, 4, textBox[0], textBox[1], w / 2);
  return canvas;
}

export function getCardTexture(card) {
  if (textureCache.has(card.id)) return textureCache.get(card.id);
  const src = renderCardCanvas(card);
  let tex;
  if (src instanceof HTMLCanvasElement) {
    tex = new THREE.CanvasTexture(src);
  } else {
    tex = new THREE.Texture(src);
    tex.needsUpdate = true;
  }
  tex.colorSpace = THREE.SRGBColorSpace;
  // Card text is read at a glance — sharp filtering with anisotropy.
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.anisotropy = 16;
  tex.needsUpdate = true;
  textureCache.set(card.id, tex);
  return tex;
}

export function getCardBackTexture() {
  if (textureCache.has('__back')) return textureCache.get('__back');
  const src = images.back;
  let tex;
  if (src) {
    tex = new THREE.Texture(src);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.needsUpdate = true;
  } else {
    tex = getCardTexture({ id: '__fallback', type: 'lifestyle', points: 10, text: 'Vice Versa' });
  }
  textureCache.set('__back', tex);
  return tex;
}

export function getCardDataUrl(card) {
  const tex = getCardTexture(card);
  if (tex.image instanceof HTMLCanvasElement) return tex.image.toDataURL('image/jpeg', 0.86);
  return tex.image.src;
}
