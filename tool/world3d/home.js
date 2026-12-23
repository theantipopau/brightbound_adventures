// The child's own island: a house, a writing desk and spots to fill with
// things from the shop. Where they stand is in layout.js.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { SHAPES } from './keepsakes.js';
import { SWING } from './homeplay.js';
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
  home_swing: () => [...[-1.05, 1.05].flatMap((x) => [-.45, .45].map((z) => part(box(.12, 2.4, .12).rotateX(z * .75).translate(0, 0, z), RED, x, 1.17))), part(box(2.3, .14, .14), RED, 0, 2.33)],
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

// Beach, backyard and bush.
const STRIPES = [0xff5d5d, WHITE, 0x35b8f0, WHITE], TIN = 0xb7c4cc, EARTH = 0xb5532d;
Object.assign(THINGS, {
  home_letterbox: () => [part(box(.16, 1, .16), WOOD, 0, .5), part(box(.6, .45, .8), RED, 0, 1.2), part(tube(.3, .3, .8, 16).rotateX(Math.PI / 2), RED, 0, 1.42), part(box(.4, .06, .04), DARK, 0, 1.3, .42), part(box(.05, .35, .05), GOLD, .34, 1.6, -.1),
    part(ball(.19), DARK, 0, 1.94, -.05, [.85, .95, 1.2]), part(ball(.12), WHITE, 0, 2.02, -.16), part(ball(.13), DARK, 0, 2.16, .12), part(cone(.05, .2, 8).rotateX(Math.PI / 2), 0xdfe6ea, 0, 2.14, .32), ...[-1, 1].map((s) => part(ball(.03), 0xc0501f, s * .09, 2.2, .2))],
  home_cricket: () => [part(box(.85, 1.15, .75), 0x2f8f4f, 0, .75), part(box(.95, .12, .9), RED, 0, 1.38), ...[-.36, .36].map((x) => part(tube(.17, .17, .12, 14).rotateZ(Math.PI / 2), DARK, x, .17, -.35)), part(box(.05, .72, .02), WHITE, -.18, .7, .39), part(box(.05, .72, .02), WHITE, 0, .7, .39), part(box(.05, .72, .02), WHITE, .18, .7, .39), part(box(.5, .05, .02), WHITE, 0, 1.08, .39),
    part(box(.24, .85, .1).rotateZ(-.3), PALE, .72, .5, .4), part(tube(.045, .045, .45).rotateZ(-.3), RED, .92, 1.08, .4), part(ball(.12), 0xd9f25c, -.65, .12, .55)],
  home_grass_tree: () => [part(tube(.24, .32, 1, 10), 0x3d2f28, 0, .5), ...Array.from({ length: 46 }, (_, k) => { const a = k * 2.4, d = .5 + (k % 6) * .2; return part(cone(.035, 1.15, 4).translate(0, .55, 0).rotateX(d).rotateY(a), [0x8fae5a, 0x6f9a4c, 0xa8bf6a][k % 3], 0, 1.02); }), part(tube(.05, .06, 1.1, 8), 0x7a5a34, 0, 1.75), part(tube(.09, .1, 1, 8), 0xc9a56a, 0, 2.6)],
  home_line: () => [part(tube(.07, .09, 2.3), TIN, 0, 1.15), ...[0, 1, 2, 3].map((k) => part(box(1.35, .06, .06).translate(.67, 0, 0).rotateZ(.12).rotateY(k * Math.PI / 2 + .4), TIN, 0, 2.15)), ...[.55, .95, 1.3].flatMap((r) => [0, 1, 2, 3].map((k) => part(box(r * 1.414, .02, .02).translate(0, 0, r * .707).rotateY(k * Math.PI / 2 + .4 + Math.PI / 4), WHITE, 0, 2.15 + r * .12))),
    ...[[0, RED, .5, .62], [1, GOLD, .42, .5], [2, BLUE, .6, .7], [3, 0xff8fb3, .45, .45]].map(([k, c, w, h]) => part(box(w, h, .04).translate(0, -h / 2, .9).rotateY(k * Math.PI / 2 + .4 + Math.PI / 4), c, 0, 2.28))],
  home_termites: () => [[0, .55, 0, .62, 1.15], [.3, .95, .05, .42, 1.6], [-.34, .75, .1, .36, 1.5], [.05, 1.4, -.1, .34, 1.9], [-.15, 1.9, 0, .2, 1.7]].map(([x, y, z, r, tall], k) => part(new THREE.IcosahedronGeometry(r, 1), [EARTH, 0xc4683f, 0xa8492a][k % 3], x, y, z, [1, tall, .9])).concat([[-.25, .5, .5], [.3, 1, .4], [0, 1.4, .24]].map(([x, y, z]) => part(ball(.07), 0x5a2415, x, y, z))),
  home_bbq: () => [part(box(1.5, .5, .8), DARK, 0, .95), part(box(1.4, .07, .7), 0x55525f, 0, 1.23), ...[-.6, .6].flatMap((x) => [-.28, .28].map((z) => part(box(.09, .75, .09), TIN, x, .37, z))), part(box(.5, .06, .7), PALE, 1, 1.18), ...[-.45, -.2, .05].map((x) => part(tube(.075, .075, .42, 10).rotateX(Math.PI / 2), 0xb5573a, x, 1.33, .02)), part(tube(.16, .16, .08, 14), 0x8a4a2a, .42, 1.3), part(tube(.05, .05, .3), RED, 1.1, 1.36), part(tube(.05, .05, .28), GOLD, .92, 1.35), ...[-.45, 0, .45].map((x) => part(ball(.06), WHITE, x, .95, .42))],
  home_tank: () => [part(box(2, .22, 2), WOOD, 0, .11), ...Array.from({ length: 9 }, (_, k) => part(tube(k % 2 ? .86 : .9, k % 2 ? .86 : .9, .2, 24), k % 2 ? 0x9fb0ba : TIN, 0, .32 + k * .19)), part(cone(.95, .38, 24), 0x8fa3ae, 0, 2.1), part(tube(.05, .05, .35).rotateX(Math.PI / 2), RED, 0, .45, 1), part(ball(.09), RED, 0, .53, 1.12), part(tube(.06, .06, 1.9), WHITE, .92, 1.1)],
  home_dunny: () => [part(box(1.25, 2, 1.2), 0x9db3a0, 0, 1), part(box(1.5, .1, 1.5).rotateX(.14), TIN, 0, 2.12), part(box(.8, 1.6, .08), WOOD, 0, .85, .62), part(new THREE.TorusGeometry(.13, .05, 8, 18, Math.PI * 1.4).rotateZ(.95), GOLD, 0, 1.35, .67), part(ball(.05), GOLD, .3, .85, .68), part(ball(.14), 0x4fae4a, .5, .12, .85, [1.1, .8, 1.2]), ...[-1, 1].map((s) => part(ball(.05), WHITE, .5 + s * .08, .24, .92))],
  home_mill: () => [...[0, 1, 2, 3].map((k) => part(box(.08, 2.7, .08).rotateX(-.17).translate(0, 1.3, .42).rotateY(k * Math.PI / 2 + Math.PI / 4), TIN)), ...[.6, 1.3, 2].map((y) => part(box(.75 - y * .22, .05, .75 - y * .22), TIN, 0, y)), ...Array.from({ length: 12 }, (_, k) => part(box(.2, .6, .03).rotateY(.5).translate(0, .5, 0).rotateZ(k * Math.PI / 6), k % 3 ? 0xe4ecf0 : RED, 0, 2.75, .25)), part(ball(.13), DARK, 0, 2.75, .28), part(box(.05, .07, .9), TIN, 0, 2.75, -.25), part(box(.04, .5, .5), BLUE, 0, 2.8, -.8)],
  home_beach_box: () => [...Array.from({ length: 8 }, (_, k) => part(box(.2, 1.5, 1.4), STRIPES[k % 4], -.7 + k * .2, 1.05)), ...[-.62, .62].flatMap((x) => [-.5, .5].map((z) => part(box(.14, .35, .14), WOOD, x, .17, z))), ...[-1, 1].map((s) => part(box(1.05, .1, 1.65).rotateZ(-s * .62), BLUE, s * .42, 2.08)), part(new THREE.CylinderGeometry(.02, .78, .5, 4, 1).rotateY(Math.PI / 4).scale(1, 1, .9), WHITE, 0, 2.02), part(box(.55, 1.15, .08), GOLD, 0, .9, .72), part(ball(.05), DARK, .18, .9, .78), part(box(.7, .1, .35), PALE, 0, .25, .95)],
  home_mango: () => [...plinth(), part(ball(.95), 0xffa62b, 0, 1.6, 0, [.88, 1.12, .82]), part(ball(.8), 0xff7a4a, .22, 1.85, .1, [.82, 1, .84]), part(tube(.06, .08, .3), WOOD, 0, 2.72), part(ball(.32), LEAF, .3, 2.76, 0, [1.4, .22, .6]), part(box(1.2, .32, .08), WHITE, 0, .45, .72)],
  home_globe: () => [part(tube(.55, .65, .16, 16), WOOD, 0, .08), part(tube(.07, .07, .5), WOOD, 0, .4), part(new THREE.TorusGeometry(.92, .06, 8, 24, Math.PI * 1.1).rotateZ(-Math.PI * .55 - .4), GOLD, 0, 1.5), part(ball(.8), 0x3f9fe0, 0, 1.5), ...[[.3, 1.75, .62, .34], [-.35, 1.6, .6, .3], [.42, 1.15, .56, .26], [-.2, 1.05, .6, .2], [.62, 1.55, .3, .28]].map(([x, y, z, r]) => part(ball(r), 0x6fbf4a, x, y, z, [1, .8, .55]))],
  home_telescope: () => [...[0, 1, 2].map((k) => part(tube(.05, .05, 1.35).translate(0, -.67, 0).rotateX(.42).rotateY(k * 2.1), WOOD, 0, 1.3)), part(ball(.14), GOLD, 0, 1.35), part(tube(.2, .16, 1.1).rotateX(1.05), 0x3949ab, 0, 1.65, .15), part(tube(.24, .24, .16).rotateX(1.05), GOLD, 0, 1.92, .62), part(tube(.1, .1, .4).rotateX(1.05), DARK, 0, 1.32, -.42)],
  home_balloon: () => [part(box(.75, .5, .75), WOOD, 0, .4), part(box(.85, .1, .85), PALE, 0, .68), ...[-.33, .33].flatMap((x) => [-.33, .33].map((z) => part(tube(.025, .025, 1.1), DARK, x, 1.2, z))), ...Array.from({ length: 8 }, (_, k) => part(new THREE.SphereGeometry(1.05, 4, 12, k * Math.PI / 4, Math.PI / 4), [RED, GOLD, BLUE, WHITE][k % 4], 0, 2.65, 0, [1, 1.12, 1])), part(tube(.45, .3, .3, 16), RED, 0, 1.72)],
  home_dinosaur: () => [part(tube(1.25, 1.35, .16, 20), 0xc9a26a, 0, .08), ...Array.from({ length: 13 }, (_, k) => { const a = k / 12; return part(ball(.13 + .06 * Math.sin(a * Math.PI)), 0xf4ead2, -1.15 + a * 2, .55 + Math.sin(a * 2.6) * .55 + Math.max(0, a - .75) * 3, 0); }), part(ball(.27), 0xf4ead2, 1.05, 2, 0, [1.5, .85, .8]), ...[-1, 1].map((s) => part(ball(.07), DARK, 1.1, 2.08, s * .19)), ...[-.35, -.12, .11, .34].flatMap((x) => [-1, 1].map((s) => part(new THREE.TorusGeometry(.32, .04, 5, 10, Math.PI).rotateY(Math.PI / 2).rotateX(s * Math.PI / 2 + Math.PI / 2 * s), 0xf4ead2, x, .8, 0))), ...[-.45, .4].flatMap((x) => [-.25, .25].map((z) => part(tube(.06, .09, .85), 0xf4ead2, x, .55, z)))],
  home_clam: () => [part(ball(1), 0xcdbfae, 0, .42, 0, [1.15, .45, .85]), part(ball(.95), 0xff9fc8, 0, .56, 0, [1.1, .3, .8]), part(ball(.34), WHITE, 0, .9, .1), ...Array.from({ length: 7 }, (_, k) => part(ball(.34), 0xe0d3c2, (k - 3) * .29, 1.25 - Math.abs(k - 3) * .07, -.62, [.62, 2.1, .5])), part(ball(.75), 0xff9fc8, 0, 1.15, -.5, [1.15, .85, .2])],
  home_coral: () => [part(ball(1), STONE, 0, .12, 0, [1.25, .32, 1]), part(ball(.42), 0xffa94d, -.62, .5, .3, [1, .85, 1]), ...[-.7, -.35, 0, .35, .7].map((a) => part(tube(.05, .11, 1.3, 7).translate(0, .65, 0).rotateZ(-a), 0xff6f91, .1, .35, -.3)), ...[-.7, -.35, 0, .35, .7].map((a) => part(ball(.12), 0xffc0d0, .1 + Math.sin(a) * 1.3, .35 + Math.cos(a) * 1.3, -.3)), ...[[.6, .9, .35], [.85, .65, .1], [.42, .6, .6]].map(([x, h, z]) => part(tube(.17, .12, h), 0xb47cff, x, .25 + h / 2, z)), ...[[.6, .9, .35], [.85, .65, .1], [.42, .6, .6]].map(([x, h, z]) => part(tube(.11, .11, .04), 0x5a3a90, x, .27 + h, z))],
  home_anchor: () => [...plinth(), part(tube(.1, .12, 1.9), 0x55606e, 0, 1.65), part(new THREE.TorusGeometry(.22, .07, 8, 18), 0x55606e, 0, 2.78), part(tube(.08, .08, 1.1).rotateZ(Math.PI / 2), WOOD, 0, 2.3), part(new THREE.TorusGeometry(.8, .11, 8, 20, Math.PI).rotateZ(Math.PI), 0x55606e, 0, 1.6), ...[-1, 1].map((s) => part(cone(.2, .42, 4), 0x55606e, s * .8, 1.75)), part(ball(.12), 0xff8fb3, .35, 1.05, .1), part(ball(.09), 0xffa94d, -.12, 2.05, .08)],
  home_fish_tank: () => [part(box(1.9, .7, .95), WOOD, 0, .35), part(box(1.8, 1, .85), 0x7fdcf2, 0, 1.22), part(box(1.9, .1, .95), DARK, 0, 1.77), part(box(1.82, .14, .87), 0xf0dfa0, 0, .79), ...[[-.45, 1.4, 0xff7a1f], [.3, 1.15, GOLD], [.62, 1.5, 0xff6f91]].flatMap(([x, y, c]) => [part(ball(.17), c, x, y, .43, [1.3, .8, .35]), part(cone(.12, .18, 4).rotateZ(-Math.PI / 2), c, x - .27, y, .43, [1, 1, .4]), part(ball(.03), DARK, x + .12, y + .03, .5)]), ...[-.75, -.6, .05].map((x, k) => part(cone(.06, .5 + k * .08, 5), LEAF, x, 1.05, .43)), part(ball(.13), 0xb47cff, .45, .88, .43, [1.3, 1, .5])],
  home_trampoline: () => [part(new THREE.TorusGeometry(1.3, .1, 8, 32).rotateX(Math.PI / 2), BLUE, 0, .75), part(tube(1.27, 1.27, .05, 32), DARK, 0, .74), part(tube(.45, .45, .06, 20), 0x5a4f86, 0, .75), ...Array.from({ length: 6 }, (_, k) => part(tube(.05, .05, .75), TIN, Math.cos(k * 1.047) * 1.3, .37, Math.sin(k * 1.047) * 1.3)), ...Array.from({ length: 6 }, (_, k) => part(ball(.13), k % 2 ? RED : GOLD, Math.cos(k * 1.047) * 1.3, .84, Math.sin(k * 1.047) * 1.3))],
  home_pool: () => [part(new THREE.TorusGeometry(1.2, .2, 10, 32).rotateX(Math.PI / 2), 0xff8fb3, 0, .18), part(new THREE.TorusGeometry(1.18, .19, 10, 32).rotateX(Math.PI / 2), WHITE, 0, .45), part(tube(1.12, 1.12, .3, 32), 0x5fd3f5, 0, .3), ...[[.5, .3], [-.45, -.2], [.1, -.6]].map(([x, z]) => part(new THREE.TorusGeometry(.2, .025, 5, 18).rotateX(Math.PI / 2), WHITE, x, .46, z)), part(ball(.2), GOLD, -.35, .58, .45, [1.2, .85, 1]), part(ball(.13), GOLD, -.2, .78, .52), part(cone(.05, .14).rotateX(Math.PI / 2), 0xff8a2a, -.18, .77, .68)],
  home_marimba: () => [...[-.42, .42].map((z) => part(box(3, .12, .12), WOOD, 0, .52, z)), ...[-1.35, 1.35].flatMap((x) => [-.42, .42].map((z) => part(box(.12, .55, .12), WOOD, x, .27, z))), ...Array.from({ length: 10 }, (_, k) => part(box(.23, .1, 1.35 - k * .06), [RED, 0xffa63d, GOLD, 0x35c27a, 0x35b8f0, BLUE, 0x9c6bff, 0xff6b9d, RED, 0xffa63d][k], -1.26 + k * .28, .66)), ...[-.2, .2].map((d) => part(tube(.03, .03, .8).rotateZ(1.2 + d), PALE, 1.75, .2 + d * .2, .75 + d)), ...[-.2, .2].map((d) => part(ball(.1), RED, 1.4, .3 + d * .5, .75 + d))],
  home_podium: () => [part(box(1.05, 1.1, 1), GOLD, 0, .55), part(box(.95, .8, .95), 0xd5dbe6, -1, .4), part(box(.95, .55, .95), 0xd08a4a, 1, .27), part(star(.3), WHITE, 0, .62, .5), part(tube(.17, .17, .06, 18).rotateX(Math.PI / 2), WHITE, -1, .42, .5), part(tube(.13, .13, .06, 18).rotateX(Math.PI / 2), WHITE, 1, .3, .5), ...[-1, 1].flatMap((s) => [part(tube(.04, .04, 2.6), WOOD, s * 1.62, 1.3, -.4), part(box(.65, .42, .04), s > 0 ? BLUE : RED, s * 1.3, 2.35, -.4)])],
  home_ute: () => [part(box(2.3, .42, 1.05), 0x2f8fd0, 0, .55), part(box(.85, .55, .98), 0x2f8fd0, .25, 1), part(box(.7, .38, 1.02), 0xbfe8ff, .25, 1.05), part(box(1, .1, .85), 0x2a4a66, -.62, .78), ...[-.48, .48].map((z) => part(box(1.05, .26, .08), 0x2f8fd0, -.62, .86, z)), part(box(.08, .26, 1), 0x2f8fd0, -1.12, .86), ...[-.72, .72].flatMap((x) => [-.5, .5].flatMap((z) => [part(tube(.28, .28, .2, 18).rotateX(Math.PI / 2), DARK, x, .3, z), part(tube(.13, .13, .22, 12).rotateX(Math.PI / 2), TIN, x, .3, z)])), ...[-.33, .33].map((z) => part(ball(.11), 0xfff3b0, 1.15, .6, z)), part(box(.12, .3, 1.1), TIN, 1.2, .42), part(ball(.26), 0xc98b4a, -.6, 1.05), part(ball(.19), 0xc98b4a, -.42, 1.38), ...[-1, 1].map((s) => part(ball(.09), 0x5a3a20, -.46, 1.5, s * .15, [.7, 1.2, .6])), part(ball(.05), DARK, -.22, 1.38)],
});

const mesh = (parts, [x, z]) => {
  const m = new THREE.Mesh(mergeGeometries(parts), paint);
  m.position.set(x, 0, z);
  m.castShadow = m.receiveShadow = true;
  return m;
};
/** What stands on spot [k]: a thing, or a patch of earth waiting for one. */
export function onSpot(id, k) {
  const m = mesh(THINGS[id]?.() ?? [part(tube(.95, 1, .1, 20), 0xc99a6b, 0, 0), ...Array.from({ length: 8 }, (_, n) => part(ball(.15), STONE, Math.cos(n * .785) * .97, .05, Math.sin(n * .785) * .97))], SPOTS[k]);
  if (id === 'home_swing') { // the seat hangs by itself, so it can move
    m.seat = mesh([...[-.38, .38].map((x) => part(box(.05, SWING.rope, .05), DARK, x, -SWING.rope / 2)), part(box(.95, .1, .4), GOLD, 0, -SWING.rope)], [0, 0]);
    m.seat.position.y = SWING.high;
    m.add(m.seat);
  }
  return m;
}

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
