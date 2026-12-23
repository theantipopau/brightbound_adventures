// The reef: a place of its own under the water. It is built when a child dives
// in and thrown away when they leave, so the islands never pay for it.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { ANIMALS, AREAS, HIDE, INK, PIP, RING, SOLIDS, TOP, WRECK, bed, keepIn, where } from './depths.js';
import { NET } from './scenery.js';
import { Speech } from './speech.js';
import { ball, part, tube } from './things.js';

const time = { value: 0 }, SHALLOW = new THREE.Color(0x35bfd6), DEEP = new THREE.Color(0x12579c), DARK = 0x1d1436;
const tip = (r) => new THREE.OctahedronGeometry(r); // too small for anybody to count its sides
const stem = (a, b, h, n) => new THREE.CylinderGeometry(a, b, h, n, 1, true); // nobody sees its ends
const cone = (r, h, n = 7) => new THREE.ConeGeometry(r, h, n);
const V = new THREE.Vector3(), tmp = new THREE.Vector3(), Q = new THREE.Quaternion(), E = new THREE.Euler(), M = new THREE.Matrix4(), C = new THREE.Color(), UP = new THREE.Vector3(0, 1, 0);
/** The same scattered numbers every time, so the reef a child knows stays put. */
const dice = (seed) => () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };

/**
 * Painted clay under water: a net of sunlight on whatever faces up. [sway]
 * bends tall soft things, and [life] from 0 to 1 is how much colour is back.
 */
function wet({ sway = 0, life = { value: 1 }, ...extra } = {}) {
  const m = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .75, ...extra });
  m.customProgramCacheKey = () => 'reef';
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, { t: time, life, sway: { value: sway } });
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nuniform float t, sway; varying vec3 vAt; varying float vUp;')
      .replace('#include <begin_vertex>', `#include <begin_vertex>
        mat4 place = modelMatrix;
        #ifdef USE_INSTANCING
          place = modelMatrix * instanceMatrix;
        #endif
        vAt = (place * vec4(transformed, 1.)).xyz; vUp = normalize(mat3(place) * normal).y;
        transformed.xz += sway * position.y * position.y * vec2(sin(t * 1.2 + vAt.x * .4 + vAt.z * .3), cos(t * .9 + vAt.z * .5) * .6);`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nuniform float t, life; varying vec3 vAt; varying float vUp;\n${NET}`)
      .replace('#include <color_fragment>', `#include <color_fragment>
        float grey = dot(diffuseColor.rgb, vec3(.3, .5, .2));
        diffuseColor.rgb = mix(vec3(.72, .7, .74) * (.45 + grey * .75), diffuseColor.rgb, life);`)
      .replace('#include <opaque_fragment>', `outgoingLight += vec3(.42, .8, .72) * net(vAt.xz * .42, t * .7) * smoothstep(.15, .9, vUp) * smoothstep(-17., 3., vAt.y) * .55;
        #include <opaque_fragment>`);
  };
  return m;
}

// ---- things that grow ------------------------------------------------------

/** White shapes, tinted one by one. Hard corals first, then soft ones that sway. */
const CORAL = {
  brain: () => [part(new THREE.SphereGeometry(.8, 13, 8), 0xffffff, 0, .3, 0, [1.1, .85, 1]), ...[0, 1, 2, 3].map((k) => part(new THREE.TorusGeometry(.62 - k * .06, .07, 3, 9).rotateX(Math.PI / 2 + (k - 1.5) * .5).rotateY(k * .8), 0xc8c2d0, 0, .42, 0, [1.12, .95, 1.02]))],
  staghorn: () => Array.from({ length: 7 }, (_, k) => [k * 2.4, .25 + (k % 3) * .24, 1 + (k % 4) * .22]).flatMap(([a, lean, h]) => [
    part(stem(.07, .12, h, 5).translate(0, h / 2, 0).rotateZ(-lean).rotateY(a), 0xd8d2dc), part(tip(.1).translate(0, h, 0).rotateZ(-lean).rotateY(a), 0xffffff),
    part(stem(.01, .09, h * .45, 4).translate(0, h * .22, 0).rotateZ(.7).translate(0, h * .5, 0).rotateZ(-lean).rotateY(a), 0xeee9f2)]),
  table: () => [part(tube(.16, .34, .7, 8), 0xb9b0bc, 0, .35), part(tube(1.25, .5, .28, 18), 0xffffff, 0, .8), part(tube(1.2, 1.25, .08, 18), 0xe2dce6, 0, .97)],
  sponge: () => [[0, 0, 1.5, .3], [.5, .15, 1.05, .25], [-.42, .28, 1.2, .24], [.05, -.45, .85, .22]].flatMap(([x, z, h, r]) => [part(tube(r, r * .75, h, 11), 0xffffff, x, h / 2, z), part(tube(r * .7, r * .7, .04, 11), 0x6a5a78, x, h + .005, z)]),
};
const SOFT = {
  fan: () => [part(tube(.07, .1, .5, 6), 0xc0b6c6, 0, .25), ...[-.9, -.6, -.3, 0, .3, .6, .9].flatMap((a) => [part(stem(.01, .07, 1.5, 4).translate(0, .75, 0).rotateZ(-a), 0xffffff, 0, .35), part(new THREE.TorusGeometry(.62 + Math.abs(a) * .4, .035, 3, 7, 1.9).rotateZ(.62), 0xe6e0ea, 0, .35)])],
  anemone: () => [part(tube(.42, .5, .35, 12), 0xcfc6d6, 0, .18), ...Array.from({ length: 15 }, (_, k) => [k * 2.4, .12 + (k % 5) * .2]).flatMap(([a, lean]) => [part(stem(.06, .1, .8, 4).translate(0, .4, 0).rotateZ(-lean).translate(.26, .25, 0).rotateY(a), 0xffffff), part(tip(.1).translate(0, .82, 0).rotateZ(-lean).translate(.26, .25, 0).rotateY(a), 0xfff3b8)])],
};
const TINTS = [0xff6f91, 0xffa94d, 0xffd84d, 0xb47cff, 0x58d6b4, 0xff5fb0, 0x5aa9ff, 0xff7a5c];
const grass = () => mergeGeometries(Array.from({ length: 5 }, (_, k) => part(new THREE.ConeGeometry(.075, 1.2 + (k % 3) * .35, 3, 1, true).translate(0, .6, 0).scale(1, 1, .4), [0x4fae4a, 0x79c95a, 0x3b9650][k % 3], Math.cos(k * 2.4) * .22, 0, Math.sin(k * 2.4) * .22, [1, 1, 1], (k - 2) * .09)));

