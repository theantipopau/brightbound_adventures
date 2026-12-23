// What the mini games build their stages from.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { ball, paint, part } from './things.js';

export const mesh = (...parts) => { const m = new THREE.Mesh(mergeGeometries(parts), paint); m.castShadow = m.receiveShadow = true; return m; };
export const box = (w, h, d) => new THREE.BoxGeometry(w, h, d);
export const glowing = (hex) => new THREE.MeshStandardMaterial({ color: hex, emissive: hex, emissiveIntensity: .25, roughness: .35 });
export const COLOURS = [0xff5c93, 0xffc21a, 0x35c2a5, 0x4dabff, 0xb07cff];
export const ease = (now, want, dt, pace) => now + (want - now) * (1 - Math.exp(-dt * pace));
export const at = (x, y, z = 0) => new THREE.Vector3(x, y, z);
/** Evenly spaced places for [n] things in a row. */
export const row = (n, y, wide = 10, z = 0) => Array.from({ length: n }, (_, k) => at((k + .5) * wide / n - wide / 2, y, z));
export const backdrop = (g, colour, fog) => { g.scene.background = new THREE.Color(colour); if (fog) g.scene.fog = new THREE.Fog(colour, 30, 90); };
export const hills = (g, colour, y = 0) => { for (const [x, r, z] of [[-9, 6, -9], [3, 8, -14], [13, 6, -10], [-20, 9, -15], [24, 9, -16]]) { const m = mesh(part(ball(r), colour, 0, 0, 0, [1.3, .55, .6])); m.position.set(x, y - 1, z); m.castShadow = false; g.scene.add(m); } };
