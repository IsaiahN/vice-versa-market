import * as THREE from 'three';
import { paperCardTexture } from './signage.js';

/**
 * Five themed landmark silhouettes per shop. Each grows through six upgrade
 * levels like a Monopoly-GO landmark: taller core, extra bands, a topper, a
 * pennant at level 5 and a glow at level 6. Original designs and names.
 */

const THEMES = [
  { name: 'MARKET',      colors: [0xd97a6c, 0xf4cd68, 0x2f7d79, 0x8d4db3, 0x7fb069], labels: ['DELIVERY DEPOT', 'SAMPLE SILO', 'PRODUCE ARCH', 'CHECKOUT HUT', 'PRICE TOWER'] },
  { name: 'BACKROOM',    colors: [0xe67e22, 0x9aa7a8, 0xf4cd68, 0x3d9ecb, 0xd97a6c], labels: ['PALLET STACK', 'LOADING DOME', 'SCAN GATE', 'COOLER SHACK', 'DISPATCH MAST'] },
  { name: 'STREET',      colors: [0xd98c72, 0x8d4db3, 0xf4cd68, 0x3d9ecb, 0x7fb069], labels: ['CORNER CLOCK', 'KAIOSK DOME', 'MAIN GATE', 'NEWS STAND', 'TRAM SIGNAL'] },
  { name: 'LIFE',        colors: [0xf4cd68, 0x8d4db3, 0xd97a6c, 0x3d9ecb, 0x7fb069], labels: ['FORTUNE HALL', 'BALANCE DOME', 'TRIUMPH ARCH', 'GIFT PAVILION', 'JACKPOT SPIRE'] },
  { name: 'ICE CREAM',   colors: [0xf6b0c4, 0x9ad9c8, 0xf4cd68, 0xd97a6c, 0x8d4db3], labels: ['CONE TOWER', 'SUNDAE DOME', 'WAFER ARCH', 'SCOOP HUT', 'SPRINKLE SPIRE'] },
  { name: 'CRYSTALS',    colors: [0x9b6dc3, 0xe7a7c4, 0x7fd1c4, 0xf4cd68, 0xb69ad4], labels: ['AMETHYST SPIRE', 'MOON DOME', 'CHAKRA ARCH', 'CANDLE SHRINE', 'TAROT TOWER'] },
  { name: 'CAKE',        colors: [0xe38fa5, 0xf6d6e0, 0xf4cd68, 0xd6e8d0, 0x8d4db3], labels: ['TIERED TOWER', 'FROSTING DOME', 'SUGAR ARCH', 'PASTRY HUT', 'CHERRY SPIRE'] },
  { name: 'TACO',        colors: [0xf2c14e, 0xd94f3d, 0x7fb069, 0xf4cd68, 0x3d9ecb], labels: ['GRILL TOWER', 'TORTILLA DOME', 'FIESTA ARCH', 'SALSA HUT', 'MARIGOLD MAST'] },
  { name: 'JUICE',       colors: [0x8fd0b5, 0xf2a65a, 0xd94f5c, 0xf4cd68, 0x7fb069], labels: ['BLEND TOWER', 'CITRUS DOME', 'SQUEEZE ARCH', 'FRUIT HUT', 'STRAW SPIRE'] },
  { name: 'BOOKS',       colors: [0xc46b5a, 0x5d8a76, 0xd1a24a, 0x6b7fa8, 0x9b6b9a], labels: ['BOOK SPIRE', 'READING DOME', 'STORY ARCH', 'ZINE HUT', 'LAMP TOWER'] },
];

function mat(color, opts = {}) {
  return new THREE.MeshStandardMaterial({ color, roughness: 0.6, ...opts });
}
function box(w, h, d, m, x = 0, y = 0, z = 0) {
  const o = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m);
  o.position.set(x, y, z); o.castShadow = true; o.receiveShadow = true;
  return o;
}

