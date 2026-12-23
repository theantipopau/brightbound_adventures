// Time of day, Australian seasons and weather. Nothing here changes play, and
// night never gets dark enough to hide anything.
import { pick } from './season.js';
import * as THREE from 'three';

/** Sky from top to horizon, then the light: sun colour and strength, sky glow and strength. */
const HOURS = {
  dawn: [0x6a9be8, 0xffdcc2, 0xffd9b0, 2.4, 0xffe9dc, 1.25],
  day: [0x3f9df0, 0xd6f1ff, 0xfff0d0, 2.9, 0xdff1ff, 1.25],
  dusk: [0x5b62c4, 0xffb48a, 0xffc08a, 2.5, 0xffdfd0, 1.2],
  night: [0x17235e, 0x5a70b8, 0xb9ccff, 1.75, 0xa9b8ff, 1.35],
};
const RAIN = [0x7f9cb8, 0xc9d8e2, 0xe6eef5, 2.1, 0xdbe6ee, 1.35];

export const nightAir = { hour: 'night', weather: 'fine', season: 'winter', look: HOURS.night };
export const airAt = (date) => {
  const a = pick(date);
  return { ...a, look: a.weather === 'rain' && a.hour !== 'night' ? RAIN : HOURS[a.hour] };
};

const KINDS = {
  rain: { n: 260, colour: [0xbfe0ff], fall: 17, drift: .5, size: [.035, .75, .035] },
  autumn: { n: 46, colour: [0xe8803c, 0xd94f30, 0xf2b63c], fall: 1.1, drift: 1.6, size: [.24, .03, .16], spin: 2 },
  spring: { n: 46, colour: [0xffb3d1, 0xffe3ee, 0xfff3b0], fall: .8, drift: 1.3, size: [.17, .03, .13], spin: 1.6 },
  summer: { n: 26, colour: [0xffffff, 0xfff6cf], fall: -.35, drift: 1, size: [.09, .09, .09] },
  winter: { n: 0 },
  fireflies: { n: 40, colour: [0xfff38a, 0xc8ff8a], fall: 0, drift: .35, size: [.1, .1, .1] },
};
const WIDE = 34, TALL = 13, P = new THREE.Vector3(), Q = new THREE.Quaternion(), E = new THREE.Euler(), V = new THREE.Vector3(), M = new THREE.Matrix4();

/** What floats in the air round the hero. Returns { group, step(t, at) }. */
export function drift(air) {
  const night = air.hour === 'night', k = KINDS[air.weather === 'rain' ? 'rain' : night ? 'fireflies' : air.season];
  if (!k.n) return null;
  const n = air.weather === 'wind' && !night ? k.n * 2 : k.n, pace = air.weather === 'wind' ? 2.6 : 1;
  const mesh = new THREE.InstancedMesh(k.fall === 0 || k.fall < 0 ? new THREE.IcosahedronGeometry(1, 0) : new THREE.BoxGeometry(1, 1, 1), new THREE.MeshBasicMaterial({ transparent: k.fall > 9, opacity: k.fall > 9 ? .6 : 1 }), n);
  mesh.frustumCulled = false;
  const c = new THREE.Color(), wrap = (v, w) => ((v % w) + w) % w;
  for (let i = 0; i < n; i++) mesh.setColorAt(i, c.set(k.colour[i % k.colour.length]));
  V.set(...k.size);
  const size = V.clone();
  return {
    mesh,
    step(t, at) {
      for (let i = 0; i < n; i++) {
        const a = i * 12.9898, sway = Math.sin(t * .8 + i) * .8;
        const x = wrap(a * 7.13 + t * k.drift * pace + sway - at.x, WIDE) - WIDE / 2, z = wrap(a * 3.77 + Math.cos(t * .5 + i) * .6 - at.z, WIDE) - WIDE / 2;
        const y = k.fall ? wrap(a * 5.31 - t * k.fall * (.8 + (i % 5) * .1), TALL) : 1 + wrap(a, 3) + Math.sin(t * 1.3 + i) * .5;
        const glow = k.fall ? 1 : Math.max(.15, Math.sin(t * 2 + i * 1.7));
        P.set(at.x + x, y, at.z + z);
        Q.setFromEuler(k.spin ? E.set(t * k.spin + i, i, Math.sin(t + i)) : E.set(0, 0, 0));
        mesh.setMatrixAt(i, M.compose(P, Q, V.copy(size).multiplyScalar(glow)));
      }
      mesh.instanceMatrix.needsUpdate = true;
    },
  };
}

/** Points are square unless their corners are cut off. */
const round = (s) => { s.fragmentShader = s.fragmentShader.replace('#include <map_particle_fragment>', 'if (length(gl_PointCoord - .5) > .5) discard;'); };
/** Stars that stay as far away as the sky. */
export function stars() {
  const at = [];
  for (let i = 0; i < 260; i++) {
    const a = i * 2.39996, h = .06 + (i * .7548 % 1) * .9, r = Math.sqrt(1 - h * h) * 190;
    at.push(Math.cos(a) * r, h * 190, Math.sin(a) * r);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(at, 3));
  const p = new THREE.Points(g, new THREE.PointsMaterial({ color: 0xfff6d8, size: 2.2, sizeAttenuation: false, fog: false, depthWrite: false }));
  p.frustumCulled = false;
  p.renderOrder = 1; // after the sky, which would paint over them
  p.material.onBeforeCompile = round;
  return p;
}

/** The Southern Cross standing upright, with the two pointers to its left. */
export function southernCross() {
  const g = new THREE.BufferGeometry(), at = [[0, 3], [0, -3.2], [-2.1, .3], [1.7, .9], [.95, -.75], [-7.2, -1.6], [-11, -2.2]];
  g.setAttribute('position', new THREE.Float32BufferAttribute(at.flatMap(([x, y]) => [x * 5 + 12, y * 5 + 42, -180]), 3));
  const p = new THREE.Points(g, new THREE.PointsMaterial({ color: 0xffffff, size: 6, sizeAttenuation: false, fog: false, depthWrite: false }));
  p.frustumCulled = false;
  p.renderOrder = 1; // after the sky, which would paint over them
  p.material.onBeforeCompile = round;
  p.onBeforeRender = (_, scene, camera) => p.position.copy(camera.position);
  return p;
}
