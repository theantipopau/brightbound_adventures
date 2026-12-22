// The broken thing on each island. Every letter a quest brings home puts one
// piece back, so a child can see what their answers did.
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
const wave = (u) => Math.sin(u * Math.PI);
/** Each piece takes its turn in the finale. 0 to 1 for piece [k]. */
const turn = (u, k) => THREE.MathUtils.clamp(u * 2.2 - k * .28, 0, 1);

/**
 * thing, piece and pieces are the words a child reads. [fit] makes the shape
 * of piece k, [at] is where it goes, [end] moves it during the finale.
 */
export const SITES = {
  'word-woods': {
    thing: 'signpost', piece: 'plank', pieces: 'planks',
    broken: 'The signpost has fallen apart, and nobody can find their way!', mended: 'The signpost points the way again!',
    base: () => [part(tube(.15, .19, 3.5), 0x7a4420, 0, 1.75), part(ball(.24), 0xffd23f, 0, 3.55), part(tube(.7, 1, .3), 0x8d8680, 0, .12)],
    fit: (k) => [part(plank(), [0xf2b45c, 0xe58f4a, 0xf6cf7d, 0xd97f45, 0xf2b45c][k])],
    at: (k) => [0, .85 + k * .54, 0, [.25, 2.7, -.35, 3.4, .1][k]],
    end: (m, k, u, home) => { m.rotation.y = home[3] + turn(u, k) * Math.PI * 4 * (k % 2 ? 1 : -1); },
  },
  'number-nebula': {
    thing: 'little rocket', piece: 'rocket part', pieces: 'rocket parts',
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
  },
  'math-facts': {
    thing: 'counting lights', piece: 'light', pieces: 'lights',
    broken: 'The counting lights have gone out, one, two, three, four, five!', mended: 'One, two, three, four, five. All shining!',
    base: () => [part(box(3.5, .3, .9), 0x8a5a2b, 0, .15), ...[0, 1, 2, 3, 4].map((k) => part(tube(.09, .11, .5 + k * .42), 0xfff0d0, -1.4 + k * .7, .5 + k * .21))],
    fit: (k) => [part(ball(.31), RAINBOW[k])],
    at: (k) => [-1.4 + k * .7, .98 + k * .42, 0, 0], glow: true,
    end: (m, k, u, home) => { const s = Math.max(0, Math.sin((u * 5 - k * .2) * Math.PI)); m.position.y = home[1] + s * .55; m.scale.setScalar(1 + s * .45); },
  },
  'story-springs': {
    thing: 'story stones', piece: 'story stone', pieces: 'story stones',
    broken: 'The story stones have tumbled away, and the story has holes in it!', mended: 'The story is whole again!',
    base: () => [part(tube(1.7, 1.85, .22, 28), 0xb9b0a4, 0, .08), part(tube(.5, .6, .3, 16), 0xff8a4d, 0, .2)],
    fit: (k) => [part(box(.72, 1.15, .3), 0xd8d2c8, 0, .55), part(tube(.36, .36, .3, 18).rotateX(Math.PI / 2), 0xd8d2c8, 0, 1.12),
      [part(ball(.2), 0xffc21a, 0, .85, .16)], [part(tube(.01, .24, .5), 0x35a35a, 0, .85, .18)], [part(tube(.24, .12, .2), 0xe8413c, 0, .72, .2), part(box(.05, .4, .05), 0x7a4420, 0, .95, .2)],
      [part(new THREE.OctahedronGeometry(.23), 0x7c6cff, 0, .85, .16)], [part(ball(.15), 0xff5c93, -.1, .92, .16), part(ball(.15), 0xff5c93, .1, .92, .16), part(ball(.14), 0xff5c93, 0, .78, .17)]]
      .flatMap((p, i) => (i < 2 ? [p] : i - 2 === k ? p : [])),
    at: (k) => { const a = (k - 2) * .62; return [Math.sin(a) * 1.4, .15, -Math.cos(a) * 1.15 + .25, -a * .8]; },
    end: (m, k, u, home) => { const s = wave(turn(u, k)); m.position.y = home[1] + s * 1.3; m.rotation.y = home[3] + turn(u, k) * Math.PI * 2; },
  },
  'science-explorers': {
    thing: 'bubble mixer', piece: 'mixture', pieces: 'mixtures',
    broken: 'The bubble mixer is empty, and the experiment has stopped!', mended: 'The experiment worked. Look at it bubble!',
    base: () => [part(tube(1.1, 1.3, .35, 24), 0x5a6d8a, 0, .15), part(new THREE.TorusGeometry(.86, .09, 8, 32).rotateX(Math.PI / 2), 0xffffff, 0, 3.05), part(tube(.07, .07, 3), 0x5a6d8a, 1.15, 1.6), part(box(.4, .12, .12), 0x5a6d8a, .98, 2.7)],
    fit: (k) => [part(tube(.74, .74, .5, 24), [0x7c6cff, 0x35b8f0, 0x35c27a, 0xffd23f, 0xff6b9d][k])],
    at: (k) => [0, .6 + k * .5, 0, 0], glass: true,
    end: (m, k, u, home) => { m.position.y = home[1] + Math.sin(u * 40 + k) * .05; m.scale.x = m.scale.z = 1 + Math.sin(u * 30 + k * 1.3) * .05; }, fizz: true,
  },
  'creative-corner': {
    thing: 'rainbow gate', piece: 'colour', pieces: 'colours',
    broken: 'The rainbow gate has lost its colours!', mended: 'Every colour is back!',
    base: () => [-1, 1].map((s) => part(ball(.62), 0xffffff, s * 1.45, .3, 0, [1.25, .75, 1])),
    fit: (k) => [part(new THREE.TorusGeometry(2 - k * .24, .13, 8, 36, Math.PI), RAINBOW[k])],
    at: () => [0, .45, 0, 0],
    end: (m, k, u) => { m.scale.setScalar(1 + wave(turn(u, k)) * .3); },
  },
  'puzzle-peaks': {
    thing: 'puzzle tower', piece: 'block', pieces: 'blocks',
    broken: 'The puzzle tower has come down, block by block!', mended: 'Every block fits!',
    base: () => [part(tube(1.15, 1.35, .3, 6), 0x5c49b0, 0, .12)],
    fit: (k) => { const s = 1.3 - k * .17; return [part(box(s, .6, s), [0xff6b9d, 0xffc21a, 0x35c2a5, 0x4d8cff, 0x9c6bff][k]), part(ball(.16), 0xffffff, 0, 0, s / 2, [1, 1, .4])]; },
    at: (k) => [0, .58 + k * .61, 0, [.5, -.4, .6, -.7, .3][k]],
    end: (m, k, u, home) => { m.rotation.y = home[3] * (1 - turn(u, k)) + turn(u, k) * Math.PI * 2; }, // turned until they line up
  },
};

const missing = new THREE.MeshStandardMaterial({ color: 0xffffff, transparent: true, opacity: .28, depthWrite: false });
const shining = new THREE.MeshBasicMaterial({ vertexColors: true });
const LONG = 3.2; // seconds the finale lasts

export class Site {
  constructor(id, [x, z], scene, count) {
    Object.assign(this, SITES[id], { id, x, z, grow: [], show: 0 });
    this.group = new THREE.Group();
    this.group.position.set(x, 0, z);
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
    scene.add(this.group);
    this.set(count);
  }

  /** Shows [n] pieces in place and the rest as faint outlines. */
  set(n) {
    this.count = n;
    this.parts.forEach((m, k) => {
      const [x, y, z, turned] = m.home, on = k < n;
      m.position.set(x, y, z);
      m.rotation.y = turned;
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
