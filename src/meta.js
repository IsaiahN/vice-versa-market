import * as THREE from 'three';

const KEY = 'vv_meta_v1';
const SETS = [
  ['fortune', 'FORTUNE', 'FORTUNE cards', 15, 0xf4cd68],
  ['vice', 'VICE', 'VICE cards', 25, 0x8d4db3],
  ['badbreak', 'BAD BREAK', 'BAD BREAK cards', 15, 0xc9c2c4],
  ['lifestyle', 'LIFESTYLE', 'LIFESTYLE cards', 53, 0xd97a6c],
  ['action', 'WILD', 'WILD cards', 10, 0x3d9ecb],
];
const LANDMARKS = [
  ['SHOP SIGN', 120], ['DISPLAY CASE', 180], ['COOLER', 260], ['CHECKOUT', 380], ['REGISTER', 520],
];
const SHOPS_48 = [
  'Neighborhood Grocery', 'Discount Market', 'Corner Bodega', 'Farmers Market', 'Butcher Shop', 'Fishmonger', 'Cheese Shop', 'Health Co-op', 'Asian Grocery', 'Gas-Station Convenience',
  'Pastel Ice Cream', 'Gelateria', 'Bubble Tea Parlour', 'Cookie Store', 'Cake Boutique', 'Macaron Shop', 'Donut Shop', 'Chocolate Shop',
  'Crystal & Reiki', 'Apothecary', 'Bath & Body', 'Fragrance Counter', 'Yoga Studio Shop', 'Tea Shop', 'Barbershop',
  'Bookstore', 'Vinyl Shop', 'Comics', 'Toy Store', 'Art Supply', 'Fabric & Craft', 'Hardware', 'Flower Shop', 'Pet Store',
  'Post Office', 'Bank Branch', 'Laundromat', 'Pharmacy', 'Museum Gift Shop', 'Airport Kiosk',
  'Taco Truck', 'Juice Van', 'Coffee Cart', 'Night Market', 'Street Bazaar', 'Stadium Concession', 'Holiday Pop-Up', 'Flea Market',
];
const BUILT = [0, 10, 14, 18, 25, 40, 41]; // catalog indices with playable environments (approx)

function load() {
  try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; }
}
function save(s) { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch {} }

