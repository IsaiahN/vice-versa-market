import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import decksData from './data/decks.json';
import { loadTemplates, getCardDataUrl } from './cardTextures.js';
import { createMarket } from './market.js';
import { createPhysics } from './physics.js';
import { createBanker } from './banker.js';
import { createAudio } from './audio.js';
import { createVFX } from './vfx.js';
import { createMeta } from './meta.js';
import { createGame } from './game.js';

const app = document.getElementById('app');
const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 0.78;
app.appendChild(renderer.domElement);

const scene = new THREE.Scene();
const pmrem = new THREE.PMREMGenerator(renderer);
scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
scene.environmentIntensity = 0.35;
scene.background = new THREE.Color(0x1d2c2c);
scene.fog = new THREE.Fog(0x1d2c2c, 14, 30);

const camera = new THREE.PerspectiveCamera(56, window.innerWidth / window.innerHeight, 0.1, 60);
camera.position.set(0, 2.65, 5.1);
camera.lookAt(0, 1.15, -0.8);

const hemi = new THREE.HemisphereLight(0xf0d2a0, 0x4f5f5c, 0.45);
scene.add(hemi);
const sun = new THREE.DirectionalLight(0xffd9a0, 0.95);
sun.position.set(5, 9, 6);
sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048);
sun.shadow.camera.left = -12; sun.shadow.camera.right = 12;
sun.shadow.camera.top = 12; sun.shadow.camera.bottom = -12;
scene.add(sun);

// DOM refs
const $ = (id) => document.getElementById(id);
const modal = $('modal');
const bannerEl = $('banner');
const logEl = $('log');
const handEl = $('hand');
const bankerSay = $('banker-say');
const slapBtn = $('slap');

