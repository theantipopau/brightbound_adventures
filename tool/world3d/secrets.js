// A rare animal hides in one of three bushes on every island. A note nearby
// says which bush, so finding it takes careful reading and a look around.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { ball, paint, part, tube } from './things.js';

const cone = (r, h) => new THREE.ConeGeometry(r, h, 9);
const DARK = 0x2a1f3d;
const eyes = (x, y, z) => [-1, 1].map((s) => part(ball(.07), DARK, s * x, y, z));
const feet = (c, w = .22) => [[-w, .3], [w, .3], [-w, -.3], [w, -.3]].map(([x, z]) => part(tube(.09, .1, .26, 8), c, x, .13, z));
const furry = (body, belly, { ears, extra = [], snout = .22, tail }) => [
  part(ball(.5), body, 0, .55, -.1, [.85, .8, 1.15]), part(ball(.34), body, 0, .95, .42), part(ball(.2), belly, 0, .86, .68, [.8, .7, snout * 5]), part(ball(.07), DARK, 0, .9, .66 + snout), ...eyes(.17, 1.04, .68),
  ...feet(body), ...[-1, 1].map(ears), ...tail, ...extra];
const round = (c, r = .14) => (s) => part(ball(r), c, s * .24, 1.24, .36, [1, 1, .4]);
const bird = (body, wing, head, beak, extra = []) => [part(ball(.5), body, 0, .75, 0, [.8, .95, 1]), part(ball(.3), head, 0, 1.38, .18), part(cone(.1, .26).rotateX(Math.PI / 2), beak, 0, 1.36, .55), ...eyes(.16, 1.45, .4),
  ...[-1, 1].flatMap((s) => [part(ball(.36), wing, s * .38, .8, -.08, [.3, .8, 1]), part(tube(.05, .06, .4, 6), beak, s * .17, .2, .05)]), ...extra];

