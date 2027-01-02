import * as THREE from 'three';
import { tileTexture, chalkSign, cerealTexture, labelTexture, woodTexture, awningTexture, woodPanelTexture } from './textures.js';
import { buildEnvironment } from './environments.js';
import { decorateShop } from './props.js';
import { tableMatTexture } from './signage.js';
import { createBoardLoop } from './boardLoop.js';
import { createShopBanner } from './shopBanner.js';
import { addCeilingKit, INDOOR_TIERS } from './ceilingKit.js';
import { createAisleShoppers } from './aisleShoppers.js';
import { addStoreDetails } from './storeDetails.js';
import { floorMaterial } from './floorTexture.js';
import { addGroceryDepartments } from './groceryDepartments.js';
import { addTableDetails } from './tableDetails.js';

const C = {
  ink: 0x253b3a, cream: 0xf3e7d0, kraft: 0xd9a86c, yellow: 0xf4cd68,
  salmon: 0xd97a6c, teal: 0x2f7d79, cheddar: 0xf2b53b, blue: 0x3d9ecb,
  green: 0x7fb069, steel: 0x9aa7a8, concrete: 0xb8b5ad, brick: 0xd98c72,
};

const TIER_NAMES = [
  'Tier 1 · Wedge & Whim Market',
  'Tier 2 · The Backroom',
  'Tier 3 · Market Street',
  'Tier 4 · The Balanced Life',
  'Shop 5 · Scoop & Smile Ice Cream',
  'Shop 6 · Moon & Mantle Crystals',
  'Shop 7 · Sweet Peach Cake Shop',
  'Cart 8 · The Wheel & Wrap Taco Truck',
  'Cart 9 · Fresh Squeeze Juice Van',
  'Shop 10 · The Reading Nook',
];
const TIER_SKY = [0x1d2c2c, 0x232b2f, 0x86b7cf, 0x3a2448, 0xf6dbe4, 0x241a33, 0xf3dfe6, 0xc9d7dd, 0xd6ead9, 0x3a2c20];

function mat(color, opts = {}) {
  return new THREE.MeshStandardMaterial({ color, roughness: opts.roughness ?? 0.85, metalness: opts.metalness ?? 0.04, ...opts });
}
function box(w, h, d, material, x = 0, y = 0, z = 0, cast = true) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), material);
  m.position.set(x, y, z); m.castShadow = cast; m.receiveShadow = true;
  return m;
}
function cyl(rt, rb, h, material, x = 0, y = 0, z = 0, seg = 14) {
  const m = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg), material);
  m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true;
  return m;
}
function signPlane(text, w, h, bg, fg, x, y, z, rot = 0) {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h),
    new THREE.MeshBasicMaterial({ toneMapped: false, map: chalkSign(text, bg, fg), side: THREE.DoubleSide }));
  m.position.set(x, y, z); m.rotation.y = rot;
  return m;
}

const CEREALS = [
  ['CRUNCH WEDGES', 'AGED & CRISPY', '#e8a52c', '#253b3a', 'wedges'],
  ['OAT WHIMS', 'BREAKFAST DELIGHT', '#3d9ecb', '#f4cd68', 'stars'],
  ['CHEDDAR POP', 'SHARP & PUFFY', '#d97a6c', '#253b3a', 'wedges'],
  ["HOLEY O'S", 'GOLDEN RINGS', '#f4cd68', '#2f7d79', 'o'],
  ['BRIE BITS', 'SOFT & SAVORY', '#8d4db3', '#f4cd68', 'stars'],
  ['SUNNY CRISP', 'MORNING CHEER', '#7fb069', '#253b3a', 'stars'],
];

function cerealMaterials() {
  return CEREALS.map(([b, s, bg, ac, mo]) => new THREE.MeshStandardMaterial({
    map: cerealTexture(b, s, bg, ac, mo), roughness: 0.55,
  }));
}

function makeShelf(x, z, levels, length, frameMat, plankMat) {
  const g = new THREE.Group();
  g.position.set(x, 0, z);
  for (const pz of [-length / 2 + 0.2, 0, length / 2 - 0.2]) {
    g.add(box(0.10, levels * 0.98 + 0.3, 0.10, frameMat, -0.55, (levels * 0.98 + 0.3) / 2, pz));
    g.add(box(0.10, levels * 0.98 + 0.3, 0.10, frameMat, 0.55, (levels * 0.98 + 0.3) / 2, pz));
  }
  for (let lv = 0; lv < levels; lv++) {
    const sy = 0.42 + lv * 0.98;
    g.add(box(1.24, 0.09, length, plankMat, 0, sy, 0));
    // shelf price strip
    g.add(box(0.03, 0.07, length, mat(C.cream), x < 0 ? 0.62 : -0.62, sy - 0.06, 0, false));
  }
  return g;
}

function syForEndcap(k, h) { return 0.47 + Math.floor(k / 2) * 0.9 + h / 2; }

function stockCerealShelves(parent, cerealMats) {
  const plank = mat(woodTexture('#c69a62'));
  const frame = mat(C.ink);
  // Merchandising: brand blocks of four, size ladder small→family in the
  // direction of traffic, two facings per SKU, extra depth on bottom shelves.
  const sizes = [
    { w: 0.23, h: 0.58 }, { w: 0.28, h: 0.70 },
    { w: 0.33, h: 0.82 }, { w: 0.39, h: 0.96 },
  ];
  const blockOrder = [0, 3, 1, 4, 2, 5]; // alternating warm/cool color breaks
  for (const sx of [-5.6, -7.9]) {
    const shelf = makeShelf(sx, -1.2, 3, 13.5, frame, plank);
    parent.add(shelf);
    for (let lv = 0; lv < 3; lv++) {
      const sy = 0.47 + lv * 0.98;
      for (let zi = 0; zi < 16; zi++) {
        const z = -7.2 + zi * 0.92;
        const brand = blockOrder[Math.floor(zi / 4) % blockOrder.length];
        const sizeIndex = lv === 0 ? 3 - (zi % 2) : zi % 4; // heavy/family low, light high
        const sz = sizes[sizeIndex];
        for (const side of [-1, 1]) {
          for (let facing = 0; facing < 2; facing++) {
            const b = box(sz.w, sz.h, 0.16, cerealMats[brand],
              sx + side * 0.28, sy + sz.h / 2, z + (facing - 0.5) * 0.22);
            b.rotation.y = (facing ? -0.04 : 0.04) * side;
            parent.add(b);
          }
          // second row behind the facings = visible stock depth
          if (lv === 0 && zi % 3 === 0) {
            parent.add(box(sz.w * 0.9, sz.h * 0.9, 0.14, cerealMats[brand],
              sx + side * 0.28, sy + sz.h / 2 + 0.02, z - 0.26));
          }
        }
        // shelf talker with a handwritten price every block
        if (zi % 4 === 2) {
          for (const side of [-1, 1]) {
            const tag = new THREE.Mesh(new THREE.PlaneGeometry(0.64, 0.18),
              new THREE.MeshBasicMaterial({ toneMapped: false, map: labelTexture(['$3.49', '$4.29', '$2.99', '$5.99'][brand % 4], '#f4cd68', '#253b3a'), side: THREE.DoubleSide }));
            tag.position.set(sx + side * 0.64, sy + 0.06, z);
            tag.rotation.y = side * Math.PI / 2;
            parent.add(tag);
          }
        }
      }
    }
    // endcap: stacked promotional block with a SALE sign
    const ez = 5.7;
    for (let k = 0; k < 6; k++) {
      const brand = blockOrder[(k % 3) + 1];
      const sz = sizes[k < 2 ? 3 : 1];
      parent.add(box(sz.w, sz.h, 0.3, cerealMats[brand],
        sx - 0.34 + (k % 2) * 0.6, syForEndcap(k, sz.h), ez));
    }
    parent.add(signPlane('SALE!', 1.2, 0.4, C.salmon, '#f7e8c8', sx, 3.4, ez + 0.2, 0));
  }
  // Overhead aisle signs
  parent.add(signPlane('AISLE 1 · BREAKFAST & CEREAL', 3.2, 0.56, C.ink, C.yellow, -6.7, 4.25, -1.2, Math.PI / 2));
}

