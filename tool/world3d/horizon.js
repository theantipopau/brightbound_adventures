// Life beyond the islands: islets, a lighthouse, a windmill, a sailing ship,
// a whale, dolphins and gulls. To look at only; nobody can walk there.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { ball, paint, part, tube } from './things.js';

const SEA = -15;
const box = (x, y, z) => new THREE.BoxGeometry(x, y, z);
const fused = (parts) => new THREE.Mesh(mergeGeometries(parts), paint);
/** A rock with grass on it, [r] wide and [h] out of the water. */
const rock = (r, h, grass = 0x6fbf4a) => [
  part(new THREE.CylinderGeometry(r * .92, r * 1.12, h + 2, 11), 0x9a8478, 0, h / 2 - 1), part(new THREE.CylinderGeometry(r * .8, r, .9, 14), grass, 0, h + .2),
  part(new THREE.DodecahedronGeometry(r * .38), 0xa79488, r * 1.05, .1), part(new THREE.DodecahedronGeometry(r * .26), 0xb3a196, -r * 1.1, 0, r * .3),
];
const palm = (x, y, z, lean = .2) => [
  part(tube(.16, .28, 4, 7), 0x9a6a3c, x, y + 2, z, [1, 1, 1], lean),
  ...[0, 1, 2, 3, 4, 5].map((k) => part(new THREE.ConeGeometry(.42, 2.7, 4).scale(1, 1, .25).rotateZ(-1.85).translate(1.25, -.25, 0).rotateY(k * 1.047), k % 2 ? 0x3f9f4a : 0x59b85a, x - lean * 2, y + 4.1, z)),
];

