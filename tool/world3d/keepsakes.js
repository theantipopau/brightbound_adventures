// What a child can choose to put on each island. The words are in story.js.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { ball, paint, part, tube } from './things.js';

const box = (x, y, z) => new THREE.BoxGeometry(x, y, z);
const WOOD = 0x9a5526, GOLD = 0xffc21a, WHITE = 0xffffff, RED = 0xff5d5d, BLUE = 0x4d8cff, DARK = 0x3d3560;

export const SHAPES = {
  bench: () => [part(box(1.7, .16, .6), WOOD, 0, .6), part(box(1.7, .6, .14), WOOD, 0, 1.05, -.28), ...[-.7, .7].map((x) => part(box(.16, .6, .5), 0x7a4420, x, .3)), part(box(.4, .1, .3), BLUE, .4, .74)],
  lantern: () => [part(tube(.09, .13, 1.9), DARK, 0, .95), part(tube(.3, .22, .6, 6), 0xffe27a, 0, 2.15), part(tube(.04, .42, .3, 6), DARK, 0, 2.6)],
  telescope: () => [...[0, 1, 2].map((k) => part(tube(.05, .05, 1.3).rotateX(-.35).translate(0, 0, .22).rotateY(k * 2.094), DARK, 0, .62)), part(tube(.26, .18, 1.5).rotateZ(1.1), 0x7c6cff, 0, 1.5), part(tube(.3, .3, .16).rotateZ(1.1), GOLD, -.62, 1.82)],
  flag: () => [part(tube(.06, .06, 2.5), 0xd8d2ee, 0, 1.25), part(box(1.2, .75, .06), RED, .64, 2.05), part(ball(.2), GOLD, .64, 2.05, .02, [1, 1, .5])],
  bell: () => [...[-.75, .75].map((x) => part(box(.16, 2, .16), WOOD, x, 1)), part(box(1.8, .18, .2), WOOD, 0, 2), part(tube(.2, .6, .85, 18), GOLD, 0, 1.35), part(ball(.17), DARK, 0, .85)],
  dice: () => [part(box(1.2, 1.2, 1.2), WHITE, 0, .6), ...[[-.3, .9], [.3, .9], [-.3, .6], [.3, .6], [-.3, .3], [.3, .3]].map(([x, y]) => part(ball(.11), DARK, x, y, .6)), part(ball(.17), RED, 0, 1.2, 0)],
  boat: () => [part(ball(.9), RED, 0, .4, 0, [1.1, .42, .55]), part(box(1.5, .08, .7), 0xf2b45c, 0, .62), part(tube(.05, .05, 1.6), WOOD, 0, 1.4), part(new THREE.ConeGeometry(.6, 1.2, 3), WHITE, .22, 1.55, 0, [.8, 1, .15])],
  throne: () => [part(ball(.75), 0x35c27a, 0, .4, 0, [1.1, .6, 1]), part(box(1.2, 1.3, .2), 0x2a9a60, 0, 1.2, -.5), ...[-.4, .4].flatMap((x) => [part(ball(.28), 0x35c27a, x, 1.95, -.45), part(ball(.13), WHITE, x, 2, -.2)]), part(box(.8, .14, .6), GOLD, 0, .85)],
  vane: () => [part(tube(.08, .12, 2), DARK, 0, 1), ...[0, 1, 2, 3].map((k) => part(box(.95, .3, .06).translate(.5, 0, .1).rotateZ(k * Math.PI / 2), [RED, GOLD, 0x35c27a, BLUE][k], 0, 1.95)), part(ball(.16), WHITE, 0, 1.95, .16)],
  magnet: () => [part(new THREE.TorusGeometry(.62, .22, 10, 24, Math.PI), RED, 0, 1.3), ...[-.62, .62].flatMap((x) => [part(tube(.22, .22, .6), RED, x, 1), part(tube(.23, .23, .32), 0xe6e9f2, x, .55)]), part(box(1.8, .3, .7), DARK, 0, .2)],
  pencil: () => [part(tube(.32, .32, 1.6, 6), GOLD, 0, 1.2), part(tube(.32, .04, .5, 6), 0xffe2b8, 0, .2), part(tube(.33, .33, .18, 6), 0xd8d2ee, 0, 2.05), part(tube(.3, .32, .3), 0xff8fb3, 0, 2.28)],
  pots: () => [[-.6, RED, .1], [.6, BLUE, .1], [0, GOLD, .6]].flatMap(([x, c, z]) => [part(tube(.42, .36, .75, 16), WHITE, x, .38, z), part(tube(.36, .36, .08, 16), c, x, .77, z), part(ball(.13), c, x + .2, .62, z + .36)]),
  snow: () => [part(ball(.62), WHITE, 0, .5), part(ball(.44), WHITE, 0, 1.3), part(ball(.32), WHITE, 0, 1.92), part(new THREE.ConeGeometry(.08, .4, 8).rotateX(Math.PI / 2), 0xff8a3d, 0, 1.92, .42), ...[-.12, .12].map((x) => part(ball(.05), DARK, x, 2.02, .29)), part(tube(.4, .4, .14, 16), RED, 0, 1.64), part(tube(.24, .24, .34, 12), DARK, 0, 2.3), part(tube(.4, .4, .06, 12), DARK, 0, 2.15)],
  kite: () => [part(tube(.04, .04, 1.9), 0xd8d2ee, 0, .95, 0), part(box(.95, .95, .06).rotateZ(Math.PI / 4), 0xff6b9d, 0, 2.3, 0, [.85, 1.1, 1]), part(box(.45, .45, .08).rotateZ(Math.PI / 4), GOLD, 0, 2.3, .02), ...[0, 1, 2].map((k) => part(ball(.1), [BLUE, GOLD, 0x35c27a][k], .16 * (k % 2 ? 1 : -1), 1.5 - k * .32, .06))],
};

/** The stone on each island, and on it what the child chose. */
export function keepsake(pick) {
  const m = new THREE.Mesh(mergeGeometries([part(tube(1, 1.15, .22, 20), 0xb9b0a4, 0, .06), ...(SHAPES[pick]?.() ?? []).map((g) => g.translate(0, .17, 0))]), paint);
  m.castShadow = m.receiveShadow = true;
  return m;
}
