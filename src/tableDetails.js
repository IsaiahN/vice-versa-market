import * as THREE from 'three';
import { labelTexture } from './textures.js';

/**
 * Recognizable, economical counter props for the central island. Voxel-built
 * with clear silhouettes and small hand-lettered tags so the table reads as a
 * market checkout instead of anonymous blocks.
 */

const INK = 0x253b3a, KRAFT = 0xc89b6a, WOOD = 0xb88953, BRASS = 0xc9a349,
      CHEDDAR = 0xf2b53b, RIND = 0xd98c22, SALMON = 0xd97a6c, CREAM = 0xe8d8b8;

function mat(color, opts = {}) {
  return new THREE.MeshStandardMaterial({ color, roughness: opts.roughness ?? 0.72, metalness: opts.metalness ?? 0.05, ...opts });
}
function box(w, h, d, material, x = 0, y = 0, z = 0, cast = true) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), material);
  m.position.set(x, y, z); m.castShadow = cast; m.receiveShadow = true;
  return m;
}
function cyl(rt, rb, h, material, x = 0, y = 0, z = 0, seg = 16) {
  const m = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg), material);
  m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true;
  return m;
}
function tag(text, w, h, x, y, z, bg = '#f4cd68', ink = '#253b3a', ry = 0, rx = -0.35) {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h),
    new THREE.MeshBasicMaterial({ toneMapped: false, map: labelTexture(text, bg, ink, 512, 160), side: THREE.DoubleSide }));
  m.position.set(x, y, z); m.rotation.set(rx, ry, 0);
  return m;
}

function cheeseBoard(parent) {
  const g = new THREE.Group();
  g.position.set(-1.62, 1.05, -0.68);
  parent.add(g);
  // wooden board with a grip tab
  g.add(box(0.86, 0.05, 0.62, mat(WOOD), 0, 0.025, 0));
  g.add(box(0.24, 0.04, 0.22, mat(WOOD), -0.52, 0.025, 0));
  const hole = cyl(0.04, 0.04, 0.06, mat(INK), -0.55, 0.03, 0, 10);
  g.add(hole);
  // round cheddar wheel with one wedge cut away
  const wheel = new THREE.Mesh(
    new THREE.CylinderGeometry(0.25, 0.25, 0.14, 24, 1, false, 0.62, Math.PI * 2 - 1.24),
    mat(CHEDDAR, { roughness: 0.6 }));
  wheel.position.set(-0.06, 0.12, 0); wheel.castShadow = true; g.add(wheel);
  const rind = new THREE.Mesh(new THREE.TorusGeometry(0.248, 0.014, 8, 24, Math.PI * 2 - 1.24), mat(RIND));
  rind.rotation.x = Math.PI / 2; rind.rotation.z = 0.62;
  rind.position.set(-0.06, 0.19, 0); g.add(rind);
  // the cut wedge, set slightly aside
  const wedge = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.14, 12, 1, false, -0.38, 0.76), mat(CHEDDAR, { roughness: 0.6 }));
  wedge.position.set(0.24, 0.12, 0.16); wedge.rotation.y = -0.4; wedge.castShadow = true; g.add(wedge);
  // cheese knife: blade + wooden handle
  g.add(box(0.30, 0.012, 0.07, mat(0xbfc8cc, { metalness: 0.5, roughness: 0.35 }), 0.16, 0.06, -0.20));
  g.add(box(0.14, 0.035, 0.045, mat(INK), 0.36, 0.06, -0.20));
  // tiny upright price tag
  g.add(box(0.014, 0.26, 0.014, mat(WOOD), 0.34, 0.16, 0.22));
  g.add(tag('CHEDDAR $6.99', 0.48, 0.15, 0.34, 0.32, 0.22, '#f4cd68', '#253b3a', -0.25, -0.2));
}

function sampleTray(parent) {
  const g = new THREE.Group();
  g.position.set(1.66, 1.05, -0.66);
  parent.add(g);
  g.add(box(0.76, 0.04, 0.56, mat(WOOD), 0, 0.02, 0));
  for (const [x, z, w, d] of [[0, -0.28, 0.76, 0.04], [0, 0.28, 0.76, 0.04], [-0.38, 0, 0.04, 0.56], [0.38, 0, 0.04, 0.56]]) {
    g.add(box(w, 0.08, d, mat(KRAFT), x, 0.06, z));
  }
  // six uniform cheese cubes on toothpicks
  for (let i = 0; i < 6; i++) {
    const x = -0.24 + (i % 3) * 0.24;
    const z = -0.13 + Math.floor(i / 3) * 0.26;
    g.add(box(0.09, 0.09, 0.09, mat(i % 2 ? CHEDDAR : 0xe8a132), x, 0.12, z));
    g.add(cyl(0.006, 0.006, 0.16, mat(CREAM), x, 0.22, z, 6));
  }
  // paper flag and napkins
  g.add(box(0.012, 0.30, 0.012, mat(WOOD), -0.30, 0.20, 0.18));
  g.add(tag('FREE SAMPLES', 0.56, 0.16, -0.30, 0.36, 0.18, SALMON, '#f7e8c8', 0.2, -0.2));
  g.add(box(0.22, 0.03, 0.22, mat(CREAM), 0.45, 0.02, 0.14));
}

