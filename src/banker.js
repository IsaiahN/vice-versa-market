import * as THREE from 'three';
import { cheeseRindTexture, pinstripeTexture, labelTexture } from './textures.js';

// Chaotic Neutral 3w2 — charming operator, honest goods, market-price morality.
const TAUNTS = [
  'I only charge what the market will bear.',
  'Aged, not outdated. There is a difference.',
  'Fine goods, fair price. The price is what I say it is.',
  'Step right up. I sell quality, not discounts.',
  'That card is pasteurized. Mine is aged. We are not the same.',
  'I would never overcharge a friend. We are not friends yet.',
  'A happy customer pays twice. It is basic arithmetic.',
  'Mind the rind, and the bottom line.',
  'I built this counter one honest wedge at a time.',
  'You look like a negotiator. I love negotiators.',
];
const CLAP_LINES = ['Beautiful play. I applaud the craftsmanship.', 'A sharp mind. I respect that.', 'Well played — almost worth the discount.'];
const ANGRY_LINES = ['Nobody slam? Then nobody gets a deal.', 'Fine. I will wipe the counter and rebuild my margins.', 'That was a strategic pause. Do not call it hesitation.'];

function mat(color, opts = {}) {
  return new THREE.MeshStandardMaterial({ color, roughness: opts.roughness ?? 0.65, metalness: opts.metalness ?? 0.05, ...opts });
}
function box(w, h, d, material, x = 0, y = 0, z = 0) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), material);
  m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true;
  return m;
}

function makeCheeseBlock() {
  // A proper round wheel of aged cheddar, with REAL through-holes.
  const R = 1.06;
  const shape = new THREE.Shape();
  shape.absarc(0, 0, R, 0, Math.PI * 2, false);

  // Holes / dents kept around the perimeter so the face stays clear
  const holes = [
    [-0.70, 0.36, 0.18], [0.72, 0.30, 0.16],
    [-0.78, -0.18, 0.17], [0.78, -0.22, 0.16],
    [-0.46, -0.56, 0.17], [0.46, -0.58, 0.16],
    [0.0, -0.74, 0.14], [-0.56, 0.72, 0.13], [0.56, 0.72, 0.12],
  ];
  for (const [hx, hy, r] of holes) {
    const h = new THREE.Path();
    h.absarc(hx, hy, r, 0, Math.PI * 2, true);
    shape.holes.push(h);
  }
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.82, bevelEnabled: true, bevelSegments: 4, steps: 1,
    bevelSize: 0.07, bevelThickness: 0.07, curveSegments: 36,
  });
  geo.center();
  const cheese = new THREE.Mesh(geo, mat(0xf2b53b, {
    map: cheeseRindTexture(), roughness: 0.58, metalness: 0.02,
  }));
  cheese.castShadow = true; cheese.receiveShadow = true;

  // Darker rind rings around both circular faces
  const rindMat = mat(0xc9841c, { roughness: 0.85 });
  for (const z of [-0.42, 0.42]) {
    const rind = new THREE.Mesh(new THREE.TorusGeometry(R - 0.02, 0.065, 10, 48), rindMat);
    rind.position.z = z; rind.castShadow = true; cheese.add(rind);
  }
  // Circumferential rind band
  const band = new THREE.Mesh(
    new THREE.CylinderGeometry(R - 0.01, R - 0.01, 0.80, 48, 1, true),
    mat(0xd98c22, { roughness: 0.82, side: THREE.DoubleSide })
  );
  band.rotation.x = Math.PI / 2; band.castShadow = true; cheese.add(band);

  // Darker inner shadow rings inside each through-hole (adds depth)
  const shadowMat = mat(0xa86a12, { roughness: 1, side: THREE.DoubleSide });
  for (const [hx, hy, r] of holes) {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(r, 0.028, 8, 20), shadowMat);
    ring.position.set(hx, hy, 0.43);
    cheese.add(ring);
  }
  return cheese;
}

