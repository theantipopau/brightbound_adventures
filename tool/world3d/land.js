// A place on land with its own ground, sky and animals. Like the reef, it is
// built when a child arrives and thrown away when they leave. Each place adds
// its own looks on top: see outback3d.js.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { Speech } from './speech.js';
import { ball, balloon, part, tube } from './things.js';

export const DARK = 0x1d1436, UP = new THREE.Vector3(0, 1, 0);
const V = new THREE.Vector3(), Q = new THREE.Quaternion(), M = new THREE.Matrix4(), C = new THREE.Color();
export const cone = (r, h, n = 7) => new THREE.ConeGeometry(r, h, n);
/** The same scattered numbers every time, so the place a child knows stays put. */
export const dice = (seed) => () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
export const eyes = (x, y, z, r = .09) => [-1, 1].flatMap((s) => [part(ball(r * 1.5), 0xffffff, s * x, y, z), part(ball(r), DARK, s * (x + r * .5), y, z + r * .8)]);
/** Balls in a row, each a little smaller: a tail or a neck. */
export const line = (r, list, c) => list.map(([x, y, z], k) => part(ball(r - k * r * .12), c, x, y, z));
export const smooth = (a, b, v) => { const t = Math.min(1, Math.max(0, (v - a) / (b - a))); return t * t * (3 - 2 * t); };
export const matte = (extra) => new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .85, ...extra });

/** [list] of [x, y, z, size, turn, colour] as one mesh. */
export function many(geo, material, list) {
  const m = new THREE.InstancedMesh(geo, material, list.length);
  list.forEach(([x, y, z, size, turn, colour], k) => {
    m.setMatrixAt(k, M.compose(V.set(x, y, z), Q.setFromAxisAngle(UP, turn), new THREE.Vector3().setScalar(size)));
    if (colour) m.setColorAt(k, C.set(colour));
  });
  return m;
}

/** Everything merged into one mesh that casts a shadow. */
export const solid = (parts, material) => Object.assign(new THREE.Mesh(mergeGeometries(parts), material), { castShadow: true, receiveShadow: true });

/** Bends a round rock out of shape. */
export function lumpy(g, seed, much = .1) {
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) { V.fromBufferAttribute(p, i); V.multiplyScalar(1 + much * (Math.sin(V.x * 2.1 + seed) * Math.sin(V.y * 2.6 + seed) + .6 * Math.sin(V.z * 3.3 + seed * 2))); p.setXYZ(i, V.x, V.y, V.z); }
  g.computeVertexNormals();
  return g;
}

/**
 * An animal: [body] is a list of parts, [legs] is [parts, [[x, z, which step]...], height of the hip],
 * [wing] is [parts, [x, y, z], beat].
 */
export function creature(material, { body, legs, wing, size = 1 }) {
  const g = new THREE.Group(), limbs = [], wings = [];
  g.add(solid(body, material));
  if (legs) {
    const [parts, spots, hip] = legs, geo = mergeGeometries(parts);
    for (const [x, z, lag] of spots) { const m = new THREE.Mesh(geo, material); m.position.set(x, hip, z); m.lag = lag; m.castShadow = true; g.add(m); limbs.push(m); }
  }
  if (wing) {
    const [parts, [x, y, z], beat] = wing, geo = mergeGeometries(parts);
    for (const s of [1, -1]) { const m = new THREE.Mesh(geo, material); m.scale.x = s; m.position.set(x * s, y, z); m.beat = beat * s; m.castShadow = true; g.add(m); wings.push(m); }
  }
  g.scale.setScalar(size);
  return { g, limbs, wings };
}

/** The sky all round. Colours are uniforms, so evening can fall. [extra] is GLSL that may change c. */
export function heavens(uniforms, extra = '') {
  const m = new THREE.Mesh(new THREE.SphereGeometry(170, 48, 32), new THREE.ShaderMaterial({
    uniforms, side: THREE.BackSide, depthWrite: false, fog: false,
    vertexShader: 'varying vec3 d; void main(){ d = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
    fragmentShader: `varying vec3 d; uniform vec3 top, low, far; uniform float night, t;
      float h21(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5); }
      float noise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(h21(i), h21(i + vec2(1, 0)), f.x), mix(h21(i + vec2(0, 1)), h21(i + vec2(1, 1)), f.x), f.y); }
      void main(){ vec3 n = normalize(d); float h = n.y, a = atan(n.x, -n.z); vec3 c = mix(low, top, pow(smoothstep(0., .42, h), .7));
        ${extra}
        gl_FragColor = vec4(c, 1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }` }));
  m.frustumCulled = false; m.renderOrder = -1;
  m.onBeforeRender = (_, __, camera) => { m.position.copy(camera.position); m.updateMatrixWorld(); };
  return m;
}

/** The shared parts of a place. A place adds ground, a sky, finds, animals and the shy one. */
export class Land {
  constructor({ data, hero, bits, extras, host, light, still, shade }) {
    Object.assign(this, { data, hero, bits, host, still, home: hero.root.parent, scene: new THREE.Scene(), herd: [], finds: [], sight: 0 });
    const { scene } = this, { HOST, RING, bed } = data;
    scene.environment = light; scene.environmentIntensity = .35;
    const sun = this.sun = new THREE.DirectionalLight(0xffffff, 2.8);
    sun.castShadow = true; sun.shadow.mapSize.set(shade, shade); sun.shadow.normalBias = .05;
    Object.assign(sun.shadow.camera, { left: -24, right: 24, top: 24, bottom: -24, near: 1, far: 90 });
    this.air = new THREE.HemisphereLight(0xffffff, 0xffffff, 1.4);
    host.root.position.set(HOST[0], bed(...HOST), HOST[1]); host.root.rotation.y = -.5;
    this.ring = new THREE.Mesh(balloon(), matte({ roughness: .6 }));
    this.ring.position.set(RING[0], bed(...RING) - .05, RING[1]); this.ring.castShadow = true;
    scene.add(hero.root, bits, ...extras, host.root, sun, sun.target, this.air, this.ring);
  }

