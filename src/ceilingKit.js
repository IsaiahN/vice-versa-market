import * as THREE from 'three';
import { chalkSign } from './textures.js';

// Interior shops get a dropped tile ceiling, fluorescent diffsusers and one
// themed overhead frame per shop. The two food carts stay open-air.
export const INDOOR_TIERS = [0, 1, 2, 3, 4, 5, 6, 9];

const THEMES = [
  { bg: '#2f7d79', fg: '#f4cd68', label: 'FRESH AISLE', accent: 0xf4cd68, tile: '#efe9da', grid: '#c9bda4' }, // market
  { bg: '#3d4a52', fg: '#f4cd68', label: 'RECEIVING', accent: 0x9aa7a8, tile: '#d5d8d4', grid: '#a5aaa4' }, // backroom
  { bg: '#253b3a', fg: '#f4cd68', label: 'MAIN STREET', accent: 0xd97a6c, tile: '#e8ded0', grid: '#bdae96' }, // town
  { bg: '#5a3d68', fg: '#ffe9a8', label: 'LIFE BALANCE', accent: 0xe8c98a, tile: '#ece2e6', grid: '#c4b0bd' }, // life
  { bg: '#f4a6bd', fg: '#253b3a', label: 'SCOOP LINE', accent: 0x9ad9c8, tile: '#fff3f5', grid: '#e9cdd7' }, // ice cream
  { bg: '#8d4db3', fg: '#f4cd68', label: 'MOON HOURS', accent: 0xf4cd68, tile: '#e9e0f0', grid: '#c4b3d3' }, // crystals
  { bg: '#e38fa5', fg: '#fffaf2', label: 'FROSTING', accent: 0xf4cd68, tile: '#fff1f2', grid: '#e8cfd5' }, // cake
  { bg: '#9b6b4a', fg: '#fffaf2', label: 'LISTEN UP', accent: 0x3d9ecb, tile: '#eee0c8', grid: '#c8b497' }, // books
];

function mat(color, opts = {}) {
  return new THREE.MeshStandardMaterial({ color, roughness: 0.82, metalness: 0.04, ...opts });
}
function box(w, h, d, material, x = 0, y = 0, z = 0, cast = false) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), material);
  m.position.set(x, y, z); m.castShadow = cast; m.receiveShadow = true;
  return m;
}

const tileCache = new Map();
function ceilingTexture(tile, grid) {
  const key = tile + grid;
  if (tileCache.has(key)) return tileCache.get(key);
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const ctx = c.getContext('2d');
  ctx.fillStyle = grid; ctx.fillRect(0, 0, 128, 128);
  ctx.fillStyle = tile; ctx.fillRect(5, 5, 118, 118);
  // subtle pinholes and a painted seam keep the tiles from reading as flat white
  ctx.fillStyle = 'rgba(90,80,65,.12)';
  for (let i = 0; i < 40; i++) {
    ctx.fillRect(10 + (i * 37) % 108, 10 + (i * 53) % 108, 2, 2);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(16, 18);
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.anisotropy = 8;
  tex.needsUpdate = true;
  tileCache.set(key, tex);
  return tex;
}

function overheadFrame(group, theme, tierIndex) {
  const ink = mat(0x253b3a);
  const accent = mat(theme.accent, { emissive: theme.accent, emissiveIntensity: 0.18 });
  const y = 3.85, z = -6.6;
  const frame = new THREE.Group();
  frame.position.set(0, y, z);
  group.add(frame);

  // shared ticket frame — paper sign on a dark rail, hung from the tile ceiling
  for (const sx of [-1.9, 1.9]) {
    frame.add(box(0.035, 1.27, 0.035, ink, sx, 1.295, 0));
  }
  frame.add(box(4.35, 0.10, 0.14, ink, 0, 0.66, 0));
  frame.add(box(4.05, 0.06, 0.10, accent, 0, -0.50, 0));
  const plaque = new THREE.Mesh(new THREE.PlaneGeometry(3.7, 0.72),
    new THREE.MeshBasicMaterial({ toneMapped: false, map: chalkSign(theme.label, theme.bg, theme.fg, 1024, 192, 76), side: THREE.DoubleSide }));
  plaque.position.set(0, 0.06, 0.03);
  frame.add(plaque);

  // One original overhead framing object per shop, readable from the aisle.
  const cone = (color, x, yy, rot = 0) => {
    const m = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.38, 12), mat(color));
    m.position.set(x, yy, 0.02); m.rotation.z = rot; frame.add(m);
  };
  switch (tierIndex) {
    case 0: // grocery: hanging price tag + two tiny shelf boxes
      frame.add(box(0.54, 0.42, 0.03, mat(0xf6f0e0), -2.35, 0.05, 0));
      frame.add(box(0.54, 0.42, 0.03, mat(0xf6f0e0), 2.35, 0.05, 0));
      break;
    case 1: // warehouse clipboard
      frame.add(box(0.5, 0.62, 0.04, mat(0xd9a86c), -2.35, 0.02, 0));
      frame.add(box(0.42, 0.12, 0.02, mat(0x253b3a), -2.35, 0.24, 0.03));
      break;
    case 2: // street lamps either side
      for (const sx of [-2.35, 2.35]) {
        frame.add(box(0.05, 0.7, 0.05, ink, sx, 0.05, 0));
        frame.add(new THREE.Mesh(new THREE.SphereGeometry(0.12, 10, 8), accent.clone()));
        frame.children[frame.children.length - 1].position.set(sx, 0.42, 0);
      }
      break;
    case 3: // balance mobile
      frame.add(box(0.9, 0.035, 0.035, ink, 0, -0.72, 0));
      for (const sx of [-0.34, 0.34]) {
        frame.add(box(0.18, 0.18, 0.02, mat(sx < 0 ? 0xf4cd68 : 0xd97a6c), sx, -0.9, 0));
      }
      break;
    case 4: // ice cream cones
      cone(0xf2c14e, -2.35, 0.0, Math.PI); cone(0xf4a6bd, 2.35, 0.0, Math.PI);
      break;
    case 5: // hanging geodes
      for (const sx of [-2.35, 2.35]) {
        const geo = new THREE.Mesh(new THREE.IcosahedronGeometry(0.2, 0), mat(0x9b6dc3, { roughness: 0.3 }));
        geo.position.set(sx, 0.0, 0); frame.add(geo);
      }
      break;
    case 6: // cupcake wrappers
      for (const sx of [-2.35, 2.35]) {
        frame.add(new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.14, 0.25, 12), mat(0xe38fa5)));
        frame.children[frame.children.length - 1].position.set(sx, 0.0, 0);
      }
      break;
    case 9: // open books
      for (const sx of [-2.35, 2.35]) {
        frame.add(box(0.44, 0.05, 0.3, mat(0xf3e7d0), sx, 0.0, 0));
      }
      break;
  }
}