function stockPantryShelves(parent) {
  const plank = mat(woodTexture('#c69a62'));
  const frame = mat(C.ink);
  const canMats = ['#d97a6c', '#3d9ecb', '#7fb069', '#f4cd68'].map((c, i) =>
    new THREE.MeshStandardMaterial({ map: labelTexture(['TOMATO', 'BEANS', 'PEAS', 'CORN'][i], 'WEDGE & WHIM', '#f6f0e0', c), roughness: 0.45 }));
  const jarMats = ['#e8a52c', '#8d4db3', '#d97a6c'].map((c, i) =>
    new THREE.MeshStandardMaterial({ map: labelTexture(['JAM', 'PICKLES', 'HONEY'][i], 'SMALL BATCH', '#f6f0e0', c), roughness: 0.35 }));
  const breadMat = mat(0xd7a05a);
  const milkMat = new THREE.MeshStandardMaterial({ map: labelTexture('MILK', 'FRESH', '#e6dcc4', '#3d9ecb') });

  for (const sx of [5.6, 7.9]) {
    parent.add(makeShelf(sx, -1.2, 3, 13.5, frame, plank));
    // Planogram: bulky jugs & oils on the bottom, cans/jars at hand level,
    // light bread and snacks up top. Three facings per block, with back stock.
    const plan = [
      [2, 4, 2, 4, 2, 4], // bottom: milk and oil alternate in long blocks
      [0, 0, 0, 1, 1, 1], // hand level: cans then jars, color-blocked
      [3, 3, 3, 3, 3, 3], // top: light bread
    ];
    for (let lv = 0; lv < 3; lv++) {
      const sy = 0.47 + lv * 0.98;
      for (let zi = 0; zi < 18; zi++) {
        const z = -7.2 + zi * 0.86;
        const kind = plan[lv][Math.floor(zi / 3) % 6];
        for (const side of [-1, 1]) {
          const px = sx + side * 0.28;
          for (let f = 0; f < 3; f++) {
            const pz = z + (f - 1) * 0.19;
            if (kind === 0) {
              parent.add(cyl(0.14, 0.14, 0.44, canMats[Math.floor(zi / 3) % 4], px, sy + 0.22, pz));
            } else if (kind === 1) {
              parent.add(cyl(0.13, 0.13, 0.30, jarMats[Math.floor(zi / 3) % 3], px, sy + 0.15, pz));
              parent.add(cyl(0.14, 0.14, 0.05, mat(C.ink), px, sy + 0.32, pz));
            } else if (kind === 2) {
              parent.add(box(0.22, 0.52, 0.22, milkMat, px, sy + 0.26, pz));
              const roof = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.14, 4), milkMat);
              roof.position.set(px, sy + 0.59, pz); roof.rotation.y = Math.PI / 4; parent.add(roof);
            } else if (kind === 3) {
              parent.add(box(0.30, 0.24, 0.42, breadMat, px, sy + 0.12, pz));
              parent.add(box(0.32, 0.05, 0.44, mat(0x7fb069), px, sy + 0.25, pz));
            } else {
              parent.add(cyl(0.08, 0.10, 0.56, mat(0x3b6b4a, { roughness: 0.25, metalness: 0.1 }), px, sy + 0.28, pz));
              parent.add(cyl(0.04, 0.04, 0.14, mat(C.ink), px, sy + 0.62, pz));
            }
          }
          if (zi % 6 === 0) {
            const tag = new THREE.Mesh(new THREE.PlaneGeometry(0.7, 0.2),
              new THREE.MeshBasicMaterial({ toneMapped: false, map: labelTexture(['$2.49', '$3.99', '$1.99', '$4.49'][zi % 4], '#f4cd68', '#253b3a'), side: THREE.DoubleSide }));
            tag.position.set(sx + side * 0.64, sy + 0.05, z);
            tag.rotation.y = side * Math.PI / 2;
            parent.add(tag);
          }
        }
      }
    }
  }
  parent.add(signPlane('AISLE 2 · PANTRY & PRESERVES', 3.2, 0.56, C.ink, C.yellow, 6.7, 4.25, -1.2, -Math.PI / 2));
}

