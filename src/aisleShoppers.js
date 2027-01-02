import * as THREE from 'three';

/**
 * Little food-product anthropomorphs pushing tiny shopping carts up and down
 * the two store lanes. Original characters, no third-party likenesses.
 */

const CAST = [
  [ // Market
    { kind: 'cheese', color: 0xf2b53b, accent: 0xd97a6c },
    { kind: 'box', color: 0xf4cd68, accent: 0x3d9ecb },
    { kind: 'carton', color: 0xf6f0e0, accent: 0x3d9ecb },
    { kind: 'loaf', color: 0xd9a86c, accent: 0x7fb069 },
  ],
  [ // Backroom
    { kind: 'crate', color: 0xc89b6a, accent: 0x253b3a },
    { kind: 'jar', color: 0xd97a6c, accent: 0xf4cd68 },
    { kind: 'box', color: 0x3d9ecb, accent: 0xf4cd68 },
    { kind: 'cheese', color: 0xf2b53b, accent: 0x8d4db3 },
  ],
  [ // Town
    { kind: 'fruit', color: 0xd97a6c, accent: 0x7fb069 },
    { kind: 'cheese', color: 0xf2b53b, accent: 0x253b3a },
    { kind: 'cup', color: 0x3d9ecb, accent: 0xf4cd68 },
    { kind: 'loaf', color: 0xd9a86c, accent: 0xd97a6c },
  ],
  [ // Life
    { kind: 'cheese', color: 0xf4cd68, accent: 0x8d4db3 },
    { kind: 'fruit', color: 0x7fb069, accent: 0xd97a6c },
    { kind: 'jar', color: 0x8d4db3, accent: 0xf4cd68 },
    { kind: 'cup', color: 0xf6f0e0, accent: 0x3d9ecb },
  ],
  [ // Ice cream
    { kind: 'cone', color: 0xd8a35e, accent: 0xf4a6bd },
    { kind: 'cup', color: 0x9ad9c8, accent: 0xf4cd68 },
    { kind: 'fruit', color: 0xf4a6bd, accent: 0x7fb069 },
    { kind: 'carton', color: 0xe8c9d4, accent: 0xf4a6bd },
  ],
  [ // Crystals
    { kind: 'gem', color: 0x9b6dc3, accent: 0xf4cd68 },
    { kind: 'jar', color: 0xe7a7c4, accent: 0x7fd1c4 },
    { kind: 'gem', color: 0x7fd1c4, accent: 0xf4cd68 },
    { kind: 'cup', color: 0xf6e7d0, accent: 0xffd166 },
  ],
  [ // Cake
    { kind: 'cupcake', color: 0xe38fa5, accent: 0xf4cd68 },
    { kind: 'carton', color: 0xe9c8ce, accent: 0xe38fa5 },
    { kind: 'fruit', color: 0xd94f5c, accent: 0x7fb069 },
    { kind: 'cup', color: 0xf4e3b0, accent: 0xd97a6c },
  ],
  [ // Taco truck
    { kind: 'taco', color: 0xf2c14e, accent: 0x7fb069 },
    { kind: 'jar', color: 0xd94f3d, accent: 0xf4cd68 },
    { kind: 'fruit', color: 0xf28c2b, accent: 0x7fb069 },
    { kind: 'cup', color: 0xf6f0e0, accent: 0xd94f3d },
  ],
  [ // Juice van
    { kind: 'fruit', color: 0xf2a65a, accent: 0x7fb069 },
    { kind: 'cup', color: 0x8fd0b5, accent: 0xf4cd68 },
    { kind: 'carton', color: 0xf7f1df, accent: 0xf2a65a },
    { kind: 'fruit', color: 0x9bd36b, accent: 0xd94f5c },
  ],
  [ // Bookstore
    { kind: 'book', color: 0xc46b5a, accent: 0xf4cd68 },
    { kind: 'cup', color: 0xf3e7d0, accent: 0x9b6b4a },
    { kind: 'book', color: 0x6b7fa8, accent: 0xf4cd68 },
    { kind: 'cheese', color: 0xf4cd68, accent: 0x8d4db3 },
  ],
];

