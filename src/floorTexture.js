import * as THREE from 'three';

/**
 * Real stone-tile floor texture, from an Unsplash photo by Martin Woortman
 * ("Stone tile pattern in earth tones", https://unsplash.com/photos/fjIwE1i6YXQ,
 * Unsplash License — free for commercial and non-commercial use).
 * Cropped to an exact 4x4 grout-aligned block and warm-graded so the tiles
 * tile seamlessly and stay in mid-tones.
 */
let cached = null;

export function getFloorTexture() {
  if (cached) return cached;
  const url = `${import.meta.env.BASE_URL || './'}assets/textures/floor_stone.jpg`;
  const tex = new THREE.TextureLoader().load(url);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(5, 5);
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.anisotropy = 16;
  cached = tex;
  return tex;
}

export function floorMaterial(tint = 0xf2e0c8, roughness = 0.78) {
  return new THREE.MeshStandardMaterial({ map: getFloorTexture(), color: tint, roughness });
}
