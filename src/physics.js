import * as THREE from 'three';

/**
 * Box3D (Erin Catto) WASM rigid-body world + custom solver layer for
 * card slap arcs, job-task placement, and prop wobble.
 * Falls back to a lightweight custom kinematic solver if WASM is unavailable.
 */
export async function createPhysics(market) {
  let b3 = null;
  let world = null;
  const pairs = [];        // { body, mesh }
  const arcs = [];         // custom solver: parabolic card flights
  const settle = [];       // custom solver: job prop placement tweens
  let usingBox3D = false;

  try {
    const mod = await import('box3d-wasm/standard');
    b3 = await mod.default({ locateFile: () => (import.meta.env.BASE_URL || './') + 'assets/box3d.wasm' });
    world = new b3.World({ gravity: { x: 0, y: -9.81, z: 0 }, enableSleep: true, enableContinuous: true });
    usingBox3D = true;

    const ground = world.createBody({ type: 'static', position: { x: 0, y: -0.1, z: 0 } });
    ground.createBox({ halfExtents: { x: 10, y: 0.1, z: 11 }, friction: 0.7 });

    const island = world.createBody({ type: 'static', position: { x: 0, y: 0.52, z: 0 } });
    island.createBox({ halfExtents: { x: 2.45, y: 0.45, z: 1.45 }, friction: 0.6 });

    // Shopping cart as a dynamic compound-ish body
    const cartBody = world.createBody({ type: 'dynamic', position: { x: 3.9, y: 0.45, z: 3.4 }, linearDamping: 0.6, angularDamping: 0.6 });
    cartBody.createBox({ halfExtents: { x: 0.55, y: 0.35, z: 0.38 }, density: 0.5, friction: 0.5, restitution: 0.2 });
    pairs.push({ body: cartBody, mesh: market.cart, offset: new THREE.Vector3(0, -0.35, 0) });
  } catch (err) {
    console.warn('[physics] Box3D WASM unavailable, using custom solver fallback:', err);
    window.__physicsError = String(err && err.stack || err);
    world = null;
  }

  function addCardBody(mesh, from) {
    const to = market.pilePos;
    const delay = 0.24;
    arcs.push({ mesh, from: from.clone(), to: to.clone(), t: 0, delay, spin: (Math.random() - 0.5) * 6, body: null });
    // A dynamic Box3D body is created when the arc finishes, so cards pile physically.
    mesh.userData.pendingBody = true;
  }

  function finalizeArc(a) {
    if (usingBox3D && world) {
      try {
        const body = world.createBody({
          type: 'dynamic',
          position: { x: a.to.x, y: a.to.y + 0.5 + Math.random() * 0.12, z: a.to.z },
          rotation: { x: 0, y: 0, z: 0, w: 1 },
          linearDamping: 0.35, angularDamping: 0.55,
        });
        body.createBox({ halfExtents: { x: 0.34, y: 0.015, z: 0.5 }, density: 0.25, friction: 0.55, restitution: 0.12 });
        pairs.push({ body, mesh: a.mesh });
      } catch (err) {
        console.warn('[physics] card body failed', err);
      }
    }
  }

  function slapPile() {
    if (!usingBox3D || !world) return;
    for (const p of pairs) {
      try {
        if (p.mesh.userData.isCard) {
          p.body.applyLinearImpulseToCenter({ x: (Math.random() - 0.5) * 0.25, y: 0.35, z: (Math.random() - 0.5) * 0.25 }, true);
        }
      } catch (_) { /* ignore */ }
    }
    nudgeCart(0.55);
  }

  function nudgeCart(strength = 1) {
    if (!usingBox3D || !world) return;
    const cartPair = pairs.find(p => p.mesh === market.cart);
    if (!cartPair) return;
    try {
      cartPair.body.applyLinearImpulseToCenter({ x: -0.4 * strength, y: 0.15 * strength, z: 0.25 * strength }, true);
      cartPair.body.applyTorque({ x: 0, y: 0.4 * strength, z: 0 }, true);
    } catch (_) { /* ignore */ }
  }

  function placeProp(prop) {
    settle.push({ prop, t: 0, from: prop.mesh.position.clone(), to: prop.targetPos.clone() });
    if (usingBox3D && world) {
      // Custom solver: give the cart a happy jolt when a job is completed
      nudgeCart(0.25);
    }
  }

  function step(dt) {
    // Custom solver: parabolic card flight
    for (let i = arcs.length - 1; i >= 0; i--) {
      const a = arcs[i];
      a.t += dt;
      if (a.t < a.delay) continue;
      const u = Math.min(1, (a.t - a.delay) / 0.22);
      a.mesh.position.lerpVectors(a.from, a.to, u);
      a.mesh.position.y += Math.sin(u * Math.PI) * 0.55;
      a.mesh.rotation.z = (1 - u) * a.spin;
      a.mesh.rotation.x = (1 - u) * 0.4;
      if (u >= 1) {
        a.mesh.rotation.set(-Math.PI / 2, 0, (Math.random() - 0.5) * 0.16);
        finalizeArc(a);
        arcs.splice(i, 1);
      }
    }

    // Custom solver: smooth prop placement tween
    for (let i = settle.length - 1; i >= 0; i--) {
      const s = settle[i];
      s.t += dt * 4.5;
      const u = Math.min(1, s.t);
      s.prop.mesh.position.lerpVectors(s.from, s.to, u);
      s.prop.mesh.position.y += Math.sin(u * Math.PI) * 0.35;
      s.prop.mesh.rotation.y += dt * 4;
      if (u >= 1) { s.prop.mesh.position.copy(s.to); settle.splice(i, 1); }
    }

    if (usingBox3D && world) {
      try { world.step(1 / 60, 2); } catch (err) { console.warn('[physics] step error', err); }
      for (const p of pairs) {
        try {
          const pos = p.body.getPosition();
          const rot = p.body.getRotation();
          p.mesh.position.set(pos.x, pos.y, pos.z);
          if (p.offset) p.mesh.position.add(p.offset);
          p.mesh.quaternion.set(rot.x, rot.y, rot.z, rot.w);
        } catch (_) { /* ignore */ }
      }
    }
  }

  return { step, addCardBody, slapPile, nudgeCart, placeProp, get engine() { return usingBox3D ? 'Box3D WASM' : 'Custom solver'; } };
}
