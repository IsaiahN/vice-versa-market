import * as THREE from 'three';
import { chalkSign } from './textures.js';

/**
 * Fine-grain store details learned from retail merchandising references:
 * patterned upper wallpaper over cedar wainscoting, board seams, original
 * hand-painted murals, aisle direction planks, stacked endcap cases and risers.
 * All art and signage are original — no third-party marks or names.
 */

const WALLPAPER = [
  ['#e3cfa6', '#c4a87a'], // market
  ['#bcc6c4', '#94a2a0'], // backroom
  ['#e0c49c', '#bc9b72'], // town
  ['#cfb6cc', '#ab8fa8'], // life
  ['#e7bfd0', '#cc9bb0'], // ice cream
  ['#c6b3d8', '#9d87b6'], // crystals
  ['#e8c0cb', '#c99aa8'], // cake
  ['#d7bc96', '#b3956c'], // books
];

const AISLE_SIGNS = [
  ['CHEESE →', 'PRODUCE ↑'],
  ['RECEIVING →', 'RETURNS ↑'],
  ['MAIN ST →', 'DELIVERIES ↑'],
  ['BALANCE →', 'SAVINGS ↑'],
  ['SCOOPS →', 'CONES ↑'],
  ['CRYSTALS →', 'REIKI ↑'],
  ['CAKES →', 'FROSTING ↑'],
  ['BOOKS →', 'RECORDS ↑'],
];

const wallCache = new Map();
function wallpaperTexture(base, motif) {
  const key = base + motif;
  if (wallCache.has(key)) return wallCache.get(key);
  const c = document.createElement('canvas');
  c.width = c.height = 256;
  const ctx = c.getContext('2d');
  ctx.fillStyle = base; ctx.fillRect(0, 0, 256, 256);
  // small diamond-lattice motif + fine print grain
  ctx.strokeStyle = motif; ctx.lineWidth = 1.5; ctx.globalAlpha = 0.55;
  for (let y = 0; y < 256; y += 32) {
    for (let x = 0; x < 256; x += 32) {
      ctx.beginPath();
      ctx.moveTo(x + 16, y + 4); ctx.lineTo(x + 28, y + 16);
      ctx.lineTo(x + 16, y + 28); ctx.lineTo(x + 4, y + 16);
      ctx.closePath(); ctx.stroke();
    }
  }
  ctx.globalAlpha = 1;
  ctx.fillStyle = motif;
  for (let i = 0; i < 900; i++) {
    ctx.globalAlpha = 0.08 + (i % 5) * 0.02;
    ctx.fillRect((i * 73) % 256, (i * 137) % 256, 2, 2);
  }
  ctx.globalAlpha = 1;
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(20, 5);
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.anisotropy = 8;
  tex.needsUpdate = true;
  wallCache.set(key, tex);
  return tex;
}

let muralTex = null;
function muralTexture() {
  if (muralTex) return muralTex;
  const c = document.createElement('canvas');
  c.width = 1024; c.height = 320;
  const ctx = c.getContext('2d');
  const sky = ctx.createLinearGradient(0, 0, 0, 220);
  sky.addColorStop(0, '#9ccbd6'); sky.addColorStop(1, '#e7cda0');
  ctx.fillStyle = sky; ctx.fillRect(0, 0, 1024, 320);
  // cheese-wheel sun with original holes
  ctx.fillStyle = '#f4cd68';
  ctx.beginPath(); ctx.arc(790, 96, 58, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#d9a03b';
  for (const [hx, hy, hr] of [[772, 80, 9], [808, 92, 12], [786, 116, 7], [818, 68, 6]]) {
    ctx.beginPath(); ctx.arc(hx, hy, hr, 0, Math.PI * 2); ctx.fill();
  }
  // rolling hills
  ctx.fillStyle = '#7fb069';
  ctx.beginPath(); ctx.moveTo(0, 230);
  ctx.quadraticCurveTo(220, 150, 470, 225);
  ctx.quadraticCurveTo(740, 290, 1024, 200);
  ctx.lineTo(1024, 320); ctx.lineTo(0, 320); ctx.fill();
  ctx.fillStyle = '#5c8c64';
  ctx.beginPath(); ctx.moveTo(0, 275);
  ctx.quadraticCurveTo(340, 215, 660, 275);
  ctx.quadraticCurveTo(840, 305, 1024, 260);
  ctx.lineTo(1024, 320); ctx.lineTo(0, 320); ctx.fill();
  // little market stalls and crates along the lower edge
  for (let i = 0; i < 6; i++) {
    const x = 60 + i * 160;
    ctx.fillStyle = ['#d97a6c', '#f4cd68', '#3d9ecb', '#8d4db3', '#7fb069', '#e38fa5'][i];
    ctx.fillRect(x, 255, 110, 22);
    ctx.fillStyle = '#e8d8b8';
    for (let k = 0; k < 4; k++) ctx.fillRect(x + 8 + k * 26, 250, 18, 5);
  }
  // hand-painted leaves and stars
  ctx.strokeStyle = '#253b3a'; ctx.lineWidth = 3;
  for (let i = 0; i < 9; i++) {
    const x = 40 + i * 115, y = 30 + (i % 3) * 18;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 10, y - 8); ctx.lineTo(x + 20, y); ctx.stroke();
  }
  muralTex = new THREE.CanvasTexture(c);
  muralTex.colorSpace = THREE.SRGBColorSpace;
  muralTex.minFilter = THREE.LinearMipmapLinearFilter;
  muralTex.magFilter = THREE.LinearFilter;
  muralTex.anisotropy = 8;
  muralTex.needsUpdate = true;
  return muralTex;
}

