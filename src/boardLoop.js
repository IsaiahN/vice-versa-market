import * as THREE from 'three';
import { paperCardTexture } from './signage.js';

/**
 * Monopoly-GO-style board loop made physical: five tile stations around the
 * central island, a traveling marker that hops to the active call word, and
 * anchor points where Tycoon File landmark houses land.
 * Original shapes/palette only — no copied board design.
 */

const TYPES = [
  { key: 'fortune',   label: 'FORTUNE',   color: 0xf4cd68, ink: '#253b3a', accent: '#d97a6c' },
  { key: 'vice',      label: 'VICE',      color: 0x8d4db3, ink: '#fffdf0', accent: '#f4cd68' },
  { key: 'badbreak',  label: 'BAD BREAK', color: 0xc9c2c4, ink: '#253b3a', accent: '#3d9ecb' },
  { key: 'lifestyle', label: 'LIFESTYLE', color: 0xd97a6c, ink: '#fffdf0', accent: '#f4cd68' },
  { key: 'action',    label: 'WILD',      color: 0x3d9ecb, ink: '#fffdf0', accent: '#f4cd68' },
];

function mat(color, opts = {}) {
  return new THREE.MeshStandardMaterial({ color, roughness: 0.65, ...opts });
}
function box(w, h, d, material, x, y, z) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), material);
  m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true;
  return m;
}

