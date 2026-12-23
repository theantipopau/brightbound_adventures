// The high country after a blizzard: snow gums, a frozen lake to skate on and
// a mountain to ski down. Where things are is in snow.js.
import * as THREE from 'three';
import { DARK, Land, Shy, ball, cone, dice, eyes, heavens, line, lumpy, many, matte, part, smooth, solid, tube } from './land.js';
import { AREAS, GATES, HIDE, LAKE, LIFT, LODGE, SOLIDS, TOWERS, TRAIL, TREES, WIDE, bed, onIce, ride } from './snow.js';

const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), V = new THREE.Vector3(), S = new THREE.Vector3(), E = new THREE.Euler(), C = new THREE.Color();
const hex = (c) => new THREE.Color(c), box = (x, y, z) => new THREE.BoxGeometry(x, y, z);
const WHITE = 0xf6faff, WOOD = 0x8a5a38, FLAGS = [0xff5a5f, 0xffc21a, 0x35b8f0, 0x9c6bff, 0x35c27a];
/** Grey, clearing, blue and a night with southern lights: sky top, sky low, far hills, sun, its strength, light from above and from the snow, their strength, how much snow falls, where the fog ends. */
const MOODS = [
  [0x8fa6c4, 0xd5e0ec, 0xb4c4d8, 0xe6eefc, 1.1, 0xdfeaff, 0xaebfd8, 1.25, 1, 85],
  [0x5f97d8, 0xd9ebfa, 0xa9c3e2, 0xfff2dc, 1.9, 0xd2e4ff, 0xa9bddc, 1.05, .45, 130],
  [0x1c74dc, 0xbfe2fb, 0x9dbfe8, 0xfff0d2, 2.2, 0xc8deff, 0x9fb8e0, .95, .08, 170],
  [0x0a1236, 0x32487e, 0x44598c, 0xbfd0ff, 1.25, 0x9db4ff, 0x54689c, 1, .12, 150],
].map((m) => m.map((v) => (v > 999 ? hex(v) : v)));

/** A snow gum: striped, twisted bark and a crown with snow on it. [fine] is how round the leaves are. */
const gum = (fine) => [
  ...[[0, 0, 0, .1], [.1, .75, 0, -.2], [-.05, 1.5, .05, .26], [.14, 2.2, .05, -.12]].map(([x, y, z, lean], k) => part(tube(.2 - k * .025, .27 - k * .03, .95, 8).translate(0, .42, 0).rotateZ(-lean), [0xeadfc8, 0xc99a7c, 0xf0e8d6, 0x9fa483][k], x, y, z)),
  part(tube(.07, .13, 1.5, 6).translate(0, .75, 0).rotateZ(-.95), 0xeadfc8, .1, 1.5), part(tube(.07, .13, 1.4, 6).translate(0, .7, 0).rotateZ(.85), 0xc99a7c, 0, 1.75),
  ...[[1.25, 2.75, 0, .85], [-1.1, 2.95, .15, .8], [.1, 3.5, -.15, 1], [.35, 2.9, .75, .6], [-.3, 2.9, -.8, .65]].flatMap(([x, y, z, r], k) => [part(new THREE.IcosahedronGeometry(r, fine), [0x5f8a62, 0x4f7a58, 0x739a68][k % 3], x, y, z, [1, .68, 1]), part(new THREE.IcosahedronGeometry(r * .86, fine), WHITE, x, y + r * .3, z, [1, .5, 1])])];
const boulder = (x, z, r, seed) => { const y = bed(x, z); return [part(lumpy(new THREE.SphereGeometry(r * 1.05, 18, 12), seed), [0x8f97a8, 0x7f8799, 0x9da3b0][seed % 3], x, y + r * .3, z, [1, .88, 1]), part(lumpy(new THREE.SphereGeometry(r * .92, 16, 10), seed + 1), WHITE, x, y + r * .72, z, [1, .55, 1])]; };

// ---- animals, all facing +z ------------------------------------------------