function makeMustache() {
  const g = new THREE.Group();
  const m = mat(0x33241b, { roughness: 0.92 });
  // One clean central knot — no stacked strands that read as a second moustache.
  const knot = new THREE.Mesh(new THREE.SphereGeometry(0.10, 14, 10), m);
  knot.scale.set(1.5, 0.62, 0.7);
  knot.position.set(0, -0.01, 0.02);
  knot.castShadow = true;
  g.add(knot);
  for (const side of [-1, 1]) {
    // Main sweeping handlebar curl
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(side * 0.06, 0.01, 0.02),
      new THREE.Vector3(side * 0.20, -0.03, 0.05),
      new THREE.Vector3(side * 0.36, 0.02, 0.06),
      new THREE.Vector3(side * 0.49, 0.14, 0.05),
      new THREE.Vector3(side * 0.52, 0.25, 0.02),
      new THREE.Vector3(side * 0.44, 0.31, 0.0),
    ]);
    const tube = new THREE.Mesh(new THREE.TubeGeometry(curve, 26, 0.052, 9, false), m);
    tube.castShadow = true; g.add(tube);
    const tip = new THREE.Mesh(new THREE.SphereGeometry(0.05, 10, 8), m);
    tip.position.set(side * 0.44, 0.31, 0.0);
    g.add(tip);
  }
  return g;
}

function makeBrow(side) {
  // Short, thick, angled eyebrows — no bristles (they read as eyelashes on cheese).
  const g = new THREE.Group();
  const m = mat(0x3a2a1f, { roughness: 0.95 });
  const brow = new THREE.Mesh(new THREE.CapsuleGeometry(0.038, 0.20, 4, 10), m);
  brow.rotation.z = side * 0.34 - 0.18;
  brow.castShadow = true;
  g.add(brow);
  return g;
}