  /** The ground, coloured by [paint](x, z, height, slope, colour). */
  ground(material, paint, wide = 260, cells = 128) {
    const g = new THREE.PlaneGeometry(wide, wide, cells, cells).rotateX(-Math.PI / 2).translate(0, 0, -20), p = g.attributes.position, col = new Float32Array(p.count * 3), { bed } = this.data;
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i), z = p.getZ(i), y = bed(x, z);
      p.setY(i, y);
      paint(x, z, y, Math.hypot(bed(x + .5, z) - y, bed(x, z + .5) - y) * 2, C);
      C.toArray(col, i * 3);
    }
    g.setAttribute('color', new THREE.BufferAttribute(col, 3));
    g.computeVertexNormals();
    const m = new THREE.Mesh(g, material);
    m.receiveShadow = true;
    this.scene.add(m);
    return m;
  }

  /** Puts out the five things of part [k]. [make](k, n) returns a group. */
  hunt(k) {
    this.tidy();
    this.part = k;
    const { AREAS, SAY, bed } = this.data, glow = new THREE.MeshBasicMaterial({ color: 0xfff3b0, transparent: true, opacity: .3, blending: THREE.AdditiveBlending, depthWrite: false, fog: false, side: THREE.DoubleSide });
    glow.onBeforeCompile = (s) => { // fades out at the top
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying float vH;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvH = uv.y;');
      s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vH;').replace('#include <opaque_fragment>', 'diffuseColor.a *= 1. - vH;\n#include <opaque_fragment>');
    };
    this.finds = AREAS[k].finds.map(([x, z], n) => {
      const m = this.make(k, n), title = this.asks[k], c = { id: `${SAY.scene.toLowerCase()}-${k}-${n}`, m, done: false, bump: 0, age: 0, title, won: this.wins(k, n), win: () => { c.done = true; m.beam.visible = false; this.won(k, n); } };
      m.beam = new THREE.Mesh(new THREE.CylinderGeometry(.6, .9, 10, 16, 1, true).translate(0, 5.5, 0), glow);
      m.position.set(x, bed(x, z), z);
      m.add(m.beam);
      this.scene.add(m);
      return c;
    });
  }
  tidy() {
    for (const c of this.finds) { this.scene.remove(c.m); c.m.traverse((o) => { o.geometry?.dispose(); if (o.material !== this.skin) o.material?.dispose(); }); }
    this.finds = [];
  }
  get found() { return this.finds.filter((c) => c.done).length; }
  /** The shy one can be found once all three parts are done. */
  trail(parts) { this.shy.root.visible = parts >= 3; }
  keepIn(pos) { return this.data.keepIn(pos); }

  addHerd(looks) {
    for (const id of Object.keys(this.data.ANIMALS)) {
      const v = { id, ...creature(this.skin, looks[id]) };
      this.scene.add(v.g);
      this.herd.push(v);
    }
  }
  /** Animals, the guide and the shy one, every frame. */
  live(dt, t, pos) {
    const calm = this.still ? 0 : t, { ANIMALS, where } = this.data;
    for (const v of this.herd) {
      const [x, y, z, turn] = where(v.id, calm), a = ANIMALS[v.id], near = Math.hypot(x - pos.x, z - pos.z);
      v.g.position.set(x, y, z); v.g.rotation.y = turn;
      if (!a.round) v.g.rotation.x = Math.sin(calm * .8) * .02 * (near < 6);
      for (const l of v.limbs) l.rotation.x = a.hop ? Math.sin(calm * 4) ** 2 * .9 : Math.sin(calm * a.pace * 3.4 + l.lag * Math.PI) * .5 * Math.min(1, a.pace * 1.5);
      for (const w of v.wings) w.rotation.z = Math.sin(calm * (a.pace > 3.5 ? 1.6 : 9)) * w.beat;
    }
    this.host.animate(dt, 0, false);
    this.shy.animate(dt);
    this.sun.target.position.copy(pos);
    this.sun.position.copy(pos).addScaledVector(this.from, 40);
  }

  close(extras) {
    this.home.add(this.hero.root, this.bits, ...extras);
    this.scene.remove(this.host.root);
    this.scene.traverse((o) => { o.geometry?.dispose(); o.material?.dispose(); if (o.isInstancedMesh || o.isLight) o.dispose(); });
    this.host.root.traverse((o) => { if (o.isSkinnedMesh) { o.geometry.dispose(); o.skeleton.dispose(); } });
  }
}

/** Somebody shy who can talk. A place builds the body and moves it in [move](dt, t, talk). */
export class Shy {
  constructor(calm, still, voice) { Object.assign(this, { root: new THREE.Group(), cheer: 0, voice, speech: null, age: 0, calm, still, ease: calm ? 1 : 0 }); }
  say(text, each) { this.speech = new Speech(text, each); return this.speech; }
  animate(dt) {
    this.age += dt; this.cheer = Math.max(0, this.cheer - dt);
    this.ease += ((this.calm ? 1 : 0) - this.ease) * (1 - Math.exp(-dt * 1.5));
    const talk = this.speech ? this.speech.step(dt).open ?? .5 : 0;
    if (this.speech?.done) this.speech = null;
    this.move(dt, this.still ? 0 : this.age, talk);
  }
}
export { ball, part, tube };
