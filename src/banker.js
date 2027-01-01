import * as THREE from 'three';
import { cheeseRindTexture, pinstripeTexture, labelTexture } from './textures.js';

const TAUNTS = [
  'Aged twelve months. Sharper than you.',
  'A little cheddar goes a long way.',
  'The wheel always turns... in my favor.',
  'Careful. That lifestyle has a rind.',
  'I have 118 lives. How many do you have?',
  'MATCH! Mind the rind!',
  'Your hand is looking... pasteurized.',
  'I never procrastinate. I delegate.',
  'Step right up to the deli counter of destiny.',
];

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
  const hi = mat(0x4a3527, { roughness: 0.9 });
  // Full central knot made of overlapping strand tubes
  for (let i = -2; i <= 2; i++) {
    const knot = new THREE.Mesh(new THREE.TorusGeometry(0.07 + i * 0.005, 0.018, 8, 14), i % 2 ? hi : m);
    knot.position.set(i * 0.035, -0.01, 0.02);
    knot.rotation.z = i * 0.18;
    g.add(knot);
  }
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
    // A couple of thinner stray hairs riding above the main curl
    for (const off of [-0.035, 0.035]) {
      const strand = new THREE.CatmullRomCurve3([
        new THREE.Vector3(side * 0.14, 0.01 + off, 0.05),
        new THREE.Vector3(side * 0.32, 0.05 + off, 0.07),
        new THREE.Vector3(side * 0.47, 0.18 + off, 0.04),
        new THREE.Vector3(side * 0.45, 0.27 + off, 0.01),
      ]);
      const st = new THREE.Mesh(new THREE.TubeGeometry(strand, 18, 0.014, 6, false), hi);
      g.add(st);
    }
    const tip = new THREE.Mesh(new THREE.SphereGeometry(0.05, 10, 8), m);
    tip.position.set(side * 0.44, 0.31, 0.0);
    g.add(tip);
  }
  return g;
}

function makeBrow(side) {
  const g = new THREE.Group();
  const m = mat(0x33241b, { roughness: 0.95 });
  const hi = mat(0x5a4433, { roughness: 0.9 });
  // Arched, slightly irregular brow built from a Catmull-Rom curve
  const curve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-side * 0.16, -0.01, 0),
    new THREE.Vector3(-side * 0.09, 0.045, 0.01),
    new THREE.Vector3(0, 0.07, 0.015),
    new THREE.Vector3(side * 0.09, 0.055, 0.01),
    new THREE.Vector3(side * 0.17, -0.015, 0),
  ]);
  const brow = new THREE.Mesh(new THREE.TubeGeometry(curve, 22, 0.032, 8, false), m);
  brow.castShadow = true; g.add(brow);
  // A few short bristle hairs give the brow texture
  for (let i = -2; i <= 2; i++) {
    const p = curve.getPoint((i + 2) / 4);
    const hair = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.002, 0.07, 5), hi);
    hair.position.set(p.x, p.y + 0.045, p.z);
    hair.rotation.z = side * (0.25 + i * 0.07);
    g.add(hair);
  }
  return g;
}

function makeGlove(side) {
  const g = new THREE.Group();
  const white = mat(0xfaf6ea, { roughness: 0.7 });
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

function makeDeliHat() {
  const g = new THREE.Group();
  const white = mat(0xfbf7ea);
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
    { sleeve: mat(0xf3e7d0), vest: mat(0xfbf7ea, { roughness: 0.85 }) },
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

    // Apron / vest over the cheese front (leaves face visible)
    if (t === 0) {
      // Striped deli apron (kept below the mustache)
      const apron = box(1.24, 0.64, 0.07, um.vest, 0, -0.56, 0.50);
      u.add(apron);
      for (const sx of [-0.46, -0.24, 0.24, 0.46]) {
        u.add(box(0.06, 0.64, 0.08, mat(0xd97a6c), sx, -0.56, 0.52));
      }
      const badge = box(0.32, 0.14, 0.04, new THREE.MeshStandardMaterial({ map: labelTexture('BARON', 'DELI', '#faf6ea', '#d97a6c') }), 0, -0.40, 0.55);
      u.add(badge);
      const hat = makeDeliHat(); hat.position.set(0.36, 1.06, -0.05); hat.rotation.z = -0.16; u.add(hat);
      // Red bow tie under mustache
      u.add(box(0.20, 0.12, 0.06, mat(0xd97a6c), -0.12, -0.12, 0.53));
      u.add(box(0.20, 0.12, 0.06, mat(0xd97a6c), 0.12, -0.12, 0.53));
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
    u.add(leftArm.arm, rightArm.arm);
    arms.push({ leftArm, rightArm });
  }

  let slapT = 0, mustacheT = 0, talkT = 0, lastTaunt = -1, tier = 0;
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
  function slap() { slapT = 0.45; browL.rotation.z = -0.3; browR.rotation.z = 0.3; }
  function celebrate() { sayFn('MATCH! Mind the rind!'); talkT = 2.0; mustacheT = 1.2; }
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
    body.position.y = 1.48 + Math.sin(time * 2.0) * 0.035;
    body.rotation.y = Math.sin(time * 0.7) * 0.06;
    browL.rotation.z = 0; browR.rotation.z = 0;
    for (const a of arms) {
      a.leftArm.arm.rotation.z = Math.sin(time * 1.4) * 0.08;
      a.rightArm.arm.rotation.x = Math.sin(time * 1.6) * 0.08;
      a.rightArm.arm.position.z = 0.12;
    }
    const activeArms = arms[tier];
    if (slapT > 0) {
      slapT -= dt;
      const u = Math.max(0, slapT / 0.45);
      activeArms.rightArm.arm.rotation.x = -1.25 * u;
      activeArms.rightArm.arm.position.z = 0.12 + (1 - u) * 0.62;
    }
    if (mustacheT > 0) {
      mustacheT -= dt;
      mustache.rotation.z = Math.sin(mustacheT * 18) * 0.22 * Math.min(1, mustacheT);
    } else mustache.rotation.z *= 0.9;

    eyes.forEach(e => {
      e.pupil.position.x = Math.sin(time * 1.2) * 0.02;
      e.pupil.scale.lerp(new THREE.Vector3(1, 1, 1), dt * 4);
    });
    body.scale.lerp(new THREE.Vector3(1, 1, 1), dt * 4);
    if (talkT > 0) talkT -= dt;
    if (active && talkT <= 0 && Math.random() < dt * 0.05) taunt();
  }

  return { root, onSay, setTier, taunt, slap, celebrate, reactToCall, reactionDelay, update };
}