function lighthouse() {
  const g = fused([...rock(5, 5),
    ...[0, 1, 2, 3, 4].map((k) => part(tube(1.62 - k * .17, 1.8 - k * .17, 2, 18), k % 2 ? 0xffffff : 0xe8413c, 0, 6.4 + k * 2)),
    part(tube(1.35, 1.35, .3, 18), 0x3a3550, 0, 15.6), part(tube(.7, .7, 1.4, 12), 0xffe27a, 0, 16.4), part(new THREE.ConeGeometry(1.25, 1.2, 18), 0xe8413c, 0, 17.7),
    part(box(1, 1.7, .3), 0x6b3f22, 0, 6.3, 1.75), part(box(3, 1.9, 2.4), 0xfff3dc, 3, 6.4), part(new THREE.ConeGeometry(2.3, 1.4, 4).rotateY(Math.PI / 4), 0x4d7cff, 3, 8)]);
  const ray = new THREE.MeshBasicMaterial({ color: 0xfff0a8, transparent: true, opacity: .2, depthWrite: false, side: THREE.DoubleSide, forceSinglePass: true, fog: false });
  g.lamp = new THREE.Mesh(mergeGeometries([1, -1].map((s) => new THREE.CylinderGeometry(.3, 2.6, 18, 12, 1, true).rotateZ(s * Math.PI / 2).translate(s * 9, 0, 0))), ray);
  g.lamp.position.y = 16.4;
  g.add(g.lamp);
  return g;
}
function windmill() {
  const g = fused([...rock(6, 6, 0x9ccf5a), part(tube(1.3, 2.1, 6, 10), 0xfff3dc, 0, 9.4), part(new THREE.ConeGeometry(1.8, 1.9, 10), 0xc8553d, 0, 13.3), part(box(1, 1.8, .3), 0x6b3f22, 0, 7.4, 1.9),
    ...[-3, -1.8, 3.2].map((x, k) => part(ball(.7), 0xffc21a, x, 7, 1.5 - k)), ...palm(-3.6, 6.4, -1)]);
  g.sails = fused([0, 1, 2, 3].flatMap((k) => [part(box(.22, 5, .16).translate(0, 2.5, 0).rotateZ(k * Math.PI / 2), 0x7a4a24), part(box(1.15, 3.7, .08).translate(.65, 2.9, 0).rotateZ(k * Math.PI / 2), k % 2 ? 0xff8a5c : 0xffffff)]));
  g.sails.position.set(0, 12, 2.1);
  g.add(g.sails);
  return g;
}
const beach = () => fused([...rock(5.5, 2.2, 0xf4d9a0), ...palm(-1.5, 2.6, 0, .25), ...palm(1.6, 2.6, -1.2, -.3), part(box(2, 1.4, 1.8), 0xc98f52, 2.2, 3.4, 1.4), part(new THREE.ConeGeometry(1.9, 1.3, 4).rotateY(Math.PI / 4), 0xd9b24a, 2.2, 4.7, 1.4)]);
const arch = () => fused([part(tube(1.7, 2.6, 13, 9), 0xb08a74, -4.2, 5.5), part(tube(1.5, 2.3, 13, 9), 0xa67f6a, 4.2, 5.5), part(new THREE.TorusGeometry(4.2, 1.6, 7, 14, Math.PI), 0xb9937c, 0, 11.6), part(ball(2.4), 0x6fbf4a, 0, 16.4, 0, [2, .5, 1]), part(ball(1.3), 0x59b85a, -4.6, 13.2, 0, [1.3, .6, 1.2])]);
function ship() {
  const hull = new THREE.CylinderGeometry(2.1, 1.1, 8.5, 14, 1, false, 0, Math.PI).rotateZ(Math.PI / 2).rotateX(Math.PI / 2);
  return fused([part(hull, 0x8a4f2b, 0, 1.6), part(box(8.6, .3, 4.3), 0xc98f52, 0, 1.7), part(box(8.8, .5, .2), 0xffc21a, 0, 2, 2.1), part(box(8.8, .5, .2), 0xffc21a, 0, 2, -2.1),
    part(tube(.14, .18, 8.5, 8), 0x6b3f22, .6, 6), part(tube(.12, .15, 6, 8), 0x6b3f22, -2.6, 4.8),
    part(new THREE.SphereGeometry(2.6, 12, 8, 0, Math.PI).rotateY(Math.PI / 2), 0xfff6e6, .5, 6.4, 0, [.55, 1, 1]), part(new THREE.SphereGeometry(1.7, 12, 8, 0, Math.PI).rotateY(Math.PI / 2), 0xff6b7d, -2.7, 5.4, 0, [.55, 1, 1]),
    part(box(1.5, .8, .06), 0x4dabff, 1.4, 10)]);
}
/** Facing +x. */
const whale = () => fused([part(ball(2.4), 0x3f78b8, 0, 0, 0, [1.75, .92, 1]), part(ball(2.2), 0xdcecf7, .35, -.55, 0, [1.7, .75, .92]), part(new THREE.ConeGeometry(1.15, 4, 10).rotateZ(1.35), 0x3f78b8, -4.6, .55),
  ...[-1, 1].map((s) => part(ball(1), 0x35689f, -6.6, 1.2, s * 1.05, [.7, .16, 1.15])), ...[-1, 1].map((s) => part(ball(1), 0x35689f, .9, -1.2, s * 2.4, [.65, .16, 1.2])),
  ...[-1, 1].flatMap((s) => [part(ball(.24), 0xffffff, 2.9, .3, s * 1.62), part(ball(.14), 0x1d1436, 3.02, .32, s * 1.78)])]);
const dolphin = () => [part(ball(.8), 0x7f9fc0, 0, 0, 0, [1.9, .85, .8]), part(ball(.6), 0xe6f0f8, .25, -.22, 0, [1.8, .7, .85]), part(new THREE.ConeGeometry(.22, .8, 8).rotateZ(-Math.PI / 2), 0x7f9fc0, 1.75, -.08),
  part(new THREE.ConeGeometry(.4, .9, 4).scale(1, 1, .3).rotateZ(.5), 0x6c8cae, -.2, .85), part(new THREE.ConeGeometry(.34, 1.4, 8).rotateZ(1.5), 0x7f9fc0, -1.75, .1), part(ball(.5), 0x6c8cae, -2.4, .2, 0, [.7, .2, 1.5])];

