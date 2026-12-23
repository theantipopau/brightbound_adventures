// One thing to play with on every island. No questions, no coins, no losing:
// just something that answers when it is touched. Toys never block the way.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { ball, paint, part, tube } from './things.js';

const box = (x, y, z) => new THREE.BoxGeometry(x, y, z);
const NOTES = [262, 294, 330, 392, 440, 523, 587, 659]; // these sound good in any order
const RAINBOW = [0xff5d5d, 0xffa63d, 0xffd23f, 0x35c27a, 0x35b8f0, 0x4d8cff, 0x9c6bff, 0xff6b9d];
const solid = (parts) => { const m = new THREE.Mesh(mergeGeometries(parts), paint); m.castShadow = m.receiveShadow = true; return m; };
const shine = (hex) => new THREE.MeshStandardMaterial({ color: hex, emissive: hex, emissiveIntensity: .12, roughness: .4 });
/**
 * The world hands each toy [on]: pos, vel, ground, still, burst, tone, sfx, cry, fly.
 * [text] is the button, if it needs one. build(g) puts the toy together,
 * go(g, on) starts it and step(g, dt, t, on) runs every frame while the hero
 * is on the island.
 */
export const TOYS = {
  'word-woods': {
    text: 'Knock on the log',
    build(g) {
      g.add(solid([part(new THREE.CylinderGeometry(.62, .7, 2.3, 14, 1, true).rotateZ(Math.PI / 2), 0xb9a58e, 0, .62), part(new THREE.TorusGeometry(.62, .1, 8, 20).rotateY(Math.PI / 2), 0xe9dfd0, 1.15, .62), part(tube(.56, .56, .1, 14).rotateZ(Math.PI / 2), 0x3b2a20, 1.08, .62), part(tube(.7, .7, .1, 14).rotateZ(Math.PI / 2), 0xd9b98a, -1.15, .62), part(ball(.3), 0x6fa35c, -.4, 1.22, .1, [1.5, .5, 1])]));
      const f = 0x8d8791, k = 0x2a1f3d;
      g.friend = solid([part(ball(.36), f, 0, 0), part(ball(.18), 0xf2e6da, .24, -.08, 0, [.9, .8, .9]), part(ball(.08), 0xf08a9a, .4, -.04), ...[-1, 1].flatMap((s) => [part(ball(.15), 0xe9b5b5, -.02, .32, s * .22, [.5, 1.2, 1]), part(ball(.08), k, .26, .1, s * .15), part(ball(.03), 0xffffff, .32, .13, s * .14)])]);
      g.add(g.friend);
      g.out = 0;
      this.step(g, 0);
    },
    go(g, on) { on.sfx('click'); g.wait = .45; },
    step(g, dt, t, on) {
      if (g.wait > 0 && (g.wait -= dt) <= 0) { g.out = 2.4; on.cry('creature'); on.burst(g.position.x + 1.3, .8, g.position.z, [0x9cc284, 0x6fa35c], 10, 4); }
      g.out = Math.max(0, g.out - dt);
      const k = Math.min(1, g.out * 4, (2.4 - g.out) * 6);
      g.friend.position.set(.75 + k * .75, .62 + Math.max(0, k) * .06, 0);
      g.friend.rotation.x = k > .9 && t ? Math.sin(t * 5) * .2 : 0;
      g.friend.visible = g.out > 0;
    },
  },
  'number-nebula': {
    text: 'Try moon gravity',
    build(g) {
      g.add(solid([part(tube(1.35, 1.5, .16, 28), 0x4a4177, 0, .06), part(tube(1.1, 1.1, .18, 28), 0xd9d6e8, 0, .07), ...[[.4, .3, .22], [-.45, .1, .3], [.1, -.55, .18]].map(([x, z, r]) => part(tube(r, r, .19, 14), 0xb7b2cf, x, .075, z))]));
      g.rings = [0, 1, 2].map(() => { const m = new THREE.Mesh(new THREE.TorusGeometry(1.2, .04, 6, 36).rotateX(Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0xa8e8ff, transparent: true })); g.add(m); return m; });
      this.step(g, 0, 0);
    },
    go(g, on) { on.fly(15, 4.5); on.tone(523); on.burst(g.position.x, .4, g.position.z, [0xa8e8ff, 0xffffff, 0xd9c8ff], 30, 6); },
    step(g, dt, t) { g.rings.forEach((m, k) => { const u = (t * .35 + k / 3) % 1; m.position.y = .2 + u * 2; m.scale.setScalar(1 - u * .35); m.material.opacity = (1 - u) * .7; }); },
  },
  'math-facts': {
    // Walk along the keys to play them.
    build(g) {
      g.add(solid([-.62, .62].map((z) => part(box(4.1, .1, .12), 0x8a5a2b, 0, .05, z * .8))));
      g.keys = NOTES.map((_, k) => { const m = new THREE.Mesh(box(.44, .14, 1.9 - k * .13), shine(RAINBOW[k])); m.position.set(-1.75 + k * .5, .15, 0); m.castShadow = true; g.add(m); m.lit = 0; return m; });
    },
    step(g, dt, t, on) {
      const x = on.pos.x - g.position.x, z = on.pos.z - g.position.z, at = on.ground && Math.abs(z) < 1 ? Math.round((x + 1.75) / .5) : -1;
      if (at !== g.at && g.keys[at]) { g.keys[at].lit = 1; on.tone(NOTES[at]); on.burst(g.position.x - 1.75 + at * .5, .4, g.position.z, [RAINBOW[at], 0xffffff], 5, 4); }
      g.at = at;
      for (const m of g.keys) { m.lit = Math.max(0, m.lit - dt * 2); m.position.y = .15 - m.lit * .06; m.material.emissiveIntensity = .12 + m.lit * .9; }
    },
  },
  'story-springs': {
    text: 'Ride the geyser',
    build(g) {
      g.add(solid([...Array.from({ length: 9 }, (_, k) => part(ball(.3), [0x9a8a80, 0xb5a698, 0x857468][k % 3], Math.cos(k * .7) * .95, .12, Math.sin(k * .7) * .95, [1.2, .8, 1])), part(tube(.85, .85, .1, 20), 0x5cc8f0, 0, .08)]));
      g.jet = new THREE.Mesh(tube(.5, .3, 1, 14).translate(0, .5, 0), new THREE.MeshStandardMaterial({ color: 0xbfeeff, transparent: true, opacity: .75, roughness: .1 }));
      g.add(g.jet);
      g.up = 0;
      this.step(g, 0, 0);
    },
    go(g, on) { g.up = 1.3; on.sfx('whoosh'); on.fly(27); on.burst(g.position.x, .5, g.position.z, [0xffffff, 0x9fe0ff], 40, 9); },
    step(g, dt, t, on) {
      if (g.up && Math.random() < .5) on.burst(g.position.x, g.jet.scale.y, g.position.z, [0xffffff, 0x9fe0ff], 3, 7);
      g.up = Math.max(0, g.up - dt);
      g.jet.scale.y = .25 + Math.sin(t * 3) * .1 + Math.sin(Math.min(1, g.up / 1.3) * Math.PI) * 7;
    },
  },
  'science-explorers': {
    text: 'Start the bubble machine',
    build(g) {
      g.add(solid([part(box(1.2, .8, .8), 0x5a6d8a, 0, .5), part(tube(.12, .2, .5), 0xffd23f, 0, 1.1), part(tube(.34, .14, .3, 16), 0xffd23f, 0, 1.45), ...[-.3, 0, .3].map((x, k) => part(ball(.09), RAINBOW[k * 2], x, .62, .42)), ...[-.4, .4].flatMap((x) => [-.25, .25].map((z) => part(tube(.1, .1, .16), 0x2a1f3d, x, .08, z)))]));
      const geo = new THREE.SphereGeometry(1, 16, 12);
      g.list = Array.from({ length: 24 }, (_, k) => { const m = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color: [0x9fe0ff, 0xffc6e4, 0xd9c8ff][k % 3], transparent: true, opacity: .45, roughness: .05, depthWrite: false })); m.visible = false; g.add(m); return m; });
      g.on = 0; g.next = 0;
    },
    go(g, on) { g.on = 4; on.sfx('popup'); },
    step(g, dt, t, on) {
      g.on = Math.max(0, g.on - dt);
      if (g.on && (g.next -= dt) < 0) {
        g.next = .17;
        const m = g.list.find((v) => !v.visible);
        if (m) { m.visible = true; m.position.set(0, 1.7, 0); m.size = .18 + Math.random() * .3; m.life = 5 + Math.random() * 2; m.way = Math.random() * 6.28; m.scale.setScalar(.01); }
      }
      for (const m of g.list) {
        if (!m.visible) continue;
        m.life -= dt;
        m.scale.setScalar(Math.min(m.size, m.scale.x + dt * .7));
        const p = m.position;
        p.x += (Math.cos(m.way) * .8 + Math.sin(t * 2 + m.way) * .4) * dt; p.z += (Math.sin(m.way) * .8 + Math.cos(t * 1.7 + m.way) * .4) * dt; p.y += (m.life > 3 ? .15 : .7) * dt;
        const touched = Math.hypot(p.x + g.position.x - on.pos.x, p.y - on.pos.y - 1.1, p.z + g.position.z - on.pos.z) < m.size + .65;
        if (touched || m.life < 0) { m.visible = false; on.burst(p.x + g.position.x, p.y, p.z + g.position.z, [0xffffff, 0x9fe0ff], 7, 3); if (touched) on.tone(NOTES[Math.floor(Math.random() * 8)] * 2); }
      }
    },
  },
  'creative-corner': {
    // Step in the paint, then leave a trail of prints.
    build(g) {
      const blot = (r, seed) => { const s = new THREE.Shape(); for (let k = 0; k <= 26; k++) { const a = k / 26 * Math.PI * 2, d = r * (1 + .14 * Math.sin(a * 3 + seed) + .1 * Math.sin(a * 5 + seed * 2)); s[k ? 'lineTo' : 'moveTo'](Math.cos(a) * d, Math.sin(a) * d); } return new THREE.ShapeGeometry(s).rotateX(-Math.PI / 2); };
      g.pots = [[0, -.95, 0xff5d5d], [-.95, .6, 0x35b8f0], [.95, .6, 0xffd23f]].map(([x, z, c], k) => { const m = new THREE.Mesh(blot(.78, k * 2), new THREE.MeshStandardMaterial({ color: c, roughness: .12 })); m.position.set(x, .16 + k * .005, z); m.receiveShadow = true; g.add(m); return { x, z, c }; });
      const print = mergeGeometries([new THREE.CircleGeometry(.13, 10).scale(.8, 1.2, 1), ...[-.1, 0, .1].map((x) => new THREE.CircleGeometry(.05, 7).translate(x, .2 - Math.abs(x) * .3, 0))]).rotateX(-Math.PI / 2);
      g.prints = new THREE.InstancedMesh(print, new THREE.MeshStandardMaterial({ roughness: .3 }), 70);
      g.prints.instanceMatrix.array.fill(0); // none yet
      for (let k = 0; k < 70; k++) g.prints.setColorAt(k, new THREE.Color(0xffffff));
      g.prints.frustumCulled = false;
      g.add(g.prints);
      Object.assign(g, { wet: 0, n: 0, last: new THREE.Vector3(1e3, 0, 0) });
    },
    step(g, dt, t, on) {
      const x = on.pos.x - g.position.x, z = on.pos.z - g.position.z, pot = on.ground && g.pots.find((p) => Math.hypot(x - p.x, z - p.z) < .7);
      if (pot) { if (g.colour !== pot.c || g.wet < 20) { on.cry('step'); on.burst(on.pos.x, .2, on.pos.z, [pot.c], 10, 4); } g.colour = pot.c; g.wet = 24; }
      if (!g.wet || !on.ground || pot || g.last.distanceTo(on.pos) < .7) return;
      const turn = Math.atan2(on.vel.x, on.vel.z), side = g.n % 2 ? .17 : -.17;
      g.last.copy(on.pos);
      g.prints.setMatrixAt(g.n % 70, new THREE.Matrix4().makeRotationY(turn + Math.PI).setPosition(x + Math.cos(turn) * side, .17, z - Math.sin(turn) * side));
      g.prints.setColorAt(g.n % 70, new THREE.Color(g.colour));
      g.prints.instanceMatrix.needsUpdate = g.prints.instanceColor.needsUpdate = true;
      g.n++; g.wet--;
    },
  },
  'puzzle-peaks': {
    text: 'Ring the crystals',
    build(g) {
      g.add(solid([part(tube(1.5, 1.65, .16, 6), 0x5c49b0, 0, .06)]));
      g.bells = [0, 1, 2, 3, 4].map((k) => { const h = 1 + (4 - k) * .28, m = new THREE.Mesh(mergeGeometries([tube(.17, .22, h, 6), new THREE.ConeGeometry(.17, .34, 6).translate(0, h / 2 + .17, 0)]).translate(0, h / 2, 0), shine([0x8ff0ff, 0xff9ecb, 0xffe27a, 0x9fe88f, 0xc79bff][k])); m.position.set(-1 + k * .5, .1, Math.abs(k - 2) * -.18 + .2); m.castShadow = true; m.lit = 0; g.add(m); return m; });
      g.song = [];
    },
    go(g) { const a = Math.floor(Math.random() * 5); g.song = Array.from({ length: 8 }, (_, k) => [k * .24, (a + [0, 2, 4, 2, 3, 1, 2, 0][k]) % 5]); },
    step(g, dt, t, on) {
      g.song = g.song.filter((s) => { if ((s[0] -= dt) > 0) return true; const m = g.bells[s[1]]; m.lit = 1; on.tone(NOTES[s[1]] * 2); on.burst(g.position.x + m.position.x, 1.8, g.position.z, [0xffffff, m.material.color.getHex()], 5, 3); return false; });
      for (const m of g.bells) { m.lit = Math.max(0, m.lit - dt * 1.6); m.material.emissiveIntensity = .12 + m.lit; m.rotation.z = on.still ? 0 : Math.sin(m.lit * 22) * m.lit * .1; }
    },
  },
  'adventure-arena': {
    text: 'Set off the fireworks',
    build(g) {
      g.add(solid([part(box(1.9, .3, .8), 0x8a5a2b, 0, .15), ...[-.6, 0, .6].map((x, k) => part(tube(.17, .2, .8, 12), RAINBOW[k * 3], x, .65))]));
      g.shots = [];
      g.stick = [0, 1, 2].map((k) => { const m = solid([part(tube(.02, .13, .3, 8), RAINBOW[k * 3], 0, .3), part(tube(.09, .09, .4, 8), 0xffffff)]); m.visible = false; g.add(m); return m; });
    },
    go(g, on) { if (g.shots.length) return; g.shots = [0, 1, 2, 3, 4, 5].map((k) => ({ t: -k * .5, k: k % 3, c: [RAINBOW[k], RAINBOW[(k + 3) % 8], 0xffffff], high: 6 + (k * 5 % 4) * .8 })); on.sfx('click'); },
    step(g, dt, t, on) {
      for (const m of g.stick) m.visible = false;
      g.shots = g.shots.filter((s) => {
        const was = s.t, m = g.stick[s.k], x = -.6 + s.k * .6;
        s.t += dt * 1.5;
        if (was < 0 && s.t >= 0) on.sfx('whoosh');
        if (s.t >= 1) { on.burst(g.position.x + x, s.high, g.position.z, s.c, on.still ? 12 : 34, 13); on.tone(NOTES[(s.k * 2) % 8]); return false; }
        if (s.t > 0) { m.visible = true; m.position.set(x, .9 + s.t * (s.high - .9), 0); }
        return true;
      });
    },
  },
};

/** The toy for island [id], ready to stand in the scene. */
export function toy(id) {
  const g = new THREE.Group(), kind = TOYS[id];
  kind.build(g);
  return Object.assign(g, { text: kind.text, go: (on) => kind.go(g, on), step: (dt, t, on) => kind.step(g, dt, t, on) });
}
