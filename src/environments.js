import * as THREE from 'three';
import { chalkSign, tileTexture, woodTexture, awningTexture, labelTexture } from './textures.js';

function mat(color, opts = {}) {
  return new THREE.MeshStandardMaterial({ color, roughness: opts.roughness ?? 0.8, metalness: opts.metalness ?? 0.04, ...opts });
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
function sign(text, w, h, bg, fg, x, y, z, font = 70) {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h),
    new THREE.MeshBasicMaterial({ toneMapped: false, map: chalkSign(text, bg, fg, 1024, 192, font), side: THREE.DoubleSide }));
  m.position.set(x, y, z);
  return m;
}
function shell(g, floorTex, wallColor, backText, accent, wallH = 6.2) {
  g.add(box(20, 0.2, 22, new THREE.MeshStandardMaterial({ map: floorTex, roughness: 0.85 }), 0, -0.1, 0, false));
  const wm = mat(wallColor);
  g.add(box(20, wallH, 0.3, wm, 0, wallH / 2, -10.8, false));
  g.add(box(0.3, wallH, 22, wm, -9.9, wallH / 2, 0, false));
  g.add(box(0.3, wallH, 22, wm, 9.9, wallH / 2, 0, false));
  g.add(box(20, 0.28, 0.34, mat(accent), 0, 2.3, -10.6));
  g.add(sign(backText, 7.4, 1.25, 0x253b3a, 0xf3e7d0, 0, wallH - 0.85, -10.58, 64));
}
function shelfRow(g, x, z, levels, length, woodColor, productFn) {
  const frame = mat(0x253b3a), plank = mat(woodTexture(woodColor));
  for (const pz of [-length / 2 + 0.2, 0, length / 2 - 0.2]) {
    g.add(box(0.10, levels * 0.98 + 0.3, 0.10, frame, x - 0.55, (levels * 0.98 + 0.3) / 2, pz + z));
    g.add(box(0.10, levels * 0.98 + 0.10, 0.10, frame, x + 0.55, (levels * 0.98 + 0.3) / 2, pz + z));
  }
  for (let lv = 0; lv < levels; lv++) {
    const sy = 0.42 + lv * 0.98;
    g.add(box(1.24, 0.09, length, plank, x, sy, z));
    if (productFn) productFn(g, x, sy + 0.09, z, length, lv);
  }
}
function globePendants(g, color, positions) {
  for (const [x, z] of positions) {
    g.add(cyl(0.02, 0.02, 0.9, mat(0x253b3a), x, 5.0, z));
    const globe = new THREE.Mesh(new THREE.SphereGeometry(0.24, 16, 12), mat(color, { emissive: color, emissiveIntensity: 0.55 }));
    globe.position.set(x, 4.5, z); g.add(globe);
  }
}
function stringLights(g, color = 0xf4cd68) {
  for (let i = 0; i < 13; i++) {
    const b = new THREE.Mesh(new THREE.SphereGeometry(0.06, 8, 6), mat(color, { emissive: color, emissiveIntensity: 0.9 }));
    b.position.set(-6.4 + i * 1.05, 4.5 - Math.sin(i / 12 * Math.PI) * 0.45, -7.2);
    g.add(b);
  }
}