const ears = (c, x, y, z, r, tall = 1) => [-1, 1].map((s) => part(ball(r), c, s * x, y, z, [.8, tall, .5], -s * .2));
const four = (c, paw, x, z, hip, r = .1) => [[part(tube(r * .8, r, hip, 6), c, 0, -hip * .45, 0), part(ball(r * 1.15), paw, 0, -hip * .9, r * .5, [1, .55, 1.4])], [[x, z, 0], [-x, z, 1], [x, -z, 1], [-x, -z, 0]], hip];
const LOOKS = {
  wombat: { size: 1.1,
    body: [part(ball(.6), 0x7d6350, 0, .62, 0, [.95, .85, 1.3]), part(ball(.42), 0x8a6f5a, 0, .75, .82, [1, .9, .95]), part(ball(.2), 0x5a4638, 0, .68, 1.2, [1.1, .8, .7]), part(ball(.08), DARK, 0, .76, 1.34, [1.3, .8, .7]), ...ears(0x6a5242, .27, 1.12, .75, .14, 1.1), ...eyes(.2, .87, 1.1, .05)],
    legs: four(0x6a5242, 0x4a392e, .33, .45, .36, .15) },
  possum: { size: .85,
    body: [part(ball(.3), 0xa89a92, 0, .38, 0, [.9, .95, 1.15]), part(ball(.22), 0xf3e2cc, 0, .32, .12, [.8, .8, 1]), part(ball(.27), 0xb3a59c, 0, .72, .3, [1, .92, 1]), part(ball(.12), 0xd8c6ba, 0, .66, .52, [.8, .7, 1]), part(ball(.045), 0xff8fa8, 0, .69, .64), ...ears(0xe8b8b4, .23, .96, .24, .15, 1.1), ...eyes(.13, .78, .48, .065), ...line(.07, [[0, .3, -.32], [0, .22, -.5], [.05, .2, -.68], [.14, .24, -.84], [.24, .34, -.94], [.3, .48, -.96]], 0xa89a92)],
    legs: four(0x9a8c84, 0xf0b8b4, .17, .16, .2, .06) },
  lyrebird: { size: 1,
    body: [part(ball(.34), 0x6d5240, 0, .85, 0, [.85, .85, 1.35]), part(tube(.1, .16, .45, 7).rotateX(.3), 0x7a5e4a, 0, 1.15, .42), part(ball(.17), 0x6d5240, 0, 1.4, .52), part(cone(.055, .26, 6).rotateX(Math.PI / 2), 0x3a2c26, 0, 1.39, .76), ...eyes(.11, 1.45, .58, .038),
      ...[-1, 1].flatMap((s) => [[0, .9], [.18, 1.18], [.4, 1.42], [.66, 1.6], [.92, 1.62], [1.1, 1.48]].map(([x, y], k) => part(ball(.13), k % 2 ? 0xc98a58 : 0x8a5a3c, s * (x * .62 + .06), y + .15, -.5 - k * .1, [1, 1.35, .35], -s * k * .2))), ...Array.from({ length: 9 }, (_, k) => part(cone(.022, 1.5, 4).translate(0, .75, 0).rotateZ((k - 4) * .16).rotateX(-.55), 0xe8dcd0, 0, .95, -.4))],
    legs: [[part(tube(.03, .035, .6, 5), 0x4a3c34, 0, -.28, 0), part(ball(.09), 0x4a3c34, 0, -.56, .06, [.9, .3, 1.7])], [[.14, .05, 0], [-.14, .05, 1]], .6] },
  echidna: { size: 1,
    body: [part(ball(.48), 0x4a3a30, 0, .45, 0, [.95, .8, 1.2]), ...Array.from({ length: 58 }, (_, k) => { const a = k * 2.4, v = .15 + (k / 58) * .85, r = Math.sqrt(1 - v * v); return part(cone(.035, .34, 4).translate(0, .16, 0).rotateX(Math.acos(v)).rotateY(a), k % 3 ? 0xf0dcae : 0x6a5038, Math.sin(a) * r * .42, .45 + v * .34, Math.cos(a) * r * .52); }), part(ball(.2), 0x5a463a, 0, .38, .6), part(tube(.035, .06, .42, 7).rotateX(Math.PI / 2 + .15), 0x3a2e28, 0, .33, .9), ...eyes(.13, .46, .7, .038)],
    legs: four(0x4a3a30, 0x2f2620, .3, .32, .2, .09) },
  dingo: { size: 1.05,
    body: [part(ball(.42), 0xd8954a, 0, 1, 0, [.75, .8, 1.5]), part(ball(.3), 0xf6e6cc, 0, .9, .4, [.8, .85, .9]), part(tube(.17, .25, .5, 8).rotateX(.7), 0xd8954a, 0, 1.25, .58), part(ball(.27), 0xdd9c52, 0, 1.55, .82, [.95, .9, 1]), part(ball(.15), 0xf6e6cc, 0, 1.47, 1.08, [.85, .8, 1.3]), part(ball(.055), DARK, 0, 1.52, 1.28), ...[-1, 1].map((s) => part(cone(.12, .32, 5), 0xc9833c, s * .16, 1.85, .76, [1, 1, .5], -s * .15)), ...eyes(.13, 1.61, 1.03, .042), ...line(.15, [[0, 1.08, -.62], [0, 1.2, -.82], [0, 1.36, -.96], [0, 1.52, -1.02]], 0xd8954a), part(ball(.1), 0xf6e6cc, 0, 1.64, -1.03)],
    legs: four(0xd08d44, 0xf6e6cc, .2, .42, .8, .1) },
  wallaby: { size: .8,
    body: [part(ball(.55), 0x8d7a68, 0, .95, -.12, [.85, 1, 1.1]), part(ball(.4), 0xe8dccc, 0, .92, .14, [.8, 1, .9]), part(ball(.34), 0x8d7a68, 0, 1.55, .28, [.85, 1.1, .85]), part(ball(.36), 0xb0694a, 0, 1.55, .16, [.8, .8, .7]), part(ball(.28), 0x8d7a68, 0, 2, .45, [.85, .85, 1.1]), part(ball(.16), 0x5a4a40, 0, 1.93, .73, [.85, .8, 1]), ...ears(0x6a5a4e, .17, 2.4, .36, .15, 1.8), ...eyes(.18, 2.08, .62, .055), ...[-1, 1].map((s) => part(tube(.045, .06, .4, 6).rotateX(-.8), 0x5a4a40, s * .26, 1.35, .5)), ...line(.23, [[0, .65, -.6], [0, .42, -.9], [0, .26, -1.2], [0, .18, -1.5], [0, .15, -1.75]], 0x7d6b5a)],
    legs: [[part(ball(.27), 0x8d7a68, 0, .05, 0, [.7, 1.1, 1.2]), part(tube(.06, .08, .5, 6).rotateX(.5), 0x7d6b5a, 0, -.3, -.05), part(ball(.12), 0x5a4a40, 0, -.55, .18, [.8, .5, 2.4])], [[.37, 0, 0], [-.37, 0, 0]], .62] },
  rat: { size: 1,
    body: [part(ball(.34), 0x7f6a54, 0, .34, 0, [.95, .85, 1.3]), part(ball(.27), 0x8c765f, 0, .44, .42, [1.05, .95, 1]), part(ball(.13), 0xa8927a, 0, .37, .64), part(ball(.045), 0xff9fb0, 0, .41, .77), ...ears(0xc9a690, .2, .7, .36, .12), ...eyes(.14, .52, .6, .045), ...line(.055, [[0, .24, -.42], [0, .18, -.6], [0, .14, -.78], [0, .12, -.95], [0, .12, -1.1]], 0xb89a88)],
    legs: four(0x6f5c48, 0xe0b0a4, .2, .22, .18, .07) },
  cockatoo: { size: 1.1,
    body: [part(ball(.32), 0x2a2632, 0, 0, 0, [.85, .8, 1.5]), part(ball(.25), 0x2f2a38, 0, .1, .5), part(ball(.09), 0xffd84d, .19, .08, .56, [.5, 1, 1]), part(ball(.09), 0xffd84d, -.19, .08, .56, [.5, 1, 1]), part(cone(.1, .24, 6).rotateX(Math.PI / 2 + .5), 0xd9d0c8, 0, .04, .76), ...[0, 1, 2].map((k) => part(cone(.06, .3, 4).rotateX(-.7), 0x2a2632, 0, .36 - k * .03, .48 - k * .12)), ...eyes(.14, .18, .62, .04), part(box(.42, .06, .9), 0x2a2632, 0, -.02, -.8), part(box(.38, .07, .34), 0xffd84d, 0, -.02, -.95)],
    wing: [[part(ball(.5), 0x2a2632, .45, 0, 0, [1.1, .1, .7]), part(ball(.5), 0x221e2a, 1.1, .02, -.08, [1.1, .08, .52])], [.18, .05, .05], .5] },
};