function buildGroceryTier(parent, cerealMats) {
  const floorMat = floorMaterial(0xf2e0c8, 0.78);
  parent.add(box(20, 0.2, 22, floorMat, 0, -0.1, 0, false));
  // Cedar plank wallpaper — the warm wood-panel look of a neighborhood market.
  const wall = new THREE.MeshStandardMaterial({ map: woodPanelTexture('#c99a68'), roughness: 0.92 });
  parent.add(box(20, 6.2, 0.3, wall, 0, 3.1, -10.8, false));
  parent.add(box(0.3, 6.2, 22, wall, -9.9, 3.1, 0, false));
  parent.add(box(0.3, 6.2, 22, wall, 9.9, 3.1, 0, false));
  parent.add(box(20, 0.28, 0.34, mat(C.teal), 0, 2.3, -10.6));
  parent.add(signPlane('WEDGE & WHIM · FRESH DAILY', 7.4, 1.25, C.ink, C.cream, 0, 5.35, -10.58));
  parent.add(signPlane('SAMPLE THE CHEESE', 2.5, 0.52, C.yellow, C.ink, -4.5, 3.6, -10.57));
  parent.add(signPlane('NO BAD DECISIONS', 2.5, 0.52, C.salmon, '#f7e8c8', 4.5, 3.6, -10.57));

  addGroceryDepartments(parent, cerealMats);

  // Produce bins (front left/right near back)
  const produce = [
    { x: -3.3, color: 0xd94f3d, r: 0.16 }, { x: -2.0, color: 0xf2a23a, r: 0.17 },
    { x: 2.0, color: 0x7fb069, r: 0.20 }, { x: 3.3, color: 0xc0392b, r: 0.15 },
  ];
  for (const p of produce) {
    parent.add(box(1.2, 0.35, 1.5, mat(woodTexture('#b88953')), p.x, 0.55, -8.3));
    parent.add(box(1.1, 0.08, 1.4, mat(C.green), p.x, 0.74, -8.3));
    for (let i = 0; i < 12; i++) {
      const s = new THREE.Mesh(new THREE.SphereGeometry(p.r, 12, 10), mat(p.color, { roughness: 0.55 }));
      s.position.set(p.x - 0.4 + (i % 4) * 0.26, 0.84 + Math.floor(i / 4) * 0.16, -8.8 + Math.floor(i / 4) * 0.45);
      s.castShadow = true; parent.add(s);
    }
  }

  // Deli counter (back center)
  parent.add(box(3.2, 1.0, 1.1, mat(C.teal), 0, 0.5, -6.4));
  parent.add(box(3.4, 0.12, 1.25, mat(C.cream), 0, 1.06, -6.4));
  parent.add(box(3.2, 0.55, 0.06, new THREE.MeshStandardMaterial({ color: 0xdff2f0, transparent: true, opacity: 0.32, roughness: 0.1 }), 0, 1.38, -6.05, false));
  parent.add(box(0.06, 0.55, 1.1, new THREE.MeshStandardMaterial({ color: 0xdff2f0, transparent: true, opacity: 0.32 }), -1.6, 1.38, -6.4, false));
  parent.add(box(0.06, 0.55, 1.1, new THREE.MeshStandardMaterial({ color: 0xdff2f0, transparent: true, opacity: 0.32 }), 1.6, 1.38, -6.4, false));
  // Cheese wheels on deli display
  for (let i = 0; i < 3; i++) {
    const w = cyl(0.32, 0.32, 0.22, mat(C.cheddar, { roughness: 0.55 }), -0.9 + i * 0.9, 1.22, -6.4);
    parent.add(w);
  }
  parent.add(signPlane('DELI · AGED WEDGES', 2.8, 0.5, C.ink, C.yellow, 0, 3.5, -10.56));

  // Checkout lane (back right)
  parent.add(box(2.6, 0.88, 0.9, mat(C.kraft), 6.2, 0.44, -9.0));
  parent.add(box(2.6, 0.10, 0.85, mat(0x4a5555, { roughness: 0.5 }), 6.2, 0.92, -9.0)); // conveyor
  parent.add(box(0.9, 0.55, 0.6, mat(0xc9a349, { metalness: 0.6, roughness: 0.3 }), 7.1, 1.25, -9.0)); // register
  parent.add(box(0.6, 0.22, 0.04, mat(0x19372e, { emissive: 0x2f7d79, emissiveIntensity: 0.5 }), 7.1, 1.42, -8.68));
  parent.add(signPlane('CHECKOUT · NO CHEATING', 2.5, 0.48, C.salmon, '#f7e8c8', 6.2, 3.5, -10.56));

  // Shopping carts
  for (const [cx, cz, rot] of [[4.2, 3.4, -0.4], [-4.5, 5.0, 0.3]]) {
    const cart = new THREE.Group();
    const metal = mat(0xbfc7c8, { metalness: 0.45, roughness: 0.4 });
    cart.add(box(1.0, 0.08, 0.7, metal, 0, 0.45, 0));
    cart.add(box(1.0, 0.58, 0.06, metal, 0, 0.76, -0.33));
    cart.add(box(0.06, 0.58, 0.7, metal, -0.48, 0.76, 0));
    cart.add(box(0.06, 0.58, 0.7, metal, 0.48, 0.76, 0));
    for (const wx of [-0.38, 0.38]) for (const wz of [-0.26, 0.26]) {
      const w = cyl(0.11, 0.11, 0.07, mat(C.ink), wx, 0.12, wz);
      w.rotation.z = Math.PI / 2; cart.add(w);
    }
    cart.position.set(cx, 0, cz); cart.rotation.y = rot; parent.add(cart);
  }

  // Ceiling track lights
  for (const lz of [-6.5, -1.5, 3.5]) {
    parent.add(box(0.7, 0.14, 0.7, mat(C.yellow, { emissive: C.yellow, emissiveIntensity: 0.6 }), 0, 5.5, lz, false));
  }
}

function buildBackroomTier(parent) {
  const floorMat = new THREE.MeshStandardMaterial({ map: tileTexture('#a9ada8', '#969b96', '#7d827d'), roughness: 0.95 });
  parent.add(box(20, 0.2, 22, floorMat, 0, -0.1, 0, false));
  const wall = mat(C.concrete, { roughness: 0.98 });
  parent.add(box(20, 6.2, 0.3, wall, 0, 3.1, -10.8, false));
  parent.add(box(0.3, 6.2, 22, wall, -9.9, 3.1, 0, false));
  parent.add(box(0.3, 6.2, 22, wall, 9.9, 3.1, 0, false));
  parent.add(signPlane('THE BACKROOM · MIDNIGHT RESTOCK', 7.4, 1.25, C.ink, C.salmon, 0, 5.35, -10.58));
  parent.add(signPlane('EMPLOYEES ONLY', 2.4, 0.55, C.yellow, C.ink, -4.6, 3.6, -10.57));
  parent.add(signPlane('SCAN EVERYTHING', 2.4, 0.55, C.salmon, '#f7e8c8', 4.6, 3.6, -10.57));

  // Industrial metal racks with cardboard boxes & pallets
  const metal = mat(0x69767a, { metalness: 0.4, roughness: 0.55 });
  const cardboard = mat(0xc89b6a, { roughness: 0.95 });
  const cardboard2 = mat(0xb88756, { roughness: 0.95 });
  for (const sx of [-6.2, -8.2, 6.2, 8.2]) {
    parent.add(makeShelf(sx, -1.0, 4, 14, metal, metal));
    for (let lv = 0; lv < 4; lv++) {
      const sy = 0.47 + lv * 0.98;
      for (let zi = 0; zi < 8; zi++) {
        const z = -6.8 + zi * 1.7;
        for (const side of [-1, 1]) {
          const w = 0.4 + ((zi + lv) % 3) * 0.1;
          const h = 0.45 + ((zi * 2 + lv) % 3) * 0.14;
          parent.add(box(w, h, 0.7, (zi + lv) % 2 ? cardboard : cardboard2, sx + side * 0.28, sy + h / 2, z));
        }
      }
    }
  }
  // Conveyor belt across the back
  parent.add(box(9.5, 0.85, 1.2, metal, 0, 0.42, -8.4));
  parent.add(box(9.4, 0.10, 1.0, mat(0x30383a, { roughness: 0.6 }), 0, 0.90, -8.4));
  for (let i = 0; i < 5; i++) {
    parent.add(box(0.55, 0.45, 0.55, cardboard, -3.6 + i * 1.8, 1.18, -8.4));
  }
  // Loading bay door
  parent.add(box(3.6, 4.0, 0.15, mat(0x6e7c80, { metalness: 0.3 }), 0, 2.0, -10.62));
  for (let i = 0; i < 8; i++) parent.add(box(3.6, 0.06, 0.18, metal, 0, 0.3 + i * 0.5, -10.52));
  // Fluorescent tubes
  for (const lz of [-6, -1, 4]) {
    parent.add(box(4.2, 0.12, 0.28, mat(0xe8f6ff, { emissive: 0xd8f0ff, emissiveIntensity: 0.9 }), 0, 5.6, lz, false));
  }
}

