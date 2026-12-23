// The broken things on each island, one for each of its three quests. Every
// letter a quest brings home puts one piece back, so a child can see what
// their answers did.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { ball, paint, part, tube } from './things.js';

const RAINBOW = [0xff5d5d, 0xffa63d, 0xffd23f, 0x35c27a, 0x4d8cff];
const box = (x, y, z) => new THREE.BoxGeometry(x, y, z);
/** A plank with a pointed end, starting at the post. */
const plank = () => {
  const s = new THREE.Shape([[-.35, -.22], [1.25, -.22], [1.6, 0], [1.25, .22], [-.35, .22]].map((p) => new THREE.Vector2(...p)));
  return new THREE.ExtrudeGeometry(s, { depth: .14, bevelEnabled: false }).translate(0, 0, .17);
};
/** Something shaped by [geo] standing at the edge of a ring, for piece k of 5. */
const petal = (geo, k) => geo.rotateZ(-k * Math.PI * .4);
const BONE = 0xfff3d6;
const GEARS = [[-1.1, 2.4, .5], [-.25, 1.8, .52], [.65, 2.35, .5], [1.2, 1.35, .6], [-1.05, 1.15, .52]]; // x, y, size
const wave = (u) => Math.sin(u * Math.PI);
/** Each piece takes its turn in the finale. 0 to 1 for piece [k]. */
const turn = (u, k) => THREE.MathUtils.clamp(u * 2.2 - k * .28, 0, 1);

/**
 * thing, piece and pieces are the words a child reads. [fit] makes the shape
 * of piece k, [at] is where it goes, [end] moves it during the finale. [job]
 * is the title of the hands-on job that ends the quest.
 */