/** Drift: a big heap of snow with arms. Grey, spiky and shivering with worry, round and rosy when somebody stays. */
class Drift extends Shy {
  constructor(calm, still) {
    super(calm, still, .7);
    this.skin = matte({ roughness: .95 });
    this.heap = solid([part(lumpy(new THREE.SphereGeometry(1.35, 26, 18), 2, .06), WHITE, 0, .85, 0, [1.1, .95, 1]), part(lumpy(new THREE.SphereGeometry(1, 24, 16), 5, .06), WHITE, 0, 2.05, 0, [1, .95, .95]), ...[-1, 1].map((s) => part(ball(.42), 0xe6f0fc, s * .75, .2, .85, [1.1, .6, 1.2])), part(tube(.03, .05, .7, 5).rotateZ(.3), 0x8a6a50, .1, 3.2, 0), part(ball(.2), 0x5f8a62, -.02, 3.55, 0, [1.4, .7, .8]), part(ball(.15), 0x739a68, .28, 3.4, .05, [1.5, .6, .8])], this.skin);
    this.arms = [-1, 1].map((s) => { const m = solid([part(ball(.34), WHITE, 0, 0, 0), part(ball(.3), WHITE, s * .34, -.22, .1), part(ball(.32), 0xe6f0fc, s * .62, -.5, .25)], this.skin); m.position.set(s * 1.05, 1.75, .1); m.side = s; return m; });
    const own = matte();
    this.face = solid([...[-1, 1].flatMap((s) => [part(ball(.19), DARK, s * .34, 2.25, .84, [.9, 1.15, .5]), part(ball(.065), 0xffffff, s * .34 - .05, 2.34, .94)])], own);
    this.blush = new THREE.Mesh(solid([-1, 1].map((s) => part(ball(.17), 0xff9fc0, s * .62, 2, .72, [1, .65, .4]))).geometry, own);
    this.brows = [-1, 1].map((s) => { const m = new THREE.Mesh(solid([part(box(.36, .08, .1), 0x7a90b4)]).geometry, own); m.position.set(s * .34, 2.58, .74); m.side = s; return m; });
    this.mouth = new THREE.Mesh(solid([part(ball(.15), DARK, 0, 0, 0, [1.3, .8, .4])]).geometry, own);
    this.mouth.position.set(0, 1.86, .93);
    this.root.add(this.heap, ...this.arms, this.face, this.blush, ...this.brows, this.mouth);
  }
  move(dt, t, talk) {
    const e = this.ease, up = this.cheer ? Math.abs(Math.sin(this.age * 7)) * .5 : 0, shake = this.still ? 0 : (1 - e) * .025;
    this.skin.color.set(0xa9bfe0).lerp(C.set(0xffffff), e);
    this.root.children.forEach((m) => { if (m !== this.mouth && !m.side) m.position.y = up; });
    this.heap.scale.set(1 + Math.sin(t * 1.7) * .015, 1 - Math.sin(t * 1.7) * .02, 1);
    this.heap.position.x = Math.sin(t * 38) * shake;
    for (const m of this.arms) { m.position.y = 1.75 + up; m.rotation.z = m.side * (this.cheer ? 1.5 : .1 + Math.sin(t * 1.5) * .12 + talk * .3); }
    for (const m of this.brows) { m.position.y = 2.58 + up + e * .1; m.rotation.z = m.side * (e * .75 - .4) * -1; }
    this.blush.scale.setScalar(.001 + e);
    this.mouth.position.y = 1.86 + up; this.mouth.scale.set(1, .4 + talk * 1.4, 1);
  }
}

