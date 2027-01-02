import * as THREE from 'three';
import { chalkSign, labelTexture, woodTexture } from './textures.js';

/**
 * Grocery department zoning + uniform shelf stacking for the Market tier.
 * Reference lessons, all-original art: strict aligned facings and identical
 * stack heights inside a block, variety *between* blocks, plus a refrigerated
 * produce/cheese/dairy wall, a bakery wall, and snack/pantry centre aisles.
 */

const C = {
  ink: 0x253b3a, cream: 0xe8d8b8, kraft: 0xc89b6a, yellow: 0xf4cd68,
  salmon: 0xd97a6c, teal: 0x2f7d79, blue: 0x3d9ecb, green: 0x7fb069,
  purple: 0x8d4db3, steel: 0x8a9698,
};

function mat(color, opts = {}) {
  return new THREE.MeshStandardMaterial({ color, roughness: opts.roughness ?? 0.72, metalness: opts.metalness ?? 0.04, ...opts });
}
function box(w, h, d, material, x = 0, y = 0, z = 0, cast = true) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), material);
  m.position.set(x, y, z); m.castShadow = cast; m.receiveShadow = true;
  return m;
}
function cyl(rt, rb, h, material, x = 0, y = 0, z = 0, seg = 12) {
  const m = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg), material);
  m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true;
  return m;
}
function sign(text, w, h, bg, fg, x, y, z, ry = 0, font = 64) {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h),
    new THREE.MeshBasicMaterial({ toneMapped: false, map: chalkSign(text, bg, fg, 1024, 192, font), side: THREE.DoubleSide }));
  m.position.set(x, y, z); m.rotation.y = ry;
  return m;
}

/** One InstancedMesh per SKU keeps ~1000 aligned products cheap to draw. */
class Batch {
  constructor(parent) { this.parent = parent; this.map = new Map(); }
  add(key, geo, material, x, y, z, ry = 0, sx = 1, sy = 1, sz = 1) {
    if (!this.map.has(key)) this.map.set(key, { geo, material, items: [] });
    this.map.get(key).items.push({ x, y, z, ry, sx, sy, sz });
  }
  flush() {
    const dummy = new THREE.Object3D();
    for (const { geo, material, items } of this.map.values()) {
      const mesh = new THREE.InstancedMesh(geo, material, items.length);
      items.forEach((p, i) => {
        dummy.position.set(p.x, p.y, p.z);
        dummy.rotation.set(0, p.ry, 0);
        dummy.scale.set(p.sx, p.sy, p.sz);
        dummy.updateMatrix();
        mesh.setMatrixAt(i, dummy.matrix);
      });
      mesh.instanceMatrix.needsUpdate = true;
      mesh.castShadow = true; mesh.receiveShadow = true;
      this.parent.add(mesh);
    }
    this.map.clear();
  }
}

/* ------------------------------------------------------------------ aisle shelves */

const SKUS = [
  { key: 'cereal', shape: 'box', w: 0.26, h: 0.68, d: 0.14, text: 'OAT WHIMS', sub: 'BREAKFAST', bg: '#e3b64e', fg: '#253b3a' },
  { key: 'crisp', shape: 'box', w: 0.26, h: 0.68, d: 0.14, text: 'CRUNCH WEDGES', sub: 'AGED & CRISPY', bg: '#3d9ecb', fg: '#f4cd68' },
  { key: 'chips', shape: 'bag', w: 0.24, h: 0.52, d: 0.10, text: 'WEDGE CHIPS', sub: 'SEA SALT', bg: '#d97a6c', fg: '#f7e8c8' },
  { key: 'chips2', shape: 'bag', w: 0.24, h: 0.52, d: 0.10, text: 'CORN PUFFS', sub: 'HONEY', bg: '#7fb069', fg: '#253b3a' },
  { key: 'cracker', shape: 'box', w: 0.34, h: 0.40, d: 0.16, text: 'CRACKERS', sub: 'BUTTERY', bg: '#c46b5a', fg: '#f7e8c8' },
  { key: 'cookies', shape: 'box', w: 0.32, h: 0.44, d: 0.15, text: 'COOKIE BITS', sub: 'CHOCOLATE', bg: '#8d4db3', fg: '#f4cd68' },
  { key: 'cans', shape: 'can', r: 0.11, h: 0.32, text: 'TOMATO', sub: 'PANTRY', bg: '#c65c4d', fg: '#f7e8c8' },
  { key: 'beans', shape: 'can', r: 0.11, h: 0.32, text: 'BEANS', sub: 'PANTRY', bg: '#3d7f9c', fg: '#f7e8c8' },
  { key: 'jar', shape: 'jar', r: 0.12, h: 0.28, text: 'JAM', sub: 'SMALL BATCH', bg: '#b65886', fg: '#f7e8c8' },
  { key: 'honey', shape: 'jar', r: 0.12, h: 0.28, text: 'HONEY', sub: 'SMALL BATCH', bg: '#d99b36', fg: '#253b3a' },
  { key: 'juice', shape: 'carton', w: 0.18, h: 0.42, d: 0.18, text: 'JUICE', sub: 'SQUEEZED', bg: '#e69b4a', fg: '#253b3a' },
  { key: 'snackcan', shape: 'tallcan', r: 0.085, h: 0.44, text: 'CRISPS', sub: 'SNACK', bg: '#d9a86c', fg: '#253b3a' },
];