/** Rebuild one landmark's geometry for its current level. */
function buildStage(group, kind, level, color, label) {
  // clear ONLY the previous growth stage; plinth children are userData.keep
  for (let i = group.children.length - 1; i >= 0; i--) {
    const c = group.children[i];
    if (!c.userData?.keep) {
      group.children.splice(i, 1);
      c.traverse?.(o => { o.geometry?.dispose?.(); });
    }
  }
  const mark = o => { o.userData.stage = true; return o; };
  const body = mat(color, { roughness: 0.7 });
  const dark = new THREE.Color(color).multiplyScalar(0.62);
  const trim = mat(dark, { roughness: 0.75 });
  const glowTrim = level >= 6 ? mat(0xffe9a8, { emissive: 0xf4cd68, emissiveIntensity: 0.5 }) : trim;
  const h = 0.45 + level * 0.22;
  const w = 0.72 + (kind === 2 ? 0.12 : 0);

  // plinth + core; silhouette varies by kind
  group.add(box(w + 0.22, 0.12, w + 0.22, trim, 0, 0.06, 0));
  if (kind === 1 || kind === 5) {
    const dome = new THREE.Mesh(new THREE.SphereGeometry(w * 0.62, 14, 10, 0, Math.PI * 2, 0, Math.PI / 2), body);
    dome.position.y = 0.12; dome.scale.y = Math.max(0.5, h / 0.9); dome.castShadow = true; group.add(dome);
  } else if (kind === 2) {
    // arch: two posts + lintel
    group.add(box(0.14, h, 0.34, body, -w * 0.55, 0.12 + h / 2, 0));
    group.add(box(0.14, h, 0.34, body, w * 0.55, 0.12 + h / 2, 0));
    group.add(box(w * 1.3, 0.14, 0.38, trim, 0, 0.12 + h, 0));
  } else {
    // tapered tower built from stacked blocks (height grows with level)
    for (let k = 0; k <= level; k++) {
      const t = k / Math.max(1, level);
      const sw = w * (1 - t * 0.32);
      const bh = h / (level + 1);
      group.add(box(sw, bh, sw, k % 3 === 0 ? trim : body, 0, 0.12 + bh * (k + 0.5), 0));
    }
  }

  // level bands — the visible "6 levels" progression
  for (let k = 1; k <= level; k++) {
    if (kind === 2) continue;
    const y = 0.12 + (h * k) / 7;
    group.add(box(w * 1.06, 0.035, w * 1.06, trim, 0, y, 0));
  }
  // topper at 3, pennant at 5, beacon at 6
  if (level >= 3 && kind !== 2) {
    const topper = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.28, 8), glowTrim);
    topper.position.y = 0.12 + h + 0.14; topper.castShadow = true; group.add(topper);
  }
  if (level >= 5) {
    const pole = box(0.03, 0.4, 0.03, trim, 0, 0.12 + h + 0.45, 0);
    const flag = box(0.26, 0.14, 0.02, mat(0xd97a6c), 0.14, 0.12 + h + 0.55, 0);
    group.add(pole, flag);
  }
  if (level >= 6) {
    const glow = new THREE.Mesh(new THREE.SphereGeometry(0.09, 10, 8),
      new THREE.MeshBasicMaterial({ color: 0xfff0b8 }));
    glow.position.y = 0.12 + h + 0.72; group.add(glow);
  }

  // small name plate at the base, facing the camera
  const plate = new THREE.Mesh(new THREE.PlaneGeometry(0.92, 0.28),
    new THREE.MeshBasicMaterial({ toneMapped: false, map: paperCardTexture(label, { bg: '#f6f0e0', ink: '#253b3a', accent: '#d97a6c' }), side: THREE.DoubleSide, transparent: true }));
  plate.position.set(0, 0.26, w * 0.62);
  group.add(plate);
}

export function createLandmarks(parent, tierIndex) {
  const theme = THEMES[tierIndex % THEMES.length];
  const group = new THREE.Group();
  parent.add(group);
  const sets = [];

  theme.labels.forEach((label, i) => {
    // Five plinths in the open lanes flanking the island — clearly visible as a skyline.
    const lane = i < 3 ? -1 : 1;
    const x = lane * 4.55;
    const z = (i % 3 - 1) * 2.5;
    const slot = new THREE.Group();
    slot.position.set(x, 1.35, z);
    slot.scale.setScalar(1.25);
    // display plinth column down to the floor — preserved across growth rebuilds
    const post = box(0.16, 1.35, 0.16, mat(0x6b4a32), 0, -0.68, 0);
    const foot = box(0.56, 0.10, 0.56, mat(0x8b6547), 0, -1.30, 0);
    post.userData.keep = foot.userData.keep = true;
    slot.add(post, foot);
    group.add(slot);
    sets.push({ slot, label, kind: i, color: theme.colors[i], level: -1 });
  });

  function setLevels(levels) {
    sets.forEach((s, i) => {
      const lv = Math.max(0, Math.min(6, levels?.[i] ?? 0));
      if (lv === s.level) return;
      s.level = lv;
      buildStage(s.slot, s.kind, lv, s.color, s.label);
    });
  }
  setLevels([0, 0, 0, 0, 0]);

  return { group, setLevels, labels: theme.labels };
}