export class Snow extends Land {
  constructor(o) {
    super(o);
    const { scene, host } = this, { parts } = o;
    this.asks = ['Dig out the door', 'Light the lantern', 'Stand up the flag'];
    this.from = new THREE.Vector3(.5, .72, .45).normalize();
    this.on = AREAS.map((_, k) => Array(5).fill(k < parts ? 1 : 0)); this.want = this.on.map((l) => [...l]);
    this.fine = o.friend; // the sun is out for good
    this.u = { t: { value: 0 }, lamp: { value: this.on[1] }, lampAt: { value: AREAS[1].finds.map(([x, z]) => new THREE.Vector3(x, bed(x, z) + .9, z)) }, night: { value: 0 }, much: { value: 0 }, dpr: { value: Math.min(devicePixelRatio, 2) }, top: { value: hex(0) }, low: { value: hex(0) }, far: { value: hex(0) } };
    this.skin = matte();
    scene.fog = new THREE.Fog(0, 22, 90); scene.background = this.u.low.value;
    host.root.rotation.y = -.4;
    this.land(); this.plants(o.share); this.lodge(); this.lift(); this.lake(); this.sky(); this.addHerd(LOOKS);
    this.shy = new Drift(o.friend, this.still);
    this.shy.root.position.set(HIDE[0], bed(...HIDE), HIDE[1]); this.shy.root.rotation.y = -1.3;
    this.balls = Object.assign(new THREE.InstancedMesh(lumpy(new THREE.SphereGeometry(1, 14, 10), 3, .08), new THREE.MeshStandardMaterial({ color: 0xe9f2ff, roughness: .95 }), TRAIL.length), { castShadow: true, frustumCulled: false });
    this.prints = Object.assign(new THREE.InstancedMesh(new THREE.SphereGeometry(1, 8, 6), new THREE.MeshStandardMaterial({ color: 0xb9cdea, roughness: 1 }), 140), { count: 0, frustumCulled: false });
    this.last = new THREE.Vector3(1e3, 0, 0); this.next = 0;
    this.skis = solid([-1, 1].flatMap((s) => [part(box(.2, .06, 2.1), 0xff5a5f, s * .24, .05, .15), part(box(.2, .06, .4).rotateX(-.5), 0xff5a5f, s * .24, .13, 1.34), part(tube(.025, .025, 1.1, 5).rotateX(.35), 0x39406a, s * .72, .6, .1), part(tube(.09, .09, .03, 8).rotateX(.35), WHITE, s * .72, .12, -.07)]), this.skin);
    this.skis.visible = false;
    scene.add(this.shy.root, this.balls, this.prints, this.skis);
    this.trail(parts);
    this.mood(1);
    this.step(0, 0, o.hero.root.position);
  }

  land() {
    const white = hex(0xf3f8ff), shade = hex(0xd3e3f7), steep = hex(0xbfd3ee);
    const snow = matte({ roughness: .92 });
    snow.onBeforeCompile = (s) => { // sparkles, and warm light round the lanterns
      Object.assign(s.uniforms, this.u);
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vAt;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvAt = position;');
      s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vAt; uniform float lamp[5], night; uniform vec3 lampAt[5];\nfloat h3(vec3 p){ return fract(sin(dot(p, vec3(127.1, 311.7, 74.7))) * 43758.5); }')
        .replace('#include <opaque_fragment>', `float away = distance(vAt, cameraPosition); vec3 cell = floor(vAt * 9.); float grain = h3(cell);
          float glint = step(.975, grain) * pow(max(0., sin(grain * 900. + dot(normalize(cameraPosition - vAt), vec3(41., 23., 37.)))), 18.) * (1. - smoothstep(.0, .5, length(fract(vAt * 9.) - .5))) * (1. - smoothstep(9., 26., away));
          outgoingLight += glint * vec3(.75, .85, 1.);
          for (int i = 0; i < 5; i++) { vec3 to = vAt - lampAt[i]; outgoingLight += diffuseColor.rgb * vec3(1., .6, .22) * lamp[i] * (.3 + night * .9) / (1. + dot(to, to) * .22); }
          #include <opaque_fragment>`);
    };
    this.ground(snow, (x, z, y, slope, c) => c.copy(white).lerp(shade, .5 + .5 * Math.sin(x * .27 + 2 * Math.sin(z * .11)) * Math.cos(z * .19)).lerp(steep, Math.min(.7, slope * .8)));
    this.scene.add(solid(AREAS.flatMap((a) => a.rocks).flatMap(([x, z, r], i) => boulder(x, z, r, i)), this.skin));
  }