/** [list] of [Vector3, up, size, turn, colour] as one mesh. */
function many(geo, material, list) {
  const m = new THREE.InstancedMesh(geo, material, list.length);
  list.forEach(([at, up, size, turn, colour], k) => {
    Q.setFromUnitVectors(UP, up).multiply(new THREE.Quaternion().setFromAxisAngle(UP, turn));
    m.setMatrixAt(k, M.compose(at, Q, V.setScalar(size)));
    if (colour) m.setColorAt(k, C.set(colour));
  });
  return m;
}

/** One part of the reef: rocks crowded with coral, and more on the sand. */
function garden(area, k, life) {
  const g = new THREE.Group(), r = dice(77 + k * 1000), hard = wet({ life }), soft = wet({ life, sway: .11 });
  const kinds = { ...CORAL, ...SOFT }, spots = Object.fromEntries(Object.keys(kinds).map((n) => [n, []])), names = Object.keys(kinds);
  const put = (at, up, size) => { const n = names[Math.floor(r() * names.length)]; spots[n].push([at.clone(), up.clone(), size * (.75 + r() * .5), r() * 6.3, TINTS[Math.floor(r() * TINTS.length)]]); };
  for (const [x, z, R] of area.rocks) {
    const y = bed(x, z) + R * .15, n = Math.round(R * R * 2.6) + 5;
    for (let i = 0; i < n; i++) { // spread over the upper half of the rock
      const h = .28 + .72 * (i + .5) / n, a = i * 2.39996, up = new THREE.Vector3(Math.cos(a) * Math.sqrt(1 - h * h), h, Math.sin(a) * Math.sqrt(1 - h * h));
      put(up.clone().multiplyScalar(R * .95).add(V.set(x, y, z)), up.lerp(UP, .45).normalize(), .62);
    }
  }
  const clear = (x, z) => area.clams.every((c) => Math.hypot(c[0] - x, c[1] - z) > 2.4) && area.rocks.every((c) => Math.hypot(c[0] - x, c[1] - z) > c[2]);
  for (let i = 0; i < [70, 22, 40][k]; i++) {
    const a = r() * 6.3, d = Math.sqrt(r()) * area.wide, x = area.at[0] + Math.cos(a) * d, z = area.at[1] + Math.sin(a) * d;
    if (clear(x, z)) put(new THREE.Vector3(x, bed(x, z) - .05, z), UP, .85);
  }
  for (const n of names) if (spots[n].length) g.add(many(mergeGeometries(kinds[n]()), n in SOFT ? soft : hard, spots[n]));
  g.add(new THREE.Mesh(mergeGeometries(area.rocks.map(([x, z, R], i) => {
    const rock = new THREE.SphereGeometry(R, 22, 14), p = rock.attributes.position;
    for (let v = 0; v < p.count; v++) { V.fromBufferAttribute(p, v); V.multiplyScalar(1 + .07 * Math.sin(V.x * 2.3 + i) * Math.sin(V.y * 2.7) + .05 * Math.sin(V.z * 4.1)); p.setXYZ(v, V.x, V.y, V.z); }
    rock.computeVertexNormals();
    return part(rock, [0x8d7a86, 0x7c7390, 0x97807a][i % 3], x, bed(x, z) + R * .15, z);
  })), hard));
  if (k === 1) {
    const blades = [];
    for (let i = 0; i < 1500; i++) {
      const a = i * 2.39996, d = Math.sqrt(i / 1500) * (area.wide + 1), x = area.at[0] + Math.cos(a) * d + r() * .5, z = area.at[1] + Math.sin(a) * d + r() * .5;
      if (clear(x, z)) blades.push([new THREE.Vector3(x, bed(x, z) - .05, z), UP, .7 + r() * .6, r() * 6.3]);
    }
    blades.sort(() => r() - .5); // so that drawing fewer thins it evenly
    g.grass = many(grass(), wet({ life, sway: .16, side: THREE.DoubleSide }), blades);
    g.add(g.grass);
  }
  return g;
}