function makeTowel() {
  // Checkered red-and-white cloth the Banker pulls out when a deal goes badly.
  const c = document.createElement('canvas');
  c.width = 128; c.height = 128;
  const ctx = c.getContext('2d');
  const sq = 16;
  for (let y = 0; y < 128; y += sq) {
    for (let x = 0; x < 128; x += sq) {
      ctx.fillStyle = ((x / sq + y / sq) % 2) ? '#d9534f' : '#ead9b8';
      ctx.fillRect(x, y, sq, sq);
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  const g = new THREE.Group();
  const cloth = new THREE.Mesh(new THREE.PlaneGeometry(0.44, 0.34),
    new THREE.MeshStandardMaterial({ map: tex, side: THREE.DoubleSide, roughness: 0.95 }));
  cloth.castShadow = true;
  g.add(cloth);
  g.visible = false;
  return g;
}

function makeGlove(side) {
  const g = new THREE.Group();
  const white = mat(0xefe3c6, { roughness: 0.7 });
  const cuff = mat(0x253b3a, { roughness: 0.8 });
  g.add(box(0.28, 0.30, 0.17, white, 0, 0, 0));
  g.add(box(0.30, 0.10, 0.19, cuff, 0, -0.18, 0));
  // pointing index + folded fingers
  g.add(box(0.08, 0.32, 0.09, white, -side * 0.06, 0.26, 0.03));
  for (let i = 0; i < 3; i++) {
    g.add(box(0.07, 0.17 - i * 0.02, 0.08, white, side * (0.04 + i * 0.06), 0.16 - i * 0.02, 0.02));
  }
  return g;
}

function makeArm(side, sleeveMat, prop = null) {
  const arm = new THREE.Group();
  arm.add(box(0.56, 0.18, 0.18, sleeveMat, side * 0.28, 0, 0));
  const cuff = box(0.09, 0.20, 0.20, mat(0xf3e7d0), side * 0.56, 0, 0);
  arm.add(cuff);
  const glove = makeGlove(side);
  glove.position.set(side * 0.72, -0.02, 0.06);
  arm.add(glove);
  if (prop) { prop.position.set(side * 0.72, -0.05, 0.22); arm.add(prop); }
  return { arm, glove };
}

function makeBossUniform() {
  // Boss attire for Tier 0: pinstripe jacket, cream shirt, long red tie,
  // lapels, gold tie clip and "BOSS" badge. Sits between the moustache and
  // the counter so it reads clearly from the default camera.
  const g = new THREE.Group();
  const pin = mat(0x2d3a4a, { map: pinstripeTexture(), roughness: 0.75 });
  const shirt = mat(0xefe3c6, { roughness: 0.85 });
  const red = mat(0xc0392b, { roughness: 0.5 });
  const brass = mat(0xc9a349, { metalness: 0.65, roughness: 0.3 });

  // Jacket front across the lower wheel, with a cream shirt V in the middle.
  g.add(box(1.62, 0.62, 0.10, pin, 0, -0.12, 0.50));
  const shirtV = new THREE.Mesh(new THREE.ConeGeometry(0.32, 0.52, 3), shirt);
  shirtV.rotation.x = Math.PI; shirtV.position.set(0, 0.04, 0.56); g.add(shirtV);
  // Angled lapels
  for (const side of [-1, 1]) {
    const lapel = box(0.28, 0.46, 0.06, pin, side * 0.28, 0.02, 0.57);
    lapel.rotation.z = side * 0.32; g.add(lapel);
    g.add(box(0.20, 0.06, 0.16, brass, side * 0.78, 0.16, 0.24)); // epaulets
    const btn = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.025, 10), brass);
    btn.rotation.x = Math.PI / 2; btn.position.set(side * 0.52, -0.20, 0.57); g.add(btn);
  }
  // Long red tie: Windsor knot, tapered blade, gold clip
  g.add(box(0.16, 0.11, 0.07, red, 0, 0.11, 0.60));
  g.add(box(0.15, 0.20, 0.05, red, 0, -0.02, 0.60));
  const blade = box(0.22, 0.26, 0.05, red, 0, -0.23, 0.60);
  g.add(blade);
  const tip = new THREE.Mesh(new THREE.ConeGeometry(0.155, 0.12, 4), red);
  tip.rotation.x = Math.PI; tip.rotation.y = Math.PI / 4;
  tip.position.set(0, -0.42, 0.60); g.add(tip);
  g.add(box(0.26, 0.035, 0.06, brass, 0, -0.20, 0.63));
  // Boss badge on the left lapel
  const badge = box(0.34, 0.15, 0.04,
    new THREE.MeshStandardMaterial({ map: labelTexture('BOSS', 'THE BARON', '#f4cd68', '#253b3a', 512, 160) }),
    -0.55, -0.04, 0.59);
  g.add(badge);
  return g;
}

function makeDeliHat() {
  const g = new THREE.Group();
  const white = mat(0xefe3c6);
  const band = mat(0xd97a6c);
  const crown = new THREE.Mesh(new THREE.CylinderGeometry(0.44, 0.40, 0.22, 20), white);
  crown.position.y = 0.11; crown.castShadow = true; g.add(crown);
  const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.52, 0.52, 0.04, 22), band);
  brim.castShadow = true; g.add(brim);
  return g;
}

function makeBowler() {
  const g = new THREE.Group();
  const felt = mat(0x2b2a33, { roughness: 0.85 });
  const crown = new THREE.Mesh(new THREE.SphereGeometry(0.40, 20, 14, 0, Math.PI * 2, 0, Math.PI / 2), felt);
  crown.scale.y = 1.15; crown.position.y = 0.04; crown.castShadow = true; g.add(crown);
  const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.54, 0.54, 0.05, 24), felt);
  brim.castShadow = true; g.add(brim);
  const badge = new THREE.Mesh(new THREE.CylinderGeometry(0.10, 0.10, 0.06, 8), mat(0xf2b53b, { metalness: 0.4 }));
  badge.rotation.x = Math.PI / 2; badge.position.set(0, 0.20, 0.37); g.add(badge);
  return g;
}

function makeHeadlamp() {
  const g = new THREE.Group();
  g.add(box(0.52, 0.10, 0.10, mat(0x253b3a), 0, 0, 0));
  const lamp = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.12, 14), mat(0xf4cd68, { emissive: 0xf4cd68, emissiveIntensity: 0.6 }));
  lamp.rotation.x = Math.PI / 2; lamp.position.set(0, 0, 0.08); g.add(lamp);
  return g;
}