function shoppingBag(parent) {
  const g = new THREE.Group();
  g.position.set(-1.95, 1.05, 0.62);
  g.rotation.y = 0.25;
  parent.add(g);
  const paper = mat(0xd9a86c, { roughness: 0.9 });
  g.add(box(0.46, 0.52, 0.30, paper, 0, 0.26, 0));
  g.add(box(0.48, 0.06, 0.32, mat(0xc4935c), 0, 0.52, 0));
  // rope handles
  for (const dz of [-0.08, 0.08]) {
    const handle = new THREE.Mesh(new THREE.TorusGeometry(0.09, 0.012, 6, 14, Math.PI), mat(INK));
    handle.position.set(0, 0.54, dz); g.add(handle);
  }
  // receipt sticking out
  const receipt = box(0.18, 0.22, 0.01, mat(CREAM), 0.10, 0.62, -0.02);
  receipt.rotation.z = 0.18; g.add(receipt);
  g.add(tag('W&W', 0.24, 0.10, 0, 0.28, 0.155, '#f4cd68', '#253b3a', 0, 0));
}

function coffeeCup(parent) {
  const g = new THREE.Group();
  g.position.set(2.18, 1.05, 0.48);
  parent.add(g);
  g.add(cyl(0.105, 0.078, 0.28, mat(CREAM), 0, 0.14, 0, 14));
  g.add(cyl(0.112, 0.112, 0.035, mat(INK), 0, 0.29, 0, 14)); // lid
  g.add(cyl(0.012, 0.012, 0.18, mat(SALMON), 0.035, 0.38, 0, 6)); // straw
  g.add(cyl(0.098, 0.090, 0.11, mat(KRAFT), 0, 0.14, 0, 14)); // sleeve
}

function priceScale(parent) {
  const g = new THREE.Group();
  g.position.set(1.05, 1.05, -1.15);
  parent.add(g);
  const brass = mat(BRASS, { metalness: 0.6, roughness: 0.35 });
  g.add(box(0.42, 0.09, 0.36, mat(INK), 0, 0.045, 0));
  g.add(box(0.34, 0.30, 0.24, brass, 0, 0.24, -0.03));
  g.add(cyl(0.22, 0.20, 0.035, brass, 0, 0.42, 0.06, 20)); // weighing plate
  const dial = cyl(0.12, 0.12, 0.03, mat(CREAM), 0, 0.27, 0.11, 20);
  dial.rotation.x = Math.PI / 2; g.add(dial);
  const needle = box(0.015, 0.09, 0.01, mat(SALMON), 0.02, 0.29, 0.13);
  needle.rotation.z = -0.55; g.add(needle);
  g.add(tag('$3.49 / LB', 0.34, 0.11, 0, 0.44, 0.18, '#f4cd68', '#253b3a', 0, -0.5));
}

function ledgerPad(parent) {
  const g = new THREE.Group();
  g.position.set(-0.98, 1.05, 0.72);
  g.rotation.y = -0.18;
  parent.add(g);
  g.add(box(0.42, 0.035, 0.54, mat(0x7a5230), 0, 0.02, 0));
  g.add(box(0.38, 0.012, 0.50, mat(CREAM), 0, 0.04, 0));
  for (let i = 0; i < 6; i++) g.add(box(0.30, 0.003, 0.008, mat(0x9aa7a8), 0, 0.048, -0.18 + i * 0.07, false));
  const pencil = cyl(0.012, 0.012, 0.34, mat(0xf4cd68), 0.22, 0.055, 0.02, 8);
  pencil.rotation.z = Math.PI / 2; pencil.rotation.y = 0.25; g.add(pencil);
}

export function addTableDetails(parent) {
  cheeseBoard(parent);
  sampleTray(parent);
  shoppingBag(parent);
  coffeeCup(parent);
  priceScale(parent);
  ledgerPad(parent);
}
