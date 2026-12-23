// The child's own island: a house, a writing desk and spots to fill with
// things from the shop. Where they stand is in layout.js.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { SHAPES } from './keepsakes.js';
import { DESK, HOUSE, RADIUS, SPOTS } from './layout.js';
import { ball, paint, part, tube } from './things.js';

const box = (x, y, z) => new THREE.BoxGeometry(x, y, z);
const cone = (r, h, n = 12) => new THREE.ConeGeometry(r, h, n);
const WOOD = 0x9a5526, PALE = 0xf2b45c, GOLD = 0xffc21a, WHITE = 0xffffff, RED = 0xff5d5d, BLUE = 0x4d8cff, DARK = 0x3d3560, LEAF = 0x4f9f3c, STONE = 0xb9b0a4;
const plinth = () => [part(tube(.6, .75, .5, 8), STONE, 0, .25), part(tube(.45, .5, .2, 8), WHITE, 0, .6)];
const star = (r) => {
  const s = new THREE.Shape(Array.from({ length: 10 }, (_, k) => { const a = k * Math.PI / 5 + Math.PI / 2, d = k % 2 ? r * .48 : r; return new THREE.Vector2(Math.cos(a) * d, Math.sin(a) * d); }));
  return new THREE.ExtrudeGeometry(s, { depth: .22, bevelEnabled: false }).translate(0, 0, -.11);
};