function mat(color, opts = {}) {
  return new THREE.MeshStandardMaterial({ color, roughness: opts.roughness ?? 0.72, metalness: opts.metalness ?? 0.04, ...opts });
}
function box(w, h, d, material, x = 0, y = 0, z = 0) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), material);
  m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true;
  return m;
}
function cyl(rt, rb, h, material, x = 0, y = 0, z = 0, seg = 12) {
  const m = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg), material);
  m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true;
  return m;
}

function makeBody(kind, color, accent) {
  const g = new THREE.Group();
  const main = mat(color), trim = mat(accent);
  switch (kind) {
    case 'cheese': {
      const wedge = cyl(0.02, 0.17, 0.28, main, 0, 0.24, 0, 3);
      wedge.rotation.y = Math.PI / 6;
      g.add(wedge);
      for (const [hx, hy] of [[0.05, 0.22], [-0.06, 0.30]]) {
        const hole = new THREE.Mesh(new THREE.SphereGeometry(0.025, 8, 6), trim);
        hole.position.set(hx, hy, 0.08); g.add(hole);
      }
      break;
    }
    case 'box':
      g.add(box(0.22, 0.32, 0.14, main, 0, 0.26, 0));
      g.add(box(0.18, 0.07, 0.012, trim, 0, 0.34, 0.075, false));
      break;
    case 'carton':
      g.add(box(0.17, 0.26, 0.16, main, 0, 0.23, 0));
      const roof = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.10, 4), trim);
      roof.position.set(0, 0.41, 0); roof.rotation.y = Math.PI / 4; g.add(roof);
      break;
    case 'cone':
      g.add(new THREE.Mesh(new THREE.ConeGeometry(0.10, 0.26, 12), main));
      g.children[0].position.y = 0.20;
      const scoop = new THREE.Mesh(new THREE.SphereGeometry(0.11, 12, 10), trim);
      scoop.position.y = 0.36; scoop.castShadow = true; g.add(scoop);
      break;
    case 'cup':
      g.add(cyl(0.11, 0.08, 0.28, main, 0, 0.24, 0));
      g.add(box(0.02, 0.14, 0.02, trim, 0.04, 0.42, 0));
      break;
    case 'loaf':
      g.add(box(0.24, 0.20, 0.16, main, 0, 0.22, 0));
      g.add(box(0.25, 0.05, 0.17, trim, 0, 0.33, 0));
      break;
    case 'jar':
      g.add(cyl(0.11, 0.11, 0.26, main, 0, 0.22, 0));
      g.add(cyl(0.115, 0.115, 0.05, trim, 0, 0.37, 0));
      break;
    case 'gem': {
      const cr = new THREE.Mesh(new THREE.IcosahedronGeometry(0.16, 0), main);
      cr.position.y = 0.26; cr.castShadow = true; g.add(cr);
      g.add(box(0.08, 0.04, 0.08, trim, 0, 0.44, 0));
      break;
    }
    case 'cupcake':
      g.add(cyl(0.09, 0.12, 0.17, trim, 0, 0.16, 0));
      const frost = new THREE.Mesh(new THREE.SphereGeometry(0.13, 12, 10), main);
      frost.position.y = 0.30; frost.castShadow = true; g.add(frost);
      break;
    case 'taco': {
      const shell = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 0.20, 12, 1, false, 0, Math.PI), main);
      shell.rotation.z = Math.PI / 2; shell.rotation.y = Math.PI / 2;
      shell.position.y = 0.22; shell.castShadow = true; g.add(shell);
      g.add(box(0.22, 0.04, 0.10, trim, 0, 0.24, 0.04));
      break;
    }
    case 'book':
      g.add(box(0.22, 0.32, 0.07, main, 0, 0.26, 0));
      g.add(box(0.18, 0.24, 0.012, mat(0xf6f0e0), 0, 0.26, 0.042, false));
      g.add(box(0.05, 0.02, 0.08, trim, 0.04, 0.12, 0));
      break;
    default: { // fruit
      const ball = new THREE.Mesh(new THREE.SphereGeometry(0.14, 12, 10), main);
      ball.position.y = 0.26; ball.castShadow = true; g.add(ball);
      g.add(box(0.07, 0.02, 0.04, trim, 0.03, 0.41, 0));
    }
  }
  return g;
}