function buildTownTier(parent) {
  // Open-air cobblestone street
  const floorMat = new THREE.MeshStandardMaterial({ map: tileTexture('#cfc3ad', '#bfb29c', '#9c917e'), roughness: 0.95 });
  parent.add(box(20, 0.2, 22, floorMat, 0, -0.1, 0, false));
  // Pastel storefronts forming the back & sides
  const facades = [
    { x: -6.5, w: 6, color: 0xe6b7a8, label: 'THE CHEESE SHOP' },
    { x: 0, w: 6, color: 0xf3d7a0, label: 'WEDGE & WHIM' },
    { x: 6.5, w: 6, color: 0xa9c9c2, label: 'CORNER CAFÉ' },
  ];
  for (const f of facades) {
    parent.add(box(f.w, 5.6, 0.4, mat(f.color), f.x, 2.8, -10.4));
    parent.add(box(f.w + 0.3, 0.3, 0.9, mat(C.ink), f.x, 5.7, -10.2));
    // striped awning
    const awn = new THREE.Mesh(new THREE.BoxGeometry(f.w + 0.4, 0.08, 1.6),
      new THREE.MeshStandardMaterial({ map: awningTexture(f.color === 0xa9c9c2 ? '#3d9ecb' : '#d97a6c', '#f3e7d0'), roughness: 0.85 }));
    awn.position.set(f.x, 3.6, -9.5); awn.rotation.x = 0.22; awn.castShadow = true; parent.add(awn);
    parent.add(signPlane(f.label, f.w - 0.6, 0.65, C.ink, C.yellow, f.x, 4.6, -10.18));
    // shop windows
    parent.add(box(f.w - 1.4, 1.8, 0.06, mat(0x9ecfd4, { transparent: true, opacity: 0.5 }), f.x, 1.7, -10.15));
    parent.add(box(f.w - 1.2, 0.12, 0.16, mat(C.ink), f.x, 0.85, -10.12));
  }
  parent.add(signPlane('MARKET STREET · RUSH HOUR', 7.4, 1.25, C.ink, C.yellow, 0, 6.0, -10.15));

  // Lampposts
  for (const lx of [-8.2, 8.2]) {
    parent.add(cyl(0.09, 0.11, 4.4, mat(C.ink, { metalness: 0.4 }), lx, 2.2, -4.5));
    const globe = new THREE.Mesh(new THREE.SphereGeometry(0.28, 14, 12), mat(C.yellow, { emissive: C.yellow, emissiveIntensity: 0.8 }));
    globe.position.set(lx, 4.5, -4.5); parent.add(globe);
  }
  // Flower cart & café tables
  const cart = new THREE.Group();
  cart.add(box(1.5, 0.55, 0.9, mat(woodTexture('#c69a62')), 0, 0.45, 0));
  for (let i = 0; i < 12; i++) {
    const f = new THREE.Mesh(new THREE.SphereGeometry(0.13, 10, 8), mat([0xd97a6c, 0xf4cd68, 0x8d4db3, 0x7fb069][i % 4]));
    f.position.set(-0.55 + (i % 4) * 0.36, 0.85, -0.25 + Math.floor(i / 4) * 0.25); cart.add(f);
  }
  cart.position.set(-7.2, 0, 2.5); parent.add(cart);
  for (const [tx, tz] of [[6.8, 2.2], [-6.8, -3.2]]) {
    parent.add(cyl(0.06, 0.06, 0.9, mat(C.ink), tx, 0.45, tz));
    parent.add(cyl(0.55, 0.55, 0.08, mat(C.cream), tx, 0.92, tz, 20));
    const umbrella = new THREE.Mesh(new THREE.ConeGeometry(0.95, 0.42, 12), new THREE.MeshStandardMaterial({ map: awningTexture('#d97a6c', '#f3e7d0') }));
    umbrella.position.set(tx, 2.05, tz); parent.add(umbrella);
  }
  // Bunting flags strung across the street
  for (let i = 0; i < 14; i++) {
    const flag = box(0.24, 0.30, 0.02, mat([C.yellow, C.salmon, C.blue, C.green][i % 4]), -6.5 + i * 1.0, 4.3 - Math.sin(i / 13 * Math.PI) * 0.4, -7.0, false);
    flag.rotation.z = (i % 2 ? 0.15 : -0.15); parent.add(flag);
  }
}

function buildLifeTier(parent) {
  const floorMat = new THREE.MeshStandardMaterial({ map: tileTexture('#efe5f2', '#dcd0e4', '#b8a6c4'), roughness: 0.45, metalness: 0.08 });
  parent.add(box(20, 0.2, 22, floorMat, 0, -0.1, 0, false));
  const wall = mat(0xe8dcef, { roughness: 0.7 });
  parent.add(box(20, 7.0, 0.3, wall, 0, 3.5, -10.8, false));
  parent.add(box(0.3, 7.0, 22, wall, -9.9, 3.5, 0, false));
  parent.add(box(0.3, 7.0, 22, wall, 9.9, 3.5, 0, false));
  parent.add(signPlane('THE BALANCED LIFE · JACKPOT', 7.8, 1.35, '#4b2768', C.yellow, 0, 5.8, -10.58));

  // Fluted gilded columns
  for (const cx of [-7.4, -4.2, 4.2, 7.4]) {
    parent.add(cyl(0.34, 0.38, 5.6, mat(0xf3e7d0, { roughness: 0.4 }), cx, 2.8, -9.6, 16));
    parent.add(box(0.95, 0.24, 0.95, mat(C.yellow, { metalness: 0.5, roughness: 0.3 }), cx, 5.65, -9.6));
    parent.add(box(0.95, 0.24, 0.95, mat(C.yellow, { metalness: 0.5, roughness: 0.3 }), cx, 0.12, -9.6));
  }
  // Giant golden balance scale at back
  const gold = mat(C.yellow, { metalness: 0.7, roughness: 0.25 });
  parent.add(cyl(0.14, 0.22, 3.2, gold, 0, 1.6, -8.6));
  parent.add(box(3.4, 0.12, 0.12, gold, 0, 3.2, -8.6));
  for (const sx of [-1.5, 1.5]) {
    parent.add(cyl(0.02, 0.02, 1.0, gold, sx, 2.65, -8.6));
    const pan = cyl(0.55, 0.45, 0.08, gold, sx, 2.1, -8.6, 20); parent.add(pan);
  }
  // Floating giant cards (trophies of life)
  const cardColors = [C.yellow, C.salmon, C.blue, C.purple || 0x8d4db3];
  for (let i = 0; i < 8; i++) {
    const a = i / 8 * Math.PI * 2;
    const c = box(0.7, 1.05, 0.04, mat(cardColors[i % 4], { roughness: 0.4 }), Math.cos(a) * 6.2, 3.2 + Math.sin(i * 1.7) * 0.5, -5.0 + Math.sin(a) * 2.2);
    c.rotation.set(0.1, a, Math.sin(i) * 0.2); parent.add(c);
  }
  // Confetti motes
  for (let i = 0; i < 40; i++) {
    const m = box(0.06, 0.06, 0.02, mat([C.yellow, C.salmon, C.blue, 0x8d4db3][i % 4]),
      (Math.random() - 0.5) * 16, 1.5 + Math.random() * 4.5, -9 + Math.random() * 12, false);
    parent.add(m);
  }
}

