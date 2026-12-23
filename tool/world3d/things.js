// Things standing on the islands, built in code: trees and other tall scenery,
// muddlets, treasure chests and the crystal.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { grain } from './grain.js';
import { centreOf, propsOf } from './layout.js';

const colour = new THREE.Color();
/** One coloured piece, moved into place. Pieces fuse into a single mesh. */
export function part(geo, hex, x = 0, y = 0, z = 0, [sx, sy, sz] = [1, 1, 1], tilt = 0) {
  const g = geo.index ? geo.toNonIndexed() : geo, n = g.attributes.position.count;
  g.deleteAttribute('uv');
  g.scale(sx, sy, sz).rotateZ(tilt).translate(x, y, z);
  colour.set(hex);
  g.setAttribute('color', new THREE.Float32BufferAttribute(Array.from({ length: n * 3 }, (_, i) => colour.toArray()[i % 3]), 3));
  return g;
}
export const ball = (r) => new THREE.IcosahedronGeometry(r, r < .3 ? 1 : 2);
export const tube = (top, bottom, h, sides = 12) => new THREE.CylinderGeometry(top, bottom, h, sides);
export const paint = grain(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .6 }), 'prop');

const tree = (trunk, a, b, c) => () => [part(tube(.24, .38, 2), trunk, 0, 1), part(ball(1.15), a, 0, 2.9), part(ball(.85), b, .75, 2.5, .2), part(ball(.8), c, -.7, 2.4, .1), part(ball(.75), c, .1, 3.7)];
const TALL = {
  'word-woods': tree(0xe9dfd0, 0x6fa35c, 0x9cc284, 0x558a4e), // gum trees, with pale bark
  'number-nebula': () => [part(tube(.12, .16, 2.2), 0xcfc6ff, 0, 1.1), part(ball(.95), 0xffa04d, 0, 3), part(new THREE.TorusGeometry(1.45, .13, 8, 40).rotateX(1.35), 0xffd23f, 0, 3)],
  'math-facts': () => [[0xffc21a, 0], [0x2bb5a0, 1], [0x4d7cff, 2]].map(([c, k]) => part(new THREE.BoxGeometry(1.35 - k * .25, 1.1, 1.35 - k * .25).rotateY(k * .5), c, 0, .55 + k * 1.1)),
  'story-springs': tree(0x8a5a3a, 0x5cc7a7, 0x8be0c0, 0x3fae93),
  'science-explorers': () => [part(tube(.3, .42, 1.9), 0xfff3dc, 0, .95), part(ball(1.35), 0x7c6cff, 0, 1.9, 0, [1, .62, 1]), part(ball(.26), 0xffffff, .55, 2.6, .5), part(ball(.2), 0xffffff, -.55, 2.55, .55), part(ball(.2), 0xffffff, .05, 2.72, -.3)],
  'creative-corner': () => [part(tube(.5, .5, 2.4), 0xff5c93, 0, 1.2), part(tube(.52, .52, .3), 0xffffff, 0, .7), part(tube(.14, .5, .8), 0xffc6da, 0, 2.8)],
  'puzzle-peaks': () => [part(tube(.2, .28, 1), 0x6b4a8a, 0, .5), ...[0, 1, 2].map((k) => part(tube(.06, 1.25 - k * .3, 1.4), [0x5c49b0, 0x7a63d6, 0x9c86ee][k], 0, 1.5 + k * .85))],
  'adventure-arena': () => [part(tube(.09, .11, 3.8), 0x8a5a2b, 0, 1.9), part(new THREE.BoxGeometry(1.5, .95, .08), 0xe8413c, .78, 3.2), part(ball(.17), 0xffd23f, 0, 3.9), part(tube(.55, .75, .4), 0xd9b57a, 0, .2)],
};
const stones = (a = 0xa79f98, b = 0xbdb5ad) => [part(new THREE.DodecahedronGeometry(.62), a, 0, .3, 0, [1.1, .75, .9]), part(new THREE.DodecahedronGeometry(.36), b, .62, .2, .2, [1, .8, 1])];