// ---------------------------------------------------------------- ICE CREAM
function buildIceCream(g) {
  shell(g, tileTexture('#e7c4d2', '#d9b0c1', '#c494a9'), 0xf0d8e0, 'SCOOP & SMILE · ICE CREAM', 0xf4a6bd);
  g.add(sign('SAMPLE THE SCOOPS', 2.6, 0.5, 0xf4a6bd, '#253b3a', -4.6, 3.6, -10.57));
  g.add(sign('WAFFLE CONES!', 2.6, 0.5, 0x9ad9c8, '#253b3a', 4.6, 3.6, -10.57));
  // Curved ombré dipping counter built from stacked gradient sections
  const shades = [0xf6c6c2, 0xf3b2c0, 0xeaa6c8, 0xd7a8d8, 0xb7b6e4];
  for (let i = 0; i < 5; i++) {
    g.add(box(0.92, 0.95, 1.5, mat(shades[i], { roughness: 0.55 }), -2.1 + i * 1.05, 0.48, -6.3));
  }
  g.add(box(5.3, 0.12, 1.65, mat(0xe8d4b8, { roughness: 0.4 }), 0, 1.02, -6.3));
  // Freezer well with scoop pans
  const scoopColors = [0xf9e7a6, 0xf6b0c4, 0xb6e0c9, 0xd7b3e8, 0xf3c68a, 0xe8e3d8];
  for (let i = 0; i < 6; i++) {
    const pan = cyl(0.30, 0.28, 0.14, mat(0xbfc8cc, { metalness: 0.5 }), -2.0 + (i % 3) * 1.35, 1.10, -6.5 + Math.floor(i / 3) * 0.55, 18);
    g.add(pan);
    for (let s = 0; s < 3; s++) {
      const scoop = new THREE.Mesh(new THREE.SphereGeometry(0.16, 12, 10), mat(scoopColors[i], { roughness: 0.7 }));
      scoop.position.set(pan.position.x + (s - 1) * 0.16, 1.24, pan.position.z);
      scoop.castShadow = true; g.add(scoop);
    }
  }
  // Cone rack
  for (let i = 0; i < 8; i++) {
    const cone = new THREE.Mesh(new THREE.ConeGeometry(0.10, 0.30, 12), mat(0xd8a35e));
    cone.position.set(2.6 + (i % 4) * 0.22, 1.18, -6.7 + Math.floor(i / 4) * 0.30);
    cone.rotation.x = Math.PI; g.add(cone);
  }
  // Sprinkle bar — jars of colorful bits
  const sprinkles = [0xf4a6bd, 0x9ad9c8, 0xf4cd68, 0x8d4db3];
  for (let i = 0; i < 4; i++) {
    g.add(cyl(0.16, 0.16, 0.34, mat(0xeaf6f4, { transparent: true, opacity: 0.55, roughness: 0.1 }), 3.1 + i * 0.4, 1.20, -5.4));
    for (let k = 0; k < 5; k++) {
      const bit = box(0.05, 0.05, 0.05, mat(sprinkles[i]), 3.1 + (i - 2) * 0.04 + (Math.random() - 0.5) * 0.2, 1.08 + k * 0.05, -5.4, false);
      g.add(bit);
    }
  }
  // Round café tables
  for (const [tx, tz] of [[-4.2, 3.2], [4.4, 4.0], [-5.0, -2.5]]) {
    g.add(cyl(0.06, 0.06, 0.78, mat(0xf4a6bd), tx, 0.39, tz));
    g.add(cyl(0.62, 0.62, 0.08, mat(0xe8d4b8, { roughness: 0.4 }), tx, 0.80, tz, 20));
  }
  // Pastel mural stripe + globes
  g.add(box(14, 0.5, 0.06, mat(0xf4cd68), 0, 3.3, -10.55, false));
  globePendants(g, 0xffe2b0, [[-3.5, -4], [0, -4], [3.5, -4]]);
}