  plants(share) {
    const r = dice(23), at = TREES.map(([x, z], k) => [x, bed(x, z) - .1, z, 1.05 + (k % 3) * .16, k * 1.9]), far = [];
    for (let k = 0; far.length < 34 * share && k < 400; k++) { // more, past where children can walk
      const a = r() * 6.3, d = 1.12 + r() * .55, x = Math.cos(a) * 44 * d, z = Math.sin(a) * 56 * d - 31;
      if (z < 22 && Math.hypot(x, z + 74) > 16) far.push([x, bed(x, z) - .15, z, .9 + r() * .8, r() * 6.3]);
    }
    const twigs = [];
    for (let k = 0; twigs.length < 150 && k < 700; k++) { const x = r() * 90 - 45, z = r() * 80 - 58; if (!onIce(x, z) && Math.abs(x) > 6 && SOLIDS.every(([a, b, w]) => Math.hypot(x - a, z - b) > w + .4)) twigs.push([x, bed(x, z) - .05, z, .5 + r() * .6, r() * 6.3]); }
    this.scene.add(Object.assign(many(solid(gum(2)).geometry, this.skin, at), { castShadow: true, frustumCulled: false }), Object.assign(many(solid(gum(1)).geometry, this.skin, far), { frustumCulled: false }),
      Object.assign(many(solid(Array.from({ length: 9 }, (_, k) => part(cone(.03, .7, 3).translate(0, .3, 0).rotateX(.15 + (k % 3) * .28).rotateY(k * 2.4), k % 2 ? 0xc9b678 : 0xa99a68))).geometry, this.skin, twigs), { frustumCulled: false }));
  }

