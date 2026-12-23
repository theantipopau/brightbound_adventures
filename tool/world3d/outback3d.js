// The red centre: a plain that flowers after rain, a dark cave full of crystals
// and a hill to watch the stars from. Where things are is in outback.js.
import * as THREE from 'three';
import { DARK, Land, Shy, ball, cone, dice, eyes, heavens, lumpy, many, matte, part, solid, tube } from './land.js';
import { AREAS, CAVE, HIDE, SOLIDS, STARS, TRAIL, TREES, WATER, bed, inCave, toward } from './outback.js';

const V = new THREE.Vector3(), M = new THREE.Matrix4(), Q = new THREE.Quaternion(), S = new THREE.Vector3(), E = new THREE.Euler();
const hex = (c) => new THREE.Color(c), GEMS = [0xff5fa8, 0x4dd8ff, 0xffc83d, 0x8a7bff, 0x5be0a0];
const smooth = (a, b, v) => { const t = Math.min(1, Math.max(0, (v - a) / (b - a))); return t * t * (3 - 2 * t); };
/** Day, sunset and night: sky top, sky low, far hills, sun, its strength, light from above and from the sand, their strength. */
const MOODS = [
  [0x0f66d8, 0xb4defa, 0xb5624a, 0xfff0d6, 3, 0xd6e8ff, 0xe0996a, 1.35],
  [0x4a4aa8, 0xff9c5c, 0x6e2f4a, 0xffa566, 2.4, 0xd9b6e8, 0xc97a5a, 1.2],
  [0x070b2c, 0x2c3a78, 0x0d1030, 0xb4c6ff, 1.15, 0x93a6ff, 0x5a4a78, 1.15],
].map((m) => m.map((v) => (v > 9 ? hex(v) : v)));

// ---- plants ----------------------------------------------------------------

const spinifex = () => Array.from({ length: 22 }, (_, k) => part(cone(.045, 1.05, 3).translate(0, .5, 0).rotateX(.25 + (k % 4) * .27).rotateY(k * 2.4), [0xe6cd74, 0xcdb050, 0xb8b45c][k % 3]));
const daisy = () => [part(tube(.02, .03, .5, 3), 0x6f9a4a, 0, .25), part(cone(.2, .1, 7).rotateX(Math.PI), 0xffffff, 0, .52), part(new THREE.OctahedronGeometry(.07), 0xffc21a, 0, .58)];
const pea = () => [part(tube(.02, .03, .4, 3), 0x6f8a5a, 0, .2), ...[0, 1, 2].map((k) => { const a = k * 2.1; return part(cone(.1, .34, 5).rotateX(2.5).translate(0, .45, .12).rotateY(a), 0xe0202c); }), part(new THREE.OctahedronGeometry(.08), DARK, 0, .5)];
/** A ghost gum: white bark and a loose, high crown. */
const gum = () => [part(tube(.16, .34, 3.4, 9), 0xf6efe2, 0, 1.7), part(tube(.08, .15, 2, 7).translate(0, 1, 0).rotateZ(-.6), 0xf6efe2, 0, 2.9), part(tube(.08, .15, 1.8, 7).translate(0, .9, 0).rotateZ(.55), 0xefe5d4, 0, 3),
  ...[[1.3, 4.9, .1, 1.05], [-1.1, 4.8, .2, .95], [.1, 5.5, -.3, 1.1], [.4, 4.6, .9, .7], [-.3, 4.7, -.9, .75]].map(([x, y, z, r], k) => part(ball(r), [0x86a860, 0x6f9554, 0x9ab870][k % 3], x, y, z, [1, .72, 1]))];

// ---- animals, all facing +z ------------------------------------------------