/** The sea floor, with ripples in the sand and darker rock down the drop-off. */
function floor() {
  const g = new THREE.PlaneGeometry(190, 170, 88, 78).rotateX(-Math.PI / 2).translate(0, 0, -20), p = g.attributes.position, n = p.count, col = new Float32Array(n * 3);
  const sand = new THREE.Color(0xf2dfae), pale = new THREE.Color(0xe3c98f), rock = new THREE.Color(0x8c86a8);
  for (let i = 0; i < n; i++) {
    const x = p.getX(i), z = p.getZ(i), y = bed(x, z), slope = Math.abs(bed(x, z - 1) - y);
    p.setY(i, y);
    C.copy(sand).lerp(pale, .5 + .5 * Math.sin(x * 1.1 + 2 * Math.sin(z * .4))).lerp(rock, Math.min(1, slope * 1.2)).toArray(col, i * 3);
  }
  g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  g.computeVertexNormals();
  return new THREE.Mesh(g, wet());
}

// ---- animals, all facing +z ------------------------------------------------

const eyes = (x, y, z, r = .09) => [-1, 1].flatMap((s) => [part(ball(r * 1.5), 0xffffff, s * x, y, z), part(ball(r), DARK, s * (x + r * .7), y, z + r * .4)]);
/** A fish one long: body, belly, tail, fins and whatever makes it itself. */
const fish = (body, belly, fin, extra = []) => [part(ball(.5), body, 0, 0, 0, [.42, .66, 1]), part(ball(.44), belly, 0, -.07, .04, [.42, .6, .96]), ...eyes(.15, .09, .3, .05),
  ...[-1, 1].map((s) => part(cone(.2, .42, 4).rotateX(Math.PI / 2 + s * .55), fin, 0, s * .15, -.6, [.3, 1, 1])), part(cone(.26, .3, 4), fin, 0, .34, -.05, [.2, 1, 1.4]), ...[-1, 1].map((s) => part(ball(.15), fin, s * .24, -.08, .05, [.9, .25, .7])), ...extra];
const band = (z, r, c = 0xffffff) => part(new THREE.TorusGeometry(r, .05, 5, 16), c, 0, 0, z, [.46, .7, 1]);
/** [body, one wing or none, where the wing joins, how far it beats]. */
const BODY = {
  clownfish: () => [fish(0xff7a1f, 0xff8f33, 0xffa64d, [band(.2, .46), band(-.1, .49), band(-.36, .33)])],
  turtle: () => [[part(ball(.8), 0x5f7a35, 0, .1, 0, [1, .5, 1.2]), part(ball(.78), 0xf0dfa0, 0, 0, 0, [.95, .42, 1.15]),
    ...[[0, 0], [.42, .3], [-.42, .3], [.42, -.35], [-.42, -.35], [0, .6], [0, -.62]].map(([x, z]) => part(tube(.2, .25, .08, 6), 0x86a14a, x, .47 - (x * x + z * z) * .28, z, [1, 1, 1], -x * .7)),
    part(ball(.3), 0x7d9a50, 0, .08, 1.18, [.9, .85, 1.1]), ...eyes(.2, .16, 1.3, .06), ...[-1, 1].map((s) => part(ball(.3), 0x6d8a45, s * .55, -.02, -.95, [.6, .2, 1]))],
  [part(ball(.62), 0x6d8a45, .55, 0, -.1, [1, .14, .45])], [.55, 0, .62], .55],
  manta: () => [[part(ball(1), 0x2f4a78, 0, .05, 0, [.85, .24, 1.05]), part(ball(.95), 0xf2f7fb, 0, -.06, 0, [.84, .2, 1.03]), part(tube(.02, .06, 2.2, 5).rotateX(Math.PI / 2), 0x2f4a78, 0, 0, -1.9),
    ...[-1, 1].map((s) => part(ball(.24), 0x2f4a78, s * .5, -.02, 1.1, [.45, .4, 1.3])), ...eyes(.72, .04, .72, .07)],
  [part(new THREE.SphereGeometry(1, 14, 8).translate(.9, 0, 0), 0x2f4a78, 0, .03, 0, [1.05, .09, .72]), part(new THREE.SphereGeometry(1, 14, 8).translate(.9, 0, 0), 0xf2f7fb, 0, -.04, 0, [1.02, .07, .7])], [.35, 0, 0], .42],
  dugong: () => [[part(ball(.8), 0x9a8f86, 0, 0, 0, [.8, .78, 1.5]), part(ball(.7), 0xb7aca2, 0, -.12, .05, [.8, .75, 1.5]), part(ball(.46), 0x9a8f86, 0, .02, 1.3, [.95, .9, 1]), part(ball(.32), 0xc4b8ad, 0, -.18, 1.66, [1.1, .85, .7]),
    ...[-1, 1].map((s) => part(ball(.05), DARK, s * .13, -.05, 1.9)), ...eyes(.36, .16, 1.5, .05), part(cone(.42, 1.3, 9).rotateX(-Math.PI / 2), 0x9a8f86, 0, 0, -1.5), ...[-1, 1].map((s) => part(ball(.5), 0x857a72, s * .38, 0, -2.15, [1, .14, .55]))],
  [part(ball(.42), 0x857a72, .3, 0, -.05, [1, .18, .5])], [.5, -.3, .65], .3],
  shark: () => [[part(ball(.5), 0xd8b98a, 0, 0, .5, [.62, .46, 1.3]), part(tube(.07, .27, 1.9, 9).rotateX(-Math.PI / 2), 0xd8b98a, 0, 0, -.8), part(cone(.2, .5, 4).rotateX(-1), 0xcaa877, 0, .1, -1.75, [.2, 1, 1]), ...[-.35, -.95].map((z) => part(cone(.18, .32, 4), 0xcaa877, 0, .27, z, [.25, 1, 1])),
    ...[-1, 1].flatMap((s) => [part(ball(.15), 0xfff6e0, s * .25, .06, .42, [.5, 1, 1]), part(ball(.11), DARK, s * .29, .06, .42, [.5, 1, 1])]), ...eyes(.2, .13, .88, .04), ...Array.from({ length: 12 }, (_, i) => part(ball(.05), 0x8a6a45, (i % 3 - 1) * .13, .2 - i * .008, .3 - i * .17))],
  [part(ball(.26), 0xcaa877, .16, 0, 0, [1, .25, .6])], [.22, -.12, .5], .4],
  cod: () => [fish(0xb9a88e, 0xd9ccb4, 0x8f7d66, [part(ball(.12), 0xa08d74, 0, -.12, .47, [1.3, .5, .8]), ...Array.from({ length: 12 }, (_, i) => part(ball(.075), 0x5b4a3c, (i % 2 ? 1 : -1) * (.19 - Math.abs(i - 6) * .009), .18 - (i % 4) * .1, .3 - i * .055, [.45, 1, 1.2]))])],
  octopus: () => [[part(ball(.6), 0xd8593f, 0, 1, -.1, [.9, 1.1, 1]), part(ball(.42), 0xe57355, 0, .55, .1), ...eyes(.24, .78, .42, .09),
    ...Array.from({ length: 8 }, (_, k) => k * Math.PI / 4 + .4).flatMap((a) => [0, 1, 2, 3, 4].map((j) => part(ball(.24 - j * .032), j % 2 ? 0xe57355 : 0xd8593f, Math.cos(a + j * .16) * (.35 + j * .19), .28 - .2 * Math.sin(j * .8) + (j > 3 ? .16 : 0), Math.sin(a + j * .16) * (.35 + j * .19))))]],
};
const SIZE = { clownfish: .7, turtle: 1.15, manta: 1.7, dugong: 1.15, shark: 1.1, cod: 2.7, octopus: 1 };