export const SITES = {
  'word-woods': [{
    thing: 'signpost', piece: 'plank', pieces: 'planks', job: 'Put up the signs',
    broken: 'The signpost has fallen apart, and nobody can find their way!', mended: 'The signpost points the way again!',
    base: () => [part(tube(.15, .19, 3.5), 0x7a4420, 0, 1.75), part(ball(.24), 0xffd23f, 0, 3.55), part(tube(.7, 1, .3), 0x8d8680, 0, .12)],
    fit: (k) => [part(plank(), [0xf2b45c, 0xe58f4a, 0xf6cf7d, 0xd97f45, 0xf2b45c][k])],
    at: (k) => [0, .85 + k * .54, 0, [.25, 2.7, -.35, 3.4, .1][k]],
    end: (m, k, u, home) => { m.rotation.y = home[3] + turn(u, k) * Math.PI * 4 * (k % 2 ? 1 : -1); },
  }, {
    thing: 'lantern string', piece: 'lantern', pieces: 'lanterns', job: 'Light the lanterns',
    broken: 'The lantern string has come down, and the path is too dark to read by!', mended: 'Every lantern is glowing!',
    base: () => [-1.7, 1.7].map((x) => part(tube(.1, .13, 3.1), 0x7a4420, x, 1.55)).concat(part(tube(.035, .035, 3.4, 6).rotateZ(Math.PI / 2), 0x5a3a22, 0, 3)),
    fit: (k) => [part(ball(.29), RAINBOW[k], 0, 0, 0, [1, 1.2, 1]), part(tube(.02, .02, .5, 6), 0x5a3a22, 0, .5), part(tube(.14, .18, .1), 0x5a3a22, 0, .34)],
    at: (k) => [-1.3 + k * .65, 2.26, 0, 0], glow: true,
    end: (m, k, u, home) => { m.position.y = home[1] + wave(turn(u, k)) * .45; m.scale.setScalar(1 + wave(turn(u, k)) * .35); },
  }, {
    thing: 'forest bookshelf', piece: 'book', pieces: 'books', job: 'Fill the shelf',
    broken: 'The forest bookshelf is empty, and everybody wants a story!', mended: 'The shelf is full of stories!',
    base: () => [part(box(3.1, .16, 1), 0x8a5a2b, 0, .5), part(box(3.1, .16, 1), 0x8a5a2b, 0, 2.5), ...[-1.5, 1.5].map((x) => part(box(.16, 2.6, 1), 0x7a4420, x, 1.3))],
    fit: (k) => { const h = [1.5, 1.3, 1.6, 1.25, 1.45][k]; return [part(box(.44, h, .8), RAINBOW[k], 0, h / 2), part(box(.46, .1, .82), 0xffffff, 0, h * .72), part(box(.46, .1, .82), 0xffffff, 0, h * .25)]; },
    at: (k) => [-1.1 + k * .55, .58, .08, 0],
    end: (m, k, u, home) => { m.position.y = home[1] + wave(turn(u, k)) * .3; m.position.z = home[2] + wave(turn(u, k)) * .9; },
  }],
  'number-nebula': [{
    thing: 'little rocket', piece: 'rocket part', pieces: 'rocket parts', job: 'Fuel the rocket',
    broken: 'The little rocket came apart, and the stars are waiting!', mended: 'We have lift-off!',
    base: () => [part(tube(1.25, 1.4, .3, 24), 0x6d64a8, 0, .12), part(tube(.09, .11, 3.6), 0xffa04d, -1.15, 1.8), part(box(.7, .1, .1), 0xffa04d, -.85, 2.2), part(box(.7, .1, .1), 0xffa04d, -.85, 1.2)],
    fit: (k) => [
      [part(tube(.34, .5, .4), 0x4a4766), ...[0, 1, 2].map((f) => part(box(.12, .75, .62).translate(0, .05, .62).rotateY(f * 2.094), 0xff5d5d))],
      [part(tube(.56, .56, .62, 20), 0xffffff)],
      [part(tube(.56, .56, .62, 20), 0x4d8cff)],
      [part(tube(.5, .56, .62, 20), 0xffffff), part(ball(.24), 0x8fdcff, 0, 0, .44)],
      [part(tube(.02, .5, .95, 20), 0xff5d5d, 0, .14)],
    ][k],
    at: (k) => [.1, [.55, 1.05, 1.67, 2.29, 2.92][k], 0, 0],
    end: (m, k, u, home) => { const s = u < .12 ? 0 : (u - .12) / .88; m.position.y = home[1] + (u < .12 ? Math.random() * .05 : wave(Math.min(1, s)) ** 1.5 * 15); },
    flame: true,
  }, {
    thing: 'planet machine', piece: 'planet', pieces: 'planets', job: 'Start the countdown',
    broken: 'The planets have rolled off the planet machine!', mended: 'Round and round they go!',
    base: () => [part(tube(.5, .7, .3, 20), 0x6d64a8, 0, .12), part(tube(.07, .09, 1.6), 0xffa04d, 0, 1), part(ball(.42), 0xffd23f, 0, 1.9)],
    fit: (k) => { const d = .75 + k * .24; return [part(tube(.03, .03, d, 6).rotateZ(Math.PI / 2), 0xffa04d, d / 2), part(ball([.17, .22, .25, .32, .24][k]), [0xc9b8a4, 0xffa63d, 0x4d8cff, 0xe58f6a, 0x8fdcff][k], d), ...(k === 3 ? [part(new THREE.TorusGeometry(.48, .05, 6, 24).rotateX(1.3), 0xffe6a8, d)] : [])]; },
    at: (k) => [0, 1.9, 0, [-.6, 2.6, 1.2, -2.2, 3.6][k]],
    end: (m, k, u, home) => { m.rotation.y = home[3] + u * u * (3 - 2 * u) * Math.PI * 2 * (5 - k); },
  }, {
    thing: 'moon rover', piece: 'rover part', pieces: 'rover parts', job: 'Charge the rover',
    broken: 'The moon rover has shaken itself to bits!', mended: 'The rover is ready to roll!',
    base: () => [part(tube(1.7, 1.85, .2, 28), 0x6d64a8, 0, .08), part(tube(.35, .4, .1), 0x4a4766, .9, .2, .9)],
    fit: (k) => [
      () => [part(box(1.9, .3, 1), 0xffffff), part(box(1.95, .1, 1.05), 0xffa63d, 0, -.1)],
      () => [-.6, .6].map((z) => part(tube(.36, .36, .26, 16).rotateX(Math.PI / 2), 0x4a4766, .65, 0, z)),
      () => [-.6, .6].map((z) => part(tube(.36, .36, .26, 16).rotateX(Math.PI / 2), 0x4a4766, -.65, 0, z)),
      () => [part(box(.6, .14, .7), 0x4d8cff), part(box(.14, .7, .7), 0x4d8cff, -.3, .32)],
      () => [part(tube(.04, .04, 1), 0xffffff, 0, .4), part(tube(.42, .08, .22, 18), 0xff5d5d, 0, .98)],
    ][k](),
    at: (k) => [[0, .72, 0, 0], [0, .55, 0, 0], [0, .55, 0, 0], [-.15, .95, 0, 0], [.7, .95, 0, 0]][k],
    end: (m, k, u, home) => { const a = u * Math.PI * 4; m.rotation.y = -a; m.position.set(Math.cos(a) * home[0], home[1] + Math.abs(Math.sin(u * 20)) * .14, Math.sin(a) * home[0]); },
  }],
  'math-facts': [{
    thing: 'counting lights', piece: 'light', pieces: 'lights', job: 'Charge the lights',
    broken: 'The counting lights have gone out, one, two, three, four, five!', mended: 'One, two, three, four, five. All shining!',
    base: () => [part(box(3.5, .3, .9), 0x8a5a2b, 0, .15), ...[0, 1, 2, 3, 4].map((k) => part(tube(.09, .11, .5 + k * .42), 0xfff0d0, -1.4 + k * .7, .5 + k * .21))],
    fit: (k) => [part(ball(.31), RAINBOW[k])],
    at: (k) => [-1.4 + k * .7, .98 + k * .42, 0, 0], glow: true,
    end: (m, k, u, home) => { const s = Math.max(0, Math.sin((u * 5 - k * .2) * Math.PI)); m.position.y = home[1] + s * .55; m.scale.setScalar(1 + s * .45); },
  }, {
    thing: 'number train', piece: 'carriage', pieces: 'carriages', job: 'Send off the train',
    broken: 'The number train has lost its carriages!', mended: 'All aboard the number train!',
    base: () => [-.28, .28].map((z) => part(box(4, .08, .08), 0x8d8680, 0, .2, z)).concat([0, 1, 2, 3, 4, 5, 6, 7].map((k) => part(box(.16, .1, .9), 0x8a5a2b, -1.75 + k * .5, .1))),
    fit: (k) => [part(box(.6, k ? .42 : .55, .7), RAINBOW[k], 0, k ? .34 : .4), ...[-.17, .17].map((x) => part(tube(.14, .14, .8).rotateX(Math.PI / 2), 0x2b1c50, x, .06)),
      ...(k ? [part(ball(.2), 0xffffff, 0, .62)] : [part(tube(.15, .1, .4), 0x2b1c50, -.12, .85), part(ball(.12), 0xffd23f, -.32, .4)])],
    at: (k) => [-1.36 + k * .68, .32, 0, 0],
    end: (m, k, u, home) => { m.position.x = home[0] + Math.sin(u * Math.PI * 4) * .55; m.position.y = home[1] + Math.abs(Math.sin(u * 25 + k)) * .06; },
  }, {
    thing: 'giant xylophone', piece: 'bar', pieces: 'bars', job: 'Tune the xylophone',
    broken: 'The giant xylophone has lost its bars, and the music has stopped!', mended: 'Listen to it ring!',
    base: () => [-.5, .5].map((z) => part(box(3.6, .2, .16), 0x8a5a2b, 0, .75, z)).concat([-1.6, 1.6].map((x) => part(box(.18, .7, 1.2), 0x7a4420, x, .35))),
    fit: (k) => [part(box(.52, .14, 2.2 - k * .24), RAINBOW[k]), ...[-1, 1].map((s) => part(ball(.07), 0xffffff, 0, .09, s * .5))],
    at: (k) => [-1.3 + k * .65, .94, 0, 0],
    end: (m, k, u, home) => { m.position.y = home[1] + Math.max(0, Math.sin((u * 6 - k * .2) * Math.PI)) * .5; },
  }],
  'story-springs': [{
    thing: 'story stones', piece: 'story stone', pieces: 'story stones', job: 'Set the story stones',
    broken: 'The story stones have tumbled away, and the story has holes in it!', mended: 'The story is whole again!',
    base: () => [part(tube(1.7, 1.85, .22, 28), 0xb9b0a4, 0, .08), part(tube(.5, .6, .3, 16), 0xff8a4d, 0, .2)],
    fit: (k) => [part(box(.72, 1.15, .3), 0xd8d2c8, 0, .55), part(tube(.36, .36, .3, 18).rotateX(Math.PI / 2), 0xd8d2c8, 0, 1.12),
      [part(ball(.2), 0xffc21a, 0, .85, .16)], [part(tube(.01, .24, .5), 0x35a35a, 0, .85, .18)], [part(tube(.24, .12, .2), 0xe8413c, 0, .72, .2), part(box(.05, .4, .05), 0x7a4420, 0, .95, .2)],
      [part(new THREE.OctahedronGeometry(.23), 0x7c6cff, 0, .85, .16)], [part(ball(.15), 0xff5c93, -.1, .92, .16), part(ball(.15), 0xff5c93, .1, .92, .16), part(ball(.14), 0xff5c93, 0, .78, .17)]]
      .flatMap((p, i) => (i < 2 ? [p] : i - 2 === k ? p : [])),
    at: (k) => { const a = (k - 2) * .62; return [Math.sin(a) * 1.4, .15, -Math.cos(a) * 1.15 + .25, -a * .8]; },
    end: (m, k, u, home) => { const s = wave(turn(u, k)); m.position.y = home[1] + s * 1.3; m.rotation.y = home[3] + turn(u, k) * Math.PI * 2; },
  }, {
    thing: 'puppet theatre', piece: 'puppet', pieces: 'puppets', job: 'Put on the show',
    broken: 'The puppets have run away, and the show cannot start!', mended: 'What a show! Take a bow!',
    base: () => [part(box(3.4, 1, .9), 0xe8413c, 0, .5), part(box(3.5, .12, 1), 0xffd23f, 0, 1), part(box(3.4, 1.9, .1), 0x4a2a8a, 0, 1.95, -.4), ...[-1.6, 1.6].map((x) => part(box(.3, 2, .5), 0xb3261e, x, 2, -.1)), part(box(3.6, .4, .7), 0xffd23f, 0, 3.05, -.1)],
    fit: (k) => [part(tube(.05, .25, .6), RAINBOW[k], 0, .3), part(ball(.22), [0xf6c9a0, 0xb87a4a, 0xffe0c2, 0x8a5a3a, 0xe8a878][k], 0, .75), part(tube(k % 2 ? .02 : .14, .2, .24), RAINBOW[(k + 2) % 5], 0, .98), ...[-.08, .08].map((x) => part(ball(.035), 0x2b1c50, x, .78, .2))],
    at: (k) => [-1.1 + k * .55, 1.06, .12, 0],
    end: (m, k, u, home) => { m.position.y = home[1] + Math.abs(Math.sin(u * 14 + k * 1.2)) * .35; m.rotation.y = Math.sin(u * 12 + k) * .6 * wave(u); },
  }, {
    thing: 'little ship', piece: 'ship part', pieces: 'ship parts', job: 'Set sail',
    broken: 'The little ship has come apart, and the captain is stuck on land!', mended: 'Anchors up! Off we sail!',
    base: () => [part(tube(1.8, 1.9, .16, 28), 0x35b8f0, 0, .08), part(new THREE.TorusGeometry(1.75, .08, 6, 32).rotateX(Math.PI / 2), 0xffffff, 0, .17)],
    fit: (k) => [
      () => [part(tube(.75, .45, .6, 20), 0x8a5a2b, 0, .3, 0, [1.7, 1, .8]), part(tube(.79, .75, .12, 20), 0xffd23f, 0, .62, 0, [1.7, 1, .8])],
      () => [part(tube(.06, .08, 2.4), 0x7a4420, 0, 1.2)],
      () => [part(new THREE.ExtrudeGeometry(new THREE.Shape([[0, 0], [1.05, 0], [0, 1.6]].map((p) => new THREE.Vector2(...p))), { depth: .06, bevelEnabled: false }), 0xffffff)],
      () => [part(new THREE.ExtrudeGeometry(new THREE.Shape([[0, 0], [-.8, 0], [0, 1.2]].map((p) => new THREE.Vector2(...p))), { depth: .06, bevelEnabled: false }), 0xff8a4d)],
      () => [part(box(.5, .28, .05), 0xe8413c, .27)],
    ][k](),
    at: (k) => [[0, .2, 0, 0], [0, .6, 0, 0], [.1, 1.15, 0, 0], [-.1, 1.15, 0, 0], [0, 2.85, 0, 0]][k],
    end: (m, k, u, home) => { const a = Math.sin(u * Math.PI * 6) * .16 * wave(u); m.rotation.z = a; m.position.x = home[0] - Math.sin(a) * home[1]; m.position.y = home[1] + wave(u) * .35; },
  }],
  'science-explorers': [{
    thing: 'bubble mixer', piece: 'mixture', pieces: 'mixtures', job: 'Test and record',
    broken: 'The bubble mixer is empty, and the experiment has stopped!', mended: 'The experiment worked. Look at it bubble!',
    base: () => [part(tube(1.1, 1.3, .35, 24), 0x5a6d8a, 0, .15), part(new THREE.TorusGeometry(.86, .09, 8, 32).rotateX(Math.PI / 2), 0xffffff, 0, 3.05), part(tube(.07, .07, 3), 0x5a6d8a, 1.15, 1.6), part(box(.4, .12, .12), 0x5a6d8a, .98, 2.7)],
    fit: (k) => [part(tube(.74, .74, .5, 24), [0x7c6cff, 0x35b8f0, 0x35c27a, 0xffd23f, 0xff6b9d][k])],
    at: (k) => [0, .6 + k * .5, 0, 0], glass: true,
    end: (m, k, u, home) => { m.position.y = home[1] + Math.sin(u * 40 + k) * .05; m.scale.x = m.scale.z = 1 + Math.sin(u * 30 + k * 1.3) * .05; }, fizz: true,
  }, {
    thing: 'windmill', piece: 'blade', pieces: 'blades', job: 'Start the windmill',
    broken: 'The windmill has lost its blades, and the power is out!', mended: 'The wind is making power!',
    base: () => [part(tube(.16, .34, 2.6), 0xffffff, 0, 1.3, -.25), part(tube(.6, .75, .24, 20), 0x5a6d8a, 0, .1, -.25), part(ball(.26), 0xff6b9d, 0, 2.55)],
    fit: (k) => [part(petal(box(.36, 1.15, .07).translate(0, .8, 0), k), [0xffffff, 0x8fdcff, 0xffffff, 0x8fdcff, 0xffd23f][k])],
    at: () => [0, 2.55, .12, 0],
    end: (m, k, u) => { m.rotation.z = -u * u * (3 - 2 * u) * Math.PI * 12; },
  }, {
    thing: 'dinosaur skeleton', piece: 'set of bones', pieces: 'sets of bones', job: 'Sort what you dug up',
    broken: 'The dinosaur skeleton is in pieces, and nobody knows which bone goes where!', mended: 'The dinosaur is whole. Did it just move?',
    base: () => [part(box(3.6, .24, 1.5), 0x5a6d8a, 0, .12), part(tube(.04, .04, 1.4), 0x2b3a50, 0, .9)],
    fit: (k) => [
      () => [-.34, .34].flatMap((z) => [part(ball(.24), BONE, 0, .95, z, [1, 1.3, .7]), part(tube(.12, .1, .7), BONE, .06, .5, z), part(box(.52, .16, .3), BONE, .16, .1, z)]),
      () => [0, 1, 2, 3, 4].map((j) => part(ball(.24 - j * .035), BONE, -j * .3, j * j * .035)),
      () => [part(tube(.13, .13, 1.3).rotateZ(Math.PI / 2), BONE), ...[-.42, -.14, .14, .42].map((x) => part(new THREE.TorusGeometry(.38, .075, 6, 16).rotateY(Math.PI / 2), BONE, x, -.32))],
      () => [part(ball(.2), BONE), part(ball(.19), BONE, .16, .26), part(ball(.18), BONE, .26, .54), ...[-.26, .26].map((z) => part(tube(.07, .05, .45), BONE, .1, -.4, z, [1, 1, 1], .5))],
      () => [part(ball(.44), BONE, 0, .1, 0, [1.1, .9, .85]), part(box(.7, .24, .5), BONE, .45, .06), part(box(.6, .12, .46), BONE, .4, -.24), ...[0, 1, 2].map((j) => part(tube(.05, .005, .12, 6), 0xffffff, .5 + j * .12, -.1, .22)), ...[-.3, .3].map((z) => part(ball(.12), 0x2b1c50, .14, .22, z))],
    ][k](),
    at: (k) => [[-.45, .24, 0, 0], [-.75, 1.65, 0, 0], [0, 1.65, 0, 0], [.72, 1.7, 0, 0], [1.05, 2.45, 0, 0]][k],
    end: (m, k, u, home) => { const s = wave(u); m.position.y = home[1] + Math.abs(Math.sin(u * 18 + (k < 2 ? 0 : .5))) * .22 * s; if (k === 4) m.rotation.z = Math.sin(u * 22) * .25 * s; if (k === 1) m.rotation.y = Math.sin(u * 22) * .4 * s; },
  }],
  'creative-corner': [{
    thing: 'rainbow gate', piece: 'colour', pieces: 'colours', job: 'Paint the rainbow',
    broken: 'The rainbow gate has lost its colours!', mended: 'Every colour is back!',
    base: () => [-1, 1].map((s) => part(ball(.62), 0xffffff, s * 1.45, .3, 0, [1.25, .75, 1])),
    fit: (k) => [part(new THREE.TorusGeometry(2 - k * .24, .13, 8, 36, Math.PI), RAINBOW[k])],
    at: () => [0, .45, 0, 0],
    end: (m, k, u) => { m.scale.setScalar(1 + wave(turn(u, k)) * .3); },
  }, {
    thing: 'giant flower', piece: 'petal', pieces: 'petals', job: 'Mix the paints',
    broken: 'The giant flower has dropped its petals!', mended: 'The giant flower is in full bloom!',
    base: () => [part(tube(.09, .13, 2.1), 0x35a35a, 0, 1.05, -.1), part(ball(.34), 0x35a35a, .4, .75, -.1, [1.5, .35, .7]), part(ball(.34), 0x35a35a, -.4, 1.1, -.1, [1.5, .35, .7]), part(ball(.4), 0xffd23f, 0, 2.2, .05, [1, 1, .6])],
    fit: (k) => [part(petal(new THREE.IcosahedronGeometry(.44, 2).scale(.85, 1.15, .4).translate(0, .78, 0), k), RAINBOW[k])],
    at: () => [0, 2.2, 0, 0],
    end: (m, k, u) => { m.rotation.z = u * u * (3 - 2 * u) * Math.PI * 2; m.scale.setScalar(1 + wave(turn(u, k)) * .25); },
  }, {
    thing: 'pencil pot', piece: 'pencil', pieces: 'pencils', job: 'Match the pencils',
    broken: 'The giant pencils have rolled all over the island!', mended: 'Ready to draw anything!',
    base: () => [part(tube(1, .8, 1.3, 24), 0x4d8cff, 0, .65), part(tube(1.05, 1.05, .16, 24), 0xffffff, 0, 1.3), part(tube(.92, .92, .04, 24), 0x2b1c50, 0, 1.39)],
    fit: (k) => { const a = -(k - 2) * .16; return [part(tube(.17, .17, 1.5, 6).translate(0, .75, 0).rotateZ(a), RAINBOW[k]), part(tube(.05, .17, .32, 6).translate(0, 1.66, 0).rotateZ(a), 0xf6d9b0), part(tube(.005, .05, .1, 6).translate(0, 1.87, 0).rotateZ(a), RAINBOW[k])]; },
    at: (k) => [(k - 2) * .33, 1.1, k % 2 ? .25 : -.2, 0],
    end: (m, k, u, home) => { m.position.y = home[1] + wave(turn(u, k)) * 1.1; m.rotation.y = turn(u, k) * Math.PI * 4; },
  }],
  'puzzle-peaks': [{
    thing: 'puzzle tower', piece: 'block', pieces: 'blocks', job: 'Join the path',
    broken: 'The puzzle tower has come down, block by block!', mended: 'Every block fits!',
    base: () => [part(tube(1.15, 1.35, .3, 6), 0x5c49b0, 0, .12)],
    fit: (k) => { const s = 1.3 - k * .17; return [part(box(s, .6, s), [0xff6b9d, 0xffc21a, 0x35c2a5, 0x4d8cff, 0x9c6bff][k]), part(ball(.16), 0xffffff, 0, 0, s / 2, [1, 1, .4])]; },
    at: (k) => [0, .58 + k * .61, 0, [.5, -.4, .6, -.7, .3][k]],
    end: (m, k, u, home) => { m.rotation.y = home[3] * (1 - turn(u, k)) + turn(u, k) * Math.PI * 2; }, // turned until they line up
  }, {
    thing: 'stone arch', piece: 'arch stone', pieces: 'arch stones', job: 'Open the arch',
    broken: 'The stone arch has fallen, and every stone must go back in its place!', mended: 'The arch stands all by itself!',
    base: () => [-1.35, 1.35].map((x) => part(box(.75, .9, .9), 0x8d8680, x, .45)),
    fit: (k) => { const a = (k - 2) * .63; return [part(box(.8, .68, .85).rotateZ(-a), k === 2 ? 0xffd23f : [0xb9a7ff, 0x9c86f2][k % 2])]; },
    at: (k) => { const a = (k - 2) * .63; return [Math.sin(a) * 1.38, .95 + Math.cos(a) * 1.38, 0, 0]; },
    end: (m, k, u, home) => { const out = 1 + wave(turn(u, k)) * .3; m.position.x = home[0] * out; m.position.y = .95 + (home[1] - .95) * out; },
  }, {
    thing: 'gear machine', piece: 'gear', pieces: 'gears', job: 'Start the gears',
    broken: 'The gears have popped off, and the machine has stopped!', mended: 'Every gear turns the next one!',
    base: () => [part(box(3.5, 2.7, .2), 0x5c49b0, 0, 1.75, -.25), ...[-1.3, 1.3].map((x) => part(box(.22, .7, .7), 0x4a3a90, x, .3, -.2))],
    fit: (k) => { const r = GEARS[k][2]; return [part(tube(r * .82, r * .82, .22, 20).rotateX(Math.PI / 2), RAINBOW[k]), ...[0, 1, 2, 3].map((j) => part(box(r * 2.1, r * .34, .2).rotateZ(j * Math.PI / 4), RAINBOW[k])), part(ball(r * .28), 0xffffff, 0, 0, .1)]; },
    at: (k) => [GEARS[k][0], GEARS[k][1], 0, 0],
    end: (m, k, u) => { m.rotation.z = (k % 2 ? -1 : 1) * u * u * (3 - 2 * u) * Math.PI * 4; },
  }],
};