export function addCeilingKit(group, tierIndex) {
  const theme = THEMES[tierIndex] || THEMES[0];
  const kit = new THREE.Group();
  kit.name = 'ceilingKit';
  kit.userData.ceilingKit = true;
  group.add(kit);
  const ceiling = new THREE.Mesh(new THREE.PlaneGeometry(19.4, 21.4),
    new THREE.MeshStandardMaterial({ map: ceilingTexture(theme.tile, theme.grid), roughness: 0.95, side: THREE.DoubleSide }));
  ceiling.rotation.x = Math.PI / 2;
  ceiling.position.set(0, 5.78, 0);
  ceiling.receiveShadow = true;
  kit.add(ceiling);

  // Instanced helper keeps the dense ceiling cheap to draw.
  function instanced(w, h, d, material, spots) {
    const m = new THREE.InstancedMesh(new THREE.BoxGeometry(w, h, d), material, spots.length);
    const dummy = new THREE.Object3D();
    spots.forEach(([x, y, z], i) => {
      dummy.position.set(x, y, z); dummy.updateMatrix(); m.setMatrixAt(i, dummy.matrix);
    });
    m.instanceMatrix.needsUpdate = true;
    m.receiveShadow = true;
    kit.add(m);
    return m;
  }

  // Dense drop-ceiling T-bar grid — the fine overhead granularity of a real market.
  const rail = mat(0x6f6a60);
  const xRails = [], zRails = [];
  for (let x = -8; x <= 8; x += 2) zRails.push([x, 5.72, 0]);
  for (let z = -9; z <= 9; z += 2) xRails.push([0, 5.715, z]);
  instanced(0.035, 0.06, 21, rail, zRails);
  instanced(19, 0.06, 0.035, rail, xRails);

  // Rows of fluorescent troffers, with a couple of ceiling vents.
  const housing = mat(0x9aa7a8, { metalness: 0.35, roughness: 0.45 });
  const diffuser = new THREE.MeshStandardMaterial({
    color: 0xfff8e2, emissive: 0xfff4d0, emissiveIntensity: 0.75, roughness: 0.5,
  });
  const housings = [], diffs = [];
  for (const x of [-7, -3.5, 0, 3.5, 7]) {
    for (const z of [-8, -4.5, -1, 2.5, 6]) {
      housings.push([x, 5.62, z]);
      diffs.push([x, 5.56, z]);
    }
  }
  instanced(1.5, 0.08, 0.56, housing, housings);
  instanced(1.36, 0.025, 0.44, diffuser, diffs);
  const vent = mat(0x555d5e), slat = mat(0x2f393a);
  for (const [vx, vz] of [[-5.2, -6], [5.2, 0.5]]) {
    kit.add(box(0.62, 0.03, 0.62, vent, vx, 5.60, vz));
    for (let i = -2; i <= 2; i++) kit.add(box(0.56, 0.015, 0.03, slat, vx, 5.585, vz + i * 0.11));
  }

  overheadFrame(kit, theme, tierIndex);
}