const SHELL = (c) => {
  const g = new THREE.SphereGeometry(1, 40, 7, 0, Math.PI * 2, 0, Math.PI / 2), p = g.attributes.position;
  for (let i = 0; i < p.count; i++) { V.fromBufferAttribute(p, i); const wave = 1 + .11 * Math.cos(Math.atan2(V.z, V.x) * 9) * (1 - V.y); p.setXYZ(i, V.x * wave * 1.15, V.y * .6, V.z * wave * .8 + .8); }
  g.computeVertexNormals();
  return part(g, c);
};
/** Upside down, with its faces still outwards. */
const flipped = (g) => g.rotateZ(Math.PI);
/** A clam hinged at the back. The lid's rotation opens it. */
function clam(material, lip) {
  const g = new THREE.Group(), base = new THREE.Mesh(mergeGeometries([flipped(SHELL(0xcdbfae)), part(tube(1, 1, .12, 26), lip, 0, 0, .8, [1.05, 1, .72]), part(tube(.7, .7, .14, 20), 0xffd9e6, 0, .02, .8, [1, 1, .7])]), material);
  const lid = new THREE.Mesh(mergeGeometries([SHELL(0xe0d3c2), part(tube(1, 1, .1, 26), lip, 0, 0, .8, [1.02, 1, .7])]), material);
  base.position.y = lid.position.y = .55;
  g.add(base, lid);
  g.lid = lid;
  return g;
}

/** An old wooden ship, broken open and leaning. */
function wreck() {
  const wood = [0x7a5a40, 0x6a4c36, 0x8a6a4c], parts = [];
  const wide = (x) => 2.5 * Math.sqrt(Math.max(.05, 1 - ((x - .6) / 8.6) ** 2));
  for (let x = -7.5; x <= 7.5; x += 1.25) { // ribs, some snapped off
    const w = wide(x), i = Math.round(x * 2), top = i % 5 === 0 ? 2 : Math.PI;
    parts.push(part(new THREE.TorusGeometry(w, .15, 5, 16, top).rotateZ(Math.PI).rotateY(Math.PI / 2), wood[Math.abs(i) % 3], x, w, 0, [1, 1, 1]));
  }
  for (const s of [-1, 1]) for (let row = 0; row < 6; row++) for (let x = -6.9; x < 7; x += 1.25) {
    if ((x * 7.3 + row * 3.1 + s * 2) % 3.7 > 2.5 || s > 0 && x > -1.5 && x < 2 && row > 1) continue; // holes to look through
    const a = .3 + row * .24, w = wide(x + .6);
    parts.push(part(new THREE.BoxGeometry(1.3, .5, .1).rotateX(s * (Math.PI / 2 - a)), wood[(row + Math.round(x)) % 3 & 1], x + .6, w - Math.cos(a) * w, s * Math.sin(a) * w));
  }
  parts.push(part(tube(.16, .24, 7, 8).rotateZ(.5), 0x6a4c36, -1.5, 4.5, 0), part(tube(.09, .09, 4, 6).rotateX(Math.PI / 2).rotateZ(.3), 0x6a4c36, -2.6, 6, 0), part(new THREE.BoxGeometry(16, .3, .35), 0x5a4030, .4, .05, 0), part(tube(.1, .16, 4, 7).rotateZ(-1.15), 0x6a4c36, 9.4, 3.8, 0));
  const g = new THREE.Mesh(mergeGeometries(parts), wet());
  g.position.set(WRECK[0], bed(...WRECK) - .7, WRECK[1]); g.rotation.x = -.22; g.scale.set(1.25, 1.5, 1.3);
  return g;
}

