import * as THREE from 'three';

/**
 * ECONOMICAL detail pass — the Job Simulator "Slush-E Mart" lesson:
 * big color blocks, a few hero props with obvious affordances, and
 * large high-contrast signs that do the storytelling. ~18 objects/room,
 * instanced only where repetition is natural (shelf stock).
 */

function rng(seed) {
  let s = seed >>> 0;
  return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
}
const INK = '#253b3a';

function labelTexture(text, bg, fg, w = 1024, h = 288) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  const ctx = c.getContext('2d');
  // Torn paper, tape strips, hand lettering, no frame
  ctx.fillStyle = bg;
  ctx.beginPath();
  ctx.moveTo(8, 14); ctx.lineTo(w - 14, 6); ctx.lineTo(w - 6, h - 14);
  ctx.lineTo(w * 0.62, h - 5); ctx.lineTo(w * 0.3, h - 8); ctx.lineTo(6, h - 10);
  ctx.closePath(); ctx.fill();
  for (let i = 0; i < 500; i++) {
    ctx.fillStyle = `rgba(90,65,35,${Math.random() * 0.035})`;
    ctx.fillRect(Math.random() * w, Math.random() * h, 2, 2);
  }
  ctx.save(); ctx.translate(52, 8); ctx.rotate(-0.35);
  ctx.fillStyle = 'rgba(244,237,214,.7)'; ctx.fillRect(-28, -7, 56, 14); ctx.restore();
  ctx.save(); ctx.translate(w - 52, h - 8); ctx.rotate(0.3);
  ctx.fillStyle = 'rgba(244,237,214,.65)'; ctx.fillRect(-28, -7, 56, 14); ctx.restore();
  let size = 92;
  ctx.font = `${size}px "Patrick Hand", "Comic Sans MS", cursive`;
  while (ctx.measureText(text).width > w - 54 && size > 22) {
    size -= 3; ctx.font = `${size}px "Patrick Hand", "Comic Sans MS", cursive`;
  }
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.lineWidth = Math.max(3, size * 0.10); ctx.lineJoin = 'round';
  ctx.strokeStyle = fg; ctx.strokeText(text, w / 2, h / 2);
  ctx.fillStyle = fg; ctx.fillText(text, w / 2, h / 2);
  // small doodle star
  ctx.strokeStyle = '#d97a6c'; ctx.lineWidth = 4;
  ctx.beginPath();
  for (let p = 0; p < 8; p++) {
    const a = p * Math.PI / 4, r = p % 2 ? 4 : 10;
    const x = w - 40, y = 22;
    p ? ctx.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r)
      : ctx.moveTo(x + Math.cos(a) * r, y + Math.sin(a) * r);
  }
  ctx.closePath(); ctx.stroke();
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function sign(group, text, bg, fg, x, y, z, w, h, ry = 0) {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h),
    new THREE.MeshBasicMaterial({ toneMapped: false, map: labelTexture(text, bg, fg), side: THREE.DoubleSide }));
  m.position.set(x, y, z); m.rotation.y = ry;
  group.add(m);
  return m;
}

// Big, readable jokes — the "card game" voice, not wallpaper noise.
const JOKES = [
  ['LOST SOCKS DETECTIVE AGENCY', 'NO BAD DECISIONS', 'PROFESSIONAL COUCH POTATO'],
  ['SHADY CRYPTO NOT ACCEPTED', 'EVERYTHING MUST GO', 'EMPLOYEES ONLY'],
  ['BURNING BONUSES', 'ASK ABOUT OUR GNOMES', 'CAFFEINE IS A VIRTUE'],
  ['BALANCED LIFE IN PROGRESS', 'JACKPOT TUESDAY', 'WIN A LUXURY VACATION'],
  ['ONE SCOOP = ONE CHOICE', 'FREE SPRINKLES FRIDAY', 'CONE-SEQUENCE: DELICIOUS'],
  ['AURA PHOTOS WHILE YOU WAIT', 'SAGE SALE TODAY', 'NO REFUNDS ON VIRTUES'],
  ['CAKE +25 PTS', 'FROSTING IS A LIFESTYLE', 'EAT THE RIND, GAIN WISDOM'],
  ['FRESH TORTILLAS 24/7', 'ELOTE IS A LIFESTYLE', 'TIP YOUR BANKER'],
  ['SQUEEZE THE DAY', 'BLEND RESPONSIBLY', 'NO ADDED SUGAR, HONEST'],
  ['BOOKS: 3 FOR $5', 'PLEASE RETURN ON TIME', 'SILENCE IS A VIRTUE'],
];
const ACCENTS = ['#f4cd68', '#8d4db3', '#d97a6c', '#3d9ecb', '#f4a6bd', '#9ad9c8', '#e38fa5', '#f2c14e', '#7fd1c4', '#c46b5a'];

function addInstanced(group, geometry, material, placements, colors) {
  if (!placements.length) return;
  const mesh = new THREE.InstancedMesh(geometry, material, placements.length);
  const dummy = new THREE.Object3D();
  const c = new THREE.Color();
  placements.forEach((p, i) => {
    dummy.position.set(p.x, p.y, p.z);
    dummy.rotation.set(0, p.ry || 0, 0);
    dummy.scale.set(p.sx ?? p.s ?? 1, p.sy ?? p.s ?? 1, p.sz ?? p.s ?? 1);
    dummy.updateMatrix();
    mesh.setMatrixAt(i, dummy.matrix);
    if (colors) { c.setHex(colors[i]); mesh.setColorAt(i, c); }
  });
  mesh.instanceMatrix.needsUpdate = true;
  if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  mesh.castShadow = true; mesh.receiveShadow = true;
  group.add(mesh);
}