function makeWedgeCrown() {
  const g = new THREE.Group();
  const gold = mat(0xf4cd68, { metalness: 0.6, roughness: 0.3 });
  const base = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.38, 0.10, 16), gold);
  g.add(base);
  for (let i = 0; i < 3; i++) {
    const w = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.30, 4), mat(0xf2b53b));
    w.position.set((i - 1) * 0.22, 0.18, 0); w.rotation.y = Math.PI / 4; g.add(w);
  }
  return g;
}

function makeClipboard() {
  const g = new THREE.Group();
  g.add(box(0.34, 0.44, 0.04, mat(0x9b6b3e), 0, 0, 0));
  g.add(box(0.28, 0.36, 0.02, mat(0xf6f1e2), 0, 0, 0.03));
  g.add(box(0.12, 0.05, 0.05, mat(0xc9a349, { metalness: 0.6 }), 0, 0.20, 0.04));
  return g;
}

function makeCane() {
  const g = new THREE.Group();
  const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 1.3, 10), mat(0x3a2818));
  rod.position.y = -0.55; g.add(rod);
  const knob = new THREE.Mesh(new THREE.SphereGeometry(0.075, 14, 10), mat(0xf4cd68, { metalness: 0.7, roughness: 0.25 }));
  knob.position.y = 0.10; g.add(knob);
  return g;
}