let sayTimer = 0;
let focusLocked = false;   // manual table-focus view
let focusPulse = 0;        // brief auto zoom-in on each play
let game; // assigned in boot(); shared with UI handlers
let market; // hoisted so the HUD can read the active tier name
const ui = {
  stats(s) {
    $('stat-deck').textContent = s.deck;
    $('stat-pile').textContent = s.pile;
    $('stat-hand').textContent = s.hand;
    $('stat-score').textContent = s.score + (s.shield ? ' 🛡' : '') + (s.bonusSlam ? ' ⚡' : '');
    $('stat-banker').textContent = s.bankerScore;
    $('tier-name').textContent = market.tierName;
    const bar = $('racebar');
    if (s.mode === 'racer') {
      bar.classList.remove('hidden');
      $('race-you').textContent = s.race.player;
      $('race-bank').textContent = s.race.banker;
      $('race-fill').style.width = Math.round(s.race.player / s.race.steps * 100) + '%';
      $('race-banker-mark').style.left = Math.round(s.race.banker / s.race.steps * 100) + '%';
    } else {
      bar.classList.add('hidden');
    }
    if (s.tableInfo) ui.table(s.tableInfo);
    if (s.why) ui.why(s.why);
  },
  table(info) {
    const el = $('table-ticket');
    if (!info.lastPlay) {
      el.innerHTML = `<span class="pile-pts">ON THE TABLE</span> · Pile empty · <span class="scores">YOU <span class="you">${info.score}</span> · BANKER <span class="bank">${info.bankerScore}</span></span>`;
      return;
    }
    const p = info.lastPlay;
    const pts = p.card.points >= 0 ? `+${p.card.points}` : `${p.card.points}`;
    const who = p.who === 'player' ? 'YOU' : 'BANKER';
    const cls = p.who === 'player' ? 'who you' : 'who';
    el.innerHTML = `<span class="${cls}">${who}</span> played <span class="card-name">${p.card.text}</span> · ${p.card.type.toUpperCase()} ${pts} pts · <span class="pile-pts">PILE ${info.pile} (${info.pilePoints >= 0 ? '+' : ''}${info.pilePoints})</span><span class="scores">YOU <span class="you">${info.score}</span> · BANKER <span class="bank">${info.bankerScore}</span></span>`;
  },
  why(msg) { $('why').textContent = msg; },
  focusPulse() { focusPulse = 1.25; },
  hand(cards) {
    handEl.innerHTML = '';
    const maxW = Math.min(152, Math.floor((window.innerWidth * 0.94 - (cards.length - 1) * 10) / Math.max(1, cards.length)));
    const cardW = Math.max(74, maxW);
    const cardH = Math.round(cardW * 1.5);
    const preview = $('preview');
    preview.classList.remove('on');
    cards.forEach((card, i) => {
      const url = getCardDataUrl(card);
      const el = document.createElement('div');
      el.className = 'hand-card';
      el.dataset.cardId = card.id;
      el.style.width = cardW + 'px';
      el.style.height = cardH + 'px';
      el.style.backgroundImage = `url(${url})`;
      el.title = `${card.text} (${card.points >= 0 ? '+' : ''}${card.points})`;
      const tag = document.createElement('div');
      tag.className = 'tag';
      tag.textContent = `${i + 1} · ${card.type.toUpperCase()} ${card.points >= 0 ? '+' : ''}${card.points}`;
      el.appendChild(tag);
      el.addEventListener('mouseenter', () => {
        preview.style.backgroundImage = `url(${url})`;
        preview.innerHTML = `<div class="cap">${card.text} · ${card.points >= 0 ? '+' : ''}${card.points} pts</div>`;
        preview.classList.add('on');
      });
      el.addEventListener('mouseleave', () => preview.classList.remove('on'));
      el.addEventListener('click', () => { preview.classList.remove('on'); game.playCard(card.id, 'player'); });
      handEl.appendChild(el);
    });
  },
  call(word) {
    document.querySelectorAll('.call-word').forEach(el => {
      el.classList.toggle('active', el.dataset.type === word);
    });
    market?.boardLoop.setActive(word);
  },
  banner(msg, match) {
    bannerEl.textContent = msg;
    bannerEl.className = match ? 'match' : '';
    if (match) {
      bannerEl.style.animation = 'none';
      void bannerEl.offsetWidth;
      bannerEl.style.animation = '';
    }
  },
  log(msg) {
    const d = document.createElement('div');
    d.textContent = msg;
    logEl.prepend(d);
    while (logEl.children.length > 30) logEl.lastChild.remove();
  },
  say(msg) {
    bankerSay.textContent = msg;
    bankerSay.classList.add('on');
    sayTimer = 2.6;
  },
  slapHot(on) { slapBtn.classList.toggle('hot', on); },
  pulse() {
    const el = $('stat-score');
    el.classList.remove('pulse');
    void el.offsetWidth;
    el.classList.add('pulse');
    setTimeout(() => el.classList.remove('pulse'), 500);
  },
  job(j) {
    const el = $('job');
    if (!j) { el.classList.remove('on'); return; }
    el.classList.add('on');
    el.innerHTML = `<b>JOB (${j.done}/3)</b><br>${market.jobLabel(j.station)}<br><small>Reward: ${j.reward === 'shield' ? 'Shield' : 'Bonus Slam'}</small>`;
  },
  tierEnd(info) {
    const winner = info.winner === 'player' ? 'You cleared the tier!' : 'The Cheese-Wheel Banker takes this tier.';
    modal.classList.remove('hidden');
    modal.querySelector('.card-modal').innerHTML = `
      <h2>${info.winner === 'player' ? 'Delightful!' : 'Aged & Smug!'}</h2>
      <div class="sub">${winner}</div>
      <div class="rules">
        <b>LIFE BALANCE</b><br/>
        You: <b>${info.playerScore}</b> pts (${info.playerNeg} negative cards)<br/>
        The Banker: <b>${info.bankerScore}</b> pts (${info.bankerNeg} negative cards)<br/>
        <br/>Tie-break: fewest negative-point cards wins.
      </div>
      <button id="next-tier">${info.hasNext ? 'Enter Next Tier' : 'Play Again from Tier 1'}</button>
    `;
    $('next-tier').addEventListener('click', () => {
      modal.classList.add('hidden');
      if (info.hasNext) {
        const next = info.tier + 1;
        document.querySelectorAll('#tiers .btn').forEach(b => b.classList.toggle('active', +b.dataset.tier === next));
        applyTierAtmosphere(next);
        game.setTier(next);
      } else {
        document.querySelectorAll('#tiers .btn').forEach(b => b.classList.toggle('active', +b.dataset.tier === 0));
        applyTierAtmosphere(0);
        game.setTier(0);
      }
    });
  },
};