// Tier-specific job station definitions (3 props each)
const JOB_STATIONS = [
  [
    { id: 'jar_0', station: 'stock', color: C.salmon, from: [-1.85, 1.22, -0.55], to: [-0.42, 1.56, -1.65], shape: 'jar' },
    { id: 'jar_1', station: 'stock', color: C.yellow, from: [-1.30, 1.22, -0.55], to: [0.0, 1.56, -1.65], shape: 'jar' },
    { id: 'jar_2', station: 'stock', color: C.green, from: [-0.75, 1.22, -0.55], to: [0.42, 1.56, -1.65], shape: 'jar' },
    { id: 'bag_0', station: 'bag', color: C.blue, from: [-2.70, 1.16, 0.75], to: [-2.03, 1.72, 0.55], shape: 'box' },
    { id: 'bag_1', station: 'bag', color: C.cheddar, from: [-2.25, 1.16, 0.75], to: [-1.85, 1.72, 0.55], shape: 'box' },
    { id: 'bag_2', station: 'bag', color: C.salmon, from: [-1.80, 1.16, 0.75], to: [-1.67, 1.72, 0.55], shape: 'box' },
    { id: 'sample_0', station: 'sample', color: C.cheddar, from: [1.55, 1.22, 0.35], to: [2.5, 1.22, 0.35], shape: 'cube' },
    { id: 'sample_1', station: 'sample', color: C.yellow, from: [1.90, 1.22, 0.35], to: [2.7, 1.22, 0.35], shape: 'cube' },
    { id: 'sample_2', station: 'sample', color: C.cheddar, from: [2.25, 1.22, 0.35], to: [2.9, 1.22, 0.35], shape: 'cube' },
  ],
  [
    { id: 'crate_0', station: 'sort', color: C.kraft, from: [-2.2, 1.22, -0.5], to: [-0.4, 1.55, -1.6], shape: 'crate' },
    { id: 'crate_1', station: 'sort', color: C.kraft, from: [-1.6, 1.22, -0.5], to: [0.0, 1.55, -1.6], shape: 'crate' },
    { id: 'crate_2', station: 'sort', color: C.kraft, from: [-1.0, 1.22, -0.5], to: [0.4, 1.55, -1.6], shape: 'crate' },
    { id: 'scan_0', station: 'scan', color: C.cream, from: [-2.6, 1.20, 0.7], to: [-1.9, 1.48, 0.55], shape: 'box' },
    { id: 'scan_1', station: 'scan', color: C.cream, from: [-2.1, 1.20, 0.7], to: [-1.85, 1.48, 0.55], shape: 'box' },
    { id: 'scan_2', station: 'scan', color: C.cream, from: [-1.6, 1.20, 0.7], to: [-1.8, 1.48, 0.55], shape: 'box' },
    { id: 'pkg_0', station: 'conveyor', color: C.blue, from: [1.5, 1.22, 0.35], to: [2.5, 1.22, 0.35], shape: 'crate' },
    { id: 'pkg_1', station: 'conveyor', color: C.yellow, from: [1.9, 1.22, 0.35], to: [2.7, 1.22, 0.35], shape: 'crate' },
    { id: 'pkg_2', station: 'conveyor', color: C.salmon, from: [2.3, 1.22, 0.35], to: [2.9, 1.22, 0.35], shape: 'crate' },
  ],
  [
    { id: 'bagA_0', station: 'deliver', color: C.kraft, from: [-2.2, 1.22, -0.5], to: [-0.4, 1.58, -1.6], shape: 'box' },
    { id: 'bagA_1', station: 'deliver', color: C.salmon, from: [-1.6, 1.22, -0.5], to: [0.0, 1.58, -1.6], shape: 'box' },
    { id: 'bagA_2', station: 'deliver', color: C.blue, from: [-1.0, 1.22, -0.5], to: [0.4, 1.58, -1.6], shape: 'box' },
    { id: 'coin_0', station: 'tips', color: C.yellow, from: [-2.6, 1.20, 0.7], to: [-1.85, 1.60, 0.55], shape: 'coin' },
    { id: 'coin_1', station: 'tips', color: C.yellow, from: [-2.1, 1.20, 0.7], to: [-1.85, 1.60, 0.55], shape: 'coin' },
    { id: 'coin_2', station: 'tips', color: C.yellow, from: [-1.6, 1.20, 0.7], to: [-1.85, 1.60, 0.55], shape: 'coin' },
    { id: 'flyer_0', station: 'flyers', color: C.cream, from: [1.5, 1.22, 0.35], to: [2.5, 1.35, 0.35], shape: 'cube' },
    { id: 'flyer_1', station: 'flyers', color: C.cream, from: [1.9, 1.22, 0.35], to: [2.7, 1.35, 0.35], shape: 'cube' },
    { id: 'flyer_2', station: 'flyers', color: C.cream, from: [2.3, 1.22, 0.35], to: [2.9, 1.35, 0.35], shape: 'cube' },
  ],
  [
    { id: 'token_0', station: 'weigh', color: C.yellow, from: [-2.2, 1.22, -0.5], to: [-0.4, 1.56, -1.6], shape: 'coin' },
    { id: 'token_1', station: 'weigh', color: C.salmon, from: [-1.6, 1.22, -0.5], to: [0.0, 1.56, -1.6], shape: 'coin' },
    { id: 'token_2', station: 'weigh', color: C.blue, from: [-1.0, 1.22, -0.5], to: [0.4, 1.56, -1.6], shape: 'coin' },
    { id: 'weight_0', station: 'balance', color: C.yellow, from: [-2.6, 1.20, 0.7], to: [-2.03, 1.70, 0.55], shape: 'cube' },
    { id: 'weight_1', station: 'balance', color: C.yellow, from: [-2.1, 1.20, 0.7], to: [-1.85, 1.70, 0.55], shape: 'cube' },
    { id: 'weight_2', station: 'balance', color: C.yellow, from: [-1.6, 1.20, 0.7], to: [-1.67, 1.70, 0.55], shape: 'cube' },
    { id: 'jack_0', station: 'jackpot', color: C.yellow, from: [1.5, 1.22, 0.35], to: [2.5, 1.45, 0.35], shape: 'coin' },
    { id: 'jack_1', station: 'jackpot', color: C.yellow, from: [1.9, 1.22, 0.35], to: [2.7, 1.45, 0.35], shape: 'coin' },
    { id: 'jack_2', station: 'jackpot', color: C.yellow, from: [2.3, 1.22, 0.35], to: [2.9, 1.45, 0.35], shape: 'coin' },
  ],
  [
    { id: 'scoop_0', station: 'scoop', color: 0xf6b0c4, from: [-2.2, 1.22, -0.5], to: [-0.4, 1.60, -1.6], shape: 'cube' },
    { id: 'scoop_1', station: 'scoop', color: 0xb6e0c9, from: [-1.6, 1.22, -0.5], to: [0.0, 1.60, -1.6], shape: 'cube' },
    { id: 'scoop_2', station: 'scoop', color: 0xf4cd68, from: [-1.0, 1.22, -0.5], to: [0.4, 1.60, -1.6], shape: 'cube' },
    { id: 'top_0', station: 'toppings', color: 0xf4a6bd, from: [-2.6, 1.20, 0.7], to: [-2.03, 1.55, 0.55], shape: 'jar' },
    { id: 'top_1', station: 'toppings', color: 0x9ad9c8, from: [-2.1, 1.20, 0.7], to: [-1.85, 1.55, 0.55], shape: 'jar' },
    { id: 'top_2', station: 'toppings', color: 0x8d4db3, from: [-1.6, 1.20, 0.7], to: [-1.67, 1.55, 0.55], shape: 'jar' },
    { id: 'wipe_0', station: 'counter', color: 0xf7f1df, from: [1.5, 1.22, 0.35], to: [2.5, 1.35, 0.35], shape: 'cube' },
    { id: 'wipe_1', station: 'counter', color: 0xf7f1df, from: [1.9, 1.22, 0.35], to: [2.7, 1.35, 0.35], shape: 'cube' },
    { id: 'wipe_2', station: 'counter', color: 0xf7f1df, from: [2.3, 1.22, 0.35], to: [2.9, 1.35, 0.35], shape: 'cube' },
  ],
  [
    { id: 'chakra_0', station: 'chakra', color: 0x9b6dc3, from: [-2.2, 1.22, -0.5], to: [-0.4, 1.58, -1.6], shape: 'cube' },
    { id: 'chakra_1', station: 'chakra', color: 0xe7a7c4, from: [-1.6, 1.22, -0.5], to: [0.0, 1.58, -1.6], shape: 'cube' },
    { id: 'chakra_2', station: 'chakra', color: 0xf4d38a, from: [-1.0, 1.22, -0.5], to: [0.4, 1.58, -1.6], shape: 'cube' },
    { id: 'candle_0', station: 'candles', color: 0xf6e7d0, from: [-2.6, 1.20, 0.7], to: [-2.03, 1.52, 0.55], shape: 'jar' },
    { id: 'candle_1', station: 'candles', color: 0xf6e7d0, from: [-2.1, 1.20, 0.7], to: [-1.85, 1.52, 0.55], shape: 'jar' },
    { id: 'candle_2', station: 'candles', color: 0xf6e7d0, from: [-1.6, 1.20, 0.7], to: [-1.67, 1.52, 0.55], shape: 'jar' },
    { id: 'tarot_0', station: 'tarot', color: 0xf3e7d0, from: [1.5, 1.22, 0.35], to: [2.5, 1.32, 0.35], shape: 'cube' },
    { id: 'tarot_1', station: 'tarot', color: 0xf3e7d0, from: [1.9, 1.22, 0.35], to: [2.7, 1.32, 0.35], shape: 'cube' },
    { id: 'tarot_2', station: 'tarot', color: 0xf3e7d0, from: [2.3, 1.22, 0.35], to: [2.9, 1.32, 0.35], shape: 'cube' },
  ],
  [
    { id: 'dec_0', station: 'decorate', color: 0xf6d6e0, from: [-2.2, 1.22, -0.5], to: [-0.4, 1.58, -1.6], shape: 'cube' },
    { id: 'dec_1', station: 'decorate', color: 0xf4e3b0, from: [-1.6, 1.22, -0.5], to: [0.0, 1.58, -1.6], shape: 'cube' },
    { id: 'dec_2', station: 'decorate', color: 0xd6e8d0, from: [-1.0, 1.22, -0.5], to: [0.4, 1.58, -1.6], shape: 'cube' },
    { id: 'case_0', station: 'case', color: 0xf6d6e0, from: [-2.6, 1.20, 0.7], to: [-2.03, 1.48, 0.55], shape: 'cube' },
    { id: 'case_1', station: 'case', color: 0xd6e8d0, from: [-2.1, 1.20, 0.7], to: [-1.85, 1.48, 0.55], shape: 'cube' },
    { id: 'case_2', station: 'case', color: 0xe5d2ee, from: [-1.6, 1.20, 0.7], to: [-1.67, 1.48, 0.55], shape: 'cube' },
    { id: 'box_0', station: 'box', color: 0xf4cd68, from: [1.5, 1.22, 0.35], to: [2.5, 1.35, 0.35], shape: 'crate' },
    { id: 'box_1', station: 'box', color: 0xf4cd68, from: [1.9, 1.22, 0.35], to: [2.7, 1.35, 0.35], shape: 'crate' },
    { id: 'box_2', station: 'box', color: 0xf4cd68, from: [2.3, 1.22, 0.35], to: [2.9, 1.35, 0.35], shape: 'crate' },
  ],
  [
    { id: 'taco_0', station: 'taco', color: 0xf2c14e, from: [-2.2, 1.22, -0.5], to: [-0.4, 1.55, -1.6], shape: 'cube' },
    { id: 'taco_1', station: 'taco', color: 0xe8a52c, from: [-1.6, 1.22, -0.5], to: [0.0, 1.55, -1.6], shape: 'cube' },
    { id: 'taco_2', station: 'taco', color: 0xf6e7c8, from: [-1.0, 1.22, -0.5], to: [0.4, 1.55, -1.6], shape: 'cube' },
    { id: 'salsa_0', station: 'salsa', color: 0xd94f3d, from: [-2.6, 1.20, 0.7], to: [-2.03, 1.48, 0.55], shape: 'jar' },
    { id: 'salsa_1', station: 'salsa', color: 0xe8a52c, from: [-2.1, 1.20, 0.7], to: [-1.85, 1.48, 0.55], shape: 'jar' },
    { id: 'salsa_2', station: 'salsa', color: 0x7fb069, from: [-1.6, 1.20, 0.7], to: [-1.67, 1.48, 0.55], shape: 'jar' },
    { id: 'order_0', station: 'order', color: 0xf7f1df, from: [1.5, 1.22, 0.35], to: [2.5, 1.35, 0.35], shape: 'crate' },
    { id: 'order_1', station: 'order', color: 0xf7f1df, from: [1.9, 1.22, 0.35], to: [2.7, 1.35, 0.35], shape: 'crate' },
    { id: 'order_2', station: 'order', color: 0xf7f1df, from: [2.3, 1.22, 0.35], to: [2.9, 1.35, 0.35], shape: 'crate' },
  ],
  [
    { id: 'blend_0', station: 'blend', color: 0xf2a65a, from: [-2.2, 1.22, -0.5], to: [-0.4, 1.58, -1.6], shape: 'jar' },
    { id: 'blend_1', station: 'blend', color: 0x9bd36b, from: [-1.6, 1.22, -0.5], to: [0.0, 1.58, -1.6], shape: 'jar' },
    { id: 'blend_2', station: 'blend', color: 0xd94f5c, from: [-1.0, 1.22, -0.5], to: [0.4, 1.58, -1.6], shape: 'jar' },
    { id: 'fruit_0', station: 'fruit', color: 0xf2a65a, from: [-2.6, 1.20, 0.7], to: [-2.03, 1.45, 0.55], shape: 'cube' },
    { id: 'fruit_1', station: 'fruit', color: 0x9bd36b, from: [-2.1, 1.20, 0.7], to: [-1.85, 1.45, 0.55], shape: 'cube' },
    { id: 'fruit_2', station: 'fruit', color: 0xf2c14e, from: [-1.6, 1.20, 0.7], to: [-1.67, 1.45, 0.55], shape: 'cube' },
    { id: 'cup_0', station: 'cups', color: 0xf7f1df, from: [1.5, 1.22, 0.35], to: [2.5, 1.36, 0.35], shape: 'jar' },
    { id: 'cup_1', station: 'cups', color: 0xf7f1df, from: [1.9, 1.22, 0.35], to: [2.7, 1.36, 0.35], shape: 'jar' },
    { id: 'cup_2', station: 'cups', color: 0xf7f1df, from: [2.3, 1.22, 0.35], to: [2.9, 1.36, 0.35], shape: 'jar' },
  ],
  [
    { id: 'shelve_0', station: 'shelve', color: 0xc46b5a, from: [-2.2, 1.22, -0.5], to: [-0.4, 1.55, -1.6], shape: 'book' },
    { id: 'shelve_1', station: 'shelve', color: 0x5d8a76, from: [-1.6, 1.22, -0.5], to: [0.0, 1.55, -1.6], shape: 'book' },
    { id: 'shelve_2', station: 'shelve', color: 0xd1a24a, from: [-1.0, 1.22, -0.5], to: [0.4, 1.55, -1.6], shape: 'book' },
    { id: 'display_0', station: 'display', color: 0x6b7fa8, from: [-2.6, 1.20, 0.7], to: [-2.03, 1.42, 0.55], shape: 'book' },
    { id: 'display_1', station: 'display', color: 0x9b6b9a, from: [-2.1, 1.20, 0.7], to: [-1.85, 1.42, 0.55], shape: 'book' },
    { id: 'display_2', station: 'display', color: 0xb5a187, from: [-1.6, 1.20, 0.7], to: [-1.67, 1.42, 0.55], shape: 'book' },
    { id: 'stamp_0', station: 'stamp', color: 0x253b3a, from: [1.5, 1.22, 0.35], to: [2.5, 1.33, 0.35], shape: 'cube' },
    { id: 'stamp_1', station: 'stamp', color: 0x253b3a, from: [1.9, 1.22, 0.35], to: [2.7, 1.33, 0.35], shape: 'cube' },
    { id: 'stamp_2', station: 'stamp', color: 0x253b3a, from: [2.3, 1.22, 0.35], to: [2.9, 1.33, 0.35], shape: 'cube' },
  ],
];