// ---------------------------------------------------------------- CRYSTAL SHOP
function buildCrystal(g) {
  shell(g, tileTexture('#d9cde4', '#c7b6d8', '#a997bd'), 0xe8dcef, 'MOON & MANTLE · CRYSTALS & REIKI', 0x8d4db3, 6.6);
  g.add(sign('AMETHYST · ROSE QUARTZ · CITRINE', 3.0, 0.5, 0x8d4db3, '#f7e8c8', -4.4, 3.6, -10.57, 46));
  g.add(sign('REIKI SESSIONS', 2.4, 0.5, 0xf4cd68, '#253b3a', 4.4, 3.6, -10.57, 56));
  // Hexagonal-ish shelves on perimeter
  const crystalColors = [0x9b6dc3, 0xe7a7c4, 0xf4d38a, 0x7fd1c4, 0x93b7e2, 0xd9d2e6];
  for (const sx of [-6.4, -8.2, 6.4, 8.2]) {
    shelfRow(g, sx, -1.0, 4, 13, '#6b5b6e', (grp, x, y, z, len, lv) => {
      for (let zi = 0; zi < 11; zi++) {
        const cz = z - len / 2 + 0.7 + zi * 1.2;
        const color = crystalColors[(zi + lv + sx) % crystalColors.length];
        if ((zi + lv) % 3 === 0) {
          // tall prism point
          const cr = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.55, 6), mat(color, { roughness: 0.2, metalness: 0.1, transparent: true, opacity: 0.9 }));
          cr.position.set(x, y + 0.28, cz); cr.castShadow = true; grp.add(cr);
        } else {
          // tumbled stones
          const st = new THREE.Mesh(new THREE.IcosahedronGeometry(0.14 + (zi % 3) * 0.03, 0), mat(color, { roughness: 0.25 }));
          st.position.set(x, y + 0.12, cz); st.castShadow = true; grp.add(st);
        }
      }
    });
  }
  // Candle wall on back
  for (let i = 0; i < 12; i++) {
    const h = 0.2 + (i % 4) * 0.11;
    g.add(cyl(0.09, 0.09, h, mat(0xf6e7d0), -3.0 + i * 0.55, 1.0 + h / 2, -9.9));
    const flame = new THREE.Mesh(new THREE.SphereGeometry(0.035, 8, 6), mat(0xffd166, { emissive: 0xffb03a, emissiveIntensity: 1.2 }));
    flame.position.set(-3.0 + i * 0.55, 1.02 + h, -9.9); g.add(flame);
  }
  // Singing bowls & tarot table
  g.add(cyl(0.42, 0.30, 0.22, mat(0xc9a349, { metalness: 0.6, roughness: 0.3 }), -2.6, 1.18, -5.2, 20));
  g.add(box(2.0, 0.12, 1.4, mat(woodTexture('#7a6758')), 2.4, 0.86, -5.2));
  for (let i = 0; i < 5; i++) {
    const card = box(0.3, 0.02, 0.46, mat(0xf3e7d0), 1.9 + i * 0.28, 0.94, -5.2, false);
    card.rotation.y = (i - 2) * 0.12; g.add(card);
  }
  // Moon shelf + hanging geodes
  const moon = new THREE.Mesh(new THREE.TorusGeometry(0.7, 0.09, 10, 28, Math.PI * 1.3), mat(0xf4cd68, { metalness: 0.5 }));
  moon.position.set(0, 4.6, -10.5); moon.rotation.z = -0.4; g.add(moon);
  // Floor cushions (reiki corner)
  for (const [cx, cz] of [[-5.6, 4.2], [-4.2, 4.8]]) {
    const cushion = cyl(0.55, 0.55, 0.16, mat(0xb69ad4), cx, 0.10, cz, 20); g.add(cushion);
  }
}

// ---------------------------------------------------------------- CAKE BOUTIQUE
function buildCake(g) {
  shell(g, tileTexture('#e6c6d2', '#d8b4c2', '#c29ca9'), 0xf0dce2, 'SWEET PEACH · CAKES & PASTRIES', 0xe38fa5);
  // Arched alcove
  const arch = new THREE.Mesh(new THREE.TorusGeometry(2.2, 0.22, 10, 32, Math.PI), mat(0xf3c9d4));
  arch.position.set(0, 2.6, -10.4); g.add(arch);
  // Illuminated glass display case with tiered cakes
  g.add(box(4.8, 1.0, 1.2, mat(0xfaf1eb), 0, 0.5, -6.4));
  g.add(box(4.9, 0.9, 1.25, mat(0xcfe6e4, { transparent: true, opacity: 0.35, roughness: 0.1 }), 0, 1.45, -6.4));
  const cakeColors = [0xf6d6e0, 0xf4e3b0, 0xd6e8d0, 0xe5d2ee];
  for (let i = 0; i < 4; i++) {
    const cx = -1.8 + i * 1.2;
    g.add(cyl(0.38, 0.42, 0.22, mat(0xe6d6b8), cx, 1.06, -6.4, 18));
    g.add(cyl(0.32, 0.36, 0.20, mat(cakeColors[i]), cx, 1.25, -6.4, 18));
    g.add(cyl(0.20, 0.24, 0.18, mat(cakeColors[i]), cx, 1.44, -6.4, 18));
    // topping cherry
    const cherry = new THREE.Mesh(new THREE.SphereGeometry(0.07, 10, 8), mat(0xd94f5c));
    cherry.position.set(cx, 1.58, -6.4); g.add(cherry);
  }
  // Piping station & pedestals
  for (let i = 0; i < 3; i++) {
    const bag = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.36, 12), mat(0xf3e7d0));
    bag.position.set(-3.2 + i * 0.3, 1.20, -5.2); bag.rotation.x = Math.PI; g.add(bag);
  }
  g.add(cyl(0.5, 0.5, 0.08, mat(0xf4cd68, { metalness: 0.4 }), 3.0, 1.0, -5.0, 20));
  // Window seating & neon-ish sign
  g.add(box(3.4, 0.12, 0.7, mat(woodTexture('#c69a62')), 4.2, 0.92, 2.6));
  g.add(sign('SWEET PEACH', 3.2, 0.6, 0xe38fa5, '#f7e8c8', 0, 4.5, -10.5, 76));
  globePendants(g, 0xffd9a0, [[-3, -4], [3, -4]]);
}