export function createBoardLoop(parent) {
  const group = new THREE.Group();
  parent.add(group);
  const tiles = [];
  const tilePositions = [];

  // Five stations evenly spread around the island on a low oval loop.
  const angles = [-Math.PI / 2, -Math.PI / 2 + (2 * Math.PI / 5), -Math.PI / 2 + (4 * Math.PI / 5), -Math.PI / 2 + (6 * Math.PI / 5), -Math.PI / 2 + (8 * Math.PI / 5)];

  TYPES.forEach((def, i) => {
    const a = angles[i];
    const x = Math.cos(a) * 3.15;
    const z = Math.sin(a) * 1.95 + 0.1;
    tilePositions.push(new THREE.Vector3(x, 1.20, z));

    const tile = new THREE.Group();
    tile.position.set(x, 0, z);
    tile.rotation.y = -a - Math.PI / 2;
    group.add(tile);

    // tall pedestal + post so the loop clears the island top
    tile.add(box(1.18, 0.14, 0.96, mat(0x6b4a32), 0, 0.18, 0));
    tile.add(box(0.20, 0.88, 0.20, mat(0x253b3a), 0, 0.65, 0));
    // face-up tile top with the type color
    const top = box(1.16, 0.14, 0.82, mat(def.color, { roughness: 0.5 }), 0, 1.15, 0);
    tile.add(top);
    // Paper label lives on the loop group (not the rotated tile) so it always faces the camera.
    const label = new THREE.Mesh(new THREE.PlaneGeometry(1.12, 0.36),
      new THREE.MeshBasicMaterial({ toneMapped: false, map: paperCardTexture(def.label, { bg: '#f6f0e0', ink: def.ink, accent: def.accent, w: 640, h: 180 }), side: THREE.DoubleSide, transparent: true }));
    label.position.set(x, 1.52, z - 0.06);
    label.rotation.x = -0.22;
    group.add(label);
    // tiny icon marker on the tile
    const icon = i === 0
      ? new THREE.Mesh(new THREE.OctahedronGeometry(0.13), mat(0xfff6df, { emissive: 0xf4cd68, emissiveIntensity: 0.2 }))
      : i === 4
        ? new THREE.Mesh(new THREE.TorusGeometry(0.12, 0.04, 8, 16), mat(0xfff6df))
        : new THREE.Mesh(new THREE.IcosahedronGeometry(0.12, 0), mat(0xfff6df));
    icon.position.set(0, 1.25, 0.14);
    icon.castShadow = true;
    tile.add(icon);

    const halo = new THREE.Mesh(new THREE.RingGeometry(0.68, 0.80, 28),
      new THREE.MeshBasicMaterial({ color: def.color, side: THREE.DoubleSide, transparent: true, opacity: 0.0 }));
    halo.rotation.x = -Math.PI / 2;
    halo.position.set(x, 1.23, z);
    group.add(halo);

    tiles.push({ def, tile, top, icon, halo, glow: 0 });
  });

  // Traveling marker: a little golden pawn with a brass ring.
  const marker = new THREE.Group();
  const body = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.17, 0.30, 12), mat(0xf4cd68, { metalness: 0.45, roughness: 0.3 }));
  body.position.y = 0.15; body.castShadow = true; marker.add(body);
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.13, 14, 10), mat(0xf7f1df, { emissive: 0xf4cd68, emissiveIntensity: 0.3 }));
  head.position.y = 0.39; head.castShadow = true; marker.add(head);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.025, 8, 20), mat(0xc9a349, { metalness: 0.7 }));
  ring.rotation.x = Math.PI / 2; ring.position.y = 0.04; marker.add(ring);
  marker.position.copy(tilePositions[0]); marker.position.y = 1.25;
  group.add(marker);

  // Houses from landmark upgrades, parked on the tile corners.
  const houses = [];
  function houseFor(landmarkIndex, level) {
    const t = landmarkIndex % tiles.length;
    const slot = Math.floor(level / 2) % 3;
    if (houses[t * 3 + slot]) return;
    const h = new THREE.Group();
    h.add(box(0.13, 0.11, 0.13, mat(0x7fb069), 0, 0.055, 0));
    const roof = new THREE.Mesh(new THREE.ConeGeometry(0.10, 0.08, 4), mat(0xd97a6c));
    roof.position.y = 0.14; roof.rotation.y = Math.PI / 4; h.add(roof);
    const base = tilePositions[t];
    h.position.set(base.x - 0.40 + slot * 0.40, 1.25, base.z + 0.30);
    group.add(h);
    houses[t * 3 + slot] = h;
  }

  let activeIndex = 0;
  let markerFrom = marker.position.clone();
  let markerTo = marker.position.clone();
  let hop = 1;

  function setActive(type) {
    const idx = TYPES.findIndex(t => t.key === type);
    if (idx < 0 || idx === activeIndex) return;
    activeIndex = idx;
    markerFrom = marker.position.clone();
    markerTo = tilePositions[idx].clone();
    hop = 0;
  }

  function update(dt, time) {
    if (hop < 1) {
      hop = Math.min(1, hop + dt * 3.2);
      marker.position.lerpVectors(markerFrom, markerTo, hop);
      marker.position.y = 1.25 + Math.sin(hop * Math.PI) * 0.45;
    } else {
      marker.position.y = 1.25 + Math.sin(time * 3) * 0.035;
    }
    marker.rotation.y += dt * 1.1;
    tiles.forEach((tile, i) => {
      const target = i === activeIndex ? 1 : 0;
      tile.glow += (target - tile.glow) * Math.min(1, dt * 7);
      tile.halo.material.opacity = tile.glow * 0.9;
      tile.top.material.emissive.setHex(tile.def.color);
      tile.top.material.emissiveIntensity = tile.glow * 0.35;
      tile.icon.rotation.y += dt * (0.6 + tile.glow * 2.5);
      tile.icon.position.y = 1.25 + tile.glow * 0.05 + Math.sin(time * 2 + i) * 0.01;
    });
  }

  // Two racer pawns for Rush Hour Racers mode (hidden in normal hand-race mode).
  function pawn(color, accent) {
    const p = new THREE.Group();
    const body = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.20, 0.30, 12), mat(color, { roughness: 0.5 }));
    body.position.y = 0.15; body.castShadow = true; p.add(body);
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.14, 12, 10), mat(accent, { roughness: 0.5 }));
    head.position.y = 0.40; head.castShadow = true; p.add(head);
    const band = new THREE.Mesh(new THREE.TorusGeometry(0.19, 0.022, 8, 18), mat(0xf6f0e0));
    band.rotation.x = Math.PI / 2; band.position.y = 0.08; p.add(band);
    p.visible = false;
    group.add(p);
    return p;
  }
  const racerPawns = { player: pawn(0xd97a6c, 0xf4cd68), banker: pawn(0x8d4db3, 0xf4cd68) };

  function setRaceMode(on) {
    racerPawns.player.visible = !!on;
    racerPawns.banker.visible = !!on;
  }
  function setRacePositions(p, b) {
    const place = (mesh, step, lift) => {
      const a = -Math.PI / 2 + step * (2 * Math.PI / 5);
      mesh.position.set(Math.cos(a) * 3.15 + lift, 1.25, Math.sin(a) * 1.95 + 0.1 + lift * 0.5);
    };
    place(racerPawns.player, p, -0.22);
    place(racerPawns.banker, b, 0.22);
  }

  // initialize marker on the first tile
  marker.position.copy(tilePositions[0]); marker.position.y = 1.25;

  return { group, tiles, tilePositions, setActive, update, houseFor, setRaceMode, setRacePositions };
}
