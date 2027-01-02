import * as THREE from 'three';
import { paperCardTexture } from './signage.js';

/**
 * Five-station board loop printed flat on the central tabletop.
 * A small call pawn hops from tile to tile; Rush Hour Racers adds two pawns;
 * Tycoon File upgrades leave tiny houses on the tiles.
 * Everything stays low so the table and the card pile remain clearly visible.
 */

const TYPES = [
  { key: 'fortune',   label: 'FORTUNE',   color: 0xf4cd68, ink: '#253b3a', accent: '#d97a6c' },
  { key: 'vice',      label: 'VICE',      color: 0x8d4db3, ink: '#fffdf0', accent: '#f4cd68' },
  { key: 'badbreak',  label: 'BAD BREAK', color: 0xc9c2c4, ink: '#253b3a', accent: '#3d9ecb' },
  { key: 'lifestyle', label: 'LIFESTYLE', color: 0xd97a6c, ink: '#fffdf0', accent: '#f4cd68' },
  { key: 'action',    label: 'WILD',      color: 0x3d9ecb, ink: '#fffdf0', accent: '#f4cd68' },
];

const TABLE_Y = 1.07;
const RX = 1.62, RZ = 0.80;

function mat(color, opts = {}) {
  return new THREE.MeshStandardMaterial({ color, roughness: 0.65, ...opts });
}
function box(w, h, d, material, x = 0, y = 0, z = 0) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), material);
  m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true;
  return m;
}
const angleFor = (i) => -Math.PI / 2 + i * (2 * Math.PI / 5);
const posFor = (i) => new THREE.Vector3(Math.cos(angleFor(i)) * RX, TABLE_Y + 0.04, Math.sin(angleFor(i)) * RZ);