// ---------------------------------------------------------------- TACO TRUCK
/** Ballpark shell: outfield wall, tiered bleachers, scoreboard and floodlights. */
function stadiumShell(g, accent) {
  // night sky backdrop
  const sky = new THREE.Mesh(new THREE.PlaneGeometry(60, 26),
    new THREE.MeshBasicMaterial({ color: 0x1c2c46, side: THREE.DoubleSide }));
  sky.position.set(0, 11, -19); g.add(sky);
  // outfield wall with a painted accent band
  g.add(box(40, 2.6, 0.6, mat(0x2f5d4a), 0, 1.3, -13.5));
  g.add(box(40, 0.45, 0.7, mat(accent), 0, 2.35, -13.4));
  // tiered bleachers along both sides and behind
  for (const side of [-1, 1]) {
    for (let tier = 0; tier < 4; tier++) {
      const x = side * (7.5 + tier * 1.15);
      const y = 0.55 + tier * 0.62;
      g.add(box(1.15, 0.22, 17, mat(tier % 2 ? 0x8b5e3c : 0x9d6b45), x, y, 0));
      // a few simple spectators
      for (let k = 0; k < 9; k++) {
        const fan = new THREE.Mesh(new THREE.CapsuleGeometry(0.16, 0.22, 4, 8),
          mat([0xf4cd68, 0xd97a6c, 0x3d9ecb, 0xf3e7d0][k % 4]));
        fan.position.set(x, y + 0.36, -7 + k * 1.7);
        g.add(fan);
      }
    }
  }
  for (let tier = 0; tier < 3; tier++) {
    g.add(box(20, 0.22, 1.1, mat(0x8b5e3c), 0, 0.55 + tier * 0.62, -11.0 - tier * 1.1));
  }
  // scoreboard
  const board = box(5.2, 2.4, 0.3, mat(0x1d2224), 0, 4.6, -13.1);
  g.add(board);
  g.add(box(4.6, 0.35, 0.06, mat(accent, { emissive: accent, emissiveIntensity: 0.4 }), 0, 5.1, -12.92, false));
  for (let i = 0; i < 6; i++) {
    g.add(box(0.45, 0.45, 0.06, mat(0xf4cd68, { emissive: 0xf4cd68, emissiveIntensity: 0.35 }), -1.7 + i * 0.7, 4.3, -12.92, false));
  }
  // floodlight towers
  for (const x of [-11, 11]) {
    g.add(cyl(0.12, 0.16, 8, mat(0x5b6468), x, 4, -9));
    const rig = box(2.4, 0.7, 0.4, mat(0xe8f0ff, { emissive: 0xd8e8ff, emissiveIntensity: 0.7 }), x, 8.1, -9);
    g.add(rig);
  }
}