const box = (x, y, z) => new THREE.BoxGeometry(x, y, z), cone = (r, h, n = 8) => new THREE.ConeGeometry(r, h, n);
/** Low scenery that belongs to its island. All of it fits the same round space. */
const LOW = {
  // Banksia: grey-green leaves and upright golden brushes.
  'word-woods': () => [part(ball(.62), 0x4c8a4a, 0, .5, 0, [1.1, .8, 1]), part(ball(.42), 0x6aa35c, .45, .4, .25), ...[[-.25, 1.05, .2], [.2, 1.2, -.1], [.5, .85, .35]].flatMap(([x, y, z], k) => [part(tube(.12, .14, .42, 9), [0xffc21a, 0xe88a2c, 0xffd86b][k], x, y, z), part(ball(.12), 0xc9742c, x, y + .22, z)])],
  // Star rocks.
  'number-nebula': () => [...stones(0x6d5fc4, 0x8f82e0), ...[[0, .75, .3, .34], [.35, .6, .35, .24], [-.35, .62, .1, .26]].map(([x, y, z, r]) => part(new THREE.OctahedronGeometry(r).scale(.6, 1.35, .6), 0xffe27a, x, y, z))],
  // Dice.
  'math-facts': () => [[0, .36, 0, .72, .3, 0xffffff], [.55, .24, .35, .48, .9, 0xffd23f], [-.1, .95, 0, .46, .7, 0x4d8cff]].flatMap(([x, y, z, s, turn, c]) => [part(box(s, s, s).rotateY(turn), c, x, y, z), ...[[0, 0], [-.24, .24], [.24, -.24]].map(([u, v]) => part(ball(s * .1).translate(u * s, v * s, s * .5).rotateY(turn), 0x2a1f3d, x, y, z)), ...[[-.2, 0], [.2, 0]].map(([u, v]) => part(ball(s * .1).translate(u * s, s * .5, v * s).rotateY(turn), 0x2a1f3d, x, y, z))]),
  // Reeds and lily pads.
  'story-springs': () => [part(tube(.72, .72, .06, 14), 0x4fb86a, 0, .05), part(ball(.17), 0xffb3d1, .3, .16, .3, [1.2, .7, 1.2]), ...Array.from({ length: 7 }, (_, k) => [Math.cos(k * 2.4) * .32, Math.sin(k * 2.4) * .32, 1 + (k % 3) * .28]).flatMap(([x, z, h]) => [part(tube(.025, .03, h, 5), 0x3f9a6a, x, h / 2, z), part(tube(.07, .07, .3, 7), 0x8a5a34, x, h, z)])],
  // Flasks.
  'science-explorers': () => [[0, 0, 1, 0xff6b9d], [.5, .35, .7, 0xffd23f], [-.45, .3, .62, 0x7c6cff]].flatMap(([x, z, s, c]) => [part(cone(.42 * s, .7 * s, 16), c, x, .35 * s, z), part(tube(.12 * s, .16 * s, .42 * s, 12), 0xe8fbff, x, .82 * s, z), part(tube(.17 * s, .17 * s, .07 * s, 12), 0xffffff, x, 1.04 * s, z), part(ball(.09 * s), 0xffffff, x + .16 * s, 1.25 * s, z)]),
  // Paint tins.
  'creative-corner': () => [[0, 0, 1, 0x4d8cff], [.55, .3, .7, 0xff5d5d], [-.48, .32, .62, 0x35c27a]].flatMap(([x, z, s, c]) => [part(tube(.4 * s, .4 * s, .75 * s, 18), 0xdfe6ea, x, .38 * s, z), part(tube(.415 * s, .415 * s, .34 * s, 18), c, x, .36 * s, z), part(tube(.35 * s, .35 * s, .05, 18), c, x, .76 * s, z), part(ball(.1 * s), c, x + .3 * s, .62 * s, z + .3 * s, [.8, 2, .6])]),
  // Crystals growing from the rock.
  'puzzle-peaks': () => [part(new THREE.DodecahedronGeometry(.5), 0x6a4fae, 0, .15, 0, [1.4, .7, 1.2]), ...[[0, .8, 0, .24, .1], [.35, .6, .1, .17, -.4], [-.35, .62, .05, .18, .4], [.1, .5, .4, .14, -.1]].map(([x, y, z, r, lean], k) => part(tube(r * .3, r, y * 1.7, 6), [0x8ff0ff, 0xff9ecb, 0xc79bff, 0xffe27a][k], x, y, z, undefined, lean))],
  // Spinifex and red outback stones.
  'adventure-arena': () => [...stones(0xc4683f, 0xd98a5a), ...Array.from({ length: 16 }, (_, k) => part(cone(.04, .75, 4).translate(0, .36, 0).rotateX(.35 + (k % 3) * .25).rotateY(k * 2.4), [0xe0c35a, 0xc9a93f][k % 2], -.45, .05, .4))],
};