const missing = new THREE.MeshStandardMaterial({ color: 0xffffff, transparent: true, opacity: .28, depthWrite: false });
const shining = new THREE.MeshBasicMaterial({ vertexColors: true });
const LONG = 3.2; // seconds the finale lasts

export class Site {
  constructor(id, [x, z], scene, count, turn = 0) {
    Object.assign(this, { id, x, z });
    this.group = new THREE.Group();
    this.group.position.set(x, 0, z);
    scene.add(this.group);
    this.build(turn, count);
  }

  /** Stands the broken thing of quest [turn] here, with [count] pieces in place. */
  build(turn, count) {
    if (turn === this.turn) return this.set(count);
    for (const m of this.group.children) m.geometry.dispose();
    this.group.clear();
    Object.assign(this, { glow: 0, glass: 0, flame: 0, fizz: 0, fire: null }, SITES[this.id][turn], { turn, grow: [], show: 0 });
    const mesh = (parts, mat) => {
      const m = new THREE.Mesh(parts.length > 1 ? mergeGeometries(parts) : parts[0], mat);
      m.castShadow = m.receiveShadow = true;
      this.group.add(m);
      return m;
    };
    mesh(this.base(), paint);
    this.parts = [0, 1, 2, 3, 4].map((k) => {
      const m = mesh(this.fit(k), paint);
      m.home = this.at(k);
      return m;
    });
    if (this.glass) {
      const g = new THREE.Mesh(tube(.85, .85, 2.75, 28), new THREE.MeshStandardMaterial({ color: 0xe8fbff, transparent: true, opacity: .3, roughness: .1, depthWrite: false }));
      g.position.y = 1.7;
      this.group.add(g);
    }
    if (this.flame) {
      this.fire = new THREE.Mesh(tube(.3, .02, 1.3, 12), new THREE.MeshBasicMaterial({ color: 0xffa63d }));
      this.fire.visible = false;
      this.group.add(this.fire);
    }
    this.set(count);
  }