function buildTacoTruck(g) {
  // Asphalt lot instead of interior walls
  g.add(box(20, 0.2, 22, new THREE.MeshStandardMaterial({ map: tileTexture('#6f7375', '#666a6c', '#585c5e'), roughness: 0.95 }), 0, -0.1, 0, false));
  stadiumShell(g, 0xd94f3d);
  // Step van body
  const van = mat(0xf2c14e, { roughness: 0.55 });
  g.add(box(6.4, 3.2, 2.6, van, 0, 1.7, -7.6));
  g.add(box(6.6, 0.18, 2.8, mat(0xe8a52c), 0, 3.35, -7.6));
  // Service window (dark recess) + awning
  g.add(box(4.2, 1.6, 0.1, mat(0x1d2c2c), 0, 2.1, -6.27, false));
  const awn = new THREE.Mesh(new THREE.BoxGeometry(5.0, 0.1, 1.3), new THREE.MeshStandardMaterial({ map: awningTexture('#d94f3d', '#f6e7c8') }));
  awn.position.set(0, 3.0, -5.6); awn.rotation.x = 0.28; awn.castShadow = true; g.add(awn);
  // Menu board
  g.add(sign('TACOS · 3 FOR $5 · FRESH DAILY', 4.0, 0.7, 0x253b3a, 0xf4cd68, 0, 4.1, -6.2, 48));
  // Counter ledge + salsa jars
  g.add(box(4.6, 0.12, 0.7, mat(woodTexture('#b88953')), 0, 1.28, -5.9));
  for (let i = 0; i < 5; i++) {
    g.add(cyl(0.11, 0.11, 0.24, mat([0xd94f3d, 0xe8a52c, 0x7fb069, 0xc0392b, 0xf4cd68][i]), -1.7 + i * 0.85, 1.46, -5.9));
  }
  // Griddle visible through window + steam
  g.add(box(1.6, 0.1, 0.6, mat(0x4a4f52, { metalness: 0.5 }), 1.5, 1.42, -6.0));
  // Marigold garlands
  for (let i = 0; i < 12; i++) {
    const flower = new THREE.Mesh(new THREE.SphereGeometry(0.09, 8, 6), mat(0xf28c2b));
    flower.position.set(-2.6 + i * 0.48, 3.2 - Math.sin(i / 11 * Math.PI) * 0.25, -5.55); g.add(flower);
  }
  // Picnic tables
  for (const tz of [1.5, 4.0]) {
    g.add(box(3.0, 0.12, 1.0, mat(woodTexture('#a87c4c')), -3.6, 0.8, tz));
    g.add(box(3.0, 0.12, 1.0, mat(woodTexture('#a87c4c')), 3.6, 0.8, tz));
    for (const bx of [-4.6, -2.6, 2.6, 4.6]) {
      g.add(box(0.12, 0.8, 0.12, mat(0x6b4f34), bx, 0.4, tz));
    }
  }
  stringLights(g, 0xffcc66);
  g.add(sign('THE WHEEL & WRAP · STREET KITCHEN', 7.0, 1.0, 0x253b3a, 0xf4cd68, 0, 5.3, -10.6, 50));
}

// ---------------------------------------------------------------- JUICE BAR VAN
function buildJuiceVan(g) {
  g.add(box(20, 0.2, 22, new THREE.MeshStandardMaterial({ map: tileTexture('#dfe8d8', '#d0dcc9', '#b8c6b0'), roughness: 0.9 }), 0, -0.1, 0, false));
  stadiumShell(g, 0x8fd0b5);
  const van = mat(0x8fd0b5, { roughness: 0.5 });
  g.add(box(6.0, 3.0, 2.5, van, 0, 1.6, -7.6));
  g.add(box(6.2, 0.18, 2.7, mat(0x6bb698), 0, 3.15, -7.6));
  g.add(box(4.0, 1.5, 0.1, mat(0x1d2c2c), 0, 2.05, -6.32, false));
  const awn = new THREE.Mesh(new THREE.BoxGeometry(4.8, 0.1, 1.2), new THREE.MeshStandardMaterial({ map: awningTexture('#f2a65a', '#f7f1df') }));
  awn.position.set(0, 2.9, -5.6); awn.rotation.x = 0.3; g.add(awn);
  g.add(sign('SQUEEZE · BLEND · SMILE', 4.2, 0.65, 0x2f7d79, '#f7e8c8', 0, 3.9, -6.2, 54));
  // Blenders on counter
  g.add(box(4.4, 0.12, 0.65, mat(woodTexture('#c69a62')), 0, 1.25, -5.9));
  for (let i = 0; i < 3; i++) {
    g.add(cyl(0.18, 0.16, 0.3, mat(0xeaf6f4, { transparent: true, opacity: 0.6 }), -1.4 + i * 1.4, 1.48, -5.9));
    g.add(box(0.16, 0.12, 0.16, mat(0xbfc8cc, { metalness: 0.4 }), -1.4 + i * 1.4, 1.70, -5.9));
  }
  // Fruit crates out front
  const fruits = [0xf2a65a, 0xd94f5c, 0x9bd36b, 0xf2c14e];
  for (let c = 0; c < 4; c++) {
    const cx = -4.5 + c * 3.0;
    g.add(box(1.3, 0.42, 0.9, mat(woodTexture('#b88953')), cx, 0.32, -4.4));
    for (let f = 0; f < 7; f++) {
      const fruit = new THREE.Mesh(new THREE.SphereGeometry(0.13, 10, 8), mat(fruits[c]));
      fruit.position.set(cx - 0.45 + (f % 4) * 0.28, 0.58 + Math.floor(f / 4) * 0.16, -4.6 + Math.floor(f / 4) * 0.3);
      fruit.castShadow = true; g.add(fruit);
    }
  }
  // Cups stack & straw box
  for (let i = 0; i < 6; i++) g.add(cyl(0.08, 0.06, 0.24, mat(0xf7f1df), 2.2, 1.50 + i * 0.02, -5.7, 10));
  stringLights(g, 0xa8e6cf);
  g.add(sign('FRESH SQUEEZE CORNER', 6.6, 0.9, 0x253b3a, 0x8fd0b5, 0, 5.1, -10.6, 56));
}