function skuGeo(sku) {
  switch (sku.shape) {
    case 'bag': return new THREE.BoxGeometry(sku.w, sku.h, sku.d);
    case 'can': case 'jar': case 'tallcan': return new THREE.CylinderGeometry(sku.r, sku.r, sku.h, 12);
    default: return new THREE.BoxGeometry(sku.w, sku.h, sku.d);
  }
}
function skuMat(sku) {
  const m = new THREE.MeshStandardMaterial({ map: labelTexture(sku.text, sku.sub, sku.bg, sku.fg, 512, 160), roughness: 0.52 });
  return m;
}

function gondola(parent, x, z, length, frameMat, plankMat) {
  const h = 3.24;
  for (const pz of [-length / 2 + 0.2, 0, length / 2 - 0.2]) {
    parent.add(box(0.10, h, 0.10, frameMat, x - 0.55, h / 2, pz + z));
    parent.add(box(0.10, h, 0.10, frameMat, x + 0.55, h / 2, pz + z));
  }
  parent.add(box(0.08, h - 0.2, length, mat(0xb7a78c), x, (h - 0.2) / 2, z, false));
  for (let lv = 0; lv < 3; lv++) {
    const sy = 0.47 + lv * 0.98;
    parent.add(box(1.28, 0.09, length, plankMat, x, sy, z));
    parent.add(box(0.03, 0.07, length, mat(C.cream), x - 0.64, sy - 0.06, z, false));
    parent.add(box(0.03, 0.07, length, mat(C.cream), x + 0.64, sy - 0.06, z, false));
  }
}