export function createMeta({ scene, market, game, audio, onTierPick }) {
  const state = Object.assign({
    album: {}, maxTier: 0, landmarks: [0, 0, 0, 0, 0], lastSpin: '', rolls: 0, spent: 0,
  }, load());

  const panel = document.createElement('div');
  panel.className = 'meta-panel hidden';
  panel.innerHTML = `
    <div class="meta-head"><h2>TYCOON FILES</h2><button id="meta-close">CLOSE ✕</button></div>
    <div class="meta-tabs">
      <button class="meta-tab active" data-tab="album">STICKER ALBUM</button>
      <button class="meta-tab" data-tab="map">SHOP MAP</button>
      <button class="meta-tab" data-tab="upgrades">LANDMARKS</button>
      <button class="meta-tab" data-tab="wheel">DAILY WHEEL</button>
    </div>
    <div id="meta-body"></div>`;
  document.getElementById('app').appendChild(panel);

  const houses = [];
  function syncHouses() {
    houses.forEach(h => scene.remove(h)); houses.length = 0;
    state.landmarks.forEach((lvl, i) => {
      for (let k = 0; k < lvl; k++) {
        if (k >= 6) break;
        const h = new THREE.Group();
        h.add(new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.12, 0.14),
          new THREE.MeshStandardMaterial({ color: 0x7fb069 })));
        const roof = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.09, 4),
          new THREE.MeshStandardMaterial({ color: 0xd97a6c }));
        roof.position.y = 0.10; roof.rotation.y = Math.PI / 4; h.add(roof);
        h.position.set(-1.8 + i * 0.9 + (k % 2) * 0.18, 1.12 + Math.floor(k / 3) * 0.14, -0.9);
        scene.add(h); houses.push(h);
      }
    });
  }

  function renderAlbum() {
    const body = document.getElementById('meta-body');
    body.innerHTML = SETS.map(([key, label, desc, total, color]) => {
      const got = Math.min(total, state.album[key] || 0);
      const pct = Math.round(got / total * 100);
      const slots = Array.from({ length: Math.min(9, total) }, (_, i) =>
        `<span class="slot ${i < Math.round(got / total * 9) ? 'filled' : ''}" style="--c:#${color.toString(16).padStart(6, '0')}"></span>`).join('');
      return `<div class="set-row"><div class="set-title">${label} <small>${desc}</small></div>
        <div class="slots">${slots}</div><div class="set-prog">${got} / ${total} · ${pct}%</div></div>`;
    }).join('') + `<p class="meta-note">Win cards in the hand-race to fill sets. Completing a set grants bonus rolls.</p>`;
  }

  function renderMap() {
    const body = document.getElementById('meta-body');
    body.innerHTML = `<p class="meta-note">Finish a tier to unlock the next shop. 48 layouts are spec'd; 10 are playable now.</p>
      <div class="shop-grid">${SHOPS_48.map((name, i) => {
        const built = [0, 1, 2, 3, 10, 14, 18, 40, 41, 25].includes(i);
        const unlocked = built && i <= state.maxTier;
        return `<div class="shop-cell ${unlocked ? 'open' : ''}" ${unlocked ? `data-shop="${i}"` : ''}>
          <b>${i + 1}. ${name}</b><small>${unlocked ? 'PLAYABLE' : built ? 'LOCKED' : 'SPEC ONLY'}</small></div>`;
      }).join('')}</div>`;
    body.querySelectorAll('[data-shop]').forEach(el => el.addEventListener('click', () => {
      const idx = +el.dataset.shop;
      const tier = [0, 1, 2, 3, 4, 6, 5, 7, 8, 9][idx] ?? 0;
      onTierPick(tier);
      panel.classList.add('hidden');
    }));
  }

  function renderUpgrades() {
    const body = document.getElementById('meta-body');
    const bal = Math.max(0, game.state.score.player);
    body.innerHTML = LANDMARKS.map(([name, cost], i) => {
      const lvl = state.landmarks[i];
      const price = cost * (lvl + 1);
      return `<div class="set-row"><div class="set-title">${name} <small>Lv ${lvl}/6</small></div>
        <div class="set-prog">${'■'.repeat(lvl)}${'□'.repeat(6 - lvl)}</div>
        <button class="buy-land" data-i="${i}" data-price="${price}" ${bal < price || lvl >= 6 ? 'disabled' : ''}>UPGRADE · ${price} pts</button></div>`;
    }).join('') + `<p class="meta-note">Balance: ${bal} pts · each upgrade drops a house on the table.</p>`;
    body.querySelectorAll('.buy-land').forEach(btn => btn.addEventListener('click', () => {
      const i = +btn.dataset.i, price = +btn.dataset.price;
      if (state.landmarks[i] >= 6) return;
      game.spendPoints(price);
      state.landmarks[i]++;
      state.spent += price;
      save(state); syncHouses(); renderUpgrades();
      audio.sfx.register();
    }));
  }

  function renderWheel() {
    const body = document.getElementById('meta-body');
    const today = new Date().toISOString().slice(0, 10);
    const can = state.lastSpin !== today;
    body.innerHTML = `<div class="wheel-box">
      <div class="wheel-disc">🎡</div>
      <p class="meta-note">${can ? 'One free spin per day.' : 'Come back tomorrow for another spin.'}</p>
      <button id="spin-btn" ${can ? '' : 'disabled'}>SPIN</button>
      <div id="wheel-result">${state.lastResult || ''}</div></div>`;
    const btn = document.getElementById('spin-btn');
    if (btn) btn.addEventListener('click', () => {
      state.lastSpin = today;
      const prizes = ['SHIELD +1', 'BONUS SLAM +1', 'DRAW 3 CARDS', '+25 BALANCE', 'ROLLS +5'];
      const prize = prizes[Math.floor(Math.random() * prizes.length)];
      state.lastResult = 'YOU WON: ' + prize;
      if (prize.startsWith('SHIELD')) game.reward('shield');
      else if (prize.startsWith('BONUS')) game.reward('bonus');
      else if (prize.startsWith('DRAW')) game.reward('draw');
      else if (prize.startsWith('+25')) game.reward('points');
      else state.rolls += 5;
      save(state); audio.sfx.wheel(); renderWheel();
    });
  }

  const renderers = { album: renderAlbum, map: renderMap, upgrades: renderUpgrades, wheel: renderWheel };
  panel.querySelectorAll('.meta-tab').forEach(tab => tab.addEventListener('click', () => {
    panel.querySelectorAll('.meta-tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    renderers[tab.dataset.tab]();
  }));
  panel.querySelector('#meta-close').addEventListener('click', () => panel.classList.add('hidden'));

  const btn = document.createElement('button');
  btn.className = 'btn meta-open';
  btn.textContent = '🏆 TYCOON FILES';
  btn.addEventListener('click', () => {
    panel.classList.toggle('hidden');
    renderers[panel.querySelector('.meta-tab.active').dataset.tab]();
  });
  document.querySelector('#left').appendChild(btn);

  syncHouses();

  return {
    onCardWon(card) {
      state.album[card.type] = (state.album[card.type] || 0) + 1;
      save(state);
    },
    onTierComplete(tier) {
      state.maxTier = Math.max(state.maxTier, tier);
      save(state);
    },
    refresh() { if (!panel.classList.contains('hidden')) renderers[panel.querySelector('.meta-tab.active').dataset.tab](); },
    panel,
  };
}