/** Tall and low scenery round the edge of every island, one draw call a kind. */
export function props(zones) {
  const group = new THREE.Group(), spot = new THREE.Object3D();
  const put = (geo, list) => {
    const mesh = new THREE.InstancedMesh(geo, paint, list.length);
    list.forEach(([x, z, size, turn], k) => {
      spot.position.set(x, 0, z); spot.rotation.y = turn; spot.scale.setScalar(size); spot.updateMatrix();
      mesh.setMatrixAt(k, spot.matrix);
    });
    mesh.castShadow = mesh.receiveShadow = true;
    group.add(mesh);
  };
  zones.forEach((z, i) => {
    const [cx, , cz] = centreOf(i), tall = [], rocks = [];
    propsOf(z.id).forEach((p, k) => (p.low ? rocks : tall).push([cx + p.x, cz + p.z, .85 + (k * 7 % 5) * .1, k * 2.1]));
    put(mergeGeometries(TALL[z.id]()), tall);
    put(mergeGeometries(LOW[z.id]()), rocks);
  });
  return group;
}

const HAPPY = [0xffb800, 0xff5c93, 0x35c2a5, 0x4dabff];
/** A small round creature: inky when muddled, bright once it has been helped. */
export function muddlet(k, helped) {
  const body = helped ? HAPPY[k % HAPPY.length] : 0x5a4a86, dark = 0x1d1436;
  const eyes = [-1, 1].flatMap((s) => [part(ball(.2), 0xffffff, s * .24, .78, .5), part(ball(.1), dark, s * .22, .78, .67)]);
  const m = new THREE.Mesh(mergeGeometries([
    part(ball(.68), body, 0, .62, 0, [1, .92, .95]),
    part(ball(.17), body, -.3, .1, .2), part(ball(.17), body, .3, .1, .2),
    ...(helped
      ? [part(tube(.03, .05, .4), 0x3f9a3a, 0, 1.38), part(ball(.17), 0x7ed957, .13, 1.6, 0, [1.3, .7, 1]), part(ball(.17), 0x7ed957, -.13, 1.6, 0, [1.3, .7, 1])]
      : [part(ball(.2), body, .2, 1.22, 0, [.8, 1.3, .8]), part(ball(.15), body, -.2, 1.16, 0, [.8, 1.5, .8])]),
    ...eyes,
  ]), paint);
  m.castShadow = true;
  return m;
}

/** A chest whose lid can swing open. */
export function chest(open) {
  const g = new THREE.Group(), wood = 0x9a5526, gold = 0xffc21a;
  const base = new THREE.Mesh(mergeGeometries([
    part(new THREE.BoxGeometry(1.7, .85, 1.1), wood, 0, .43),
    ...[-.62, .62].map((x) => part(new THREE.BoxGeometry(.2, .9, 1.16), gold, x, .45)),
    part(ball(.42), 0xffe27a, 0, .72, 0, [1.6, .5, .9]),
  ]), paint);
  const lid = new THREE.Mesh(mergeGeometries([
    part(new THREE.CylinderGeometry(.55, .55, 1.7, 20, 1, false, 0, Math.PI).rotateZ(Math.PI / 2).rotateX(-Math.PI / 2), wood, 0, 0, .55),
    ...[-.62, .62].map((x) => part(new THREE.CylinderGeometry(.58, .58, .2, 20, 1, false, 0, Math.PI).rotateZ(Math.PI / 2).rotateX(-Math.PI / 2), gold, x, 0, .55)),
    part(new THREE.BoxGeometry(.34, .4, .14), gold, 0, 0, 1.12),
  ]), paint);
  lid.position.set(0, .86, -.55);
  base.castShadow = lid.castShadow = true;
  g.add(base, lid);
  g.lid = lid;
  lid.rotation.x = open ? -1.9 : 0;
  return g;
}