/** Returns a function to call each frame with the time and the hero's x. */
export function horizon(scene, count) {
  const land = [[lighthouse, 18, -56, .4], [windmill, 74, -58, -.3], [arch, 128, -50, .5], [beach, 176, -46, .2], [lighthouse, 232, -58, 0], [beach, -34, -34, .8], [windmill, -46, 34, .5], [arch, 292, -28, 1.2]];
  const spin = land.map(([make, x, z, turn]) => {
    const g = make();
    g.position.set(x, SEA, z); g.rotation.y = turn;
    scene.add(g);
    return g;
  });
  const boat = ship(), big = whale(), pod = new THREE.InstancedMesh(mergeGeometries(dolphin()), paint, 4);
  const foam = new THREE.Mesh(new THREE.RingGeometry(.72, 1, 40).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, depthWrite: false }));
  const wing = new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute([0, 0, .28, 0, 0, -.28, 1.5, .1, -.2], 3));
  const gulls = new THREE.InstancedMesh(wing, new THREE.MeshBasicMaterial({ color: 0xffffff, side: THREE.DoubleSide }), 24);
  pod.frustumCulled = gulls.frustumCulled = false;
  scene.add(boat, big, foam, pod, gulls);
  const width = count * 43 + 80, o = new THREE.Object3D(), half = new THREE.Object3D();
  half.rotation.order = 'YXZ';
  let whaleX = 0, lap = -1;
  return (t, x) => {
    spin.forEach((g) => { if (g.lamp) g.lamp.rotation.y = t * .5; if (g.sails) g.sails.rotation.z = -t * .7; });
    boat.position.set((t * 2.2 + 60) % width - 40, SEA - .3 + Math.sin(t * .9) * .3, -36);
    boat.rotation.set(Math.sin(t * .8) * .04, 0, Math.sin(t * .9 + 1) * .05);
    // The whale leaps near the hero, every 16 seconds.
    const now = Math.floor(t / 16), u = (t % 16) / 3.4;
    if (now !== lap) { lap = now; whaleX = x + (now % 2 ? 19 : -19); }
    big.visible = u < 1;
    if (u < 1) {
      big.position.set(whaleX + (u - .5) * 15, SEA - 4 + Math.sin(u * Math.PI) * 21, -24);
      big.rotation.set(0, 0, Math.cos(u * Math.PI) * .95);
    }
    const splash = (u - .82) / .7;
    foam.visible = splash > 0 && splash < 1;
    foam.position.set(whaleX + 6, SEA + .15, -24);
    foam.scale.setScalar(1 + splash * 8);
    foam.material.opacity = Math.max(0, .85 - splash * .85);
    for (let k = 0; k < 4; k++) {
      const a = t * .34 + k * .09, hop = (a * 2.6) % 1, along = (a * 26) % 70;
      o.position.set(x - 35 + along, SEA - 1.6 + Math.sin(hop * Math.PI) * 4.4, -27 - k * 1.7);
      o.rotation.set(0, 0, Math.cos(hop * Math.PI) * .8);
      o.updateMatrix();
      pod.setMatrixAt(k, o.matrix);
    }
    pod.instanceMatrix.needsUpdate = true;
    for (let k = 0; k < 12; k++) {
      const a = t * .16 + k * .32 + (k % 3), r = 17 + (k % 4) * 3, flap = Math.sin(t * 6 + k) * .5 * (Math.sin(t * .7 + k) > -.3 ? 1 : .15) + .15;
      for (const s of [0, 1]) {
        half.position.set(x * .9 + 4 + Math.cos(a) * r, 11 + (k % 5) * 1.1 + Math.sin(t * .6 + k) * .6, -14 + Math.sin(a) * r * .7);
        half.rotation.set(0, -a + s * Math.PI, flap);
        half.scale.setScalar(.75);
        half.updateMatrix();
        gulls.setMatrixAt(k * 2 + s, half.matrix);
      }
    }
    gulls.instanceMatrix.needsUpdate = true;
  };
}

/** A toadstool to jump on. */
export function bouncer(hex) {
  const m = fused([part(tube(.42, .6, .5, 14), 0xfff3dc, 0, .22), part(new THREE.SphereGeometry(1.15, 20, 8, 0, Math.PI * 2, 0, Math.PI / 2), hex, 0, .38, 0, [1, .55, 1]),
    ...[0, 1, 2, 3, 4].map((k) => part(ball(.2), 0xffffff, Math.cos(k * 1.256) * .72, .82, Math.sin(k * 1.256) * .72, [1, .45, 1])), part(ball(.24), 0xffffff, 0, 1, 0, [1, .4, 1])]);
  m.castShadow = m.receiveShadow = true;
  return m;
}