export function createBanker(scene, pos) {
  const root = new THREE.Group();
  root.position.copy(pos);
  scene.add(root);

  // Legs & shoes (pinstripe trousers)
  const trouser = mat(0x2d3a4a, { map: pinstripeTexture() });
  const shoe = mat(0x1d2224, { roughness: 0.35, metalness: 0.15 });
  for (const sx of [-0.36, 0.36]) {
    root.add(box(0.28, 0.52, 0.28, trouser, sx, 0.28, 0));
    const foot = box(0.34, 0.14, 0.48, shoe, sx, 0.07, 0.09);
    root.add(foot);
  }

  // Body pivot (bobs & leans)
  const body = new THREE.Group();
  body.position.set(0, 1.48, 0);
  root.add(body);

  const cheese = makeCheeseBlock();
  cheese.scale.setScalar(1.02); // keep it a true round wheel
  body.add(cheese);

  // Face on the cut front face
  const face = new THREE.Group();
  face.position.set(0, 0.30, 0.50);
  body.add(face);
  const white = mat(0xfcf9ef);
  const ink = mat(0x1b2a2a);
  const eyes = [];
  for (const ex of [-0.24, 0.24]) {
    const eye = new THREE.Group();
    eye.position.set(ex, 0.18, 0);
    const sclera = new THREE.Mesh(new THREE.SphereGeometry(0.13, 16, 12), white);
    sclera.scale.set(1, 1.15, 0.45); eye.add(sclera);
    const pupil = new THREE.Mesh(new THREE.SphereGeometry(0.055, 12, 10), ink);
    pupil.position.set(0, 0, 0.055); eye.add(pupil);
    face.add(eye); eyes.push({ eye, pupil });
  }
  const browL = makeBrow(-1);
  const browR = makeBrow(1);
  browL.position.set(-0.25, 0.38, 0.035);
  browR.position.set(0.25, 0.38, 0.035);
  face.add(browL, browR);
  const mustache = makeMustache();
  mustache.position.set(0, -0.02, 0.05);
  mustache.scale.setScalar(1.22);
  face.add(mustache);

  // Butter-sweat beads: appear only when the Banker is rattled.
  const sweat = [];
  for (let i = 0; i < 6; i++) {
    const drop = new THREE.Mesh(new THREE.SphereGeometry(0.045, 8, 6),
      mat(0xf4cd68, { roughness: 0.25, emissive: 0xe8a52c, emissiveIntensity: 0.25 }));
    drop.position.set(-0.62 + (i % 3) * 0.62, 0.14 + Math.floor(i / 3) * 0.28, 0.42);
    drop.visible = false;
    drop.userData.phase = i * 0.7;
    face.add(drop);
    sweat.push(drop);
  }
  const mouth = box(0.14, 0.03, 0.03, ink, 0, -0.16, 0.02);
  face.add(mouth);

  // Brass cash-register / belly badge
  const brass = mat(0xc9a349, { metalness: 0.65, roughness: 0.3 });
  const belly = new THREE.Group();
  belly.position.set(0, -0.60, 0.58);
  body.add(belly);
  belly.add(box(0.64, 0.34, 0.14, brass, 0, 0, 0));
  const screenMat = new THREE.MeshStandardMaterial({ map: labelTexture('BARON', 'AGED CHEDDAR', '#19372e', '#c9a349'), roughness: 0.4 });
  belly.add(box(0.52, 0.24, 0.03, screenMat, 0, 0, 0.08));
  // gold waistcoat buttons
  for (let i = 0; i < 3; i++) {
    const btn = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.03, 12), brass);
    btn.rotation.x = Math.PI / 2;
    btn.position.set(0.44, 0.15 - i * 0.22, 0.42);
    body.add(btn);
  }

  // Tier uniforms container
  const uniforms = [];
  const arms = [];
  let leftArm, rightArm;

  const uniformMats = [
    { sleeve: mat(0x2d3a4a, { map: pinstripeTexture() }), vest: mat(0xefe3c6, { roughness: 0.85 }) },
    { sleeve: mat(0x2d3a4a), vest: mat(0xe67e22, { roughness: 0.6 }) },
    { sleeve: mat(0x6b2434, { roughness: 0.6 }), vest: mat(0x2d3a4a, { map: pinstripeTexture() }) },
    { sleeve: mat(0x5e2a78, { roughness: 0.5 }), vest: mat(0xf4cd68, { metalness: 0.4, roughness: 0.35 }) },
  ];

  for (let t = 0; t < 4; t++) {
    const u = new THREE.Group();
    u.visible = t === 0;
    body.add(u);
    uniforms.push(u);
    const um = uniformMats[t];

    if (t === 0) {
      u.add(makeBossUniform());
      const hat = makeDeliHat(); hat.position.set(0.36, 1.06, -0.05); hat.rotation.z = -0.16; u.add(hat);
    } else if (t === 1) {
      // Hi-vis backroom foreman vest + reflective bands
      u.add(box(1.26, 0.88, 0.07, um.vest, 0, -0.34, 0.50));
      u.add(box(1.28, 0.10, 0.08, mat(0xe8ecec, { metalness: 0.3 }), 0, -0.18, 0.52));
      u.add(box(1.28, 0.10, 0.08, mat(0xe8ecec, { metalness: 0.3 }), 0, -0.58, 0.52));
      const lamp = makeHeadlamp(); lamp.position.set(0, 0.82, 0.42); u.add(lamp);
    } else if (t === 2) {
      // Robber-baron tailcoat + cravat + monocle
      u.add(box(1.28, 0.96, 0.08, um.vest, 0, -0.30, 0.49));
      u.add(box(0.20, 0.60, 0.09, mat(0x6b2434), -0.72, -0.42, 0.16));
      u.add(box(0.20, 0.60, 0.09, mat(0x6b2434), 0.72, -0.42, 0.16));
      u.add(box(0.16, 0.26, 0.06, mat(0xf3e7d0), 0, -0.24, 0.53)); // cravat
      const bowler = makeBowler(); bowler.position.set(0.36, 0.94, -0.04); bowler.rotation.z = -0.12; u.add(bowler);
      // monocle over right eye
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.15, 0.022, 10, 24), brass);
      ring.position.set(0.24, 0.34, 0.54); u.add(ring);
    } else {
      // Gilded Life tycoon coat + sash + wedge crown
      u.add(box(1.34, 1.02, 0.08, um.vest, 0, -0.28, 0.49));
      const sash = box(0.18, 1.10, 0.10, mat(0x8d4db3), 0, -0.26, 0.54);
      sash.rotation.z = 0.52; u.add(sash);
      for (const sx of [-0.72, 0.72]) {
        u.add(box(0.30, 0.12, 0.30, brass, sx, 0.55, 0)); // epaulets
      }
      const crown = makeWedgeCrown(); crown.position.set(0, 1.02, 0); u.add(crown);
      // pocket watch chain
      const chain = new THREE.Mesh(new THREE.TorusGeometry(0.28, 0.015, 8, 24, Math.PI), brass);
      chain.position.set(0.30, -0.30, 0.56); chain.rotation.z = -0.3; u.add(chain);
    }

    const props = t === 1 ? makeClipboard() : t === 2 ? makeCane() : null;
    leftArm = makeArm(-1, um.sleeve, props);
    rightArm = makeArm(1, um.sleeve, null);
    leftArm.arm.position.set(-0.94, -0.06, 0.12);
    rightArm.arm.position.set(0.94, -0.06, 0.12);
    const towel = makeTowel();
    towel.position.set(-0.72, -0.16, 0.18);
    towel.rotation.x = -0.35;
    leftArm.arm.add(towel);
    u.add(leftArm.arm, rightArm.arm);
    arms.push({ leftArm, rightArm, towel });
  }

  let slapT = 0, mustacheT = 0, talkT = 0, lastTaunt = -1, tier = 0;
  let mood = 'idle', moodT = 0, impatient = false;
  let sayFn = () => {};

  function onSay(fn) { sayFn = fn; }
  function setTier(t) {
    tier = ((t % uniforms.length) + uniforms.length) % uniforms.length;
    uniforms.forEach((u, i) => { u.visible = i === tier; });
  }
  function taunt() {
    let idx = Math.floor(Math.random() * TAUNTS.length);
    if (idx === lastTaunt) idx = (idx + 1) % TAUNTS.length;
    lastTaunt = idx;
    sayFn(TAUNTS[idx]);
    talkT = 2.4; mustacheT = 1.4;
  }
  function slap() { slapT = 0.45; }
  function setImpatient(v) {
    impatient = !!v;
    if (impatient && mood !== 'clap' && mood !== 'angry') { mood = 'impatient'; moodT = 0; }
  }
  function pick(list) { return list[Math.floor(Math.random() * list.length)]; }
  function clap() {
    mood = 'clap'; moodT = 0; impatient = false;
    sayFn(pick(CLAP_LINES)); talkT = 2.2; mustacheT = 1.4;
  }
  function angry() {
    mood = 'angry'; moodT = 0; impatient = false;
    sayFn(pick(ANGRY_LINES)); talkT = 2.4;
  }
  function celebrate() {
    mood = 'celebrate'; moodT = 0; impatient = false;
    sayFn(pick(['MATCH! Mind the rind!', 'Exactly the price I had in mind.', 'A deal beautifully aged.']));
    talkT = 2.0; mustacheT = 1.2;
  }
  function reactToCall(type) {
    const excited = type === 'vice' || type === 'action';
    body.scale.setScalar(excited ? 1.05 : 1);
    eyes.forEach(e => e.pupil.scale.setScalar(excited ? 1.35 : 1));
  }
  function reactionDelay(t) {
    const idx = ((t ?? tier) % 4 + 4) % 4;
    const base = [0.95, 0.82, 0.68, 0.55][idx] ?? 0.95;
    return base + Math.random() * 0.32;
  }

  function update(dt, time, active) {
    moodT += dt;
    // Idle: slow breathing, lazy sway, occasional tilt — never a frozen statue.
    body.position.y = 1.48 + Math.sin(time * 1.7) * 0.045 + Math.sin(time * 0.45) * 0.02;
    body.rotation.y = Math.sin(time * 0.55) * 0.10;
    body.rotation.z = Math.sin(time * 0.38 + 1.2) * 0.045;
    body.rotation.x = Math.sin(time * 0.31) * 0.02;

    const angryU = mood === 'angry' ? Math.max(0, 1 - moodT / 1.6) : 0;
    const clapU = mood === 'clap' ? Math.max(0, 1 - moodT / 1.1) : 0;
    const cheerU = mood === 'celebrate' ? Math.max(0, 1 - moodT / 1.2) : 0;

    // Brows: raised when impatient, lowered when annoyed.
    const browLift = impatient ? 0.20 : angryU ? -0.24 : 0;
    browL.rotation.z = -0.18 + browLift + Math.sin(time * 0.9) * 0.02;
    browR.rotation.z = 0.34 - browLift + Math.sin(time * 0.8 + 1) * 0.02;

    for (const a of arms) {
      const L = a.leftArm.arm, R = a.rightArm.arm;
      // Independent idle rhythms — left fidgets, right gestures.
      L.rotation.set(Math.sin(time * 0.9) * 0.05, Math.sin(time * 0.6) * 0.06, Math.sin(time * 1.4) * 0.10);
      R.rotation.set(Math.sin(time * 1.25 + 1) * 0.07, Math.sin(time * 0.8 + 2) * 0.05, Math.sin(time * 1.05 + 0.5) * 0.06);
      L.position.set(-0.94, -0.06, 0.12);
      R.position.set(0.94, -0.06, 0.12);
      a.leftArm.glove.rotation.z = Math.sin(time * 2.1) * 0.12;
      a.rightArm.glove.rotation.x = Math.sin(time * 1.7 + 1) * 0.10;
      if (a.towel) a.towel.visible = angryU > 0;

      if (impatient) {
        // left hand checks an imaginary pocket watch, right hand taps rapidly
        L.rotation.x -= 0.28; L.rotation.z += Math.sin(time * 7) * 0.12;
        R.rotation.z -= 0.2; R.rotation.x += Math.sin(time * 9) * 0.08;
      }
      if (clapU > 0) {
        const c = clapU * Math.abs(Math.sin(moodT * 13));
        L.position.x = -0.94 + 0.46 * clapU; R.position.x = 0.94 - 0.46 * clapU;
        L.rotation.y += 0.85 * clapU + c * 0.15; R.rotation.y -= 0.85 * clapU + c * 0.15;
        L.rotation.z += c * 0.25; R.rotation.z -= c * 0.25;
      }
      if (cheerU > 0) {
        R.rotation.x -= 0.9 * cheerU;          // tipping an imaginary hat
        L.rotation.y += 0.6 * cheerU;          // sweeping the counter
      }
      if (angryU > 0) {
        L.rotation.x -= 1.0 * angryU;          // towel wipe
        L.position.z += 0.34 * angryU;
        R.rotation.z -= 0.55 * angryU;         // hand on hip
      }
    }

    const activeArms = arms[tier];
    if (slapT > 0) {
      slapT -= dt;
      const u = Math.max(0, slapT / 0.45);
      activeArms.rightArm.arm.rotation.x -= 1.25 * u;
      activeArms.rightArm.arm.position.z += (1 - u) * 0.55;
    }

    // Butter sweat only when rattled.
    sweat.forEach((drop, i) => {
      drop.visible = impatient || angryU > 0;
      if (drop.visible) {
        drop.position.y = 0.14 + Math.floor(i / 3) * 0.28 + Math.sin(time * 3 + drop.userData.phase) * 0.03;
      }
    });

    if (mustacheT > 0) {
      mustacheT -= dt;
      mustache.rotation.z = Math.sin(mustacheT * 16) * 0.22 * Math.min(1, mustacheT);
    } else mustache.rotation.z *= 0.9;

    eyes.forEach((e, i) => {
      e.pupil.position.x = Math.sin(time * (1.0 + i * 0.2)) * 0.025;
      e.pupil.position.y = Math.sin(time * 0.8 + i) * 0.012;
      e.pupil.scale.lerp(new THREE.Vector3(1, 1, 1), dt * 4);
    });
    body.scale.lerp(new THREE.Vector3(1, 1, 1), dt * 4);
    if (talkT > 0) talkT -= dt;
    if (active && talkT <= 0 && Math.random() < dt * 0.05) taunt();
  }

  return {
    root, onSay, setTier, taunt, slap, celebrate, clap, angry, setImpatient,
    reactToCall, reactionDelay, update,
  };
}