function makeCart() {
  const g = new THREE.Group();
  g.position.set(0, 0, 0.36);
  const steel = mat(0x9aa7a8, { metalness: 0.35, roughness: 0.45 });
  const dark = mat(0x253b3a);
  g.add(box(0.26, 0.018, 0.32, steel, 0, 0.07, 0));
  for (const x of [-0.12, 0.12]) for (const z of [-0.15, 0.15]) {
    g.add(box(0.014, 0.18, 0.014, steel, x, 0.16, z));
    const wheel = cyl(0.035, 0.035, 0.02, dark, x, 0.035, z, 8);
    wheel.rotation.z = Math.PI / 2; g.add(wheel);
  }
  g.add(box(0.26, 0.014, 0.014, steel, 0, 0.25, -0.15));
  g.add(box(0.26, 0.014, 0.014, steel, 0, 0.25, 0.15));
  for (const x of [-0.12, 0.12]) {
    g.add(box(0.014, 0.014, 0.32, steel, x, 0.25, 0));
    g.add(box(0.014, 0.16, 0.014, steel, x, 0.32, -0.16));
  }
  g.add(box(0.26, 0.02, 0.02, mat(0xd97a6c), 0, 0.40, -0.16));
  return g;
}

function makeShopper(spec) {
  const root = new THREE.Group();
  root.userData.aisleShopper = true;
  const walk = new THREE.Group();
  root.add(walk);

  walk.add(makeBody(spec.kind, spec.color, spec.accent));
  // friendly blocky eyes on the +Z front
  const white = mat(0xf0e3c8);
  const dark = mat(0x253b3a);
  for (const x of [-0.045, 0.045]) {
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.026, 8, 6), white);
    eye.position.set(x, 0.29, 0.11); walk.add(eye);
    const pupil = new THREE.Mesh(new THREE.SphereGeometry(0.012, 6, 5), dark);
    pupil.position.set(x, 0.29, 0.132); walk.add(pupil);
  }
  for (const x of [-0.07, 0.07]) {
    walk.add(box(0.05, 0.10, 0.05, dark, x, 0.05, 0));
    const arm = box(0.04, 0.04, 0.16, white, x * 2.1, 0.26, 0.10);
    walk.add(arm);
  }
  walk.add(makeCart());
  return root;
}

/** Add four patrolling food shoppers (two per lane) to one shop. */
export function createAisleShoppers(group, tierIndex) {
  const cast = CAST[tierIndex % CAST.length];
  const shoppers = [];
  const lanes = [-4.25, 4.25];
  lanes.forEach((x, laneIdx) => {
    for (let k = 0; k < 2; k++) {
      const spec = cast[(laneIdx * 2 + k) % cast.length];
      const root = makeShopper(spec);
      const dir = (laneIdx + k) % 2 ? 1 : -1;
      const z = laneIdx === 0 ? (k ? 3.2 : -3.4) : (k ? -4.0 : 1.8);
      root.position.set(x + (k ? 0.16 : -0.16), 0, z);
      root.rotation.y = dir > 0 ? 0 : Math.PI;
      group.add(root);
      shoppers.push({
        root, walk: root.children[0], dir,
        speed: 0.85 + ((laneIdx + k) % 3) * 0.22,
        pause: 0, phase: laneIdx * 2.1 + k * 1.3,
      });
    }
  });
  return {
    update(dt, t) {
      for (const s of shoppers) {
        if (s.pause > 0) {
          s.pause -= dt;
        } else {
          s.root.position.z += s.dir * s.speed * dt;
          if (s.root.position.z > 4.8) { s.root.position.z = 4.8; s.dir = -1; s.pause = 0.65; }
          if (s.root.position.z < -6.0) { s.root.position.z = -6.0; s.dir = 1; s.pause = 0.65; }
          s.root.rotation.y = s.dir > 0 ? 0 : Math.PI;
        }
        s.walk.position.y = Math.abs(Math.sin(t * 6 + s.phase)) * 0.022;
        s.walk.rotation.z = Math.sin(t * 6 + s.phase) * 0.03;
      }
    },
  };
}