/** Every home item in the shop, by its id. */
const THINGS = {
  home_bench: SHAPES.bench,
  home_lantern: SHAPES.lantern,
  home_table: () => [part(box(1.8, .14, .9), PALE, 0, .95), ...[-.6, .6].map((x) => part(box(.14, .95, .7), WOOD, x, .47)), ...[-.8, .8].map((z) => part(box(1.7, .12, .35), PALE, 0, .5, z)), ...[-.6, .6].flatMap((x) => [-.8, .8].map((z) => part(box(.12, .5, .28), WOOD, x, .25, z))), part(tube(.2, .16, .22), RED, .4, 1.13), part(ball(.2), LEAF, -.35, 1.15)],
  home_tent: () => [part(cone(1.35, 2, 4).rotateY(Math.PI / 4), 0xffa04d, 0, 1), part(cone(.62, 1.25, 3).rotateY(Math.PI), DARK, 0, .62, .52), part(ball(.13), GOLD, 0, 2.05)],
  home_swing: () => [...[-1.05, 1.05].flatMap((x) => [-.45, .45].map((z) => part(box(.12, 2.4, .12).rotateX(z * .75).translate(0, 0, z), RED, x, 1.17))), part(box(2.3, .14, .14), RED, 0, 2.33), ...[-.38, .38].map((x) => part(box(.05, 1.55, .05), DARK, x, 1.55)), part(box(.95, .1, .4), GOLD, 0, .76)],
  home_slide: () => [part(box(.8, .12, 2.1).rotateX(.72), BLUE, 0, .95, .35), ...[-.43, .43].flatMap((x) => [part(box(.08, .3, 2.1).rotateX(.72), RED, x, 1.02, .35), part(box(.1, 1.75, .1), RED, x, .87, -.85)]), ...[.35, .8, 1.25].map((y) => part(box(.8, .08, .12), GOLD, 0, y, -.85)), part(box(.95, .1, .4), RED, 0, 1.72, -.68)],
  home_flowers: () => [part(tube(1, 1.05, .3, 16), WOOD, 0, .15), part(tube(.9, .9, .08, 16), 0x6b4226, 0, .3), ...[[-.5, .2, RED], [.05, .5, GOLD], [.55, .15, 0xff8fb3], [-.15, -.4, 0x7c6cff], [.45, -.45, WHITE]].flatMap(([x, z, c]) => [part(tube(.03, .03, .5), LEAF, x, .55, z), part(ball(.2), c, x, .85, z), part(ball(.09), DARK, x, .87, z + .16)])],
  home_gum: () => [part(tube(.16, .28, 2.2), 0xe6ddd0, 0, 1.1), part(tube(.09, .12, 1).rotateZ(-.7), 0xe6ddd0, .35, 1.9), part(ball(.9), 0x7da36b, -.1, 2.8, 0, [1.1, .75, 1]), part(ball(.6), 0x93b87d, .75, 2.4, .1, [1.1, .8, 1]), part(ball(.55), 0x6a915a, -.75, 2.4, .15, [1, .8, 1])],
  home_brush: () => [part(ball(.7), LEAF, 0, .6, 0, [1.2, .9, 1]), ...[[-.6, 1, .3], [0, 1.35, .1], [.6, 1, .35], [-.25, .85, .75], [.35, .75, .75]].flatMap(([x, y, z]) => [part(tube(.13, .13, .5, 8), 0xe8413c, x, y, z), part(ball(.13), GOLD, x, y + .27, z)])],
  home_veg: () => [part(box(2, .3, 1.5), WOOD, 0, .15), part(box(1.8, .08, 1.3), 0x6b4226, 0, .3), ...[-.6, 0, .6].flatMap((x) => [part(cone(.15, .3, 8).rotateX(Math.PI), 0xff8a3d, x, .4, .35), part(ball(.16), LEAF, x, .62, .35), part(ball(.27), 0x7cc24a, x, .5, -.3)])],
  home_pond: () => [part(tube(1.15, 1.2, .2, 24), STONE, 0, .08), part(tube(.98, .98, .08, 24), 0x5cc8f0, 0, .17), part(ball(.32), GOLD, -.1, .4, .1, [1.3, .85, 1]), part(ball(.2), GOLD, .25, .72, .1), part(cone(.08, .2, 6).rotateZ(-Math.PI / 2), 0xff8a3d, .5, .7, .1), part(tube(.24, .24, .04, 10), LEAF, -.45, .22, -.5), part(tube(.2, .2, .04, 10), LEAF, .55, .22, .5)],
  home_stones: () => [[-.5, .5], [.35, .15], [-.25, -.5], [.6, -.75], [.5, .9]].map(([x, z], k) => part(tube(.36, .4, .1, 7), [STONE, 0xcfc6b8, 0xa89f93][k % 3], x, .03, z)),
  home_arch: () => [...[-.95, .95].map((x) => part(box(.16, 1.9, .5), WHITE, x, .95)), part(new THREE.TorusGeometry(.95, .11, 8, 20, Math.PI), WHITE, 0, 1.85), ...Array.from({ length: 9 }, (_, k) => { const a = k * Math.PI / 8; return part(ball(.2), [0xff8fb3, LEAF, RED][k % 3], Math.cos(a) * .98, 1.85 + Math.sin(a) * .98, .1); })],
  home_cup: () => [...plinth(), part(tube(.1, .3, .3), GOLD, 0, .85), part(tube(.55, .2, .75, 18), GOLD, 0, 1.35), ...[-.58, .58].map((x) => part(new THREE.TorusGeometry(.22, .06, 8, 16), GOLD, x, 1.4)), part(star(.22), WHITE, 0, 1.38, .5)],
  home_statue: () => [...plinth(), part(ball(.42), GOLD, 0, 1.15, 0, [1, 1.05, .9]), part(ball(.42), GOLD, 0, 1.85), ...[-.27, .27].map((x) => part(ball(.17), GOLD, x, 2.2)), part(tube(.09, .09, .7).rotateZ(-.6), GOLD, .5, 1.6), part(star(.32), GOLD, .75, 2.1), part(tube(.09, .09, .5).rotateZ(-.7), GOLD, -.45, 1.2)],
  home_crystal: () => [...plinth(), ...[[0, 1.4, .34, 1.5, 0], [-.35, 1.05, .22, .9, .35], [.35, 1, .22, .8, -.35]].map(([x, y, r, h, a], k) => part(new THREE.OctahedronGeometry(r).scale(1, h / r / 2, 1).rotateZ(a), [0x7c6cff, 0x35b8f0, 0xff6b9d][k], x, y))],
  home_star: () => [...plinth(), part(tube(.07, .07, .6), DARK, 0, .95), part(star(.8), GOLD, 0, 1.9)],
  home_books: () => [RED, BLUE, 0x35c27a, GOLD, 0x7c6cff].flatMap((c, k) => { const w = 1.5 - k * .16, y = .2 + k * .36, a = (k % 2 ? .25 : -.18) * (k + 1) / 2; return [part(box(w, .34, 1).rotateY(a), c, 0, y), part(box(w - .1, .24, .12).translate(.03, 0, .48).rotateY(a), WHITE, 0, y)]; }),
};

