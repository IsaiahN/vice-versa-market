import * as THREE from 'three';

/**
 * Two ambient "white-glove" robot shoppers per shop. Original characters:
 * boxy paper-craft bodies, bright emissive face plates and a slow idle bob.
 * They never block gameplay — just make the store feel inhabited.
 */

const PALETTES = [
  [0xf4cd68, 0x3d9ecb], // market
  [0x9aa7a8, 0xf4cd68], // backroom
  [0xd97a6c, 0x7fb069], // town
  [0x8d4db3, 0xf4a6bd], // life
  [0xf4a6bd, 0x9ad9c8], // ice cream
  [0x8d4db3, 0x7fd1c4], // crystals
  [0xe38fa5, 0xf4cd68], // cake
  [0xf2c14e, 0xd94f3d], // taco truck
  [0x8fd0b5, 0xf2a65a], // juice van
  [0x9b6b4a, 0x3d9ecb], // bookstore
];

const faceCache = new Map();
function faceTexture(glowHex) {
  const key = String(glowHex);
  if (faceCache.has(key)) return faceCache.get(key);
  const c = document.createElement('canvas');
  c.width = 256; c.height = 128;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#253b3a';
  ctx.fillRect(0, 0, 256, 128);
  const glow = '#' + glowHex.toString(16).padStart(6, '0');
  ctx.fillStyle = glow;
  // two wide, friendly OCR-A-ish eyes
  ctx.fillRect(48, 38, 44, 28);
  ctx.fillRect(164, 38, 44, 28);
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(58, 44, 10, 10);
  ctx.fillRect(174, 44, 10, 10);
  // small smile built from three blocks
  ctx.fillStyle = glow;
  ctx.fillRect(104, 92, 48, 8);
  ctx.fillRect(96, 84, 8, 8);
  ctx.fillRect(152, 84, 8, 8);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.anisotropy = 8;
  tex.needsUpdate = true;
  faceCache.set(key, tex);
  return tex;
}

function mat(color, opts = {}) {
  return new THREE.MeshStandardMaterial({ color, roughness: opts.roughness ?? 0.72, metalness: opts.metalness ?? 0.08, ...opts });
}
function box(w, h, d, material, x = 0, y = 0, z = 0) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), material);
  m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true;
  return m;
}

function makeRobot(bodyColor, glowColor, x, z, facing) {
  const root = new THREE.Group();
  root.position.set(x, 0, z);
  root.rotation.y = facing;
  root.userData.robotShopper = true;

  const body = new THREE.Group();
  root.add(body);
  body.add(box(0.52, 0.68, 0.38, mat(bodyColor), 0, 0.88, 0));
  body.add(box(0.56, 0.06, 0.42, mat(0xf6f0e0), 0, 1.22, 0)); // collar
  const head = new THREE.Group();
  head.position.set(0, 1.45, 0);
  body.add(head);
  const skull = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.36, 0.36), mat(bodyColor));
  skull.castShadow = true; head.add(skull);
  const face = new THREE.Mesh(new THREE.PlaneGeometry(0.34, 0.17),
    new THREE.MeshBasicMaterial({ toneMapped: false, map: faceTexture(glowColor) }));
  face.position.set(0, 0.01, 0.185);
  head.add(face);
  // antenna and its glowing tip
  head.add(box(0.025, 0.14, 0.025, mat(0x253b3a), 0, 0.25, 0));
  const tip = new THREE.Mesh(new THREE.SphereGeometry(0.045, 8, 6),
    new THREE.MeshBasicMaterial({ toneMapped: false, color: glowColor }));
  tip.position.set(0, 0.33, 0); head.add(tip);

  // white gloves at the ends of simple arms
  const gloveMat = mat(0xfffaf2, { roughness: 0.85 });
  const arms = [];
  for (const side of [-1, 1]) {
    const arm = new THREE.Group();
    arm.position.set(side * 0.32, 1.10, 0);
    arm.add(box(0.09, 0.36, 0.09, mat(0x253b3a), 0, -0.18, 0));
    const glove = new THREE.Mesh(new THREE.SphereGeometry(0.09, 10, 8), gloveMat);
    glove.position.set(0, -0.40, 0); glove.castShadow = true;
    arm.add(glove);
    body.add(arm); arms.push(arm);
  }

  // stubby legs and a paper shopping tote
  for (const side of [-1, 1]) body.add(box(0.14, 0.46, 0.16, mat(0x253b3a), side * 0.14, 0.24, 0));
  const tote = box(0.26, 0.30, 0.06, mat(0xd9a86c), 0.34, 0.72, 0.18);
  body.add(tote);

  const phase = x > 0 ? 1.7 : 0.2;
  return {
    root, body, head, arms, tip,
    update(dt, t) {
      body.position.y = Math.sin(t * 1.7 + phase) * 0.045;
      body.rotation.z = Math.sin(t * 0.9 + phase) * 0.035;
      head.rotation.y = Math.sin(t * 0.55 + phase) * 0.18;
      arms[0].rotation.x = Math.sin(t * 1.5 + phase) * 0.22;
      arms[1].rotation.x = -Math.sin(t * 1.5 + phase) * 0.22;
      tip.material.color.setHex(Math.sin(t * 2.4 + phase) > 0 ? glowColor : 0xfff3d0);
    },
  };
}

/** Add two shoppers to one shop group; returns their update handles. */
export function createRobotShoppers(group, tierIndex) {
  const [bodyColor, glowColor] = PALETTES[tierIndex % PALETTES.length];
  // One by the outer shelves, one across the aisle; both face the middle.
  // Just behind the counter, turned slightly inward so the glowing face
  // plates read from the default camera as well as from the aisle.
  const a = makeRobot(bodyColor, glowColor, -3.1, -3.2, 0.45);
  const b = makeRobot(bodyColor, glowColor, 3.1, -3.2, -0.45);
  group.add(a.root, b.root);
  return [a, b];
}