export function createBoardLoop(parent) {
  const group = new THREE.Group();
  parent.add(group);
  const tiles = [];
  const tilePositions = [];

  // Printed oval track on the tabletop — thin, flat, no pedestals.
  const track = new THREE.Mesh(new THREE.RingGeometry(0.72, 0.82, 48),
    new THREE.MeshBasicMaterial({ color: 0xe3d3b4, side: THREE.DoubleSide, transparent: true, opacity: 0.85 }));
  track.rotation.x = -Math.PI / 2;
  track.scale.set(RX / 0.77, RZ / 0.77, 1);
  track.position.y = TABLE_Y;
  group.add(track);
  const inner = new THREE.Mesh(new THREE.RingGeometry(0.70, 0.72, 48),
    new THREE.MeshBasicMaterial({ color: 0x253b3a, side: THREE.DoubleSide, transparent: true, opacity: 0.35 }));
  inner.rotation.x = -Math.PI / 2;
  inner.scale.set(RX / 0.77, RZ / 0.77, 1);
  inner.position.y = TABLE_Y + 0.002;
  group.add(inner);

  TYPES.forEach((def, i) => {
    const p = posFor(i);
    tilePositions.push(p.clone());

    const tile = new THREE.Group();
    tile.position.set(p.x, TABLE_Y, p.z);
    tile.rotation.y = -angleFor(i) - Math.PI / 2;
    group.add(tile);

    const top = box(0.46, 0.022, 0.30, mat(def.color, { roughness: 0.5 }), 0, 0.014, 0);
    tile.add(top);
    tile.add(box(0.48, 0.008, 0.32, mat(0x253b3a), 0, 0.003, 0));

    // Low tilted paper label so the station reads from the camera.
    const label = new THREE.Mesh(new THREE.PlaneGeometry(0.42, 0.12),
      new THREE.MeshBasicMaterial({ toneMapped: false, map: paperCardTexture(def.label, { bg: '#f6f0e0', ink: def.ink, accent: def.accent, w: 512, h: 144 }), side: THREE.DoubleSide, transparent: true }));
    label.position.set(0, 0.030, -0.01);
    label.rotation.x = -Math.PI / 2 + 0.30;
    tile.add(label);

    const icon = i === 0
      ? new THREE.Mesh(new THREE.OctahedronGeometry(0.045), mat(0xfff6df, { emissive: 0xf4cd68, emissiveIntensity: 0.2 }))
      : i === 4
        ? new THREE.Mesh(new THREE.TorusGeometry(0.045, 0.015, 8, 14), mat(0xfff6df))
        : new THREE.Mesh(new THREE.IcosahedronGeometry(0.045, 0), mat(0xfff6df));
    icon.position.set(0, 0.065, 0.09);
    icon.castShadow = true;
    tile.add(icon);

    const halo = new THREE.Mesh(new THREE.RingGeometry(0.22, 0.28, 20),
      new THREE.MeshBasicMaterial({ color: def.color, side: THREE.DoubleSide, transparent: true, opacity: 0 }));
    halo.rotation.x = -Math.PI / 2;
    halo.position.set(p.x, TABLE_Y + 0.006, p.z);
    group.add(halo);

    tiles.push({ def, tile, top, icon, halo, glow: 0 });
  });

  // Small traveling call pawn.
  const marker = new THREE.Group();
  const body = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.065, 0.11, 10), mat(0xf4cd68, { metalness: 0.45, roughness: 0.3 }));
  body.position.y = 0.055; body.castShadow = true; marker.add(body);
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.048, 10, 8), mat(0xf7f1df, { emissive: 0xf4cd68, emissiveIntensity: 0.3 }));
  head.position.y = 0.14; head.castShadow = true; marker.add(head);
  marker.position.copy(tilePositions[0]);
  group.add(marker);

  // Tiny houses from Tycoon File upgrades, parked on tile corners.
  const houses = [];
  function houseFor(landmarkIndex, level) {
    const t = landmarkIndex % tiles.length;
    const slot = Math.floor(level / 2) % 3;
    if (houses[t * 3 + slot]) return;
    const h = new THREE.Group();
    h.add(box(0.055, 0.045, 0.055, mat(0x7fb069), 0, 0.022, 0));
    const roof = new THREE.Mesh(new THREE.ConeGeometry(0.042, 0.035, 4), mat(0xd97a6c));
    roof.position.y = 0.06; roof.rotation.y = Math.PI / 4; h.add(roof);
    const base = tilePositions[t];
    h.position.set(base.x - 0.15 + slot * 0.15, TABLE_Y + 0.028, base.z + 0.11);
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
      marker.position.y = TABLE_Y + 0.03 + Math.sin(hop * Math.PI) * 0.16;
    } else {
      marker.position.y = TABLE_Y + 0.03 + Math.sin(time * 3) * 0.012;
    }
    marker.rotation.y += dt * 1.1;
    tiles.forEach((tile, i) => {
      const target = i === activeIndex ? 1 : 0;
      tile.glow += (target - tile.glow) * Math.min(1, dt * 7);
      tile.halo.material.opacity = tile.glow * 0.85;
      tile.top.material.emissive.setHex(tile.def.color);
      tile.top.material.emissiveIntensity = tile.glow * 0.35;
      tile.icon.rotation.y += dt * (0.6 + tile.glow * 2.5);
      tile.icon.position.y = 0.065 + tile.glow * 0.02 + Math.sin(time * 2 + i) * 0.005;
    });
  }

  // Two racer pawns for Rush Hour Racers mode.
  function pawn(color, accent) {
    const p = new THREE.Group();
    const body = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.07, 0.10, 10), mat(color, { roughness: 0.5 }));
    body.position.y = 0.05; body.castShadow = true; p.add(body);
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.048, 10, 8), mat(accent, { roughness: 0.5 }));
    head.position.y = 0.14; head.castShadow = true; p.add(head);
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
      const a = angleFor(step % 5) + lift * 0.14;
      mesh.position.set(Math.cos(a) * (RX + lift), TABLE_Y + 0.03, Math.sin(a) * (RZ + lift * 0.4));
    };
    place(racerPawns.player, p, -0.12);
    place(racerPawns.banker, b, 0.12);
  }

  return { group, tiles, tilePositions, setActive, update, houseFor, setRaceMode, setRacePositions };
}
