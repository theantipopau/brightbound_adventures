// What finished quests plant: Australian plants in four stages, from a
// seedling to full flower.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { ball, paint, part, tube } from './things.js';

const LEAF = 0x5a9c4a, GREY = 0x8fae86, WOOD = 0x8a5f3c;
const cone = (r, h, n = 8) => new THREE.ConeGeometry(r, h, n);
const bush = (h, leaf) => [part(tube(.08, .13, h), WOOD, 0, h / 2), part(ball(.62), leaf, 0, h + .3), part(ball(.45), leaf, .45, h + .05, .15), part(ball(.45), leaf, -.42, h + .1, -.1)];
const around = (n, r, y, make) => Array.from({ length: n }, (_, k) => { const a = k * 2.4, d = r * (.55 + (k % 3) * .22); return make(Math.cos(a) * d, y + (k % 4) * .17, Math.sin(a) * d); });
/** [leaves, flowers] for each plant. */
const KINDS = [
  [() => bush(1.1, LEAF), () => around(13, .85, 1.25, (x, y, z) => part(ball(.15), 0xffd23f, x, y, z))], // wattle
  [() => bush(.8, 0x4f8f45), () => around(7, .85, .95, (x, y, z) => part(tube(.11, .11, .4, 7), 0xe8413c, x, y, z))], // bottlebrush
  [() => [0, 1, 2, 3, 4].map((k) => part(cone(.09, .8, 5).translate(0, .4, 0).rotateZ((k - 2) * .3).rotateY(k * 1.3), LEAF)), () => [0, 1, 2].flatMap((k) => { const x = (k - 1) * .28, h = 1.2 + k * .18; return [part(tube(.03, .04, h), 0xb03a2e, x, h / 2, 0), ...[-1, 0, 1].map((d) => part(cone(.07, .3, 6).rotateZ(-d * .7), k % 2 ? 0xffc21a : 0xe8413c, x + d * .12, h + .1, 0))]; })], // kangaroo paw
  [() => bush(.9, GREY), () => around(6, .8, 1.05, (x, y, z) => part(tube(.13, .15, .42, 9), 0xffa63d, x, y + .1, z))], // banksia
  [() => bush(.45, GREY), () => around(12, .75, .75, (x, y, z) => part(cone(.13, .1, 7), k6(x), x, y, z))], // daisies
];
const k6 = (x) => (x > 0 ? 0xffffff : 0xff9ac4);

export function plantMesh(kind, stage) {
  const [leaves, flowers] = KINDS[kind % KINDS.length];
  const parts = [part(tube(.5, .56, .08, 14), 0x8a5a38, 0, .03)];
  if (!stage) parts.push(part(tube(.03, .04, .35), LEAF, 0, .2), part(ball(.12), 0x8fd36a, .1, .4, 0, [1.4, .5, 1]), part(ball(.12), 0x8fd36a, -.1, .42, 0, [1.4, .5, 1]));
  else {
    const size = [0, .5, .85, 1][stage], grown = [...leaves(), ...(stage > 2 ? flowers() : [])];
    parts.push(...grown.map((g) => g.scale(size, size, size)));
  }
  const m = new THREE.Mesh(mergeGeometries(parts), paint);
  m.castShadow = m.receiveShadow = true;
  return m;
}
