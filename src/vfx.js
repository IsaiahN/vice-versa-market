import * as THREE from 'three';

/**
 * Reward VFX — the Coin Master "coins fly from reels to counter" lesson:
 * make cause and effect visible. All particles are instanced.
 */
export function createVFX(scene, camera) {
  const COIN_MAX = 48, CONFETTI_MAX = 64, STEAM_MAX = 28;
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
  // Soft white puffs for the hero-machine "job done" vent.
  const steam = new THREE.InstancedMesh(new THREE.SphereGeometry(0.075, 8, 6),
    new THREE.MeshBasicMaterial({ color: 0xfffaf0, transparent: true, opacity: 0.55, depthWrite: false }), STEAM_MAX);
  coins.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  confetti.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  steam.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  scene.add(coins, confetti, steam);

  const coinP = [], confP = [], cardP = [], steamP = [];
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

  function spawnSteam(at, n = 12) {
    for (let i = 0; i < n && steamP.length < STEAM_MAX; i++) {
      steamP.push({
        p: at.clone().add(new THREE.Vector3((Math.random() - 0.5) * 0.5, Math.random() * 0.08, (Math.random() - 0.5) * 0.3)),
        v: new THREE.Vector3((Math.random() - 0.5) * 0.35, 0.6 + Math.random() * 0.5, (Math.random() - 0.5) * 0.3),
        life: 0, max: 1.1 + Math.random() * 0.5,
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

  // Floating reward number — the High Roller "giant payout" lesson.
  const numberCache = new Map();
  const rewardPops = [];
  function rewardTexture(text, good) {
    const key = text + (good ? 'g' : 'b');
    if (numberCache.has(key)) return numberCache.get(key);
    const c = document.createElement('canvas');
    c.width = 512; c.height = 256;
    const ctx = c.getContext('2d');
    const fill = good ? '#f4cd68' : '#d97a6c';
    const ink = '#253b3a';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    // small ticket label
    ctx.font = '700 34px "Special Elite", monospace';
    ctx.fillStyle = '#f6f0e0';
    ctx.fillText(good ? 'BALANCE +' : 'BALANCE −', 256, 52);
    // big number with thick outline, like the card art
    ctx.font = '900 132px "Bowlby One SC", "Trebuchet MS", sans-serif';
    ctx.lineWidth = 14; ctx.lineJoin = 'round';
    ctx.strokeStyle = ink; ctx.strokeText(text, 256, 148);
    ctx.fillStyle = fill; ctx.fillText(text, 256, 148);
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.minFilter = THREE.LinearMipmapLinearFilter;
    tex.magFilter = THREE.LinearFilter;
    tex.anisotropy = 16;
    tex.needsUpdate = true;
    numberCache.set(key, tex);
    return tex;
  }
  function spawnRewardNumber(at, amount, good = true) {
    const text = `${amount >= 0 ? '+' : '−'}${Math.abs(amount)}`;
    const mat = new THREE.SpriteMaterial({ map: rewardTexture(text, good), transparent: true, depthTest: false, depthWrite: false, toneMapped: false });
    const sprite = new THREE.Sprite(mat);
    sprite.scale.set(2.0, 1.0, 1);
    sprite.position.copy(at).add(new THREE.Vector3(1.6, 1.25, 0.4));
    sprite.renderOrder = 30;
    scene.add(sprite);
    rewardPops.push({ sprite, life: 0, max: 1.6, baseY: sprite.position.y, drift: (Math.random() - 0.5) * 0.5 });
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

    // steam puffs rise, swell, then shrink away
    for (let i = steamP.length - 1; i >= 0; i--) {
      const p = steamP[i];
      p.life += dt;
      p.v.y -= 0.12 * dt;
      p.p.addScaledVector(p.v, dt);
      if (p.life >= p.max) steamP.splice(i, 1);
    }
    for (let i = 0; i < STEAM_MAX; i++) {
      if (i < steamP.length) {
        const p = steamP[i];
        const u = p.life / p.max;
        const s = (0.45 + u * 1.5) * (u > 0.72 ? Math.max(0, (1 - u) / 0.28) : 1);
        dummy.position.copy(p.p);
        dummy.rotation.set(0, p.life * 0.8, 0);
        dummy.scale.setScalar(s);
      } else {
        dummy.position.set(0, -999, 0); dummy.scale.setScalar(0);
      }
      dummy.updateMatrix(); steam.setMatrixAt(i, dummy.matrix);
    }
    steam.instanceMatrix.needsUpdate = true;

    // reward numbers rise, swell then fade
    for (let i = rewardPops.length - 1; i >= 0; i--) {
      const p = rewardPops[i];
      p.life += dt;
      const u = p.life / p.max;
      if (u >= 1) {
        scene.remove(p.sprite);
        p.sprite.material.dispose();
        rewardPops.splice(i, 1);
        continue;
      }
      p.sprite.position.y = p.baseY + u * 0.9;
      p.sprite.position.x += p.drift * dt;
      const pop = u < 0.18 ? 0.6 + (u / 0.18) * 0.55 : 1.15 - (u - 0.18) * 0.12;
      p.sprite.scale.set(2.0 * pop, 1.0 * pop, 1);
      p.sprite.material.opacity = u > 0.6 ? Math.max(0, (1 - u) / 0.4) : 1;
    }

    if (shake > 0) {
      shake -= dt / shakeDecay * shake;
      if (shake < 0.002) shake = 0;
      camera.position.x += (Math.random() - 0.5) * shake;
      camera.position.y += (Math.random() - 0.5) * shake;
    }
  }

  return { spawnCoins, spawnCards, spawnConfetti, spawnSteam, spawnRewardNumber, flash, shakeScreen, update };
}
