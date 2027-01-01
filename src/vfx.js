import * as THREE from 'three';

/**
 * Reward VFX — the Coin Master "coins fly from reels to counter" lesson:
 * make cause and effect visible. All particles are instanced.
 */
export function createVFX(scene, camera) {
  const COIN_MAX = 48, CONFETTI_MAX = 64;
  const coinGeo = new THREE.CylinderGeometry(0.09, 0.09, 0.02, 12);
  const coinMat = new THREE.MeshStandardMaterial({ color: 0xf4cd68, metalness: 0.65, roughness: 0.28, emissive: 0x6b4a05, emissiveIntensity: 0.25 });
  const confGeo = new THREE.BoxGeometry(0.09, 0.09, 0.012);
  const confMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.7 });
  const cards = new THREE.InstancedMesh(new THREE.BoxGeometry(0.22, 0.32, 0.012),
    new THREE.MeshStandardMaterial({ color: 0xf3e7d0, roughness: 0.6 }), 16);
  cards.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  scene.add(cards);

  const coins = new THREE.InstancedMesh(coinGeo, coinMat, COIN_MAX);
  const confetti = new THREE.InstancedMesh(confGeo, confMat, CONFETTI_MAX);
  coins.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  confetti.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  scene.add(coins, confetti);

  const coinP = [], confP = [], cardP = [];
  const dummy = new THREE.Object3D();
  const col = new THREE.Color();
  let shake = 0, shakeDecay = 0;
  const flashEl = document.createElement('div');
  flashEl.style.cssText = 'position:absolute;inset:0;pointer-events:none;z-index:15;opacity:0;transition:opacity .18s;';
  document.getElementById('app').appendChild(flashEl);

  function hudTarget() {
    return new THREE.Vector3(0.88, 0.94, 0.6).unproject(camera);
  }

  function spawnCoins(from, n = 12, tint = 0xf4cd68) {
    const target = hudTarget();
    for (let i = 0; i < n && coinP.length < COIN_MAX; i++) {
      const dir = target.clone().sub(from).multiplyScalar(0.55 + Math.random() * 0.35);
      dir.x += (Math.random() - 0.5) * 3.2;
      dir.y += 2.5 + Math.random() * 2.2;
      dir.z += (Math.random() - 0.5) * 2.0;
      coinP.push({ p: from.clone().add(new THREE.Vector3((Math.random() - 0.5) * 0.5, 0.1, (Math.random() - 0.5) * 0.4)), v: dir, life: 0, max: 0.85 + Math.random() * 0.3, spin: Math.random() * 8, color: tint });
    }
  }

  function spawnCards(from, n = 4) {
    for (let i = 0; i < n && cardP.length < 16; i++) {
      cardP.push({
        p: from.clone(),
        v: new THREE.Vector3((Math.random() - 0.5) * 4, 2.5 + Math.random() * 2, (Math.random() - 0.5) * 2.5),
        life: 0, max: 1.0 + Math.random() * 0.4,
        spin: (Math.random() - 0.5) * 10,
      });
    }
  }

  function spawnConfetti(at, n = 28) {
    const palette = [0xf4cd68, 0xd97a6c, 0x3d9ecb, 0x7fb069, 0x8d4db3, 0xf3e7d0];
    for (let i = 0; i < n && confP.length < CONFETTI_MAX; i++) {
      confP.push({
        p: at.clone().add(new THREE.Vector3((Math.random() - 0.5) * 3, 2.6 + Math.random(), (Math.random() - 0.5) * 2)),
        v: new THREE.Vector3((Math.random() - 0.5) * 1.6, -0.6 - Math.random(), (Math.random() - 0.5) * 1.2),
        life: 0, max: 2.0 + Math.random(), spin: Math.random() * 10,
        color: palette[i % palette.length],
      });
    }
  }

  function flash(color = 'rgba(244,205,104,.32)') {
    flashEl.style.background = color;
    flashEl.style.opacity = '1';
    setTimeout(() => { flashEl.style.opacity = '0'; }, 90);
  }

  function shakeScreen(amount = 0.08) { shake = Math.max(shake, amount); shakeDecay = 0.28; }

  function update(dt) {
    // coins
    for (let i = coinP.length - 1; i >= 0; i--) {
      const p = coinP[i];
      p.life += dt;
      p.v.y -= 9.0 * dt;
      p.p.addScaledVector(p.v, dt);
      if (p.life >= p.max) { coinP.splice(i, 1); continue; }
    }
    for (let i = 0; i < COIN_MAX; i++) {
      if (i < coinP.length) {
        const p = coinP[i];
        dummy.position.copy(p.p);
        dummy.rotation.set(Math.PI / 2 + p.spin * p.life, p.spin * p.life * 0.6, 0);
        dummy.scale.setScalar(1);
        dummy.updateMatrix();
        coins.setMatrixAt(i, dummy.matrix);
        col.setHex(p.color); coins.setColorAt(i, col);
      } else {
        dummy.position.set(0, -999, 0); dummy.scale.setScalar(0); dummy.updateMatrix();
        coins.setMatrixAt(i, dummy.matrix);
      }
    }
    coins.instanceMatrix.needsUpdate = true;
    if (coins.instanceColor) coins.instanceColor.needsUpdate = true;

    // cards
    for (let i = cardP.length - 1; i >= 0; i--) {
      const p = cardP[i];
      p.life += dt; p.v.y -= 7 * dt; p.p.addScaledVector(p.v, dt);
      if (p.life >= p.max) cardP.splice(i, 1);
    }
    for (let i = 0; i < 16; i++) {
      if (i < cardP.length) {
        const p = cardP[i];
        dummy.position.copy(p.p);
        dummy.rotation.set(0.2, p.spin * p.life, p.spin * p.life * 0.4);
        dummy.scale.setScalar(1);
      } else {
        dummy.position.set(0, -999, 0); dummy.scale.setScalar(0);
      }
      dummy.updateMatrix(); cards.setMatrixAt(i, dummy.matrix);
    }
    cards.instanceMatrix.needsUpdate = true;

    // confetti
    for (let i = confP.length - 1; i >= 0; i--) {
      const p = confP[i];
      p.life += dt; p.v.y -= 2.2 * dt; p.p.addScaledVector(p.v, dt);
      if (p.life >= p.max) confP.splice(i, 1);
    }
    for (let i = 0; i < CONFETTI_MAX; i++) {
      if (i < confP.length) {
        const p = confP[i];
        dummy.position.copy(p.p);
        dummy.rotation.set(p.spin * p.life, p.spin * p.life, 0);
        dummy.scale.setScalar(1);
        dummy.updateMatrix(); confetti.setMatrixAt(i, dummy.matrix);
        col.setHex(p.color); confetti.setColorAt(i, col);
      } else {
        dummy.position.set(0, -999, 0); dummy.scale.setScalar(0); dummy.updateMatrix();
        confetti.setMatrixAt(i, dummy.matrix);
      }
    }
    confetti.instanceMatrix.needsUpdate = true;
    if (confetti.instanceColor) confetti.instanceColor.needsUpdate = true;

    if (shake > 0) {
      shake -= dt / shakeDecay * shake;
      if (shake < 0.002) shake = 0;
      camera.position.x += (Math.random() - 0.5) * shake;
      camera.position.y += (Math.random() - 0.5) * shake;
    }
  }

  return { spawnCoins, spawnCards, spawnConfetti, flash, shakeScreen, update };
}