const line = (r, list, c) => list.map(([x, y, z], k) => part(ball(r - k * r * .12), c, x, y, z));
const LOOKS = {
  kangaroo: { size: .95,
    body: [part(ball(.62), 0xb8603a, 0, 1.05, -.15, [.85, 1, 1.1]), part(ball(.46), 0xf0d8bc, 0, 1.02, .12, [.8, 1, .9]), part(ball(.38), 0xb8603a, 0, 1.75, .3, [.85, 1.15, .85]), part(ball(.3), 0xb8603a, 0, 2.28, .5, [.85, .85, 1.1]), part(ball(.18), 0xe8c4a0, 0, 2.2, .8, [.9, .8, 1.1]), part(ball(.07), DARK, 0, 2.27, .98),
      ...[-1, 1].flatMap((s) => [part(cone(.12, .5, 7), 0xb8603a, s * .17, 2.75, .4, [1, 1, .5], -s * .22), part(tube(.05, .07, .5, 6).rotateX(-.8), 0xa5532f, s * .3, 1.5, .55)]), ...eyes(.2, 2.36, .68, .06), ...line(.27, [[0, .75, -.7], [0, .5, -1.05], [0, .32, -1.4], [0, .22, -1.75], [0, .18, -2.05]], 0xa5532f)],
    legs: [[part(ball(.3), 0xa5532f, 0, .05, 0, [.7, 1.1, 1.2]), part(tube(.07, .09, .55, 6).rotateX(.5), 0xa5532f, 0, -.35, -.05), part(ball(.14), 0x8a4224, 0, -.62, .2, [.8, .5, 2.4])], [[.42, 0, 0], [-.42, 0, 0]], .7] },
  thorny: { size: 1.05,
    body: [part(ball(.42), 0xe0a24a, 0, .3, 0, [1, .62, 1.35]), ...[[-.15, .52, .1], [.18, .5, -.2], [0, .54, -.42], [.12, .52, .35]].map(([x, y, z]) => part(ball(.16), 0x8a4a26, x, y, z, [1.2, .4, 1])), part(ball(.24), 0xe0a24a, 0, .36, .66, [1, .8, 1.1]), ...eyes(.15, .44, .78, .045),
      ...Array.from({ length: 26 }, (_, k) => { const a = (k % 13) / 12 * Math.PI, z = [-.3, .2][k > 12 ? 1 : 0] + (k % 3) * .12 - .1; return part(cone(.045, .2, 4).translate(0, .1, 0).rotateZ(a - Math.PI / 2), 0xc97a34, Math.cos(a + 0) * -.4 * -1, .3 + Math.sin(a) * .25, z); }), ...[-1, 1].map((s) => part(cone(.05, .24, 4), 0xc97a34, s * .13, .62, .58, [1, 1, 1], -s * .4)),
      ...line(.17, [[0, .28, -.62], [0, .3, -.85], [0, .36, -1.05], [0, .45, -1.2]], 0xd8923c)],
    legs: [[part(tube(.06, .07, .3, 5), 0xc97a34, 0, -.12, 0), part(ball(.09), 0x8a4a26, 0, -.24, .05)], [[.34, .35, 0], [-.34, .35, 1], [.34, -.35, 1], [-.34, -.35, 0]], .26] },
  emu: { size: 1,
    body: [part(ball(.72), 0x6a5240, 0, 1.55, 0, [.85, .8, 1.2]), part(ball(.5), 0x7d624c, 0, 1.5, -.62, [.9, .85, .9]), ...Array.from({ length: 9 }, (_, k) => part(cone(.13, .7, 4).rotateX(-2.6), 0x5a4435, (k - 4) * .13, 1.25, -.75 + Math.abs(k - 4) * .08)), part(tube(.1, .19, 1.1, 8).rotateX(.25), 0x4a5a78, 0, 2.3, .82), part(ball(.2), 0x3c4660, 0, 2.92, .98, [.9, .9, 1.1]), part(ball(.17), 0x2a2430, 0, 3.05, .93), part(cone(.09, .34, 6).rotateX(Math.PI / 2), 0x3a3230, 0, 2.88, 1.28), ...eyes(.13, 2.98, 1.05, .05)],
    legs: [[part(tube(.06, .1, .7, 6), 0x5a4a3c, 0, -.3, 0), part(tube(.045, .055, .7, 6), 0x3f352c, 0, -.85, 0), part(ball(.13), 0x3f352c, 0, -1.15, .1, [.9, .35, 1.5])], [[.28, .05, 0], [-.28, .05, 1]], 1.2] },
  camel: { size: 1.15,
    body: [part(ball(.85), 0xc99a5e, 0, 2, 0, [.72, .72, 1.25]), part(ball(.6), 0xb98848, 0, 2.62, -.05, [.7, .85, .85]), part(ball(.42), 0xc99a5e, 0, 2, 1.05, [.7, .9, .9]), part(tube(.2, .3, 1.2, 9).rotateX(.55), 0xc99a5e, 0, 2.35, 1.42), part(ball(.32), 0xc99a5e, 0, 2.98, 1.82, [.8, .8, 1.15]), part(ball(.23), 0xdcb888, 0, 2.86, 2.16, [.95, .8, 1]),
      ...[-1, 1].flatMap((s) => [part(ball(.035), DARK, s * .08, 2.92, 2.37), part(cone(.08, .22, 6), 0xb98848, s * .22, 3.28, 1.66, [1, 1, .6], -s * .5)]), ...eyes(.24, 3.08, 1.94, .06), part(tube(.03, .04, .8, 5).rotateX(-.35), 0xb98848, 0, 1.8, -1.15), part(ball(.1), 0x7a5530, 0, 1.4, -1.28), ...[-1, 1].map((s) => part(new THREE.BoxGeometry(.16, .5, .8), 0xd84a3a, s * .66, 2.05, -.05)), part(new THREE.BoxGeometry(.95, .08, .9), 0xffb82e, 0, 2.5, -.05)],
    legs: [[part(tube(.12, .18, 1, 7), 0xc99a5e, 0, -.45, 0), part(tube(.1, .1, .8, 7), 0xb98848, 0, -1.2, 0), part(ball(.17), 0x8a6438, 0, -1.58, .05, [1, .4, 1.2])], [[.38, .75, 0], [-.38, .75, 1], [.38, -.75, 1], [-.38, -.75, 0]], 1.62] },
  perentie: { size: 1.15,
    body: [part(ball(.4), 0xd9b068, 0, .42, 0, [.85, .7, 1.9]), ...Array.from({ length: 5 }, (_, k) => part(ball(.33), 0x7a5630, 0, .52, .5 - k * .26, [.85, .6, .28])), part(ball(.27), 0xd9b068, 0, .6, .85, [.8, .8, 1.4]), part(ball(.22), 0xc79a52, 0, .74, 1.25, [.85, .7, 1.4]), ...eyes(.13, .82, 1.32, .045), part(tube(.012, .02, .35, 4).rotateX(Math.PI / 2), 0xff5c93, 0, .7, 1.68), ...line(.26, [[0, .36, -.8], [0, .3, -1.1], [0, .25, -1.4], [0, .2, -1.7], [0, .17, -1.98], [0, .15, -2.22]], 0xb98a48)],
    legs: [[part(tube(.08, .1, .4, 6), 0xb98a48, 0, -.16, 0), part(ball(.11), 0x7a5630, 0, -.34, .08, [1, .5, 1.5])], [[.38, .5, 0], [-.38, .5, 1], [.38, -.45, 1], [-.38, -.45, 0]], .38] },
  eagle: { size: 1.2,
    body: [part(ball(.4), 0x4a3324, 0, 0, 0, [.8, .7, 1.5]), part(ball(.24), 0x8a5a34, 0, .08, .62, [.9, .9, 1.1]), part(cone(.08, .26, 6).rotateX(Math.PI / 2 + .3), 0xf2e2b8, 0, .03, .92), ...eyes(.13, .14, .76, .045), part(cone(.4, 1, 4).rotateX(Math.PI / 2 + Math.PI), 0x3a271b, 0, 0, -.85, [1, .14, 1])],
    wing: [[part(ball(.6), 0x4a3324, .5, 0, 0, [1.1, .1, .62]), part(ball(.6), 0x3a271b, 1.35, .03, -.08, [1.1, .08, .5]), ...[0, 1, 2, 3].map((k) => part(cone(.08, .6, 4).rotateZ(-Math.PI / 2), 0x2c1d14, 2.15 - k * .07, .04, .12 - k * .15, [1, .3, 1]))], [.2, .05, .05], .22] },
  bilby: { size: .85,
    body: [part(ball(.42), 0xa9b2c4, 0, .55, 0, [.85, .9, 1.25]), part(ball(.3), 0xf4f0ea, 0, .42, .1, [.85, .8, 1.3]), part(ball(.27), 0xb7bfd0, 0, .78, .58, [.85, .85, 1.1]), part(cone(.13, .5, 8).rotateX(Math.PI / 2 + .15), 0xd8cfd6, 0, .7, 1), part(ball(.06), 0xff9fb8, 0, .66, 1.24),
      ...[-1, 1].flatMap((s) => [part(ball(.3), 0xb7bfd0, s * .2, 1.32, .4, [.42, 1.35, .22], -s * .22), part(ball(.24), 0xffb8c8, s * .2, 1.32, .45, [.38, 1.3, .16], -s * .22)]), ...eyes(.17, .86, .76, .05), part(ball(.12), 0x2f2c3c, 0, .5, -.62, [.8, .8, 1.6]), part(ball(.1), 0x2f2c3c, 0, .55, -.9, [.7, .7, 1.5]), part(ball(.1), 0xffffff, 0, .62, -1.16, [.7, .8, 1.6])],
    legs: [[part(tube(.05, .07, .3, 5), 0x9aa3b6, 0, -.12, 0), part(ball(.08), 0xe8d8d8, 0, -.26, .06, [1, .5, 1.6])], [[.2, .3, 0], [-.2, .3, 1], [.22, -.28, 1], [-.22, -.28, 0]], .3] },
  bat: { size: 1.1,
    body: [part(ball(.3), 0xe6e0ea, 0, 0, 0, [.8, 1, .85]), part(ball(.24), 0xf3eef6, 0, .32, .12), ...[-1, 1].flatMap((s) => [part(cone(.13, .46, 6), 0xf3dfe6, s * .13, .66, .08, [1, 1, .4], -s * .2), part(cone(.03, .08, 4).rotateX(Math.PI), 0xffffff, s * .05, .19, .34)]), part(ball(.06), 0xffb8c8, 0, .32, .36), ...eyes(.12, .38, .3, .05)],
    wing: [[part(ball(.6), 0xf0d9de, .55, 0, 0, [1.05, .62, .06]), ...[0, 1, 2].map((k) => part(tube(.018, .024, .95, 4).translate(0, .45, 0).rotateZ(-1 - k * .5), 0xd8b8c2, .12, .05, .04))], [.16, .05, 0], .75] },
};