/** name, a true fact, and how to build it. Every one of these is a real Australian animal. */
export const RARE = {
  'word-woods': { name: 'numbat', fact: 'A numbat can eat up to 20 000 termites in one day. Unlike most marsupials, it is awake in the daytime.', make: () => furry(0xb5623a, 0xf3dcc0, { ears: (s) => part(cone(.1, .3), 0xb5623a, s * .2, 1.32, .34), tail: [part(ball(.24), 0x9a5a3c, 0, .75, -.95, [.7, .7, 2])], snout: .32, extra: [0, 1, 2, 3].map((k) => part(new THREE.TorusGeometry(.43 - Math.abs(k - 1) * .03, .035, 6, 20), 0xfff1dd, 0, .56, .12 - k * .2, [1, 1, 1])) }) },
  'number-nebula': { name: 'bilby', fact: 'A bilby\u2019s pouch opens at the back, so it does not fill with dirt when the bilby digs.', make: () => furry(0xa9b0c0, 0xffffff, { ears: (s) => part(ball(.3), 0xf2b8b8, s * .22, 1.55, .3, [.42, 1.35, .22], -s * .25), tail: [part(tube(.05, .09, .6, 8).rotateX(-1.1), DARK, 0, .75, -.8), part(ball(.12), 0xffffff, 0, .9, -1.1)], snout: .4 }) },
  'math-facts': { name: 'eastern quoll', fact: 'Every quoll has its own pattern of spots, so people who study quolls can tell them apart.', make: () => furry(0x8a6a4a, 0xf0e2cc, { ears: round(0x8a6a4a), tail: [part(ball(.2), 0x8a6a4a, 0, .7, -.95, [.6, .6, 2.2])], extra: [[.3, .9, -.3], [-.3, .85, -.1], [.36, .62, .1], [-.38, .6, -.4], [0, .98, -.45], [.12, .96, 0], [-.16, .97, -.3], [.4, .55, -.42]].map(([x, y, z]) => part(ball(.075), 0xffffff, x, y, z)) }) },
  'story-springs': { name: 'corroboree frog', fact: 'This tiny frog lives in the cold, wet bogs of the Snowy Mountains. It is shorter than your thumb.', make: () => [part(ball(.5), 0xf7dc1f, 0, .42, 0, [1, .65, 1.15]), ...[-2, -1, 0, 1, 2].map((k) => part(ball(.3), DARK, k * .19, .68 - Math.abs(k) * .07, -.05, [.2, .32, 1.5])), ...eyes(.24, .72, .48), ...[-1, 1].flatMap((s) => [part(ball(.14), 0xf7dc1f, s * .25, .68, .4), part(ball(.2), 0xf7dc1f, s * .5, .18, .3, [.7, .5, 1.3]), part(ball(.26), 0xf7dc1f, s * .52, .2, -.35, [.7, .6, 1.4])])] },
  'science-explorers': { name: 'Leadbeater\u2019s possum', fact: 'It lives in hollow trees in Victoria\u2019s tall mountain forests, and it is an emblem of that state.', make: () => furry(0x9a9188, 0xe8dfd0, { ears: round(0x6e655c, .19), tail: [part(ball(.24), 0x8a8178, 0, .8, -.75, [.5, .5, 1.3]), part(ball(.26), 0x6e655c, 0, 1.05, -1.1, [.7, 1.2, .7])], extra: [part(ball(.3), 0x4f473f, 0, .92, -.15, [.18, .4, 1.6])] }) },
  'creative-corner': { name: 'Gouldian finch', fact: 'Most Gouldian finches have a black or a red face. A few have a yellow one.', make: () => bird(0xffd23f, 0x4fae4a, 0xe8413c, 0xf7ead0, [part(ball(.34), 0x8a4fc4, 0, .98, .22, [.85, .6, .7]), part(cone(.12, .7).rotateX(-1.9), DARK, 0, .62, -.7), part(new THREE.TorusGeometry(.27, .05, 6, 18).rotateX(1.3), 0x4dc4e8, 0, 1.2, .14)]) },
  'puzzle-peaks': { name: 'mountain pygmy possum', fact: 'It sleeps under the snow for up to seven months of the year, and it weighs about as much as a golf ball.', make: () => furry(0xa08a78, 0xf6e6cf, { ears: round(0xd9a99a, .17), tail: [part(tube(.03, .07, 1, 8).rotateX(-1.2), 0xc9a08c, 0, .75, -.95)], extra: eyes(.17, 1.04, .7).map((g) => g.scale(1.06, 1.02, 1.02)) }) },
  'adventure-arena': { name: 'cassowary', fact: 'A cassowary cannot fly, but it can run at about 50 kilometres an hour through thick rainforest.', make: () => bird(0x2b2533, 0x1f1a27, 0x2f7fd6, 0x8a7a66, [part(cone(.16, .5), 0x9a8a72, 0, 1.78, .12, [.5, 1, 1]), part(tube(.14, .2, .5, 10), 0x2f7fd6, 0, 1.18, .12), ...[-1, 1].map((s) => part(ball(.09), 0xe8413c, s * .07, 1.02, .4, [.8, 1.6, .8]))]) },
};
export const an = (name) => `${/^[aeiou]/i.test(name) ? 'an' : 'a'} ${name}`;
export function creature(id) {
  const m = new THREE.Mesh(mergeGeometries(RARE[id].make().map((g) => (g.index ? g.toNonIndexed() : g))), paint);
  m.castShadow = true;
  return m;
}
export function bush() {
  const m = new THREE.Mesh(mergeGeometries([[0, .5, 0, .62], [.55, .4, .1, .48], [-.55, .42, 0, .5], [.1, .4, .5, .46], [-.1, .45, -.45, .5]].map(([x, y, z, r], k) => part(ball(r), [0x3f8f52, 0x4fa85f, 0x357d48][k % 3], x, y, z)).concat([[.3, .9, .3], [-.4, .8, .3], [.6, .7, .3]].map(([x, y, z]) => part(ball(.08), 0xff9ac4, x, y, z)))), paint);
  m.castShadow = m.receiveShadow = true;
  return m;
}
export function scroll() {
  const m = new THREE.Mesh(mergeGeometries([part(new THREE.BoxGeometry(.7, .05, .95), 0xfff3d6, 0, .32, 0), ...[-1, 1].map((s) => part(tube(.1, .1, .85).rotateZ(Math.PI / 2), 0xe0bf85, 0, .32, s * .48)), ...[-.25, 0, .25].map((z) => part(new THREE.BoxGeometry(.45, .02, .06), 0x8a6a4a, 0, .355, z))]), paint);
  m.rotation.x = .5; m.castShadow = true;
  return m;
}