function stockSnackAisles(parent, cerealMats) {
  const batch = new Batch(parent);
  const frame = mat(C.ink), plank = mat(woodTexture('#c69a62'));
  const tagCache = new Map();
  const tagMat = (price) => {
    if (!tagCache.has(price)) tagCache.set(price, new THREE.MeshBasicMaterial({
      toneMapped: false, map: labelTexture(price, '#f4cd68', '#253b3a', 512, 144), side: THREE.DoubleSide,
    }));
    return tagCache.get(price);
  };
  const prices = ['$2.49', '$3.29', '$3.99', '$4.49', '$2.99'];

  for (const sx of [-5.6, -7.9, 5.6, 7.9]) {
    gondola(parent, sx, -1.2, 13.5, frame, plank);
    for (let lv = 0; lv < 3; lv++) {
      const sy = 0.47 + lv * 0.98;
      for (let b = 0; b < 12; b++) {
        const z0 = -7.05 + b * 1.06;
        // Four-block colour runs, same brand vertically; sku shape varies by level.
        const brand = Math.floor(b / 2) % 6;
        const sku = SKUS[(brand * 2 + lv + (sx > 0 ? 3 : 0)) % SKUS.length];
        const geo = skuGeo(sku), material = skuMat(sku);
        const height = sku.h;
        for (const side of [-1, 1]) {
          for (let f = 0; f < 3; f++) {
            const pz = z0 + (f - 1) * 0.28;
            // front facing + one back row raised on the riser, all flush and aligned
            batch.add(sku.key, geo, material, sx + side * 0.24, sy + 0.045 + height / 2, pz);
            batch.add(sku.key, geo, material, sx + side * 0.46, sy + 0.105 + height / 2, pz);
          }
          // uniform two-high case stack on the bottom shelf at every second block
          if (lv === 0 && b % 2 === 0) {
            const stackSkus = SKUS.slice(6, 10);
            const st = stackSkus[b % 4];
            const sg = skuGeo(st), sm = skuMat(st);
            for (let k = 0; k < 2; k++) {
              batch.add(st.key, sg, sm, sx + side * 0.24, sy + 0.045 + st.h * (k + 0.5), z0 + 0.48);
            }
          }
        }
        // one aligned shelf-edge price talker per block
        if (b % 2 === 0) {
          const tag = new THREE.Mesh(new THREE.PlaneGeometry(0.58, 0.16), tagMat(prices[(b + lv) % prices.length]));
          tag.position.set(sx + 0.68, sy + 0.06, z0);
          tag.rotation.y = Math.PI / 2;
          parent.add(tag);
          const tag2 = new THREE.Mesh(new THREE.PlaneGeometry(0.58, 0.16), tagMat(prices[(b + lv + 2) % prices.length]));
          tag2.position.set(sx - 0.68, sy + 0.06, z0);
          tag2.rotation.y = -Math.PI / 2;
          parent.add(tag2);
        }
      }
    }
    // Endcap: uniform stacked case block, two columns, three levels high.
    const endSku = SKUS[(sx > 0 ? 6 : 0)];
    for (let col = 0; col < 2; col++) for (let k = 0; k < 3; k++) {
      batch.add(endSku.key, skuGeo(endSku), skuMat(endSku),
        sx - 0.30 + col * 0.60, 0.47 + k * (endSku.h + 0.02) + endSku.h / 2, 5.7);
    }
    parent.add(sign('SALE · $2.99', 1.3, 0.42, C.salmon, '#f7e8c8', sx, 3.35, 5.85, 0, 54));
  }
  batch.flush();
  parent.add(sign('AISLE 1 · SNACKS & CEREAL', 3.2, 0.56, C.ink, C.yellow, -6.7, 4.25, -1.2, Math.PI / 2, 58));
  parent.add(sign('AISLE 2 · PANTRY & JARS', 3.2, 0.56, C.ink, C.yellow, 6.7, 4.25, -1.2, Math.PI / 2, 58));
}

/* ------------------------------------------------------------------ cold wall */