/** The shy cuttlefish who left the ink. Dark with worry, until somebody stays. It faces +z. */
class Smudge {
  constructor(calm, still) {
    Object.assign(this, { root: new THREE.Group(), cheer: 0, voice: 1.25, speech: null, age: 0, calm, still, life: { value: calm ? 1 : 0 } });
    this.skin = wet();
    const body = new THREE.Mesh(mergeGeometries([part(ball(.95).scale(.95, .72, 1.35).rotateX(.3), 0x8a5cf0, 0, 1.75, -.75), part(ball(1.1).scale(1.2, .09, 1.35).rotateX(.3), 0xff8fc0, 0, 1.6, -.72), part(ball(.68), 0x9a70f5, 0, 1.5, .55),
      ...[-.45, -.05, .35].map((d) => part(ball(.3).scale(1.9, .3, .45).rotateX(.3), 0xc9b0ff, 0, 2.4 - d * .55 - d * d * .7, -.6 + d * 1.5)),
      ...[-1, 1].flatMap((s) => [part(ball(.17), 0xff9fc8, s * .47, 1.36, .97, [1, .7, .5]), part(ball(.05), 0xffffff, s * .43, 1.93, 1.27)]), part(new THREE.TorusGeometry(.17, .035, 6, 14, Math.PI).rotateZ(Math.PI), DARK, 0, 1.42, 1.2, [1, .8, 1])]), this.skin);
    // Eyes stay bright, however dark the rest is.
    const eyes = new THREE.Mesh(mergeGeometries([-1, 1].flatMap((s) => [part(ball(.27), 0xffffff, s * .37, 1.8, .97), part(ball(.17), DARK, s * .41, 1.82, 1.12), part(ball(.055), 0xffffff, s * .37, 1.92, 1.27)])), wet());
    const arm = mergeGeometries([0, 1, 2, 3, 4].map((j) => part(ball(.17 - j * .02), j % 2 ? 0xff8fc0 : 0x9a70f5, 0, -j * .15, .05 + j * j * .02)));
    this.arms = [-.42, -.25, -.08, .08, .25, .42].map((x, k) => { const m = new THREE.Mesh(arm, this.skin); m.position.set(x, 1.12, .8 - Math.abs(x) * .4); m.rotation.y = x * 1.6; m.lag = k * .9; this.root.add(m); return m; });
    this.root.add(body, eyes);
    this.root.scale.setScalar(.95);
  }
  say(text, each) { this.speech = new Speech(text, each); return this.speech; }
  animate(dt) {
    this.age += dt; this.cheer = Math.max(0, this.cheer - dt);
    this.life.value += ((this.calm ? 1 : 0) - this.life.value) * (1 - Math.exp(-dt * 1.5));
    const t = this.still ? 0 : this.age, talk = this.speech ? this.speech.step(dt).open ?? .5 : 0;
    if (this.speech?.done) this.speech = null;
    // Cuttlefish change colour as they please, and more so when they are happy.
    this.skin.color.setHSL(.72 + Math.sin(t * .9) * .16 * this.life.value, .55, .3).lerp(C.set(0xffffff), this.life.value * (.8 + Math.sin(t * 1.7) * .15));
    for (const a of this.arms) a.rotation.x = Math.sin(t * 2 + a.lag) * .16 - talk * .35 - (this.cheer ? .9 + Math.sin(this.age * 14 + a.lag) * .3 : 0);
    if (!this.still) this.root.rotation.z = Math.sin(t * 1.3) * .05;
  }
}