// ---- what children put right -----------------------------------------------

/** A rain cloud with a face, resting on the sand. */
function cloud(skin) {
  const g = new THREE.Group(), puff = g.puff = new THREE.Group();
  puff.add(new THREE.Mesh(solid([[0, .9, 0, .85], [.85, .72, 0, .62], [-.85, .75, .05, .66], [.4, 1.3, -.1, .6], [-.4, 1.25, 0, .55], [0, .6, .35, .6]].map(([x, y, z, r], k) => part(ball(r), k % 2 ? 0xe6edf6 : 0xf6f9fd, x, y, z))).geometry, skin));
  g.shut = new THREE.Mesh(solid([-1, 1].flatMap((s) => [part(new THREE.TorusGeometry(.11, .032, 5, 12, Math.PI).rotateZ(Math.PI), DARK, s * .28, .95, .9), part(ball(.1), 0xffa9bf, s * .52, .74, .84, [1, .7, .4])])).geometry, skin);
  g.awake = new THREE.Mesh(solid([-1, 1].flatMap((s) => [part(ball(.11), DARK, s * .28, .95, .88), part(ball(.045), 0xffffff, s * .25, 1, .97), part(ball(.1), 0xffa9bf, s * .52, .74, .84, [1, .7, .4])]).concat(part(new THREE.TorusGeometry(.13, .032, 5, 12, Math.PI).rotateZ(Math.PI), DARK, 0, .78, .93))).geometry, skin);
  g.awake.visible = false;
  puff.add(g.shut, g.awake);
  g.add(puff);
  return g;
}
const shard = (h, r) => new THREE.CylinderGeometry(r * .72, r, h, 6).translate(0, h / 2, 0).toNonIndexed();
/** A cluster of crystals, white so that it can be tinted. */
const cluster = () => [[0, 0, 1.9, .3, 0], [.4, .1, 1.3, .22, -.32], [-.4, .05, 1.45, .22, .3], [.1, .4, 1, .19, .1], [-.15, -.35, 1.15, .2, -.12]].flatMap(([x, z, h, r, lean]) => [part(shard(h, r), 0xffffff, x, 0, z, [1, 1, 1], lean), part(cone(r * .72, r * 1.2, 6).translate(0, h + r * .6, 0).rotateZ(lean), 0xffffff, x, 0, z)]);
/** A telescope on three legs. [g.tube] turns to the sky. */
function telescope(skin) {
  const g = new THREE.Group(), t = g.tube = new THREE.Group();
  g.add(solid([...[0, 1, 2].map((k) => part(tube(.045, .06, 1.6, 6).translate(0, -.8, 0).rotateX(.42).rotateY(k * 2.094), 0x8a5a34, 0, 1.55)), part(ball(.14), 0xffd23f, 0, 1.55)], skin));
  g.coat = matte({ roughness: .4, color: 0x9a6a4a });
  t.add(solid([part(tube(.2, .2, 1.5, 16).rotateX(Math.PI / 2), 0xffffff, 0, 0, .35), part(tube(.25, .25, .3, 16).rotateX(Math.PI / 2), 0xe8413c, 0, 0, 1.12), part(tube(.13, .13, .4, 12).rotateX(Math.PI / 2), 0x39406a, 0, 0, -.55), part(tube(.05, .05, .5, 8).rotateX(Math.PI / 2), 0xffd23f, 0, .27, .1)], g.coat));
  t.position.y = 1.72;
  g.add(t);
  return g;
}