const JOB_LABELS = {
  stock: 'STOCK THE SHELF — click the 3 jars',
  bag: 'PACK THE BAG — click the 3 groceries',
  sample: 'SERVE SAMPLES — click the 3 cheese cubes',
  sort: 'SORT THE CRATES — click the 3 crates',
  scan: 'SCAN THE BOXES — click the 3 packages',
  conveyor: 'LOAD THE CONVEYOR — click the 3 parcels',
  deliver: 'DELIVER THE ORDER — click the 3 bags',
  tips: 'COLLECT THE TIPS — click the 3 coins',
  flyers: 'HAND OUT FLYERS — click the 3 flyers',
  weigh: 'WEIGH THE CHOICES — click the 3 tokens',
  balance: 'BALANCE THE SCALES — click the 3 weights',
  jackpot: 'CLAIM THE JACKPOT — click the 3 gold coins',
  scoop: 'SCOOP THE FLAVORS — click the 3 scoops',
  toppings: 'FILL THE TOPPING BAR — click the 3 jars',
  counter: 'WIPE THE COUNTER — click the 3 cloths',
  chakra: 'SORT BY CHAKRA — click the 3 stones',
  candles: 'LIGHT THE CANDLES — click the 3 candles',
  tarot: 'LAY THE TAROT — click the 3 cards',
  decorate: 'DECORATE THE CAKE — click the 3 tiers',
  case: 'STOCK THE CASE — click the 3 cakes',
  box: 'BOX THE PASTRY — click the 3 boxes',
  taco: 'ASSEMBLE THE TACOS — click the 3 shells',
  salsa: 'STOCK THE SALSA — click the 3 jars',
  order: 'HAND OFF THE ORDER — click the 3 trays',
  blend: 'BLEND THE SMOOTHIE — click the 3 blenders',
  fruit: 'STACK THE FRUIT — click the 3 crates',
  cups: 'CUP THE JUICE — click the 3 cups',
  shelve: 'SHELVE THE BOOKS — click the 3 books',
  display: 'BUILD THE DISPLAY — click the 3 feature books',
  stamp: 'STAMP THE COVER — click the 3 stamps',
};