/** The whole place. main.js swims the hero through it and shows the panels. */
export class Reef {
  /** [parts] is how many parts have their colour back. */
  constructor({ hero, bits, extras, pip, light, parts, friend, still, share }) {
    Object.assign(this, { hero, bits, pip, still, home: hero.root.parent, scene: new THREE.Scene(), fog: new THREE.Color(), swimmers: [] });
    const { scene } = this;
    scene.environment = light; scene.environmentIntensity = .3;
    scene.fog = new THREE.Fog(SHALLOW, 9, 58);
    const sun = new THREE.DirectionalLight(0xe8fbff, 2.1); sun.position.set(-6, 20, 8);
    scene.add(hero.root, bits, ...extras, pip.root, sun, new THREE.HemisphereLight(0xc9f6ff, 0x5f8fb8, 1.9));
    this.life = AREAS.map((_, k) => ({ value: k < parts ? 1 : 0, want: k < parts ? 1 : 0 }));
    this.gardens = AREAS.map((a, k) => garden(a, k, this.life[k]));
    if (this.gardens[1].grass) this.gardens[1].grass.count *= share;
    scene.add(floor(), ...this.gardens, wreck());
    pip.root.position.set(PIP[0], bed(...PIP), PIP[1]); pip.root.rotation.y = -.5;
    this.smudge = new Smudge(friend, still);
    this.smudge.root.position.set(HIDE[0], bed(...HIDE) + .2, HIDE[1]); this.smudge.root.rotation.y = 1.2;
    this.ink = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 12, 8), new THREE.MeshStandardMaterial({ color: 0x2c1a5c, transparent: true, opacity: .9, roughness: 1, depthWrite: false }), INK.length * 3);
    this.ink.frustumCulled = false;
    this.ink.material.onBeforeCompile = (s) => { // soft at the edges, like smoke
      s.fragmentShader = s.fragmentShader.replace('#include <opaque_fragment>', 'diffuseColor.a *= pow(abs(dot(normal, normalize(vViewPosition))), 1.6);\n#include <opaque_fragment>');
    };
    scene.add(this.smudge.root, this.ink);
    this.trail(parts);
    this.water(); this.animals(); this.fishes(); this.bubbling();
    this.step(0, 0, hero.root.position);
  }

  /** Smudge can be found once every colour is back, and the ink fades with the worry. */
  trail(parts) { this.smudge.root.visible = parts >= 3; }

  /** The surface from below, shafts of sun, and specks that drift past. */
  water() {
    const shader = (vertexShader, fragmentShader, extra) => new THREE.ShaderMaterial({ vertexShader, fragmentShader, uniforms: { t: time, low: { value: this.fog } }, fog: false, ...extra });
    const flat = 'varying vec3 w; void main(){ vec4 p = modelMatrix * vec4(position, 1.); w = p.xyz; gl_Position = projectionMatrix * viewMatrix * p; }';
    const top = new THREE.Mesh(new THREE.PlaneGeometry(300, 300).rotateX(Math.PI / 2), shader(flat, `varying vec3 w; uniform float t; uniform vec3 low; ${NET}
      void main(){ float far = smoothstep(8., 62., distance(w, cameraPosition)), n = net(w.xz * .16, t * .6) + net(w.zx * .33 + 3., t * .8) * .5;
        gl_FragColor = vec4(mix(mix(vec3(.3, .86, .92), vec3(1.), clamp(n, 0., 1.)), low, far), 1.);
        #include <colorspace_fragment>
      }`));
    top.position.y = TOP + 4;
    const dome = new THREE.Mesh(new THREE.SphereGeometry(150, 20, 14), shader('varying float h; void main(){ h = normalize(position).y; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
      'varying float h; uniform vec3 low; void main(){ gl_FragColor = vec4(mix(low * (1. + min(h, 0.) * .6), vec3(.55, .93, .97), smoothstep(.05, .9, h)), 1.);\n#include <colorspace_fragment>\n}', { side: THREE.BackSide, depthWrite: false }));
    dome.frustumCulled = false; dome.renderOrder = -1;
    dome.onBeforeRender = (_, __, camera) => { dome.position.copy(camera.position); dome.updateMatrixWorld(); };
    const shafts = new THREE.Mesh(mergeGeometries([[-9, 2, .5], [-24, -10, 1.1], [-31, -2, .8], [8, -10, .7], [22, -7, 1.1], [31, 0, .8], [0, -24, 1.2], [-6, -42, 1.3], [9, -47, 1.4]].map(([x, z, w]) => new THREE.CylinderGeometry(.5 * w, 2.1 * w, 26, 10, 1, true).rotateZ(.2).translate(x + 2, TOP - 9, z))),
      shader('varying vec2 u; varying vec3 n, e; void main(){ u = uv; vec4 p = modelViewMatrix * vec4(position, 1.); n = normalMatrix * normal; e = -p.xyz; gl_Position = projectionMatrix * p; }',
        'varying vec2 u; varying vec3 n, e; uniform float t; void main(){ float edge = abs(dot(normalize(n), normalize(e))); gl_FragColor = vec4(vec3(.6, 1., .95) * pow(edge, 2.) * u.y * u.y * (.17 + .05 * sin(t * .8)) * smoothstep(3., 12., length(e)), 1.); }',
        { transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
    const r = dice(5), dust = new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(Array.from({ length: 900 }, () => r() * 26), 3));
    const specks = new THREE.Points(dust, shader('uniform float t; varying float a; void main(){ vec3 p = mod(position + vec3(t * .15, -t * .22, 0.) - cameraPosition, 26.) - 13. + cameraPosition; vec4 q = viewMatrix * vec4(p, 1.); a = smoothstep(13., 6., length(q.xyz)) * smoothstep(1., 3., length(q.xyz)); gl_PointSize = 34. / -q.z; gl_Position = projectionMatrix * q; }',
      'varying float a; void main(){ float d = length(gl_PointCoord - .5); if (d > .5) discard; gl_FragColor = vec4(vec3(1.), a * .4 * (1. - d * 2.)); }', { transparent: true, depthWrite: false }));
    specks.frustumCulled = false;
    this.scene.add(top, dome, shafts, specks);
  }

  animals() {
    const skin = wet(), fin = wet({ side: THREE.DoubleSide });
    for (const id of Object.keys(ANIMALS)) {
      const g = new THREE.Group(), v = { id, g, wings: [], beat: 0 };
      if (id === 'clam') { const c = clam(skin, 0x3f6bff); c.lid.rotation.x = -.42; c.scale.setScalar(1.9); c.position.z = -1.5; g.add(c); } else {
        const [body, wing, joint, beat] = BODY[id]();
        g.add(new THREE.Mesh(mergeGeometries(body), skin));
        g.scale.setScalar(SIZE[id]);
        if (wing) {
          const shape = mergeGeometries(wing);
          v.beat = beat;
          v.wings = [1, -1].map((s) => { const m = new THREE.Mesh(shape, fin); m.scale.x = s; m.position.set(joint[0] * s, joint[1], joint[2]); g.add(m); return m; });
        }
      }
      if (id === 'clownfish') { // at home
        const [x, , z] = where(id, 0), [cx, cz] = ANIMALS[id].at;
        const home = new THREE.Mesh(mergeGeometries(SOFT.anemone()), wet({ sway: .08, color: 0xf0a0ff }));
        home.position.set(cx, bed(x, z) - .1, cz); home.scale.setScalar(1.7);
        this.scene.add(home);
      }
      this.scene.add(g);
      this.swimmers.push(v);
    }
  }

  /** Little fish in schools. More come home as the colours do. */
  fishes() {
    const looks = [[0xffd23f, 0x5aa9ff], [0x6fe3a0, 0xff9a3d], [0xb7d4ff, 0xb47cff]];
    const small = mergeGeometries([part(new THREE.IcosahedronGeometry(.5, 1), 0xffffff, 0, 0, 0, [.4, .66, 1]), ...[-1, 1].map((s) => part(cone(.2, .42, 4).rotateX(Math.PI / 2 + s * .55), 0xd0d0d0, 0, s * .15, -.6, [.3, 1, 1])), part(cone(.26, .3, 4), 0xd0d0d0, 0, .32, -.05, [.2, 1, 1.4]), ...[-1, 1].map((s) => part(tip(.08), DARK, s * .16, .08, .28))]);
    this.schools = AREAS.map((a, k) => {
      const n = 34, m = new THREE.InstancedMesh(small, wet(), n);
      for (let i = 0; i < n; i++) m.setColorAt(i, C.set(looks[k][i % 7 ? 0 : 1]));
      m.frustumCulled = false; // it is always on the move
      this.scene.add(m);
      const r = dice(31 + k);
      return { m, k, at: a.at, each: Array.from({ length: n }, () => ({ out: r() * 2.4 - 1.2, up: r() * 2 - 1, lag: r() * .5, size: .42 + r() * .25, shy: new THREE.Vector3() })) };
    });
  }

  bubbling() {
    this.bubbles = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 1), new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0x9fe8ff, emissiveIntensity: .5, transparent: true, opacity: .5, roughness: .1, depthWrite: false }), 70);
    this.bubbles.frustumCulled = false;
    const [x, z] = RING, ring = new THREE.Mesh(new THREE.TorusGeometry(1.25, .13, 10, 40).rotateX(Math.PI / 2), new THREE.MeshStandardMaterial({ color: 0xffd23f, emissive: 0xffa800, emissiveIntensity: .6 }));
    ring.position.set(x, bed(x, z) + .2, z);
    this.ring = ring;
    this.scene.add(this.bubbles, ring);
  }

  /** Puts out five clams for part [k]. */
  hunt(k) {
    this.tidy();
    this.part = k;
    const shell = this.shell ??= wet(), glow = new THREE.MeshBasicMaterial({ color: 0xfff3b0, transparent: true, opacity: .2, blending: THREE.AdditiveBlending, depthWrite: false, fog: false });
    glow.onBeforeCompile = (s) => { // fades out at the top
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying float vH;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvH = uv.y;');
      s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vH;').replace('#include <opaque_fragment>', 'diffuseColor.a *= 1. - vH;\n#include <opaque_fragment>');
    };
    this.clams = AREAS[k].clams.map(([x, z], n) => {
      const m = clam(shell, TINTS[(n * 3 + k) % TINTS.length]);
      m.pearl = new THREE.Mesh(ball(.3), new THREE.MeshStandardMaterial({ color: TINTS[(n * 3 + k) % TINTS.length], emissive: TINTS[(n * 3 + k) % TINTS.length], emissiveIntensity: .8, roughness: .2 }));
      m.pearl.position.set(0, .8, .85);
      m.beam = new THREE.Mesh(new THREE.CylinderGeometry(.5, .8, 9, 16, 1, true).translate(0, 5, .6), glow);
      m.position.set(x, bed(x, z) - .1, z);
      m.rotation.y = Math.atan2(-x, 6 - z) * .5;
      m.add(m.pearl, m.beam);
      this.scene.add(m);
      const c = { id: `pearl-${k}-${n}`, m, done: false, bump: 0, open: 0, title: 'The clam asks', won: 'The clam opened!', win: () => this.won(c) };
      return c;
    });
  }
  tidy() {
    for (const c of this.clams ?? []) { this.scene.remove(c.m); c.m.traverse((o) => { o.geometry?.dispose(); if (o.material && o.material !== this.shell) o.material.dispose(); }); }
    this.clams = [];
  }
  get found() { return this.clams.filter((c) => c.done).length; }
  /** One clam is open, and a fifth of the colour comes back. Colour that is back stays. */
  won(c) { c.done = true; c.m.beam.visible = false; this.life[this.part].want = Math.max(this.life[this.part].want, this.found / 5); }

  step(dt, t, pos) {
    const calm = this.still ? 0 : t;
    time.value = calm;
    const deep = THREE.MathUtils.clamp((2 - pos.y) / 16, 0, 1);
    this.fog.copy(SHALLOW).lerp(DEEP, deep);
    this.scene.fog.color.copy(this.fog); this.scene.background = this.fog;
    for (const l of this.life) l.value += (l.want - l.value) * (1 - Math.exp(-dt * 1.2));
    for (const v of this.swimmers) {
      const [x, y, z, turn] = where(v.id, calm);
      v.g.position.set(x, y, z); v.g.rotation.y = turn;
      v.wings.forEach((w, k) => { w.rotation.z = (k ? -1 : 1) * Math.sin(calm * 1.9) * v.beat; });
      if (v.id === 'cod' || v.id === 'clownfish') v.g.rotation.y += Math.sin(calm * 5) * .1;
    }
    for (const s of this.schools) {
      s.m.count = Math.round(6 + 28 * this.life[s.k].value);
      for (let i = 0; i < s.m.count; i++) {
        const f = s.each[i], a = calm * .16 + f.lag + s.k * 2, R = 8 + f.out + Math.sin(a * 3) * 1.5, x = s.at[0] + Math.cos(a) * R, z = s.at[1] + Math.sin(a) * R * .85;
        V.set(x, bed(x, z) + 4.2 + f.up + Math.sin(calm * .7 + i) * .3, z);
        const dx = V.x - pos.x, dy = V.y - pos.y - 1, dz = V.z - pos.z, d = Math.hypot(dx, dy, dz) || 1, push = Math.max(0, 3.2 - d) / d; // they dart away from a swimmer
        f.shy.lerp(tmp.set(dx * push, dy * push, dz * push), 1 - Math.exp(-dt * 5));
        V.add(f.shy);
        Q.setFromEuler(E.set(0, -a + Math.sin(calm * 9 + i) * .16, 0));
        s.m.setMatrixAt(i, M.compose(V, Q, tmp.setScalar(f.size)));
      }
      s.m.instanceMatrix.needsUpdate = true;
    }
    for (let i = 0; i < 70; i++) { // up through the ring, from vents in the sand, and from the swimmer
      const own = i > 57, vent = Math.floor(i / 12), [bx, bz] = own ? [pos.x, pos.z] : i < 24 ? RING : AREAS[(vent - 2) % 3].at, from = own ? pos.y + 1.6 : bed(bx, bz), high = TOP + 4 - from;
      const h = ((i * 5.31 + t * (1.5 + (i % 4) * .25)) % high), size = (.05 + (i % 5) * .022) * Math.min(1, h * 1.5) * (own && h > 3.5 ? 0 : 1);
      this.bubbles.setMatrixAt(i, M.makeScale(size, size, size).setPosition(bx + Math.sin(i * 2.4) * (i < 24 ? .85 : .5) + Math.sin(t * 2 + i) * .12, from + h, bz + Math.cos(i * 2.4) * (i < 24 ? .85 : .5)));
    }
    this.bubbles.instanceMatrix.needsUpdate = true;
    this.pip.animate(dt, 0, false);
    this.smudge.animate(dt);
    this.ink.visible = this.smudge.root.visible && this.smudge.life.value < .98;
    if (this.ink.visible) {
      this.ink.material.opacity = .9 * (1 - this.smudge.life.value);
      for (let i = 0; i < this.ink.count; i++) {
        const [x, z] = INK[Math.floor(i / 3)], k = i % 3, r = .85 - k * .16;
        this.ink.setMatrixAt(i, M.makeScale(r, r * .8, r).setPosition(x + Math.cos(i * 2.1) * k * .5, bed(x, z) + 1.3 + k * .3 + Math.sin(calm * .8 + i) * .16, z + Math.sin(i * 2.1) * k * .5));
      }
      this.ink.instanceMatrix.needsUpdate = true;
    }
    this.pip.root.position.y = bed(...PIP) + .5 + (this.still ? 0 : Math.sin(t * 1.3) * .14);
    for (const c of this.clams ?? []) {
      const near = Math.hypot(c.m.position.x - pos.x, c.m.position.z - pos.z) < 4.5;
      c.open += ((c.done ? 1 : near ? .55 : .22) - c.open) * (1 - Math.exp(-dt * 4));
      c.m.lid.rotation.x = -c.open * 1.15;
      if (c.done) { c.m.pearl.position.y += dt * 2.4; c.m.pearl.scale.multiplyScalar(Math.exp(-dt * .9)); }
    }
  }
  /** The closest animal the swimmer could look at, or undefined. */
  beside(pos) { return this.swimmers.map((v) => [v.id, Math.hypot(v.g.position.x - pos.x, v.g.position.y - pos.y - 1, v.g.position.z - pos.z)]).filter(([, d]) => d < 4.2).sort((a, b) => a[1] - b[1])[0]?.[0]; }
  keepIn(pos) { return keepIn(pos); }
  /** Is there water at [p], with a little room? */
  open(p) { return p.y > bed(p.x, p.z) + .5 && SOLIDS.every(([x, y, z, r]) => Math.hypot(p.x - x, p.y - y, p.z - z) > r + .5); }

  close(extras) {
    this.home.add(this.hero.root, this.bits, ...extras);
    this.scene.remove(this.pip.root);
    this.scene.traverse((o) => { o.geometry?.dispose(); o.material?.dispose(); if (o.isInstancedMesh) o.dispose(); });
    this.pip.root.traverse((o) => { if (o.isSkinnedMesh) { o.geometry.dispose(); o.skeleton.dispose(); } });
  }
}