/** Three shards. Each finished quest lights one. */
export function crystal(hex, lit) {
  const g = new THREE.Group();
  const shard = (r, h) => mergeGeometries([new THREE.CylinderGeometry(r, r * .7, h, 6).translate(0, h / 2, 0), new THREE.CylinderGeometry(.02, r, r * 1.5, 6).translate(0, h + r * .75, 0)]);
  const bright = new THREE.Color(hex).lerp(new THREE.Color(0xffffff), .3);
  const dull = new THREE.MeshStandardMaterial({ color: 0x9a94ab, roughness: .35, flatShading: true });
  const glow = new THREE.MeshStandardMaterial({ color: bright, emissive: hex, emissiveIntensity: .75, roughness: .15, flatShading: true });
  const shards = [[.62, 2.3, 0, 0, 0], [.42, 1.4, -.68, .25, .28], [.42, 1.5, .66, .2, -.26]].map(([r, h, x, z, tilt]) => {
    const m = new THREE.Mesh(shard(r, h), dull);
    m.position.set(x, 0, z); m.rotation.z = tilt; m.castShadow = true;
    return m;
  });
  const foot = new THREE.Mesh(mergeGeometries([part(tube(1.25, 1.45, .4, 24), 0x8d8680, 0, .15)]), paint);
  foot.receiveShadow = true;
  g.add(foot, ...shards);
  g.light = (n) => shards.forEach((m, k) => { m.material = k < n ? glow : dull; });
  g.light(lit);
  return g;
}

/** A hot air balloon with its basket on the ground. It is about nine metres tall. */
export function balloon() {
  const top = new THREE.SphereGeometry(2.7, 24, 16).toNonIndexed(), p = top.attributes.position, n = p.count, col = new Float32Array(n * 3);
  const looks = [0xe8413c, 0xffb82e, 0xfff3dc, 0x2f9fb8].map((c) => new THREE.Color(c));
  for (let i = 0; i < n; i += 3) { // a face at a time, so the stripes have clean edges
    const x = (p.getX(i) + p.getX(i + 1) + p.getX(i + 2)) / 3, z = (p.getZ(i) + p.getZ(i + 1) + p.getZ(i + 2)) / 3;
    const c = looks[Math.floor((Math.atan2(z, x) / Math.PI + 1) * 6 + .001) % 4];
    for (let k = i; k < i + 3; k++) { c.toArray(col, k * 3); const y = p.getY(k); if (y < 0) p.setXYZ(k, p.getX(k) * (1 + y * .07), y * 1.25, p.getZ(k) * (1 + y * .07)); }
  }
  top.deleteAttribute('uv'); top.setAttribute('color', new THREE.BufferAttribute(col, 3)); top.computeVertexNormals(); top.translate(0, 6.6, 0);
  const rope = (x, z) => part(tube(.025, .025, 2.2, 4), 0x8a6a45, x, 2, z);
  return mergeGeometries([top, part(box(1.5, .95, 1.5), 0xa8743c, 0, .5, 0), part(box(1.62, .16, 1.62), 0x7c4f28, 0, 1, 0), part(box(1.3, .02, 1.3), 0x4a3020, 0, .985, 0),
    ...[-.68, .68].flatMap((x) => [rope(x, -.68), rope(x, .68)]), part(tube(.62, .5, .5, 16), 0xe8413c, 0, 3.2)]);
}