/** The hill over the cave. [inner] is its inside, seen only from inside. */
function dome(wide, high, inner) {
  const p = [], col = [], at = (i, j) => {
    const a = CAVE.mouth + i * Math.PI * 2 / 64, v = j / 18 * Math.PI / 2, y = high * Math.sin(v) ** .8;
    const band = inner ? 0 : .035 * Math.sin(y * 3.4) + .05 * Math.sin(a * 6 + y * .6) + .03 * Math.sin(a * 13);
    const r = wide * Math.cos(v) ** .55 * (1 + band);
    return [Math.cos(a) * r, y - .4, Math.sin(a) * r, y];
  };
  const looks = (inner ? [0x8a4a5a, 0x6e3a56, 0x9c5a58] : [0xc8562e, 0xb0452a, 0xd97444, 0xa53c28]).map(hex);
  for (let i = 0; i < 64; i++) for (let j = 0; j < 18; j++) {
    const off = Math.min(i, 63 - i), quad = [at(i, j), at(i + 1, j), at(i, j + 1), at(i + 1, j + 1)];
    if (off < 2 && quad[2][3] < 4.7 || off < 3 && quad[2][3] < 2.6) continue; // the mouth
    for (const k of [0, 2, 1, 1, 2, 3]) { p.push(...quad[k].slice(0, 3)); const c = looks[j > 13 && !inner ? 2 : Math.floor(Math.abs(quad[k][3] * 1.35 + Math.sin(i * .5) * .5)) % looks.length]; col.push(c.r, c.g, c.b); }
  }
  const g = new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(p, 3)).setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  g.computeVertexNormals();
  return g;
}

/** Dusty: a little whirl of wind. Brown and jagged with worry, golden when somebody stays. It faces +z. */
class Dusty extends Shy {
  constructor(calm, still) {
    super(calm, still, 1.5);
    this.skin = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .9 });
    this.rings = Array.from({ length: 8 }, (_, k) => {
      const r = .16 + k * .13, m = solid([part(new THREE.TorusGeometry(r, .15 + k * .012, 7, 20).rotateX(Math.PI / 2), k % 2 ? 0xffffff : 0xe4d2c4), part(ball(.13), 0xffffff, r + .1, .04, 0, [1.2, .6, 1.6])], this.skin);
      m.position.y = .18 + k * .29;
      this.root.add(m);
      return m;
    });
    const face = this.face = new THREE.Group(), white = matte();
    face.add(solid([-1, 1].flatMap((s) => [part(ball(.2), 0xffffff, s * .3, 0, 0, [1, 1.15, .7]), part(ball(.12), DARK, s * .28, 0, .12), part(ball(.045), 0xffffff, s * .25, .06, .22)]), white));
    this.mouth = new THREE.Mesh(solid([part(ball(.13), DARK, 0, 0, 0, [1, .7, .4])]).geometry, white);
    this.mouth.position.set(0, -.36, .1);
    face.add(this.mouth);
    this.bits = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(.09, 0), new THREE.MeshStandardMaterial({ color: 0xe8a874, roughness: 1 }), 18);
    this.bits.frustumCulled = false;
    this.root.add(face, this.bits);
  }
  move(dt, t, talk) {
    const e = this.ease, wild = 1 - e * .6, up = this.cheer ? Math.abs(Math.sin(this.age * 7)) * .4 : 0;
    this.skin.color.set(0x9a6242).lerp(V0.set(0xffc27a), e);
    this.rings.forEach((m, k) => { m.rotation.y = -t * (7 - k * .4) * wild; m.position.x = Math.sin(t * 2.2 + k * .55) * .055 * k * wild; m.position.z = Math.cos(t * 1.8 + k * .5) * .03 * k * wild; m.position.y = .18 + k * .29 + up; });
    const top = this.rings[6];
    this.face.position.set(top.position.x, 1.98 + up, .98 + top.position.z);
    this.mouth.scale.set(1 + e * .5, .5 + talk * 1.3, 1);
    for (let i = 0; i < 18; i++) { const a = -t * (2.4 + (i % 4) * .5) * wild + i * 2.4, r = 1.2 + (i % 5) * .22, y = ((i * .37 + t * .25) % 1) * 2.6; this.bits.setMatrixAt(i, M.makeScale(1, 1, 1).setPosition(Math.cos(a) * r * (.5 + y * .25), y + .1, Math.sin(a) * r * (.5 + y * .25))); }
    this.bits.instanceMatrix.needsUpdate = true;
  }
}
const V0 = new THREE.Color();