export function decorateShop(group, tierIndex, seed = 1) {
  const rand = rng(seed * 7919 + 13);
  const jokes = JOKES[tierIndex % JOKES.length];
  const accent = ACCENTS[tierIndex % ACCENTS.length];
  const outdoor = tierIndex === 7 || tierIndex === 8; // taco truck & juice van have no walls

  // BACK LAYER — 3 big signs, eye level. Job Simulator: signs tell the story.
  if (!outdoor) jokes.forEach((text, i) => {
    sign(group, text, i === 1 ? accent : (i === 0 ? INK : '#f6f0e0'),
      i === 0 ? '#f4cd68' : (i === 1 ? '#f7e8c8' : INK),
      -5.6 + i * 5.6, 4.24, -10.52, 3.3, 0.52);
  });
  // One large price board — the "DISCOUNT! 25% OFF" equivalent.
  if (!outdoor) sign(group, ['TODAY ONLY · 25% OFF', 'BUY 2 GET 1', 'SPECIAL: 99¢', 'FRESH DAILY', 'ALL SALES FINAL', 'DOUBLE POINTS', 'FREE SAMPLE', 'CASH ONLY', 'OPEN 24 HR', 'MEMBER DEAL'][tierIndex % 10],
    '#f4cd68', INK, 7.0, 2.45, -10.51, 2.8, 0.52);

  // MID LAYER — one hero machine silhouette near the counter, per shop.
  const heroColors = [0xf4cd68, 0x8d4db3, 0xd97a6c, 0x3d9ecb, 0xf4a6bd, 0x9ad9c8, 0xe38fa5, 0xf2c14e, 0x7fd1c4, 0xc46b5a];
  const heroColor = heroColors[tierIndex % heroColors.length];
  const hero = new THREE.Group();
  hero.position.set(-3.9, 0, -4.6);
  const body = new THREE.Mesh(new THREE.BoxGeometry(1.1, 1.55, 0.8),
    new THREE.MeshStandardMaterial({ color: heroColor, roughness: 0.55 }));
  body.position.y = 0.78; body.castShadow = true; hero.add(body);
  const face = new THREE.Mesh(new THREE.BoxGeometry(0.78, 0.55, 0.06),
    new THREE.MeshStandardMaterial({ color: 0x1d2c2c, emissive: 0x2f7d79, emissiveIntensity: 0.35 }));
  face.position.set(0, 1.14, 0.43); hero.add(face);
  for (let i = 0; i < 3; i++) {
    const btn = new THREE.Mesh(new THREE.SphereGeometry(0.09, 12, 10),
      new THREE.MeshStandardMaterial({ color: [0xd94f3d, 0x7fb069, 0xf4cd68][i], roughness: 0.4 }));
    btn.position.set(-0.27 + i * 0.27, 0.62, 0.43); hero.add(btn);
  }
  sign(hero, ['SLUSH-E', 'REIKI', 'JUMBO', 'SLAM-O-MATIC', 'SCOOP-O-MATIC', 'AURA-CAM', 'FROST-O-MATIC', 'SALSA-O-MATIC', 'BLEND-O-MATIC', 'STAMP-O-MATIC'][tierIndex % 10],
    INK, '#f4cd68', 0, 1.56, 0.0, 1.0, 0.32);
  group.add(hero);

  // FRONT LAYER — a handful of readable countertop objects (not a cloud).
  const cups = [], cupCols = [];
  for (let i = 0; i < 6; i++) {
    const side = i % 2 ? 1 : -1;
    cups.push({ x: side * (1.75 + rand() * 0.5), y: 1.16, z: -1.3 + rand() * 2.6, s: 0.14 + rand() * 0.05 });
    cupCols.push([0xf6f0e0, 0xf4cd68, 0x3d9ecb, 0xd97a6c][i % 4]);
  }
  addInstanced(group, new THREE.CylinderGeometry(0.5, 0.5, 1, 12),
    new THREE.MeshStandardMaterial({ color: 0xe8dfc8, roughness: 0.5 }), cups, cupCols);

  const tickets = [], ticketCols = [];
  for (let i = 0; i < 5; i++) {
    tickets.push({ x: -2.2 + i * 1.1, y: 1.06, z: -0.5 + rand() * 1.5, ry: (rand() - 0.5) * 0.5 });
    ticketCols.push(i % 2 ? 0xf6f0e0 : 0xf4cd68);
  }
  addInstanced(group, new THREE.BoxGeometry(0.34, 0.014, 0.5),
    new THREE.MeshStandardMaterial({ color: 0xe8dfc8, roughness: 0.9 }), tickets, ticketCols);

  // FLOOR — 4 crates, pushed to the edges (keeps the play path clear).
  const crates = [], crateCols = [];
  for (let i = 0; i < 4; i++) {
    const side = i % 2 ? 1 : -1;
    crates.push({ x: side * (4.2 + rand() * 3.0), y: 0.25, z: 3.0 + rand() * 4.5, s: 0.42, ry: (rand() - 0.5) * 0.4 });
    crateCols.push([0xc89b6a, 0xb88756, 0xd9a86c, 0xc89b6a][i]);
  }
  addInstanced(group, new THREE.BoxGeometry(1, 1, 1),
    new THREE.MeshStandardMaterial({ color: 0xe8dfc8, roughness: 0.95 }), crates, crateCols);

  // IN-WORLD TASK BOARD — always tells you what to do next.
  sign(group, 'ORDER UP!', INK, '#f4cd68', 3.1, 2.15, -4.55, 1.3, 0.44);
}