async function boot() {
  // Canvas-drawn signs use the web fonts; draw only after they're ready.
  try { await document.fonts.ready; } catch (_) { /* fallbacks are fine */ }
  await loadTemplates();
  market = createMarket(scene);
  const physics = await createPhysics(market);
  const banker = createBanker(scene, market.bankerPos);
  const audio = createAudio();
  const vfx = createVFX(scene, camera);
  game = createGame({ decks: decksData, market, physics, banker, audio, ui, vfx });
  const meta = createMeta({
    scene, market, game, audio,
    onTierPick(t) {
      applyTierAtmosphere(t);
      document.querySelectorAll('#tiers .btn').forEach(b => b.classList.toggle('active', +b.dataset.tier === t));
      game.setTier(t);
    },
  });
  ui.onCardWon = (card) => meta.onCardWon(card);
  ui.onTierComplete = (t) => meta.onTierComplete(t);
  banker.onSay((msg) => { ui.say(msg); audio.sfx.taunt(); });
  ui.log(`Physics: ${physics.engine}. Deck: ${decksData.master.length} cards.`);
  game.sync();
  window.__vv = { camera, scene, market, banker, physics, game, audio };

  function applyTierAtmosphere(t) {
    const sky = market.tierSky;
    scene.background = new THREE.Color(sky);
    scene.fog.color.setHex(sky);
    scene.fog.near = t === 2 ? 18 : 14;
    scene.fog.far = t === 2 ? 38 : 30;
  }
  applyTierAtmosphere(0);

  // --- VR-ready input abstraction -----------------------------------------
  // Both desktop mouse and a future XR controller feed the same ray payload:
  // { origin: Vector3, direction: Vector3, action: 'point'|'grab'|'slap' }
  const raycaster = new THREE.Raycaster();
  const ndc = new THREE.Vector2();
  function pointerRay(clientX, clientY, action = 'point') {
    ndc.x = (clientX / window.innerWidth) * 2 - 1;
    ndc.y = -(clientY / window.innerHeight) * 2 + 1;
    raycaster.setFromCamera(ndc, camera);
    return {
      origin: raycaster.ray.origin.clone(),
      direction: raycaster.ray.direction.clone(),
      action,
    };
  }
  function interact(payload) {
    raycaster.set(payload.origin, payload.direction);
    const propMeshes = market.props.filter(p => !p.done).map(p => p.mesh);
    const hits = raycaster.intersectObjects([...propMeshes, market.island, banker.root], true);
    for (const hit of hits) {
      let o = hit.object;
      while (o) {
        if (o.userData?.id) {
          const prop = market.props.find(p => p.id === o.userData.id);
          if (prop && game.handlePropClick(prop)) return 'job';
        }
        o = o.parent;
      }
      if (isDescendant(hit.object, banker.root)) { banker.taunt(); return 'taunt'; }
      if (isDescendant(hit.object, market.island) && game.slam('player')) return 'slap';
    }
    return 'none';
  }
  function isDescendant(obj, root) {
    let o = obj;
    while (o) { if (o === root) return true; o = o.parent; }
    return false;
  }
  window.__vvInteract = (clientX, clientY, action) => interact(pointerRay(clientX, clientY, action));

  renderer.domElement.addEventListener('pointerdown', (e) => {
    if (!modal.classList.contains('hidden')) return;
    interact(pointerRay(e.clientX, e.clientY, 'slap'));
  });

  // Slight mouse-look orbit + WASD nudge (centered gameplay framing preserved)
  let yaw = 0, targetYaw = 0, pitch = 0, targetPitch = 0, dragging = false, lastX = 0, lastY = 0;
  renderer.domElement.addEventListener('pointermove', (e) => {
    if (dragging) {
      targetYaw = THREE.MathUtils.clamp(targetYaw - (e.clientX - lastX) * 0.004, -0.55, 0.55);
      targetPitch = THREE.MathUtils.clamp(targetPitch - (e.clientY - lastY) * 0.003, -0.18, 0.25);
      lastX = e.clientX; lastY = e.clientY;
    }
  });
  renderer.domElement.addEventListener('pointerdown', (e) => { dragging = true; lastX = e.clientX; lastY = e.clientY; });
  window.addEventListener('pointerup', () => { dragging = false; });
  const keys = {};
  window.addEventListener('keydown', (e) => {
    keys[e.code] = true;
    if (e.code === 'Space') { e.preventDefault(); game.slam('player'); }
    const digit = /^Digit([1-9])$/.exec(e.code);
    if (digit) {
      // Hand card selection via number key
      const el = handEl.children[+digit[1] - 1];
      if (el) el.click();
    }
  });
  window.addEventListener('keyup', (e) => { keys[e.code] = false; });

  slapBtn.addEventListener('click', () => game.slam('player'));

  $('start').addEventListener('click', () => {
    modal.classList.add('hidden');
    audio.play('market');
    game.start();
  });
  $('music-btn').addEventListener('click', (e) => {
    const on = audio.toggle();
    e.target.textContent = `Music: ${on ? 'On' : 'Off'}`;
    if (on) audio.play(['market', 'upbeat', 'market', 'victories', 'march', 'vice', 'march', 'vendor', 'upbeat', 'victories'][game.state.tier]);
  });
  $('view-btn').addEventListener('click', (e) => {
    focusLocked = !focusLocked;
    e.target.textContent = focusLocked ? 'View: Table Focus' : 'View: Wide';
    e.target.classList.toggle('active', focusLocked);
  });
  $('mode-btn').addEventListener('click', (e) => {
    const next = game.state.mode === 'racer' ? 'hand' : 'racer';
    game.setMode(next);
    e.target.textContent = next === 'racer' ? 'Mode: Rush Hour' : 'Mode: Hand Race';
  });
  $('deck-btn').addEventListener('click', (e) => {
    const is118 = e.target.textContent.includes('118');
    e.target.textContent = is118 ? 'Deck: 58' : 'Deck: 118';
    game.setDeck(is118 ? 'deck1' : 'master');
  });
  document.querySelectorAll('#tiers .btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#tiers .btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      applyTierAtmosphere(+btn.dataset.tier);
      game.setTier(+btn.dataset.tier);
    });
  });

  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  const clock = new THREE.Clock();
  let t = 0;
  const camLook = new THREE.Vector3(0, 1.15, -0.8);
  function animate() {
    requestAnimationFrame(animate);
    const dt = Math.min(clock.getDelta(), 0.05);
    t += dt;
    const now = performance.now();

    yaw += (targetYaw - yaw) * dt * 6;
    pitch += (targetPitch - pitch) * dt * 6;
    const base = new THREE.Vector3(0, 2.65, 5.1);
    if (keys.KeyA) base.x -= dt * 2.4;
    if (keys.KeyD) base.x += dt * 2.4;
    if (keys.KeyW) base.z -= dt * 2.0;
    if (keys.KeyS) base.z += dt * 2.0;
    base.x = THREE.MathUtils.clamp(base.x, -3.2, 3.2);
    base.z = THREE.MathUtils.clamp(base.z, 3.0, 6.2);

    // Brief auto zoom toward the pile on every play, plus a manual focus toggle.
    if (focusPulse > 0) focusPulse = Math.max(0, focusPulse - dt);
    const pulseAmt = focusPulse > 0 ? Math.sin((1.25 - focusPulse) / 1.25 * Math.PI) * 0.8 : 0;
    const focusAmt = focusLocked ? 1 : pulseAmt;
    const focused = new THREE.Vector3(base.x * 0.75, 2.15, 3.35 + (base.z - 5.1) * 0.5);
    const targetPos = base.lerp(focused, focusAmt);
    const look = new THREE.Vector3(
      Math.sin(yaw) * 5 * (1 - focusAmt * 0.65),
      1.15 + pitch * 3 - focusAmt * 0.12,
      -0.8 + focusAmt * 0.42,
    );
    camera.position.lerp(targetPos, dt * 6);
    camLook.lerp(look, dt * 6);
    camera.lookAt(camLook);

    physics.step(dt);
    vfx.update(dt);
    market.boardLoop.update(dt, t);
    market.update(dt, t);
    banker.update(dt, t, game.state.phase !== 'tierEnd');
    game.update(dt, now);

    if (sayTimer > 0) {
      sayTimer -= dt;
      if (sayTimer <= 0) bankerSay.classList.remove('on');
    }
    renderer.render(scene, camera);
  }
  animate();
}

boot();