export class Outback extends Land {
  constructor(o) {
    super(o);
    const { scene, host } = this, { parts } = o;
    this.asks = ['The cloud asks', 'The crystal asks', 'The telescope asks'];
    this.from = new THREE.Vector3(-.42, .8, .5).normalize();
    this.on = AREAS.map((_, k) => Array(5).fill(k < parts ? 1 : 0)); this.want = this.on.map((l) => [...l]);
    this.parts = parts;
    this.u = { t: { value: 0 }, gem: { value: this.on[1] }, bloom: { value: this.on[0] }, found: { value: this.on[2] }, dark: { value: 0 }, night: { value: 0 }, top: { value: hex(0) }, low: { value: hex(0) }, far: { value: hex(0) },
      gemAt: { value: AREAS[1].finds.map(([x, z]) => new THREE.Vector3(x, 1.2, z)) }, gemHue: { value: GEMS.map(hex) }, pole: { value: new THREE.Vector3(...toward(12.857, 27.13)) }, dpr: { value: Math.min(devicePixelRatio, 2) } };
    this.skin = this.glow(matte());
    scene.fog = new THREE.Fog(0, 40, 130); scene.background = this.u.low.value;
    host.root.rotation.y = -.4;
    this.land(); this.plants(o.share); this.cave(); this.sky(); this.water(); this.weather(); this.addHerd(LOOKS); this.budgies();
    this.shy = new Dusty(o.friend, this.still);
    this.shy.root.position.set(HIDE[0], bed(...HIDE), HIDE[1]); this.shy.root.rotation.y = 1.3;
    this.eye = new THREE.Vector3(0, 9, 30);
    this.lamp = new THREE.PointLight(0xffc27a, 0, 17, 1.4);
    this.puffs = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 1), new THREE.MeshStandardMaterial({ color: 0xd98a5a, transparent: true, opacity: .75, roughness: 1 }), TRAIL.length * 3);
    this.puffs.frustumCulled = false;
    scene.add(this.shy.root, this.lamp, this.puffs);
    this.trail(parts);
    this.mood(1, o.hero.root.position);
    this.step(0, 0, o.hero.root.position);
  }

  /** Lets the crystals light [m] when they are clean. [more] adds GLSL. */
  glow(m, key = '', more = {}) {
    m.customProgramCacheKey = () => `outback${key}`;
    m.onBeforeCompile = (s) => {
      Object.assign(s.uniforms, this.u);
      s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>\nvarying vec3 vAt; uniform float t; ${more.head ?? ''}`).replace('#include <begin_vertex>', `#include <begin_vertex>
        ${more.vertex ?? ''}
        mat4 spot = modelMatrix;
        #ifdef USE_INSTANCING
          spot = modelMatrix * instanceMatrix;
        #endif
        vAt = (spot * vec4(transformed, 1.)).xyz;`);
      s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vAt; uniform float t, dark, gem[5]; uniform vec3 gemAt[5], gemHue[5];')
        .replace('#include <color_fragment>', `#include <color_fragment>\n${more.colour ?? ''}`)
        .replace('#include <opaque_fragment>', `for (int i = 0; i < 5; i++) { vec3 to = vAt - gemAt[i]; outgoingLight += diffuseColor.rgb * gemHue[i] * gem[i] * dark * 2.6 / (1. + dot(to, to) * .09); }\n#include <opaque_fragment>`);
    };
    return m;
  }

  land() {
    const red = hex(0xc4532b), pale = hex(0xe58a52), dark = hex(0xa03c24), wet = hex(0x8a4a30);
    // Wind ripples in the sand, finer than the mesh can show.
    const sand = this.glow(matte({ roughness: 1 }), 'sand', { colour: `float rip = sin(vAt.x * 2.1 + vAt.z * 5.2 + 1.6 * sin(vAt.x * .55 + vAt.z * .2) + sin(vAt.z * .7)); float near = 1. - smoothstep(12., 48., distance(vAt, cameraPosition)); diffuseColor.rgb *= 1. + .085 * rip * near;` });
    this.ground(sand, (x, z, y, slope, c) => c.copy(red).lerp(pale, .5 + .5 * Math.sin(x * .31 + 2 * Math.sin(z * .13)) * Math.cos(z * .21)).lerp(dark, Math.min(.6, slope)).lerp(wet, 1 - smooth(3, 6.5, Math.hypot(x - WATER[0], z - WATER[1]))));
    const rocks = AREAS.flatMap((a) => a.rocks).map(([x, z, r], i) => part(lumpy(new THREE.SphereGeometry(r * 1.05, 20, 13), i * 1.7), [0xb84c2a, 0xc9643a, 0xa84428][i % 3], x, bed(x, z) + r * .32, z, [1, .86, 1]));
    this.scene.add(solid(rocks, this.skin));
  }

  plants(share) {
    const { scene } = this, r = dice(41), clear = (x, z, room) => SOLIDS.every(([a, b, w]) => Math.hypot(x - a, z - b) > w + room) && !inCave(x, z) && Math.hypot(x - 14, z + 2) > 5 && AREAS.every((a) => a.finds.every(([p, q]) => Math.hypot(x - p, z - q) > 1.7));
    const tufts = [];
    for (let k = 0; tufts.length < 230 && k < 900; k++) { const x = r() * 130 - 65, z = r() * 125 - 82; if (clear(x, z, .6)) tufts.push([x, bed(x, z) - .05, z, .6 + r() * .75, r() * 6.3]); }
    const grass = many(solid(spinifex()).geometry, this.glow(matte({ side: THREE.DoubleSide }), 'grass', { vertex: 'transformed.xz += .05 * position.y * position.y * vec2(sin(t * 1.6 + instanceMatrix[3].x * .5), cos(t * 1.2 + instanceMatrix[3].z * .4));' }), tufts);
    grass.receiveShadow = true;
    scene.add(grass, Object.assign(many(solid(gum()).geometry, this.skin, TREES.map(([x, z], k) => [x, bed(x, z) - .1, z, .95 + (k % 3) * .15, k * 1.9])), { castShadow: true }));
    // Flowers sleep in the sand until the closest cloud has rained.
    const list = [], late = [], bedNo = [], [first] = AREAS, looks = [0xffffff, 0xffffff, 0xffd84d, 0xff9fd0, 0xc79bff, 0xffb26b];
    for (let k = 0; k < 2600 && list.length < 1500; k++) {
      const n = k % 5, a = r() * 6.3, d = Math.sqrt(r()) * 9.5, x = first.finds[n][0] + Math.cos(a) * d, z = first.finds[n][1] + Math.sin(a) * d;
      if (SOLIDS.some(([p, q, w]) => Math.hypot(x - p, z - q) < w + .2)) continue;
      list.push([x, bed(x, z) - .03, z, .8 + r() * .7, r() * 6.3, looks[Math.floor((Math.sin(x * .5) + Math.cos(z * .45) + 2) * 1.2 + r() * 1.6) % 6]]); late.push(d / 9.5); bedNo.push(n);
    }
    const grow = { head: 'attribute float late, bedNo; uniform float bloom[5];', vertex: 'float up = clamp(bloom[int(bedNo + .5)] * 1.7 - late * .7, 0., 1.); transformed *= up * (1. + .25 * sin(up * 3.14)); transformed.xz += .06 * position.y * vec2(sin(t * 2. + instanceMatrix[3].x), cos(t * 1.7 + instanceMatrix[3].z));' };
    const some = (test) => list.map((_, k) => k).filter(test), bunch = (shape, keys, tint) => {
      const g = solid(shape()).geometry;
      g.setAttribute('late', new THREE.InstancedBufferAttribute(new Float32Array(keys.map((k) => late[k])), 1)); g.setAttribute('bedNo', new THREE.InstancedBufferAttribute(new Float32Array(keys.map((k) => bedNo[k])), 1));
      const m = many(g, this.glow(matte({ side: THREE.DoubleSide }), 'flower', grow), keys.map((k) => (tint ? list[k] : list[k].slice(0, 5))));
      m.count = Math.round(keys.length * (.4 + .6 * share)); m.frustumCulled = false;
      scene.add(m);
    };
    bunch(daisy, some((k) => k % 5 > 0), true); bunch(pea, some((k) => k % 5 === 0), false);
  }

  cave() {
    const [x, z] = CAVE.at, r = dice(9), inside = new THREE.Group(), outside = this.outside = new THREE.Group();
    outside.add(Object.assign(new THREE.Mesh(dome(17.3, 10.4, false), this.skin), { castShadow: true, receiveShadow: true }));
    const jamb = (off, d, y, w, c) => part(lumpy(new THREE.SphereGeometry(w, 16, 11), off * 9 + d), c, Math.cos(CAVE.mouth + off) * d, y, Math.sin(CAVE.mouth + off) * d);
    outside.add(solid([jamb(.36, 16.2, .8, 2.5, 0xb84c2a), jamb(-.36, 16.2, .8, 2.6, 0xa84428), jamb(.3, 16, 3.4, 1.9, 0xc9643a), jamb(-.3, 16, 3.3, 2, 0xb84c2a), jamb(.1, 16, 5.9, 2, 0xa84428), jamb(-.12, 16, 6, 2.1, 0xc9643a), jamb(.36, 12.8, 1, 1.7, 0x6e3a56), jamb(-.36, 12.8, 1, 1.7, 0x6e3a56)], this.skin));
    this.rock = this.glow(matte({ side: THREE.BackSide }), 'cave');
    inside.add(new THREE.Mesh(dome(12.9, 8.6, true), this.rock));
    const spikes = [];
    for (let k = 0; k < 46; k++) { // down from the roof, and up from the floor by the walls
      const a = r() * 6.3, hang = k % 2, d = hang ? 3 + r() * 8 : 11.3 + r() * .8, h = hang ? 1 + r() * 1.7 : .8 + r() * 1.6, off = Math.abs(Math.atan2(Math.sin(a - CAVE.mouth), Math.cos(a - CAVE.mouth)));
      if (!hang && off < .5) continue;
      const roof = 8.6 * Math.max(.15, 1 - (d / 12.9) ** 3.6) ** .55 - .35;
      spikes.push(part(cone(.18 + h * .14, h, 7).rotateX(hang ? Math.PI : 0), [0xb0705e, 0x9a5a62, 0xc98a70][k % 3], Math.cos(a) * d, hang ? roof - h / 2 : h / 2 - .1, Math.sin(a) * d));
    }
    inside.add(solid(spikes, this.skin));
    // Crystals on the walls. They wake with the one closest to them.
    this.walls = AREAS[1].finds.map(([p, q], n) => {
      const hue = new THREE.MeshStandardMaterial({ color: GEMS[n], emissive: GEMS[n], emissiveIntensity: 0, roughness: .15, flatShading: true }), a = Math.atan2(q - z, p - x);
      const m = new THREE.Mesh(solid([-.24, -.08, .1, .26].flatMap((o, k) => cluster().map((g) => g.scale(.7 + k % 2 * .3, .8 + (k + n) % 3 * .3, .7 + k % 2 * .3).rotateY(k).translate(Math.cos(a + o) * 11.5, 0, Math.sin(a + o) * 11.5)))).geometry, hue);
      inside.add(m);
      return hue;
    });
    inside.position.set(x, bed(x, z), z); outside.position.copy(inside.position);
    this.scene.add(inside, outside);
  }

  sky() {
    const { u, scene } = this;
    scene.add(heavens(u, `vec2 w = normalize(n.xz + 1e-5) * 3.;
      float ridge = 0.03 + .055 * smoothstep(.45, .58, noise(w * 1.3 + 9.)) + .014 * noise(w * 7.);
      float b = dot(n, pole), cloud = noise(n.xz * 5. + n.y * 4.) * .6 + noise(n.xz * 13. - n.y * 9.) * .4;
      c += night * night * smoothstep(.02, .3, h) * vec3(.42, .46, .72) * exp(-b * b * 26.) * (.25 + cloud * 1.1) * (1. - .75 * exp(-b * b * 700.) * smoothstep(.3, .6, cloud));
      c = mix(c, mix(far, low, .25 + .5 * smoothstep(ridge, .0, h)), smoothstep(ridge + .0015, ridge - .0015, h));`));
    // Everybody else's stars, then the ones the telescopes find.
    const r = dice(3), at = [], own = [], faint = [];
    for (let k = 0; k < 1300; k++) { const y = r() ** .8 * .97 + .03, a = r() * 6.3, w = Math.sqrt(1 - y * y); at.push(Math.cos(a) * w, y, Math.sin(a) * w); own.push(-1); faint.push(2.6 + r() * 2.4); }
    STARS.forEach((c, k) => c.stars.forEach((s) => { at.push(...toward(s[0], s[1])); own.push(k); faint.push(s[2]); }));
    const geo = (p, o) => new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(p.map((v) => v * 150), 3)).setAttribute('own', new THREE.Float32BufferAttribute(o, 1));
    const points = geo(at, own).setAttribute('faint', new THREE.Float32BufferAttribute(faint, 1));
    const shader = (v, f, extra) => new THREE.ShaderMaterial({ uniforms: u, transparent: true, depthWrite: false, fog: false, vertexShader: `attribute float own; uniform float found[5], night, t; varying float a; ${v}`, fragmentShader: `varying float a; ${f}`, ...extra });
    const stars = new THREE.Points(points, shader('attribute float faint; uniform float dpr; void main(){ float f = own < -.5 ? 0. : found[int(own + .5)]; a = night * mix(own < -.5 ? 1. : .5, 1., f) * (.75 + .25 * sin(t * 2.3 + position.x * 9.)); gl_PointSize = dpr * (max(1.3, 6. - faint * 1.05) + f * 3.); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
      'void main(){ float d = length(gl_PointCoord - .5) * 2.; if (d > 1.) discard; gl_FragColor = vec4(vec3(1., .97, .9), a * (1. - d * d)); }'));
    const ends = STARS.flatMap((c, k) => c.lines.flatMap((l) => l.map((n) => [toward(...c.stars[n]), k])));
    const lines = new THREE.LineSegments(geo(ends.flatMap(([p]) => p), ends.map(([, k]) => k)), shader('void main(){ a = night * found[int(own + .5)] * .55; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }', 'void main(){ gl_FragColor = vec4(.62, .85, 1., a); }'));
    this.heaven = [stars, lines];
    this.middles = STARS.map((c) => { const v = new THREE.Vector3(); for (const s of c.stars) v.add(V.set(...toward(...s))); return v.normalize(); });
    for (const m of this.heaven) { m.frustumCulled = false; m.onBeforeRender = (_, __, camera) => { m.position.copy(this.eye.copy(camera.position)); m.updateMatrixWorld(); m.modelViewMatrix.multiplyMatrices(camera.matrixWorldInverse, m.matrixWorld); }; scene.add(m); }
  }

  water() {
    const m = new THREE.Mesh(new THREE.CircleGeometry(4.3, 40).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ color: 0x3aa6b4, roughness: .06, metalness: .35, envMapIntensity: 2.4 }));
    m.position.set(WATER[0], bed(WATER[0], WATER[1]) + .62, WATER[1]);
    this.scene.add(m, solid(Array.from({ length: 18 }, (_, k) => { const a = k * .35, d = 3.7 + (k % 3) * .25; return part(cone(.07, 1.3 + (k % 4) * .3, 4), k % 2 ? 0x7fae4a : 0x5d9440, WATER[0] + Math.cos(a) * d, bed(WATER[0] + Math.cos(a) * d, WATER[1] + Math.sin(a) * d) + .5, WATER[1] + Math.sin(a) * d); }), this.skin));
  }
  weather() {
    this.rain = new THREE.InstancedMesh(new THREE.BoxGeometry(.035, .5, .035), new THREE.MeshStandardMaterial({ color: 0xbfe6ff, emissive: 0x6fb8e8, emissiveIntensity: .5, transparent: true, opacity: .75 }), 240);
    this.rain.frustumCulled = false;
    this.scene.add(this.rain);
  }
  /** Budgerigars come to the water once the plain is green. */
  budgies() {
    const wing = (s) => part(cone(.13, .5, 4).rotateZ(-s * 1.35), 0x4fbf4a, s * .27, .06, 0, [1, .4, 1.3]);
    this.flock = many(solid([part(ball(.16), 0x6fdc52, 0, 0, 0, [.85, .8, 1.5]), part(ball(.12), 0xffe14d, 0, .06, .26), part(cone(.07, .42, 4).rotateX(-Math.PI / 2), 0x2f7fd0, 0, 0, -.4), wing(1), wing(-1)]).geometry, this.skin, Array.from({ length: 34 }, () => [0, 0, 0, 1, 0]));
    this.flock.frustumCulled = false;
    this.scene.add(this.flock);
  }

  make(k, n) {
    if (k === 0) { const g = cloud(this.skin); g.rotation.y = Math.atan2(-AREAS[0].finds[n][0], 6 - AREAS[0].finds[n][1]) * .6; return g; }
    if (k === 1) {
      const g = new THREE.Group();
      g.gem = new THREE.Mesh(solid(cluster()).geometry, new THREE.MeshStandardMaterial({ color: 0x7a5a4c, emissive: GEMS[n], emissiveIntensity: 0, roughness: .2, flatShading: true }));
      g.gem.scale.setScalar(1.15);
      g.add(g.gem);
      return g;
    }
    const g = telescope(this.skin);
    g.tube.lookAt(this.middles[n]);
    return g;
  }
  wins(k, n) { return k === 0 ? 'Here comes the rain!' : k === 1 ? 'The crystal is shining!' : `Look up! It is ${STARS[n].name}.`; }
  won(k, n) { this.want[k][n] = 1; if (k === 2) { this.view = this.middles[n]; this.sight = 2.6; } }
  trail(parts) { this.parts = parts; super.trail(parts); }

  /** Evening falls on the way to the hill, and it is dark in the cave. */
  mood(ease, pos) {
    const { u } = this, late = this.parts > 1 || this.part === 2 && this.finds.length, down = late ? smooth(12, 34, -pos.z) * (1 - .5 * smooth(12, 25, -pos.x)) : 0, dark = inCave(pos.x, pos.z) ? 1 : 0;
    const n = u.night.value += (down - u.night.value) * ease, d = u.dark.value += (dark - u.dark.value) * Math.min(1, ease * 3), k = n < .5 ? 0 : 1, f = n * 2 - k, [a, b] = [MOODS[k], MOODS[k + 1]];
    const mix = (i, to) => to.copy(a[i]).lerp(b[i], f), much = (i) => a[i] + (b[i] - a[i]) * f;
    mix(0, u.top.value); mix(1, u.low.value); mix(2, u.far.value);
    mix(3, this.sun.color); this.sun.intensity = much(4) * (1 - d);
    mix(5, this.air.color); mix(6, this.air.groundColor); this.air.intensity = much(7) * (1 - d * .5);
    this.scene.environmentIntensity = .35 * (1 - d * .8) * (1 - n * .45);
    this.scene.fog.color.copy(u.low.value).lerp(u.far.value, .25 + n * .2);
    this.lamp.intensity = 30 * d;
    this.outside.visible = !dark;
  }

  step(dt, t, pos) {
    const calm = this.still ? 0 : t, { u, on, want } = this;
    u.t.value = calm;
    if (dt) this.mood(this.still ? 1 : 1 - Math.exp(-dt * 2.2), pos);
    on.forEach((l, k) => l.forEach((v, n) => { l[n] = v + (want[k][n] - v) * (1 - Math.exp(-dt * 1.3)); }));
    this.lamp.position.copy(this.eye).sub(pos).setY(0).setLength(2.6).add(pos).setY(pos.y + 2.8); // between the hero and the camera
    this.walls.forEach((m, n) => { m.emissiveIntensity = .06 + on[1][n] * (.85 + .15 * Math.sin(calm * 1.4 + n)); });
    let drops = 0;
    this.finds.forEach((c, n) => {
      if (c.done) c.age += dt;
      const e = c.done ? 1 - Math.exp(-c.age * 1.6) : 0;
      if (this.part === 0) {
        const p = c.m.puff;
        c.m.shut.visible = !c.done; c.m.awake.visible = c.done;
        p.position.y = e * 5.4 + Math.sin(calm * 1.3 + n) * (.05 + e * .2); p.scale.setScalar(1 + e * .5); p.scale.y *= 1 + Math.sin(calm * 1.6 + n) * .025;
        if (c.done) for (let i = 0; i < 48; i++) { const h = (i * .618 + t * 1.5) % 1, y = p.position.y * (1 - h) + .2; this.rain.setMatrixAt(drops++, M.makeScale(1, 1, 1).setPosition(c.m.position.x + Math.sin(i * 2.4) * 1.7 * Math.sqrt((i % 12) / 12), c.m.position.y + y, c.m.position.z + Math.cos(i * 2.4) * 1.1)); }
      } else if (this.part === 1) { c.m.gem.material.color.set(0x7a5a4c).lerp(V0.set(GEMS[n]), e); c.m.gem.material.emissiveIntensity = e; } else c.m.coat.color.set(0x9a6a4a).lerp(V0.set(0xffffff), e);
    });
    this.rain.count = drops; this.rain.instanceMatrix.needsUpdate = true;
    this.flock.visible = on[0].every((v) => v > .5) && u.night.value < .4;
    if (this.flock.visible) {
      for (let i = 0; i < 34; i++) {
        const a = calm * .55 + (i % 9) * .07 + Math.sin(i * 7) * .1, R = 9 + Math.sin(i * 3.1) * 1.6 + Math.sin(calm * .5) * 2, x = WATER[0] - 3 + Math.cos(a) * R, z = WATER[1] - 5 + Math.sin(a) * R * .7;
        this.flock.setMatrixAt(i, M.compose(V.set(x, 5.4 + Math.sin(i * 2.3) * 1.1 + Math.sin(calm * 1.1 + i * .2) * .7, z), Q.setFromEuler(E.set(0, -a, Math.sin(calm * 17 + i) * .55)), S.setScalar(1.15)));
      }
      this.flock.instanceMatrix.needsUpdate = true;
    }
    
    this.puffs.visible = this.shy.root.visible && this.shy.ease < .98;
    if (this.puffs.visible) {
      this.puffs.material.opacity = .75 * (1 - this.shy.ease);
      for (let i = 0; i < this.puffs.count; i++) { const [x, z] = TRAIL[Math.floor(i / 3)], k = i % 3, r = (.6 - k * .13) * (1 + Math.sin(calm * 1.5 + i) * .1); this.puffs.setMatrixAt(i, M.makeScale(r, r * .8, r).setPosition(x + Math.cos(i * 2.1) * k * .45, bed(x, z) + .5 + k * .3, z + Math.sin(i * 2.1) * k * .45)); }
      this.puffs.instanceMatrix.needsUpdate = true;
    }
    this.live(dt, calm, pos);
  }
  /** Is there room for the camera at [p]? */
  open(p) {
    if (p.y < bed(p.x, p.z) + .5) return false;
    if (!this.outside.visible) return true;
    if (Math.hypot(p.x - CAVE.at[0], p.z - CAVE.at[1]) < 18 && p.y < 10.6) return false;
    return AREAS.every((a) => a.rocks.every(([x, z, r]) => Math.hypot(p.x - x, p.y - bed(x, z) - r * .3, p.z - z) > r + .5));
  }
}