// ---------------------------------------------------------------- BOOKSTORE
function buildBookstore(g) {
  shell(g, tileTexture('#d8c3a5', '#c9b291', '#a68d6e'), 0xe9dcc6, 'THE READING NOOK · BOOKS & RECORDS', 0x9b6b4a);
  g.add(sign('STAFF PICKS · USED & NEW', 3.0, 0.5, 0x9b6b4a, '#f7e8c8', -4.4, 3.6, -10.57, 48));
  g.add(sign('LISTENING CORNER', 2.6, 0.5, 0x3d9ecb, '#f7e8c8', 4.4, 3.6, -10.57, 54));
  const bookColors = [0xc46b5a, 0x5d8a76, 0xd1a24a, 0x6b7fa8, 0x9b6b9a, 0xb5a187];
  for (const sx of [-6.2, -8.2, 6.2, 8.2]) {
    shelfRow(g, sx, -1.0, 4, 13, '#8b6547', (grp, x, y, z, len, lv) => {
      for (let zi = 0; zi < 15; zi++) {
        const bz = z - len / 2 + 0.5 + zi * 0.82;
        const h = 0.3 + ((zi * 3 + lv) % 4) * 0.07;
        const b = box(0.22, h, 0.5, mat(bookColors[(zi + lv + sx) % bookColors.length]), x, y + h / 2, bz);
        b.rotation.z = (zi % 7 === 0) ? 0.12 : 0;
        grp.add(b);
      }
    });
  }
  // Central display table with face-up books
  g.add(box(3.2, 0.12, 1.8, mat(woodTexture('#a87c4c')), 0, 0.92, 0));
  for (let i = 0; i < 6; i++) {
    const b = box(0.7, 0.04, 0.5, mat(bookColors[i]), -1.1 + (i % 3) * 1.1, 1.00, -0.4 + Math.floor(i / 3) * 0.8, false);
    b.rotation.y = (i - 2) * 0.08; g.add(b);
  }
  // Reading chair + record player
  g.add(box(1.1, 0.5, 1.1, mat(0x7b5a8c, { roughness: 0.95 }), -5.4, 0.35, 3.8));
  g.add(box(1.0, 0.7, 0.2, mat(0x7b5a8c), -5.4, 0.75, 4.3));
  g.add(box(0.9, 0.12, 0.7, mat(0x5b4636), 5.0, 1.1, -5.0));
  const record = cyl(0.32, 0.32, 0.02, mat(0x1d2224), 5.0, 1.18, -5.0, 24); g.add(record);
  // Warm pendant lamps
  for (const [lx, lz] of [[-3.5, -4], [0, -4], [3.5, -4]]) {
    g.add(cyl(0.02, 0.02, 0.8, mat(0x253b3a), lx, 5.0, lz));
    const shade = new THREE.Mesh(new THREE.ConeGeometry(0.36, 0.28, 14), mat(0xe8c98a, { emissive: 0xe8c98a, emissiveIntensity: 0.35 }));
    shade.position.set(lx, 4.5, lz); shade.rotation.x = Math.PI; g.add(shade);
  }
}

const BUILDERS = {
  ice: buildIceCream,
  crystal: buildCrystal,
  cake: buildCake,
  taco: buildTacoTruck,
  juice: buildJuiceVan,
  books: buildBookstore,
};

export function buildEnvironment(key, group) {
  const fn = BUILDERS[key];
  if (fn) fn(group);
}