function addRefrigeratedWall(parent) {
  const batch = new Batch(parent);
  const z = -9.55;
  const steel = mat(0x6d7c7e, { metalness: 0.45, roughness: 0.45 });
  const dark = mat(0x253b3a);
  const glass = new THREE.MeshStandardMaterial({ color: 0xbcdce0, transparent: true, opacity: 0.18, roughness: 0.12, metalness: 0.1, depthWrite: false });
  const led = new THREE.MeshStandardMaterial({ color: 0xd8ecec, emissive: 0x9fd4d4, emissiveIntensity: 0.45 });

  const bays = [
    { x: -5.7, title: 'FRESH PRODUCE', kind: 'produce' },
    { x: 0, title: 'CHEESE WHEEL', kind: 'cheese' },
    { x: 5.7, title: 'MILK & YOGURT', kind: 'dairy' },
  ];
  for (const bay of bays) {
    // Case frame (open front) + three inner shelves
    parent.add(box(5.3, 0.08, 1.25, steel, bay.x, 0.04, z));
    parent.add(box(5.3, 0.10, 1.25, steel, bay.x, 2.52, z));
    for (const side of [-1, 1]) parent.add(box(0.08, 2.55, 1.25, steel, bay.x + side * 2.62, 1.28, z));
    parent.add(box(5.05, 2.28, 0.05, mat(0xd7e4e0), bay.x, 1.28, z - 0.56, false));
    for (let lv = 0; lv < 3; lv++) {
      const sy = 0.45 + lv * 0.68;
      parent.add(box(4.95, 0.05, 1.0, mat(C.steel, { metalness: 0.4 }), bay.x, sy, z + 0.06));
    }
    parent.add(box(5.05, 0.06, 0.10, led, bay.x, 2.45, z + 0.55, false));
    // Glass doors with mullions and handles
    for (let d = 0; d < 2; d++) {
      const dx = bay.x + (d ? 1.26 : -1.26);
      const pane = new THREE.Mesh(new THREE.PlaneGeometry(2.44, 2.1), glass);
      pane.position.set(dx, 1.32, z + 0.64);
      parent.add(pane);
      parent.add(box(0.05, 2.2, 0.05, dark, dx + 1.24, 1.32, z + 0.65));
      parent.add(box(0.04, 0.42, 0.05, steel, dx + (d ? -1.05 : 1.05), 1.32, z + 0.68));
    }
    parent.add(sign(bay.title, 4.2, 0.42, C.ink, C.yellow, bay.x, 2.82, z + 0.6, 0, 56));

    // Uniform stock inside the case
    for (let lv = 0; lv < 3; lv++) {
      const sy = 0.45 + lv * 0.68;
      for (let c = 0; c < 8; c++) {
        const cx = bay.x - 2.15 + c * 0.61;
        for (let row = 0; row < 2; row++) {
          const cz = z - 0.22 + row * 0.44;
          if (bay.kind === 'produce') {
            const color = [0x6ba654, 0x8dbb62, 0xd97a4c, 0xc0392b][(c + lv) % 4];
            const g = new THREE.BoxGeometry(0.28, 0.20, 0.30);
            const m = mat(color, { roughness: 0.85 });
            batch.add('veg' + color, g, m, cx, sy + 0.12, cz);
            if (lv === 2) batch.add('veg' + color, g, m, cx, sy + 0.32, cz);
          } else if (bay.kind === 'cheese') {
            const color = [0xf2b53b, 0xe8a132, 0xf4cd68][(c + lv) % 3];
            const g = new THREE.BoxGeometry(0.36, 0.20, 0.26);
            const m = mat(color, { roughness: 0.6 });
            batch.add('cheese' + color, g, m, cx, sy + 0.11, cz);
            if (lv < 2) batch.add('cheese' + color, g, m, cx, sy + 0.31, cz);
          } else {
            const g = new THREE.CylinderGeometry(0.13, 0.15, 0.42, 12);
            const m = mat(lv === 2 ? 0xe0b46a : 0xe6dcc4, { roughness: 0.5 });
            batch.add('milk' + lv, g, m, cx, sy + 0.22, cz);
          }
        }
      }
    }
  }
  batch.flush();
}

/* ------------------------------------------------------------------ bakery wall */

function addBakeryWall(parent) {
  const batch = new Batch(parent);
  const x = -9.32;
  const wood = mat(woodTexture('#b88953'));
  // wall rack along the left wall
  for (let lv = 0; lv < 4; lv++) {
    const sy = 0.72 + lv * 0.62;
    parent.add(box(0.55, 0.08, 9.2, wood, x + 0.25, sy, -1.4));
    for (let k = 0; k < 11; k++) {
      const pz = -5.6 + k * 0.82;
      if (lv % 2 === 0) {
        // uniform bread loaves
        batch.add('loaf', new THREE.BoxGeometry(0.30, 0.18, 0.44), mat(0xd7a05a), x + 0.25, sy + 0.13, pz);
        batch.add('crust', new THREE.BoxGeometry(0.31, 0.04, 0.45), mat(0xb47a3c), x + 0.25, sy + 0.23, pz);
      } else {
        // uniform baguettes standing in a neat row
        batch.add('baguette', new THREE.CylinderGeometry(0.055, 0.055, 0.44, 10), mat(0xdca65c), x + 0.25, sy + 0.26, pz);
      }
    }
  }
  batch.flush();
  parent.add(sign('BAKERY · BAKED THIS MORNING', 4.0, 0.56, C.ink, C.yellow, x + 0.06, 3.55, -1.4, Math.PI / 2, 52));
}

export function addGroceryDepartments(parent, cerealMats) {
  stockSnackAisles(parent, cerealMats);
  addRefrigeratedWall(parent);
  addBakeryWall(parent);
}