  /** A log hut with a warm window and smoke from the chimney. */
  lodge() {
    const [x, z] = LODGE, g = new THREE.Group(), roof = (s) => [part(box(3.1, .18, 5).rotateZ(-s * .72), 0x6a4028, s * 1.1, 3.05, 0), part(box(3.15, .34, 5.1).rotateZ(-s * .72), WHITE, s * 1.16, 3.27, 0)];
    g.add(solid([...Array.from({ length: 6 }, (_, k) => part(box(3.8, .36, 4.2), k % 2 ? 0xa06a42 : 0x8f5c38, 0, .22 + k * .36)), part(new THREE.CylinderGeometry(0, 2.05, 1.5, 4, 1).rotateY(Math.PI / 4).scale(1.28, 1, 1.4), 0x8f5c38, 0, 2.95), ...roof(1), ...roof(-1), part(box(.7, 1.6, .7), 0x8f97a8, 1.1, 3.6, -1), part(box(.86, .2, .86), WHITE, 1.1, 4.5, -1), part(box(1, 1.75, .12), 0xc8463a, -.75, .95, 2.12), part(ball(.07), 0xffd23f, -.42, .95, 2.22), part(box(1.3, .14, .5), WHITE, .95, .82, 2.25), ...[0, 1].map((k) => part(box(.16, 2.2, .06).rotateZ(.1), k ? 0x35b8f0 : 0xffc21a, 1.9 + k * .25, 1.1, 2.2))], this.skin));
    this.panes = new THREE.MeshStandardMaterial({ color: 0xffd58a, emissive: 0xffa83d, emissiveIntensity: 1 });
    const pane = new THREE.Mesh(box(1.1, .9, .08), this.panes); pane.position.set(.95, 1.35, 2.13); g.add(pane, solid([part(box(1.1, .07, .12), WOOD, .95, 1.35, 2.14), part(box(.07, .9, .12), WOOD, .95, 1.35, 2.14)], this.skin));
    this.smoke = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 1), new THREE.MeshStandardMaterial({ color: 0xe6ebf4, transparent: true, opacity: .55, roughness: 1 }), 9);
    this.smoke.frustumCulled = false;
    g.position.set(x, bed(x, z), z); g.rotation.y = .5; g.updateMatrixWorld(true);
    this.flue = new THREE.Vector3(1.1, 4.6, -1).applyMatrix4(g.matrixWorld);
    this.scene.add(g, this.smoke);
  }

  /** The ski lift: towers, two cables and cabins that go round and round. */
  lift() {
    const rope = (side) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(Array.from({ length: 24 }, (_, k) => { const [x, y, z] = ride(k / 23); return V.set(x + side, y + 3.1, z).clone(); })), 40, .04, 4), parts = [part(rope(1.1), 0x4a5568), part(rope(-1.1), 0x4a5568)];
    TOWERS.forEach(([x, z], k) => { const y = bed(x, z), h = ride([.08, .36, .64, .92][k])[1] + 3.2 - y; parts.push(part(tube(.16, .26, h, 8), 0x7f8ea6, x, y + h / 2, z), part(box(2.8, .16, .22), 0x5a6880, x, y + h, z), part(ball(.34), WHITE, x, y + h + .1, z, [1.6, .5, 1])); });
    for (const v of [0, 1]) { const [x, y, z] = ride(v); parts.push(part(tube(1.35, 1.35, .3, 24), 0xff8a3d, x, y + 3.1, z), part(tube(.2, .3, 3.2, 8), 0x7f8ea6, x, y + 1.4, z + (v ? -.2 : .2)), part(ball(1.3), WHITE, x, y + 3.3, z, [1, .3, 1])); }
    this.scene.add(solid(parts, this.skin));
    this.cabins = Object.assign(many(solid([part(box(1.5, .12, 1.5), 0x39406a, 0, .06), ...[-1, 1].flatMap((s) => [part(box(.1, .75, 1.5), 0xffffff, s * .72, .45), part(box(1.5, .75, .1), 0xffffff, 0, .45, s * .72)]), part(tube(.04, .04, 2.3, 5), 0x39406a, .72, 1.9, 0), part(box(.75, .07, .07), 0x39406a, .36, 3.05), part(ball(.16), 0x39406a, 0, 3.1)]).geometry, matte(), Array.from({ length: 10 }, (_, k) => [0, 0, 0, 1, 0, FLAGS[k % 5]])), { castShadow: true, frustumCulled: false });
    this.scene.add(this.cabins);
    // Poles to ski between, once the flags are up.
    this.gates = solid(GATES.flatMap(([x, z], k) => [-1, 1].flatMap((s) => { const px = x + s * WIDE, y = bed(px, z), c = k % 2 ? 0x35b8f0 : 0xff5a5f; return [part(tube(.05, .05, 1.7, 6), c, px, y + .8, z), part(box(.6, .42, .04), c, px + s * .32, y + 1.4, z)]; })), this.skin);
    this.scene.add(this.gates);
  }

  lake() {
    const [x, z, r] = LAKE, ice = new THREE.MeshStandardMaterial({ color: 0x9fd4ee, roughness: .12, metalness: .1, envMapIntensity: 2 });
    ice.onBeforeCompile = (s) => {
      Object.assign(s.uniforms, this.u);
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vAt;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvAt = (modelMatrix * vec4(position, 1.)).xyz;');
      s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vAt; uniform float lamp[5], night; uniform vec3 lampAt[5];
        vec2 h2(vec2 p){ return fract(sin(vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)))) * 43758.5); }
        float crack(vec2 p){ vec2 n = floor(p), f = fract(p); float a = 9., b = 9.; for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++) { vec2 g = vec2(i, j), o = h2(n + g), v = g + o - f; float d = dot(v, v); if (d < a) { b = a; a = d; } else if (d < b) b = d; } return sqrt(b) - sqrt(a); }`)
        .replace('#include <color_fragment>', `#include <color_fragment>
          vec2 q = vAt.xz + .25 * sin(vAt.zx * 2.3); float c1 = 1. - smoothstep(0., .035, crack(q * .28)), c2 = 1. - smoothstep(0., .05, crack(q * .75 + 7.));
          diffuseColor.rgb = mix(diffuseColor.rgb * (.86 + .16 * sin(q.x * .5) * sin(q.y * .6)), vec3(.93, .98, 1.), max(c1 * .8, c2 * .3));`)
        .replace('#include <opaque_fragment>', `for (int i = 0; i < 5; i++) { vec3 to = vAt - lampAt[i]; outgoingLight += vec3(1., .62, .25) * lamp[i] * (.35 + night * .7) / (1. + dot(to, to) * .16); }\n#include <opaque_fragment>`);
    };
    const m = new THREE.Mesh(new THREE.CircleGeometry(r + .4, 56).rotateX(-Math.PI / 2), ice);
    m.position.set(x, bed(x, z) + .1, z); m.receiveShadow = true;
    // A soft bank of snow all round the ice.
    this.scene.add(m, solid(Array.from({ length: 34 }, (_, k) => { const a = k / 34 * Math.PI * 2, px = x + Math.cos(a) * (r + .5), pz = z + Math.sin(a) * (r + .5); return part(ball(1), k % 3 ? WHITE : 0xe3eefb, px, bed(px, pz) + .02, pz, [1.25, .3 + (k * 7 % 5) * .04, 1.1]); }), this.skin));
  }

  sky() {
    const { u, scene } = this, r = dice(5);
    scene.add(heavens(u, `vec2 w = normalize(n.xz + 1e-5) * 3.;
      float ridge = .05 + .13 * smoothstep(.3, .75, noise(w * 1.5 + 4.)) + .03 * noise(w * 6.) + .008 * noise(w * 22.), front = .02 + .06 * noise(w * 2.4 + 20.) + .012 * noise(w * 14.);
      vec2 g = vec2(a * 70., h * 110.); float star = step(.992, h21(floor(g))) * (1. - smoothstep(.1, .45, length(fract(g) - .5)));
      c += night * smoothstep(.12, .4, h) * star * vec3(.8, .88, 1.);
      float fold = a * 3.4 + 1.1 * sin(a * 2.3 + t * .13) + .5 * sin(a * 5.1 - t * .21), foot = .2 + .05 * sin(fold * 1.7);
      float curtain = (.45 + .55 * sin(fold * 6. + t * .5)) * (.6 + .4 * sin(fold * 23. - t * .8)), tall = smoothstep(foot - .03, foot + .02, h) * exp(-max(0., h - foot) * 5.5) * smoothstep(1.7, .7, abs(a));
      c += night * tall * (.35 + .65 * curtain) * mix(vec3(.12, .95, .55), vec3(.85, .2, .75), smoothstep(.0, .42, h - foot)) * .8;
      vec3 peak = mix(far, vec3(1.) * (.35 + .65 * (1. - night)), .38 * smoothstep(-.03, .05, noise(w * 17. + h * 30.) * .12 - (ridge - h)));
      c = mix(c, mix(peak, low, .35), smoothstep(ridge + .0015, ridge - .0015, h));
      c = mix(c, mix(far, low, .2 + .5 * smoothstep(front, 0., h)), smoothstep(front + .0015, front - .0015, h));`));
    const p = new Float32Array(900 * 3).map(() => r() * 30), g = new THREE.BufferGeometry().setAttribute('position', new THREE.BufferAttribute(p, 3));
    this.flakes = new THREE.Points(g, new THREE.ShaderMaterial({ uniforms: u, transparent: true, depthWrite: false, fog: false,
      vertexShader: `uniform float t, dpr, much; varying float a; void main(){ vec3 p = position; p.xz += vec2(t * 1.1 + sin(t * .9 + position.y) * .8, t * .4 + cos(t * .7 + position.x) * .6); p.y -= t * (1.5 + fract(position.x) * 1.2);
        p = mod(p - cameraPosition, 30.) - 15. + cameraPosition; vec4 q = viewMatrix * vec4(p, 1.); a = step(fract(position.z * 7.3), much) * smoothstep(15., 9., -q.z) * smoothstep(1., 3., -q.z); gl_PointSize = dpr * (34. + 26. * fract(position.y)) / max(1., -q.z); gl_Position = projectionMatrix * q; }`,
      fragmentShader: 'varying float a; void main(){ float d = length(gl_PointCoord - .5) * 2.; if (a < .01 || d > 1.) discard; gl_FragColor = vec4(1., 1., 1., a * .9 * (1. - d * d)); }' }));
    this.flakes.frustumCulled = false;
    scene.add(this.flakes);
  }

  make(k, n) {
    const g = new THREE.Group();
    if (k === 0) {
      const [x, z] = AREAS[0].finds[n];
      g.add(solid([part(lumpy(new THREE.SphereGeometry(1.35, 22, 14), n), WHITE, 0, .1, -.5, [1.15, .95, 1.1]), part(new THREE.TorusGeometry(.62, .16, 8, 22), 0xa98262, 0, .55, .68), part(ball(.5), 0xdbe7f6, -1.15, 0, .5, [1, .5, 1]), part(ball(.42), WHITE, 1.2, 0, .55, [1.1, .5, 1])], this.skin));
      g.hole = new THREE.Mesh(new THREE.CircleGeometry(.6, 24), new THREE.MeshStandardMaterial({ color: 0x2a1c1a, emissive: 0xff9a2e, emissiveIntensity: 0, roughness: 1 })); g.hole.position.set(0, .55, .7);
      g.peep = new THREE.Mesh(solid([part(ball(.36), [0x8a6f5a, 0xb3a59c, 0x8c765f, 0x7d6350, 0xa89a92][n], 0, 0, 0, [1, .95, .6]), ...ears(0x6a5242, .24, .28, 0, .13), part(ball(.07), DARK, 0, -.05, .25), ...eyes(.13, .06, .2, .05)]).geometry, this.skin); g.peep.scale.setScalar(.001);
      g.cap = solid([part(lumpy(new THREE.SphereGeometry(.85, 18, 12), n + 3), 0xe6f0fc, 0, .5, .85, [1.05, .95, .7]), part(ball(.4), WHITE, .5, .15, 1.2), part(ball(.34), WHITE, -.5, .12, 1.25)], this.skin);
      g.add(g.hole, g.peep, g.cap);
      g.rotation.y = Math.atan2(4 - x, 8 - z) * .5;
    } else if (k === 1) {
      const y = .1;
      g.add(solid([part(tube(.52, .6, .2, 8), 0xdff0fb, 0, y + .1), part(tube(.5, .5, .14, 8), 0xdff0fb, 0, y + 1.35), part(cone(.5, .4, 8), WHITE, 0, y + 1.6), ...[0, 1, 2, 3].map((v) => part(tube(.06, .06, 1.1, 5), 0xc3e2f4, Math.cos(v * 1.57 + .78) * .42, y + .75, Math.sin(v * 1.57 + .78) * .42)), part(tube(.13, .15, .4, 8), 0xfff3dc, 0, y + .4)], this.skin));
      g.fire = new THREE.Mesh(new THREE.SphereGeometry(.27, 12, 10).scale(1, 1.6, 1).translate(0, y + .85, 0), new THREE.MeshStandardMaterial({ color: 0x5a5f78, emissive: 0xff9a2e, emissiveIntensity: 0, roughness: .5 }));
      g.add(g.fire);
    } else {
      g.pole = new THREE.Group();
      g.pole.add(solid([part(tube(.07, .08, 3.4, 8), WHITE, 0, 1.6), part(ball(.14), 0xffd23f, 0, 3.36), part(box(1.3, .8, .06), FLAGS[n], .7, 2.85), part(ball(.17), WHITE, .7, 2.85, .03, [1, 1, .3])], this.skin));
      g.add(g.pole, solid([part(ball(.6), WHITE, 0, .05, 0, [1.2, .5, 1.2])], this.skin));
    }
    return g;
  }
  wins(k, n) { return k === 0 ? 'The door is clear!' : k === 1 ? 'The lantern is lit!' : 'The flag is up!'; }
  won(k, n) { this.want[k][n] = 1; }
  trail(parts) { this.parts = parts; super.trail(parts); }
  /** Can children ski yet? */
  get run() { return this.parts >= 3; }

  /** The weather clears with each part. The last night has southern lights, until Drift is a friend. */
  mood(ease) {
    const { u } = this, k = this.fine ? 2 : Math.min(3, this.parts), to = MOODS[k], now = this.now ??= to.map((v) => (v.isColor ? v.clone() : v));
    to.forEach((v, i) => { if (v.isColor) now[i].lerp(v, ease); else now[i] += (v - now[i]) * ease; });
    u.top.value.copy(now[0]); u.low.value.copy(now[1]); u.far.value.copy(now[2]);
    this.sun.color.copy(now[3]); this.sun.intensity = now[4];
    this.air.color.copy(now[5]); this.air.groundColor.copy(now[6]); this.air.intensity = now[7];
    u.much.value = now[8]; this.scene.fog.far = now[9]; this.scene.fog.color.copy(now[1]).lerp(now[2], .15);
    u.night.value += ((k === 3 ? 1 : 0) - u.night.value) * ease;
    this.scene.environmentIntensity = .3 - u.night.value * .15;
    this.panes.emissiveIntensity = .7 + u.night.value * 1.2;
  }

  step(dt, t, pos) {
    const calm = this.still ? 0 : t, { u, on, want, hero, trick } = this;
    u.t.value = calm;
    if (dt) this.mood(this.still ? 1 : 1 - Math.exp(-dt * .9));
    on.forEach((l, k) => l.forEach((v, n) => { l[n] = v + (want[k][n] - v) * (1 - Math.exp(-dt * 1.8)); }));
    this.finds.forEach((c, n) => {
      if (c.done) c.age += dt;
      const e = c.done ? 1 - Math.exp(-c.age * 2.4) : 0;
      if (this.part === 0) {
        c.m.cap.scale.setScalar(Math.max(.001, 1 - e)); c.m.cap.position.y = -e * .4;
        c.m.hole.material.emissiveIntensity = e * 1.3;
        const up = c.done ? smooth(.7, 1.3, c.age) : 0;
        c.m.peep.scale.setScalar(.001 + up); c.m.peep.position.set(Math.sin(calm * .9 + n) * .08, .42 + up * .1, .74);
      } else if (this.part === 1) c.m.fire.material.emissiveIntensity = e * (2.2 + Math.sin(calm * 9 + n * 2) * .3);
      else c.m.pole.rotation.set(0, Math.sin(calm * 1.4 + n) * .12 * e, (1 - (e + Math.sin(e * Math.PI) * .12)) * -1.32);
    });
    this.gates.visible = this.run;
    const loop = (k, v) => { // cabins go up one side and down the other
      const s = (v % 1 + 1) % 1, up = s < .5, [x, y, z] = ride(up ? s * 2 : 2 - s * 2);
      this.cabins.setMatrixAt(k, M.compose(this.seat.set(x + (up ? 1.1 : -1.1), y, z), Q.setFromEuler(E.set(Math.sin(calm * 1.3 + k) * .04, up ? 0 : Math.PI, 0, 'XYZ')), S.setScalar(1)));
    };
    this.seat ??= new THREE.Vector3();
    for (let k = 0; k < 10; k++) loop(k, trick?.lift && k === 0 ? trick.v / 2 : k / 10 + calm * .012);
    this.cabins.instanceMatrix.needsUpdate = true;
    for (let i = 0; i < 9; i++) { const v = (i / 9 + calm * .09) % 1, s = (.25 + v * .8) * Math.min(1, v * 6) * (1 - v * v); this.smoke.setMatrixAt(i, M.makeScale(s, s, s).setPosition(this.flue.x + v * 1.8 + Math.sin(i + calm) * .15, this.flue.y + v * 3.6, this.flue.z - v)); }
    this.smoke.instanceMatrix.needsUpdate = true;
    // Footprints, and tracks behind the skis.
    const skiing = this.skis.visible = !!trick && !trick.lift, low = bed(pos.x, pos.z);
    const a = hero.root.rotation.y, fx = Math.sin(a) * .5, fz = Math.cos(a) * .5, tip = -Math.atan2(bed(pos.x + fx, pos.z + fz) - bed(pos.x - fx, pos.z - fz), 1); // along the slope
    if (skiing) { this.skis.position.copy(hero.root.position); this.skis.rotation.set(tip, a, hero.root.rotation.z, 'YXZ'); }
    if (pos.y < low + .1 && !onIce(pos.x, pos.z) && Math.hypot(pos.x - this.last.x, pos.z - this.last.z) > (skiing ? .75 : 1.05)) {
      this.last.copy(pos);
      for (const s of skiing ? [-1, 1] : [this.next % 2 ? 1 : -1]) { const k = this.next++ % 140; this.prints.setMatrixAt(k, M.compose(V.set(pos.x + Math.cos(a) * s * .24, 0, pos.z - Math.sin(a) * s * .24).setY(bed(pos.x + Math.cos(a) * s * .24, pos.z - Math.sin(a) * s * .24)), Q.setFromEuler(E.set(tip, a, 0, 'YXZ')), S.set(.15, skiing ? .025 : .05, skiing ? .9 : .24))); }
      this.prints.count = Math.min(140, this.next); this.prints.instanceMatrix.needsUpdate = true;
    }
    this.balls.visible = this.shy.root.visible && this.shy.ease < .98;
    if (this.balls.visible) {
      TRAIL.forEach(([x, z], i) => { const s = (.35 + i * .065) * (1 - this.shy.ease); this.balls.setMatrixAt(i, M.compose(V.set(x, bed(x, z) + s * .8, z), Q.setFromEuler(E.set(0, i, 0)), S.setScalar(s))); });
      this.balls.instanceMatrix.needsUpdate = true;
    }
    this.live(dt, calm, pos);
  }
  /** Is there room for the camera at [p]? */
  open(p) {
    if (p.y < bed(p.x, p.z) + .5) return false;
    return Math.hypot(p.x - LODGE[0], p.z - LODGE[1]) > 3.6 || p.y > 5.5;
  }
}
