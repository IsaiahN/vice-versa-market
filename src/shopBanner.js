import * as THREE from 'three';
import { ribbonTexture } from './signage.js';

/**
 * Monopoly-GO-style board framing, but Vice Versa's own paper/ribbon identity:
 * a pink swallowtail ribbon hanging over each shop with its number and name.
 */

const SHORT_NAMES = [
  'WEDGE & WHIM MARKET',
  'THE BACKROOM',
  'MARKET STREET',
  'THE BALANCED LIFE',
  'SCOOP & SMILE',
  'MOON & MANTLE',
  'SWEET PEACH',
  'THE WHEEL & WRAP',
  'FRESH SQUEEZE',
  'THE READING NOOK',
];
const ACCENTS = ['#d97a6c', '#3d9ecb', '#8d4db3', '#f4cd68', '#f4a6bd', '#9b6dc3', '#e38fa5', '#f2c14e', '#7fd1c4', '#c46b5a'];

export function createShopBanner(parent, index) {
  const name = SHORT_NAMES[index] || SHORT_NAMES[0];
  const accent = ACCENTS[index % ACCENTS.length];
  const text = `SHOP ${String(index + 1).padStart(2, '0')} · ${name}`;
  // Retire each shop's generic wide back-wall sign; the ribbon becomes the shop identity.
  parent.children.forEach(child => {
    if (!child.isMesh || !child.geometry?.parameters?.width) return;
    if (child.geometry.parameters.width >= 6 && child.position.y > 4.5) child.visible = false;
  });

  const group = new THREE.Group();
  group.position.set(0, 5.35, -10.30);
  group.rotation.z = index % 2 ? 0.012 : -0.012;
  parent.add(group);

  const tex = ribbonTexture(text, { bg: accent, ink: '#fffdf0', accent: '#f4cd68' });
  const banner = new THREE.Mesh(new THREE.PlaneGeometry(6.2, 1.30),
    new THREE.MeshBasicMaterial({ toneMapped: false, map: tex, transparent: true, side: THREE.DoubleSide, depthWrite: false }));
  banner.castShadow = false;
  group.add(banner);

  // two little hanging cords and a pin at the top
  const cordMat = new THREE.MeshStandardMaterial({ color: 0x3a2a1c, roughness: 0.9 });
  for (const x of [-1.7, 1.7]) {
    const cord = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.55, 6), cordMat);
    cord.position.set(x, 0.90, 0);
    group.add(cord);
  }
  const pin = new THREE.Mesh(new THREE.SphereGeometry(0.07, 10, 8),
    new THREE.MeshStandardMaterial({ color: 0xf4cd68, metalness: 0.6, roughness: 0.3 }));
  pin.position.set(0, 0.75, 0.03);
  group.add(pin);

  return { group, banner };
}