  /** Shows [n] pieces in place and the rest as faint outlines. */
  set(n) {
    this.count = n;
    this.parts.forEach((m, k) => {
      const [x, y, z, turned] = m.home, on = k < n;
      m.position.set(x, y, z);
      m.rotation.set(0, turned, 0);
      m.scale.setScalar(1);
      m.material = on ? this.glow ? shining : paint : missing;
      m.castShadow = on;
    });
  }

  /** Puts the next piece on. */
  mend(still) {
    this.set(Math.min(5, this.count + 1));
    if (!still) this.grow = [this.parts[this.count - 1], 0];
  }

  /** Piece [k] jumps while the child works on it. */
  pop(k, still) { if (!still) { if (this.grow.length) this.set(this.count); this.grow = [this.parts[k], 0]; } }

  finale(still) { if (!still) this.show = LONG; }

  animate(dt, burst) {
    if (this.grow.length) {
      const u = this.grow[1] = Math.min(1, this.grow[1] + dt * 2.2), [m] = this.grow;
      m.scale.setScalar(1 + (1 - u) ** 2 * Math.cos(u * 9) * 1.4);
      m.position.y = m.home[1] + (1 - u) ** 2 * 2.5;
      if (u === 1) this.grow = [];
    }
    if (!this.show) return;
    this.show = Math.max(0, this.show - dt);
    const u = 1 - this.show / LONG;
    this.parts.forEach((m, k) => this.end(m, k, u, m.home));
    if (this.fire) {
      this.fire.visible = this.show > 0;
      this.fire.position.set(.1, this.parts[0].position.y - .8, 0);
      this.fire.scale.set(1, .7 + Math.random() * .6, 1);
      if (Math.random() < .6) burst(this.x, this.fire.position.y, this.z, [0xffd23f, 0xffffff, 0xff8a4d], 2, 3);
    }
    if (this.fizz && Math.random() < .5) burst(this.x, 3.2, this.z, [0xffffff, 0xff6b9d, 0x8fdcff, 0xffd23f], 3, 7);
    if (!this.show) this.set(5);
  }
}