function mat(color, opts = {}) {
  return new THREE.MeshStandardMaterial({ color, roughness: opts.roughness ?? 0.85, ...opts });
}
function box(w, h, d, material, x = 0, y = 0, z = 0) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), material);
  m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true;
  return m;
}

export function addStoreDetails(group, tierIndex) {
  const [base, motif] = WALLPAPER[tierIndex % WALLPAPER.length];
  const wp = new THREE.MeshStandardMaterial({ map: wallpaperTexture(base, motif), roughness: 0.95 });
  const cedar = mat(0x8a5f36, { roughness: 0.92 });
  const railMat = mat(tierIndex === 0 ? 0x2f7d79 : 0x5b4128);

  // Upper patterned wallpaper over cedar wainscoting (back + both side walls).
  const back = new THREE.Mesh(new THREE.PlaneGeometry(19.6, 3.75), wp);
  back.position.set(0, 4.22, -10.62); group.add(back);
  for (const side of [-1, 1]) {
    const wall = new THREE.Mesh(new THREE.PlaneGeometry(21.4, 3.75), wp);
    wall.position.set(side * 9.72, 4.22, 0);
    wall.rotation.y = -side * Math.PI / 2;
    group.add(wall);
    // wainscot cap rail
    group.add(box(0.12, 0.12, 21.6, railMat, side * 9.72, 2.38, 0));
  }
  group.add(box(19.6, 0.12, 0.12, railMat, 0, 2.38, -10.60));

  // Instanced vertical seam strips give the market's lower cedar panels plank granularity.
  if (tierIndex === 0) {
    const seams = [];
    for (let x = -9.4; x <= 9.4; x += 0.75) seams.push([x, 1.18, -10.64, 0.018, 2.36, 0.02]);
    for (const side of [-1, 1]) {
      for (let z = -10.4; z <= 10.4; z += 0.75) seams.push([side * 9.74, 1.18, z, 0.02, 2.36, 0.018]);
    }
    const seamMesh = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), cedar, seams.length);
    const dummy = new THREE.Object3D();
    seams.forEach(([x, y, z, w, h, d], i) => {
      dummy.position.set(x, y, z); dummy.scale.set(w, h, d); dummy.updateMatrix();
      seamMesh.setMatrixAt(i, dummy.matrix);
    });
    seamMesh.instanceMatrix.needsUpdate = true;
    group.add(seamMesh);
  }

  // Original hand-painted market murals on the side walls.
  const muralMat = new THREE.MeshBasicMaterial({ toneMapped: false, map: muralTexture(), side: THREE.DoubleSide });
  for (const side of [-1, 1]) {
    const mural = new THREE.Mesh(new THREE.PlaneGeometry(3.8, 1.18), muralMat);
    mural.position.set(side * 9.69, 3.9, -3.6);
    mural.rotation.y = -side * Math.PI / 2;
    group.add(mural);
    for (const dy of [-0.61, 0.61]) {
      const frame = box(0.06, 0.05, 3.9, cedar, side * 9.68, 3.9 + dy, -3.6);
      group.add(frame);
    }
  }

  // Hanging aisle direction planks above the two lanes.
  const [leftWord, rightWord] = AISLE_SIGNS[tierIndex % AISLE_SIGNS.length];
  const cord = mat(0x3a2a1c);
  [[-4.25, leftWord], [4.25, rightWord]].forEach(([x, word]) => {
    const sign = new THREE.Mesh(new THREE.PlaneGeometry(0.96, 0.28),
      new THREE.MeshBasicMaterial({ toneMapped: false, map: chalkSign(word, '#253b3a', '#f4cd68', 512, 144, 62), side: THREE.DoubleSide }));
    sign.position.set(x, 3.78, -2.9); group.add(sign);
    group.add(box(1.02, 0.05, 0.05, cedar, x, 3.94, -2.9));
    for (const dx of [-0.4, 0.4]) group.add(box(0.018, 1.65, 0.018, cord, x + dx, 4.78, -2.9));
  });

  // Endcap chalkboard price boards + stacked case displays.
  const kraft = mat(0xc89b6a), tape = mat(0xe8d6b2);
  for (const side of [-1, 1]) {
    const sx = side * 5.6;
    const price = new THREE.Mesh(new THREE.PlaneGeometry(0.92, 0.46),
      new THREE.MeshBasicMaterial({ toneMapped: false, map: chalkSign('$2.99 · FRESH', '#253b3a', '#f4cd68', 512, 256, 58), side: THREE.DoubleSide }));
    price.position.set(sx, 2.35, -6.15); group.add(price);
    group.add(box(1.00, 0.06, 0.06, cedar, sx, 2.60, -6.15));
    for (let k = 0; k < 3; k++) {
      const cx = sx + (k % 2 ? 0.42 : -0.42);
      const cz = -5.7 + Math.floor(k / 2) * 0.42;
      group.add(box(0.38, 0.28, 0.36, kraft, cx, 0.14 + (k === 2 ? 0.28 : 0), cz));
      group.add(box(0.39, 0.03, 0.07, tape, cx, 0.29 + (k === 2 ? 0.28 : 0), cz));
    }
  }

  // Tiered risers on the cereal/pantry shelves so back facings sit higher.
  const riser = mat(0xe3d3b4);
  for (const sx of [-7.9, -5.6, 5.6, 7.9]) {
    for (const lv of [0, 1, 2]) {
      const sy = 0.47 + lv * 0.98;
      group.add(box(0.16, 0.06, 12.8, riser, sx + (sx < 0 ? -0.34 : 0.34), sy + 0.12, -1.2));
    }
  }
}