function makePropMesh(def) {
  let m;
  const material = mat(def.color, { roughness: 0.55, metalness: def.shape === 'coin' ? 0.65 : 0.05 });
  if (def.shape === 'coin') {
    m = cyl(0.14, 0.14, 0.05, material, 0, 0, 0, 16);
    m.rotation.x = Math.PI / 2;
  } else if (def.shape === 'jar') {
    m = cyl(0.13, 0.13, 0.32, material);
  } else if (def.shape === 'crate') {
    m = box(0.34, 0.32, 0.34, mat(woodTexture('#c69a62')));
  } else if (def.shape === 'book') {
    m = box(0.26, 0.38, 0.10, material);
    m.add(box(0.20, 0.32, 0.012, mat(0xf3e7d0), 0, 0, 0.056, false));
  } else if (def.shape === 'cube') {
    m = box(0.22, 0.22, 0.22, material);
  } else {
    m = box(0.28, 0.34, 0.28, material);
  }
  return m;
}

export function createMarket(scene) {
  const root = new THREE.Group();
  scene.add(root);
  const cerealMats = cerealMaterials();

  // 10 distinct tier environments (4 original + 6 catalog heroes)
  const tierGroups = [];
  for (let t = 0; t < 10; t++) {
    const g = new THREE.Group();
    g.visible = t === 0;
    root.add(g);
    tierGroups.push(g);
  }
  buildGroceryTier(tierGroups[0], cerealMats);
  buildBackroomTier(tierGroups[1]);
  buildTownTier(tierGroups[2]);
  buildLifeTier(tierGroups[3]);
  const newKeys = ['ice', 'crystal', 'cake', 'taco', 'juice', 'books'];
  newKeys.forEach((key, i) => buildEnvironment(key, tierGroups[4 + i]));
  // Drop ceilings + fluorescent troffers for the eight indoor shops; the two
  // food carts keep their open stadium sky.
  INDOOR_TIERS.forEach(i => addCeilingKit(tierGroups[i], i));

  // Economical detail pass: ~18 well-chosen objects + big readable signs per shop.
  // Tall landmark towers were retired per user feedback — they obscured the
  // table and their purpose was unclear. Tycoon File upgrades now only leave
  // tiny houses on the tabletop board loop.
  const shopperSets = [];
  tierGroups.forEach((g, i) => {
    decorateShop(g, i, i + 1);
    if (INDOOR_TIERS.includes(i)) addStoreDetails(g, i);
    createShopBanner(g, i); // consistent board framing over every shop
    shopperSets.push(createAisleShoppers(g, i)); // food shoppers patrolling each lane
  });

  function setLandmarkLevels() { /* retired; houses on the tabletop board handle upgrades */ }

  // Shared central gameplay island (customizable trim per tier)
  const island = new THREE.Group();
  root.add(island);
  island.add(box(4.8, 0.9, 2.7, mat(0xd2b48c), 0, 0.45, 0));
  const islandTrim = box(5.1, 0.13, 3.0, mat(C.teal), 0, 0.88, 0);
  island.add(islandTrim);
  island.add(box(5.0, 0.14, 2.9, mat(C.cream), 0, 0.97, 0));
  // Hand-painted table mat: transparent ground, dashed chalk ring, no rectangular border
  const matSign = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 1.55),
    new THREE.MeshBasicMaterial({ toneMapped: false, map: tableMatTexture('SLAP HERE · MATCH WINS THE PILE'), transparent: true, depthWrite: false }));
  matSign.rotation.x = -Math.PI / 2; matSign.position.set(0, 1.046, 0.1); island.add(matSign);
  const ring = new THREE.Mesh(new THREE.RingGeometry(0.48, 0.58, 36),
    new THREE.MeshBasicMaterial({ color: C.yellow, side: THREE.DoubleSide }));
  ring.rotation.x = -Math.PI / 2; ring.position.set(0, 1.055, 0.15); island.add(ring);

  // Detailed, readable counter props around the play area
  const fixtures = new THREE.Group();
  root.add(fixtures);
  addTableDetails(fixtures);

  // Hero machine — the shop's counter terminal. It pulses and vents steam
  // when a three-part job is finished, making task payoff visible.
  const hero = new THREE.Group();
  hero.position.set(0, 1.0, -1.68);
  fixtures.add(hero);
  hero.add(box(1.05, 0.44, 0.38, mat(C.ink), 0, 0.22, 0));
  hero.add(box(1.15, 0.06, 0.46, mat(C.kraft), 0, 0.46, 0));
  hero.add(box(0.30, 0.16, 0.30, mat(0x5b6468), 0, 0.55, -0.05)); // vent housing
  const heroGlowMat = new THREE.MeshStandardMaterial({
    color: C.yellow, emissive: C.yellow, emissiveIntensity: 0.35, roughness: 0.45,
  });
  const heroLampMat = new THREE.MeshStandardMaterial({
    color: 0xf4cd68, emissive: 0xe0a83c, emissiveIntensity: 0.55, roughness: 0.3,
  });
  const heroBand = box(0.92, 0.07, 0.04, heroGlowMat, 0, 0.30, 0.21);
  hero.add(heroBand);
  for (const sx of [-0.42, 0.42]) {
    const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.055, 10, 8), heroLampMat);
    lamp.position.set(sx, 0.30, 0.22); hero.add(lamp);
  }
  // Cash-register details: display, key rows, receipt roll and drawer pull.
  const brassMat = mat(0xc9a349, { metalness: 0.6, roughness: 0.32 });
  hero.add(box(0.34, 0.22, 0.06, mat(0x1d3431), 0, 0.72, 0.08));
  const screen = new THREE.Mesh(new THREE.PlaneGeometry(0.28, 0.15),
    new THREE.MeshBasicMaterial({ toneMapped: false, map: labelTexture('$4.99', 'REGISTER', '#1d3431', '#f4cd68', 512, 160) }));
  screen.position.set(0, 0.72, 0.12); hero.add(screen);
  for (let r = 0; r < 2; r++) for (let c = 0; c < 5; c++) {
    const key = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.02, 8), brassMat);
    key.rotation.x = Math.PI / 2;
    key.position.set(-0.24 + c * 0.12, 0.52 - r * 0.09, 0.21);
    hero.add(key);
  }
  hero.add(box(0.72, 0.04, 0.10, brassMat, 0, 0.10, 0.24)); // drawer handle
  const roll = cyl(0.055, 0.055, 0.28, mat(C.cream), -0.44, 0.56, 0.02, 12);
  roll.rotation.z = Math.PI / 2; hero.add(roll);
  const regTag = new THREE.Mesh(new THREE.PlaneGeometry(0.72, 0.18),
    new THREE.MeshBasicMaterial({ toneMapped: false, map: chalkSign('CASH REGISTER', C.ink, C.yellow, 512, 144, 46), side: THREE.DoubleSide }));
  regTag.position.set(0, 0.88, 0.05); hero.add(regTag);

  const heroVent = new THREE.Vector3(0, 1.58, -1.68);
  let heroPulse = 0;

  // Job props for each tier
  const tierProps = JOB_STATIONS.map((defs) => defs.map((def) => {
    const mesh = makePropMesh(def);
    mesh.position.set(...def.from);
    mesh.userData = { id: def.id, station: def.station };
    fixtures.add(mesh);
    const glow = new THREE.Mesh(new THREE.RingGeometry(0.17, 0.23, 24),
      new THREE.MeshBasicMaterial({ color: C.yellow, side: THREE.DoubleSide, transparent: true, opacity: 0.9 }));
    glow.rotation.x = -Math.PI / 2;
    glow.position.set(...def.from); glow.position.y += 0.02;
    glow.visible = false;
    fixtures.add(glow);
    return {
      id: def.id, station: def.station, mesh, glow,
      restPos: new THREE.Vector3(...def.from), targetPos: new THREE.Vector3(...def.to), done: false,
    };
  }));

  // Physical perimeter board loop: five call stations + traveling marker
  const boardLoop = createBoardLoop(root);

  const lamp = new THREE.PointLight(0xf6dca8, 14, 22, 1.6);
  lamp.position.set(0, 5.3, 0); root.add(lamp);

  let currentTier = 0;
  function activeProps() { return tierProps[currentTier]; }

  function setTier(t) {
    currentTier = Math.max(0, Math.min(9, t));
    tierGroups.forEach((g, i) => { g.visible = i === currentTier; });
    islandTrim.material.color.setHex([C.teal, 0xd97a6c, 0x3d9ecb, 0x8d4db3, 0xf4a6bd, 0x9b6dc3, 0xe38fa5, 0xf2c14e, 0x8fd0b5, 0x9b6b4a][currentTier]);
    lamp.color.setHex([0xf6dca8, 0xc8d8e0, 0xf0d2a0, 0xe4c8dc, 0xe8ccd2, 0xc0a8d8, 0xe8c8d0, 0xecc896, 0xc6dcc8, 0xe8cca0][currentTier]);
    resetProps();
  }

  function setJobActive(station) {
    for (const p of activeProps()) {
      p.glow.visible = !!station && p.station === station && !p.done;
      p.mesh.material.emissive?.setHex(p.glow.visible ? 0x5b450d : 0x000000);
    }
    heroGlowMat.emissive.setHex(station ? 0x3d9ecb : C.yellow);
    heroGlowMat.color.setHex(station ? 0x3d9ecb : C.yellow);
  }
  function celebrateJob() {
    heroPulse = 1.15;
    heroGlowMat.emissive.setHex(0x7fb069);
    heroGlowMat.color.setHex(0x7fb069);
  }
  function completeProp(prop) {
    prop.done = true;
    prop.glow.visible = false;
    prop.mesh.material.emissive?.setHex(0x000000);
    prop.mesh.position.copy(prop.targetPos);
    return activeProps().filter(p => p.station === prop.station && p.done).length >= 3;
  }
  function resetProps() {
    for (const p of activeProps()) {
      p.done = false;
      p.mesh.position.copy(p.restPos);
      p.mesh.rotation.set(0, 0, 0);
      p.glow.visible = false;
      p.mesh.material.emissive?.setHex(0x000000);
    }
  }

  return {
    root, island, lamp, boardLoop, setLandmarkLevels, setTier, setJobActive, completeProp, resetProps,
    celebrateJob,
    heroPos: heroVent,
    update(dt, t) {
      shopperSets[currentTier]?.update(dt, t);
      if (heroPulse > 0) {
        heroPulse = Math.max(0, heroPulse - dt);
        const u = heroPulse / 1.15;
        const pulse = 0.35 + Math.abs(Math.sin(t * 14)) * 2.4 * u;
        heroGlowMat.emissiveIntensity = pulse;
        heroLampMat.emissiveIntensity = 0.55 + pulse;
        heroBand.scale.y = 1 + u * 0.7;
        if (heroPulse === 0) {
          heroGlowMat.emissive.setHex(C.yellow);
          heroGlowMat.color.setHex(C.yellow);
          heroLampMat.emissiveIntensity = 0.55;
          heroBand.scale.y = 1;
        }
      }
    },
    get props() { return activeProps(); },
    get tierName() { return TIER_NAMES[currentTier]; },
    get tierSky() { return TIER_SKY[currentTier]; },
    jobLabel(station) { return JOB_LABELS[station] || station; },
    pilePos: new THREE.Vector3(0, 1.09, 0.15),
    bankerPos: new THREE.Vector3(0, 0, -2.55),
  };
}