const mesh = (parts, [x, z]) => {
  const m = new THREE.Mesh(mergeGeometries(parts), paint);
  m.position.set(x, 0, z);
  m.castShadow = m.receiveShadow = true;
  return m;
};
/** What stands on spot [k]: a thing, or a patch of earth waiting for one. */
export const onSpot = (id, k) => mesh(THINGS[id]?.() ?? [part(tube(.95, 1, .1, 20), 0xc99a6b, 0, 0), ...Array.from({ length: 8 }, (_, n) => part(ball(.15), STONE, Math.cos(n * .785) * .97, .05, Math.sin(n * .785) * .97))], SPOTS[k]);

export function homeLand() {
  const g = new THREE.Group();
  g.add(
    mesh([part(tube(RADIUS + .7, RADIUS - .2, .9, 48), 0x7ed957, 0, -.45), part(tube(RADIUS - .2, 4, 5, 32), WOOD, 0, -3.4), part(tube(1.3, 1.4, .06, 20), 0xe3c08d, 0, 0, HOUSE[1] + 3.4), ...Array.from({ length: 6 }, (_, k) => part(tube(.5, .55, .08, 9), k % 2 ? STONE : 0xcfc6b8, k % 2 ? .3 : -.3, .01, HOUSE[1] + 5 + k * 1.15))], [0, 0]),
    mesh([
      part(box(4.2, 2.6, 3.4), 0xfff0d0, 0, 1.3), part(cone(3.5, 2.2, 4).rotateY(Math.PI / 4), 0x4d8cff, 0, 3.7, 0, [1.1, 1, .95]),
      part(box(.5, 1.3, .5), RED, 1.2, 4), part(box(1, 1.8, .16), RED, 0, .9, 1.72), part(ball(.09), GOLD, .32, .9, 1.84), part(box(1.4, .16, .6), STONE, 0, .08, 1.95),
      ...[-1.4, 1.4].flatMap((x) => [part(box(.95, .95, .12), WHITE, x, 1.45, 1.7), part(box(.75, .75, .14), 0x8fdcff, x, 1.45, 1.71), part(box(1, .22, .3), WOOD, x, .86, 1.82), ...[-.3, 0, .3].map((d) => part(ball(.15), [RED, GOLD, 0xff8fb3][Math.round(d * 3 + 1)], x + d, 1.05, 1.85))]),
    ], HOUSE),
    mesh([part(box(1.9, .14, 1), PALE, 0, 1), ...[-.8, .8].flatMap((x) => [-.35, .35].map((z) => part(box(.12, 1, .12), WOOD, x, .5, z))), part(box(.7, .03, .5).rotateY(.2), WHITE, -.1, 1.09, .1), part(tube(.15, .13, .3), BLUE, .65, 1.22, -.15), ...[-.05, .05].map((d, k) => part(tube(.025, .025, .5).rotateZ(d * 5), k ? RED : GOLD, .65 + d, 1.5, -.15)), part(tube(.35, .35, .1, 14), RED, 0, .55, 1.1), part(tube(.08, .1, .5), WOOD, 0, .25, 1.1)], DESK),
  );
  return g;
}
