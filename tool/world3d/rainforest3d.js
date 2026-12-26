// The rainforest after a cyclone: strangler figs, a pool under a waterfall and
// logs that glow at night. Where things are is in rainforest.js. The plants and
// animals are made by tool/blender/rainforest.py.
import * as THREE from 'three';
import { DARK, Land, Shy, ball, cone, dice, heavens, lumpy, many, matte, part, smooth, solid, tube } from './land.js';
import { AREAS, FALLS, FERNS, FIGS, FRUIT, HIDE, LEFT, LIFT, PALMS, POOL, SOLIDS, TRAIL, WATER, WAY, bed, inWater, ride } from './rainforest.js';

const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), V = new THREE.Vector3(), S = new THREE.Vector3(), E = new THREE.Euler(), C = new THREE.Color();
const hex = (c) => new THREE.Color(c), box = (x, y, z) => new THREE.BoxGeometry(x, y, z);
/** After the storm, warm rain, a night that glows, and green sunshine once Twine is a friend: sky top, sky low, far hills, sun, its strength, light from above and from the ground, their strength, how much rain falls, where the fog ends, how strong the sunbeams are. */
const MOODS = [
  [0x7fa3a8, 0xcfe0d2, 0x6f9484, 0xf4f0da, 1.7, 0xdaf0e2, 0x7f8a58, 1.35, 0, 92, .1],
  [0x86b4b0, 0xe2ecc8, 0x7fa585, 0xffe9b8, 1.9, 0xe2f4dc, 0x87905c, 1.3, 1, 74, .16],
  [0x071a33, 0x164a55, 0x0e3340, 0xa9d4ff, 1.25, 0x86b8e0, 0x3a6a5c, 1.25, 0, 84, 0],
  [0x3f9fe0, 0xd9f2c4, 0x6fae78, 0xfff0c0, 2.7, 0xe2f8d8, 0x86a052, 1.25, 0, 112, .26],
].map((m) => m.map((v) => (v > 999 ? hex(v) : v)));

/** Shapes from the model, with plain numbers in them so that they can be joined to others. */
function shapes(scene) {
  const out = {};
  scene.updateMatrixWorld(true);
  scene.traverse((o) => {
    if (!o.isMesh) return;
    const from = o.geometry.index ? o.geometry.toNonIndexed() : o.geometry, g = new THREE.BufferGeometry(), n = from.attributes.position.count;
    for (const [name, a] of [['position', from.attributes.position], ['normal', from.attributes.normal], ['color', from.attributes.color]]) {
      const list = new Float32Array(n * 3);
      for (let i = 0; i < n; i++) { list[i * 3] = a.getX(i); list[i * 3 + 1] = a.getY(i); list[i * 3 + 2] = a.getZ(i); }
      g.setAttribute(name, new THREE.BufferAttribute(list, 3));
    }
    let named = o;
    while (!named.name || /^Object_|^mesh/i.test(named.name)) named = named.parent;
    out[named.name] = g.applyMatrix4(o.matrixWorld);
  });
  return out;
}

/** Twine: a ball of vines with two long arms. Dark and wound up tight with worry, bright and full of flowers with a friend. */
class Twine extends Shy {
  constructor(calm, still, model) {
    super(calm, still, 1.1);
    this.skin = matte({ side: THREE.DoubleSide });
    const own = matte(), put = (parts, x, y, z) => { const m = new THREE.Mesh(solid(parts).geometry, own); m.position.set(x, y, z); return m; };
    this.heap = solid([model.twine], this.skin);
    this.arms = [-1, 1].map((s) => { const m = solid([model.twine_arm.clone()], this.skin); m.position.set(s * .92, 1.35, .25); m.scale.x = s; m.side = s; return m; });
    this.face = put([-1, 1].flatMap((s) => [part(ball(.27), 0xffffff, s * .34, 0, 0, [.95, 1.15, .5]), part(ball(.15), DARK, s * .31, -.02, .13, [.9, 1.1, .5]), part(ball(.05), 0xffffff, s * .31 - .05, .07, .2)]), 0, 1.45, .98);
    this.lids = [-1, 1].map((s) => { const m = put([part(box(.5, .1, .16), 0x24491f)], s * .36, 1.86, 1.02); m.side = s; return m; });
    this.mouth = put([part(ball(.17), DARK, 0, 0, 0, [1.4, .8, .4])], 0, .92, 1.03);
    this.blooms = put(Array.from({ length: 11 }, (_, k) => { const a = k * 2.4, y = -.7 + (k * 5 % 11) * .15, r = Math.sqrt(Math.max(.1, 1.2 - y * y)); return [Math.sin(a) * r, y, Math.cos(a) * r]; }).filter(([x, y, z]) => z < .7 || y > .75).flatMap(([x, y, z]) => [part(ball(.12), 0xffe27a, x * 1.08, y * 1.05, z * 1.08), ...[0, 1, 2, 3, 4].map((p) => part(ball(.13), 0xff9fd0, x + Math.cos(p * 1.26) * .15, y + Math.sin(p * 1.26) * .15, z))]), 0, 1.2, 0);
    this.root.add(this.heap, ...this.arms, this.face, ...this.lids, this.mouth, this.blooms);
    this.root.scale.setScalar(1.35);
  }
  move(dt, t, talk) {
    const e = this.ease, up = this.cheer ? Math.abs(Math.sin(this.age * 7)) * .45 : 0, shake = this.still ? 0 : (1 - e) * .02, breath = Math.sin(t * 1.8) * .02;
    this.skin.color.set(0xa8bdb4).lerp(C.set(0xffffff), e);
    for (const m of this.root.children) { m.home ??= m.position.y; m.position.y = m.home + up; }
    this.heap.scale.set(1 + breath, 1 - breath, 1 + breath); this.heap.position.x = Math.sin(t * 34) * shake;
    this.heap.rotation.z = Math.sin(t * .9) * .05;
    // The arms wrap round until there is a friend, then wave.
    for (const m of this.arms) m.rotation.set(0, m.side * -(1 - e) * 1.05, m.side * (this.cheer ? .9 + Math.sin(this.age * 9) * .3 : e * .35 + Math.sin(t * 1.4 + m.side) * .12 + talk * .25));
    for (const m of this.lids) { m.position.y += e * .1; m.rotation.z = m.side * (.35 - e * .6); }
    this.blooms.scale.setScalar(.001 + e);
    this.mouth.scale.set(1, .4 + talk * 1.4, 1);
  }
}

export class Rainforest extends Land {
  constructor(o) {
    super(o);
    const { scene, host } = this, { parts } = o, g = this.model = shapes(o.extra);
    this.asks = ['Free the seedling', 'Cheer up the frog', 'Clear the leaves'];
    this.from = new THREE.Vector3(-.4, .8, .42).normalize();
    this.on = AREAS.map((_, k) => Array(5).fill(k < parts ? 1 : 0)); this.want = this.on.map((l) => [...l]);
    this.u = { t: { value: 0 }, lamp: { value: this.on[2] }, lampAt: { value: AREAS[2].finds.map(([x, z]) => new THREE.Vector3(x, bed(x, z) + .7, z)) }, night: { value: 0 }, much: { value: 0 }, dpr: { value: Math.min(devicePixelRatio, 2) }, top: { value: hex(0) }, low: { value: hex(0) }, far: { value: hex(0) } };
    this.skin = matte({ side: THREE.DoubleSide });
    scene.fog = new THREE.Fog(0, 16, 90); scene.background = this.u.low.value;
    host.root.rotation.y = -.4;
    this.land(); this.plants(o.share); this.water(); this.finders(); this.cable(); this.sky(o.share);
    this.addHerd({
      cassowary: { size: .8, body: [g.cassowary], legs: [[g.cassowary_leg], [[.24, -.1, 0], [-.24, -.1, 1]], 1] },
      treeroo: { size: 1.15, body: [g.treeroo] },
      ratroo: { size: 1.1, body: [g.ratroo], legs: [[g.ratroo_leg], [[.15, .2, 0], [-.15, .2, 1], [.17, -.2, 1], [-.17, -.2, 0]], .24] },
      flyingfox: { size: 1.25, body: [g.flyingfox], wing: [[g.flyingfox_wing], [.12, .05, 0], .55] },
      butterfly: { size: 1, body: [g.butterfly], wing: [[g.butterfly_wing], [.04, .03, 0], .95] },
      frog: { size: 1.2, body: [g.frog.clone().translate(0, .62, 0), g.rock.clone().scale(.8, .62, .8)] },
      dragon: { size: 1.1, body: [g.dragon] },
      platypus: { size: 1.3, body: [g.platypus] },
    });
    this.shy = new Twine(o.friend, this.still, g);
    this.shy.root.position.set(HIDE[0], bed(...HIDE), HIDE[1]); this.shy.root.rotation.y = -1.3;
    const knot = solid([part(new THREE.TorusGeometry(.42, .13, 8, 18).rotateX(1.3), 0x77b548, 0, .2), part(new THREE.TorusGeometry(.3, .11, 8, 16).rotateY(1), 0x5a9a3c, .1, .34), ...[-1, 1].map((s) => part(ball(.34), 0x8ed04e, s * .62, .2, .1, [1.5, .22, .7], s * .3))]).geometry;
    this.knots = many(knot, this.skin, TRAIL.map(([x, z], k) => [x, bed(x, z), z, 1 + (k % 3) * .15, k * 1.3])); this.knots.castShadow = true;
    scene.add(this.shy.root, this.knots);
    this.trail(parts);
    this.mood(1);
    this.step(0, 0, o.hero.root.position);
  }

  /** Warm light from the glowing logs, and what is under the water. */
  land() {
    const litter = hex(0x8a6a42), moss = hex(0x6f9a45), path = hex(0xb08f5e), stone = hex(0x71776f), sand = hex(0xc9b184), skin = matte({ roughness: .95 });
    skin.onBeforeCompile = (s) => {
      Object.assign(s.uniforms, this.u);
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vAt;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvAt = position;');
      s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vAt; uniform float lamp[5], night; uniform vec3 lampAt[5];\nvec2 h2(vec2 p){ return fract(sin(vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)))) * 43758.5); }')
        .replace('#include <color_fragment>', `#include <color_fragment>
          float away = distance(vAt, cameraPosition);
          if (away < 34.) for (int i = 0; i < 2; i++) { // fallen leaves
            vec2 q = vAt.xz * (1.7 + float(i) * .9) + float(i) * 7.3, n = floor(q), r = h2(n); float a = r.x * 6.3; vec2 f = fract(q) - .5 - (r - .5) * .4; f = mat2(cos(a), -sin(a), sin(a), cos(a)) * f;
            float leaf = (1. - smoothstep(.0, .05, abs(f.y) - .15 * (1. - f.x * f.x * 9.))) * step(abs(f.x), .33) * step(.62, r.y) * (1. - smoothstep(20., 34., away)) * step(${(WATER + .1).toFixed(2)}, vAt.y);
            diffuseColor.rgb = mix(diffuseColor.rgb, mix(vec3(.42, .16, .05), vec3(.55, .42, .08), fract(r.x * 5.)) * (.75 + .5 * smoothstep(0., .02, abs(f.y))), leaf * .6);
          }`)
        .replace('#include <opaque_fragment>', 'for (int i = 0; i < 5; i++) { vec3 to = vAt - lampAt[i]; outgoingLight += diffuseColor.rgb * vec3(.4, 1.5, .75) * lamp[i] * night * 1.5 / (1. + dot(to, to) * .16); }\n#include <opaque_fragment>');
    };
    this.ground(skin, (x, z, y, slope, c) => {
      const patch = .5 + .5 * Math.sin(x * .33 + 2 * Math.sin(z * .17)) * Math.cos(z * .29 + Math.sin(x * .21));
      c.copy(litter).lerp(moss, smooth(.35, .8, patch) * .85).lerp(path, (1 - smooth(1.5, 4, Math.abs(x - Math.sin(z * .12) * 2))) * .6 * (1 - smooth(-44, -30, -z - 0) * 0)).lerp(stone, smooth(.9, 1.7, slope)).lerp(sand, 1 - smooth(WATER - .1, WATER + .5, y));
    }, 190, 136);
    const { rock } = this.model, stones = [...AREAS.flatMap((a) => a.rocks).map(([x, z, r], k) => [x, bed(x, z) - .1, z, r * 1.15, k * 2]),
      // Both sides of the waterfall, and steps in it.
      ...[[-32, -28.5, 2.6, 0], [-18.6, -28.8, 2.5, .2], [-31, -31, 2.9, 1], [-19.6, -31, 2.8, 1], [-28.6, -26.4, 1.3, 0], [-21.6, -26.2, 1.2, 0], [-30, -31.4, 2.4, 4], [-20.4, -31.4, 2.4, 4]].map(([x, z, r, up], k) => [x, Math.max(WATER - .3, bed(x, z) - 1.4) + up * .3, z, r, k * 1.7]),
      ...AREAS[1].finds.map(([x, z], k) => [x, WATER - .35, z, .85, k * 2.2])];
    this.scene.add(Object.assign(many(rock.clone(), this.skin, stones), { castShadow: true, receiveShadow: true, frustumCulled: false }));
  }

  plants(share) {
    const r = dice(41), { model: g, scene } = this, add = (geo, list, shade) => scene.add(Object.assign(many(geo, this.skin, list), { castShadow: shade, receiveShadow: shade, frustumCulled: false }));
    const at = (list, size, more) => list.map(([x, z], k) => [x, bed(x, z) - .12, z, size + (k % 3) * more, k * 1.9]);
    add(solid([g.fig, g.fig_leaves]).geometry, at(FIGS, 1, .06), true);
    add(g.palm, at(PALMS, 1.05, .14), true);
    add(g.treefern, at(FERNS, 1.05, .16), true);
    // A wall of trees, past where children can walk.
    const wall = [];
    for (let k = 0; wall.length < 44 * Math.max(.6, share); k++) {
      const a = k * 2.39996, d = 1.13 + r() * .42, x = Math.cos(a) * 44 * d, z = Math.sin(a) * 56 * d - 31;
      if (z < 34 && !inWater(x, z)) wall.push([x, bed(x, z) - .3, z, .8 + r() * .5, r() * 6.3, [0xffffff, 0xdcefd0, 0xc6e2c2][k % 3]]); else if (k > 300) break;
    }
    const green = [0x3f8a45, 0x5fa84c, 0x2f7440, 0x78b852];
    add(solid([part(tube(.3, .6, 9, 7), 0x7a6552, 0, 4.5), ...[[0, 10.6, 0, 3], [2.3, 9, .6, 2.3], [-2.1, 9.3, -.8, 2.4], [.3, 8.8, 2.2, 2.1], [-.4, 5, -.2, 1.9], [1.6, 3, .9, 1.5], [-1.5, 2.4, 1, 1.6]].map(([x, y, z, s], k) => part(new THREE.IcosahedronGeometry(s, 1), green[k % 4], x, y, z, [1, .75, 1]))]).geometry, wall, false);
    // Under the trees.
    const low = [[], []];
    for (let k = 0; k < 2600 && low[0].length < 330 * share; k++) {
      const x = r() * 96 - 48, z = r() * 104 - 84, big = k % 4 === 0, y = bed(x, z);
      if (y < WATER + .15 || Math.abs(x - Math.sin(z * .12) * 2) < 3.4 || Math.hypot(x, z - 7) < 4 || Math.hypot(x - 29, z + 36) < (big ? 13 : 7)) continue;
      if (AREAS.some((a) => a.finds.some(([p, q]) => Math.hypot(x - p, z - q) < 2.6)) || SOLIDS.some(([a, b, w]) => Math.hypot(x - a, z - b) < w * .6) || LIFT.some(([a, b]) => Math.hypot(x - a, z - b) < 3)) continue;
      low[+big].push([x, y - .06, z, (big ? .95 : 1) + r() * .7, r() * 6.3, [0xffffff, 0xd6f5b8, 0xa9d8b0, 0xf2f0a8][k % 4 ? k % 3 : (k / 4) % 4 | 0]]);
    }
    add(g.fern, low[0], false); add(g.bigleaf, low[1], false);
  }

  water() {
    const top = new THREE.MeshStandardMaterial({ color: 0x3fb8a4, roughness: .1, transparent: true, opacity: .74, envMapIntensity: 2.4, depthWrite: false });
    top.onBeforeCompile = (s) => {
      Object.assign(s.uniforms, this.u);
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vAt;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvAt = (modelMatrix * vec4(position, 1.)).xyz;');
      s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vAt; uniform float t, much;')
        .replace('#include <color_fragment>', `#include <color_fragment>
          vec2 q = vAt.xz; float d = distance(q, vec2(${FALLS[1][0].toFixed(1)}, ${FALLS[1][2].toFixed(1)})), w = sin(q.x * 1.7 + sin(q.y * 1.3 + t * .7) * 1.4) * sin(q.y * 1.9 - t * .9 + sin(q.x * 1.1) * 1.2);
          float rings = smoothstep(.72, .98, sin(d * 2.6 - t * 3.2)) * smoothstep(11., 2., d), foam = smoothstep(3.6, 1.4, d + w * .8);
          vec2 c = floor(q * .9), f = fract(q * .9) - .5; float k = fract(sin(dot(c, vec2(12.9, 78.2))) * 43758.5), age = fract(t * .9 + k * 7.), drop = smoothstep(.05, .0, abs(length(f) - age * .45)) * (1. - age) * much;
          float white = max(max(smoothstep(.78, .95, w) * .35, rings * .45), max(foam * .9, drop * .7));
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.95, 1., .98), white); diffuseColor.a = mix(diffuseColor.a, .95, white);`);
    };
    const m = new THREE.Mesh(new THREE.PlaneGeometry(76, 66).rotateX(-Math.PI / 2).translate(-52, WATER, 4), top); m.receiveShadow = true;
    // The waterfall bends over the lip and drops into the pool.
    const [a, b] = FALLS, rows = 14, wide = 9, fall = new THREE.PlaneGeometry(1, 1, wide, rows), p = fall.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const v = 1 - (p.getY(i) + .5), across = p.getX(i) * 2, drop = v < .18 ? 0 : (v - .18) / .82, bulge = Math.cos(across * 1.4) * .5;
      p.setXYZ(i, a[0] + across * (1.9 + v * .7), a[1] + .25 - drop ** 1.25 * (a[1] - b[1] + .2), a[2] - 1 + Math.min(1, v / .18) * 1 + (b[2] - a[2]) * Math.sqrt(drop) + bulge);
    }
    fall.computeVertexNormals();
    const falls = new THREE.Mesh(fall, new THREE.ShaderMaterial({ uniforms: this.u, transparent: true, depthWrite: false, fog: false, side: THREE.DoubleSide,
      vertexShader: 'varying vec2 at; void main(){ at = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
      fragmentShader: `varying vec2 at; uniform float t, night;
        float h(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5); } float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(h(i), h(i + vec2(1, 0)), f.x), mix(h(i + vec2(0, 1)), h(i + vec2(1, 1)), f.x), f.y); }
        void main(){ float s = n(vec2(at.x * 22., at.y * 3. + t * 2.4)) * .6 + n(vec2(at.x * 48., at.y * 6. + t * 3.8)) * .4, side = smoothstep(0., .16, at.x + s * .1) * smoothstep(1., .84, at.x - s * .1);
          vec3 c = mix(vec3(.38, .72, .72), vec3(.96, 1., .99), smoothstep(.3, .7, s) * .8 + (1. - at.y) * .25) * (1. - night * .62); gl_FragColor = vec4(c, side * (.72 + s * .28));
          #include <colorspace_fragment>
        }` }));
    this.spray = Object.assign(new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 1), new THREE.MeshStandardMaterial({ color: 0xf2fffb, transparent: true, opacity: .4, roughness: 1, depthWrite: false }), 14), { frustumCulled: false });
    falls.renderOrder = 1; this.spray.renderOrder = 2;
    this.scene.add(m, falls, this.spray);
  }

  /** What stays once it has been helped: young trees, singing frogs and glowing logs. */
  finders() {
    const { model: g, scene } = this, bunch = (geo) => { const m = Object.assign(new THREE.InstancedMesh(geo, this.skin, 5), { castShadow: true, frustumCulled: false }); scene.add(m); return m; };
    this.young = bunch(solid([part(tube(.07, .13, 2.6, 7), 0x8a7050, 0, 1.3), ...Array.from({ length: 15 }, (_, k) => { const a = k * 2.4, y = 1.1 + k * .13; return part(ball(.42), [0xa6dc5a, 0x7cc84a, 0xc4ec78][k % 3], Math.cos(a) * (.75 - k * .035), y, Math.sin(a) * (.75 - k * .035), [1, .32, 1], Math.cos(a) * -.4); })]).geometry);
    this.frogs = bunch(g.frog.clone());
    scene.add(Object.assign(many(g.log, this.skin, AREAS[2].finds.map(([x, z], k) => [x, bed(x, z) - .08, z, 1.05, k * 1.3 - .5])), { castShadow: true, receiveShadow: true, frustumCulled: false }));
    this.caps = AREAS[2].finds.map(([x, z], k) => {
      const m = new THREE.Mesh(g.fungi, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .6, emissive: 0x4dff9a, emissiveIntensity: 0 })), turn = k * 1.3 - .5;
      m.scale.setScalar(1.25); m.rotation.y = turn; m.position.set(x, bed(x, z) + .58, z);
      scene.add(m);
      return m;
    });
  }

  /** The flying fox: two posts, a wire, a handle and blue fruit to catch. */
  cable() {
    const wire = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(Array.from({ length: 20 }, (_, k) => { const [x, y, z] = ride(k / 19); return new THREE.Vector3(x, y + 3.03, z); })), 40, .045, 4), parts = [part(wire, 0x4a4438)];
    LIFT.forEach(([x, z], k) => {
      const [, y] = ride(k), px = x + LEFT[0] * 2.4, pz = z + LEFT[1] * 2.4, low = bed(px, pz);
      parts.push(part(tube(.2, .28, y + 3.6 - low, 8), 0x8a6844, px, (y + 3.6 + low) / 2 - .1, pz), part(ball(.3), 0xffc21a, px, y + 3.6, pz), part(tube(.1, .13, 2.7, 6).rotateZ(Math.PI / 2).rotateY(Math.atan2(WAY[0], WAY[1])), 0x8a6844, x + LEFT[0] * 1.15, y + 3.1, z + LEFT[1] * 1.15));
    });
    const [x, y, z] = ride(0), deck = Array.from({ length: 7 }, (_, k) => part(box(2.6, .14, .4), k % 2 ? 0xa87c4e : 0x97693f, 0, y - .32, (k - 3) * .43).rotateY(Math.atan2(WAY[0], WAY[1])).translate(x, 0, z));
    this.handle = solid([part(tube(.035, .035, .62, 5), 0x39406a, 0, .3), part(tube(.05, .05, .95, 6).rotateZ(Math.PI / 2), 0xff5a5f, 0, 0), part(ball(.13), 0x39406a, 0, .62)], this.skin);
    this.fruit = Object.assign(new THREE.InstancedMesh(solid([part(new THREE.IcosahedronGeometry(.36, 2), 0x2f6bf0), part(ball(.09), 0xcfe0ff, .13, .16, .24), part(tube(.025, .025, .3, 4), 0x5a7a3a, 0, .45), part(ball(.2), 0x7cc84a, .17, .52, 0, [1.4, .3, .7], .3)]).geometry, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .3, emissive: 0x1a3a9a, emissiveIntensity: .5 }), FRUIT.length), { frustumCulled: false });
    this.scene.add(solid([...parts, ...deck], this.skin), this.handle, this.fruit);
  }

  sky(share) {
    const { u, scene } = this, r = dice(9);
    scene.add(heavens(u, `vec2 w = normalize(n.xz + 1e-5) * 3.;
      float ridge = .1 + .2 * noise(w * 1.6 + 9.) + .02 * noise(w * 14.), front = .05 + .1 * noise(w * 3. + 30.) + .035 * noise(w * 26.);
      vec2 g = vec2(a * 70., h * 110.); float star = step(.99, h21(floor(g))) * (1. - smoothstep(.1, .45, length(fract(g) - .5)));
      c += night * smoothstep(.12, .4, h) * star * vec3(.8, .95, 1.);
      c = mix(c, vec3(1.) * (.9 - night * .8), smoothstep(.52, .8, noise(w * 2.2 + vec2(t * .02, h * 9.)) * smoothstep(.05, .3, h)) * .5);
      c = mix(c, mix(far, low, .45), smoothstep(ridge + .002, ridge - .002, h));
      c = mix(c, mix(far, low, .1 + .4 * smoothstep(front, 0., h)), smoothstep(front + .002, front - .002, h));`));
    const drops = (n, wide) => new THREE.BufferGeometry().setAttribute('position', new THREE.BufferAttribute(new Float32Array(n * 3).map(() => r() * wide), 3));
    this.rain = new THREE.Points(drops(Math.round(900 * share), 26), new THREE.ShaderMaterial({ uniforms: u, transparent: true, depthWrite: false, fog: false,
      vertexShader: `uniform float t, dpr, much; varying float a; void main(){ vec3 p = position; p.y -= t * (11. + fract(position.x * 3.) * 4.); p = mod(p - cameraPosition, 26.) - 13. + cameraPosition;
        vec4 q = viewMatrix * vec4(p, 1.); a = step(fract(position.z * 7.3), much) * smoothstep(13., 8., -q.z) * smoothstep(1., 3., -q.z); gl_PointSize = dpr * 300. / max(1., -q.z); gl_Position = projectionMatrix * q; }`,
      fragmentShader: 'varying float a; void main(){ vec2 p = gl_PointCoord - .5; float k = (1. - smoothstep(.0, .05, abs(p.x))) * (1. - smoothstep(.1, .5, abs(p.y))); if (a * k < .02) discard; gl_FragColor = vec4(.92, 1., .98, a * k * .75); }' }));
    // Fireflies, near the glowing logs and all along the way there.
    this.flies = new THREE.Points(new THREE.BufferGeometry().setAttribute('position', new THREE.BufferAttribute(new Float32Array(Array.from({ length: 150 }, (_, k) => { const x = (r() - .5) * (k % 3 ? 44 : 70), z = -r() * 76 + 6; return [x, bed(x, z) + .6 + r() * 2.8, z]; }).flat()), 3)), new THREE.ShaderMaterial({ uniforms: u, transparent: true, depthWrite: false, fog: false, blending: THREE.AdditiveBlending,
      vertexShader: `uniform float t, dpr, night; varying float a; void main(){ vec3 p = position; float k = fract(position.x * 7.7) * 6.3; p += vec3(sin(t * .6 + k) * 1.1, sin(t * .9 + k * 2.) * .5, cos(t * .5 + k * 3.) * 1.1);
        vec4 q = viewMatrix * vec4(p, 1.); a = night * pow(max(0., sin(t * 1.3 + k * 5.)), 2.) * smoothstep(60., 20., -q.z); gl_PointSize = dpr * clamp(330. / max(1., -q.z), 7., 40.); gl_Position = projectionMatrix * q; }`,
      fragmentShader: 'varying float a; void main(){ float d = length(gl_PointCoord - .5) * 2.; if (a < .01 || d > 1.) discard; gl_FragColor = vec4(1., .95, .45, 1.) * a * (pow(1. - d, 2.) + step(d, .22)); }' }));
    this.rain.frustumCulled = this.flies.frustumCulled = false;
    // Sunbeams come down through the gaps in the leaves, and fade out at the bottom.
    const beams = solid([[4, -9], [17, -1], [-13, -9], [29, -13], [-22, -14], [2, -32], [-9, -50], [20, -40], [-31, 0]].map(([x, z], k) => {
      const g = part(new THREE.CylinderGeometry(.7 + (k % 3) * .35, 1.7 + (k % 3) * .5, 19, 14, 1, true).translate(0, 9.5, 0).rotateZ(.32), 0xffffff, x, bed(x, z) - .3, z), p = g.attributes.position, c = g.attributes.color;
      for (let i = 0; i < p.count; i++) { const v = smooth(0, 1, (p.getY(i) - bed(x, z)) / 17); c.setXYZ(i, v, v * .95, v * .62); }
      return g;
    })).geometry;
    this.beams = new THREE.Mesh(beams, new THREE.ShaderMaterial({ uniforms: { much: { value: 0 } }, vertexColors: true, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, fog: false,
      vertexShader: 'varying vec3 c, n, v; void main(){ c = color; vec4 q = modelViewMatrix * vec4(position, 1.); n = normalMatrix * normal; v = -q.xyz; gl_Position = projectionMatrix * q; }',
      fragmentShader: 'varying vec3 c, n, v; uniform float much; void main(){ float soft = pow(abs(dot(normalize(n), normalize(v))), 2.5) * smoothstep(3., 9., length(v)); gl_FragColor = vec4(c * soft * much, 1.); }' }));
    scene.add(this.rain, this.flies, this.beams);
  }

  hunt(k) { // helped things need help again, and everything else stays well
    this.want.forEach((l, i) => l.fill(i === k ? 0 : +(i < this.parts)));
    this.on[k].fill(0);
    super.hunt(k);
  }
  /** What is in the way: broken branches, a big leaf to hide under, or a heap of leaves. */
  make(k, n) {
    const g = new THREE.Group(), r = dice(n * 7 + k + 3);
    if (k === 0) g.lid = solid([...Array.from({ length: 6 }, (_, i) => part(tube(.07, .15, 2.2 + r() * .8, 6).rotateZ(1.15 + r() * .35).rotateY(i * 1.05 + r() * .5), i % 2 ? 0x6f5540 : 0x8a6c4e, 0, .35 + i * .1)), ...Array.from({ length: 9 }, (_, i) => part(ball(.4), [0x7f8a3a, 0xa8843c, 0x5f7a35][i % 3], Math.cos(i * 2.4) * .85, .35 + (i % 4) * .17, Math.sin(i * 2.4) * .85, [1.2, .3, .8], r() - .5))], this.skin);
    else if (k === 1) { g.lid = solid([this.model.bigleaf.clone().scale(1.25, 1, 1.25)], this.skin); g.lid.position.y = .5; } else {
      g.lid = solid(Array.from({ length: 26 }, (_, i) => { const a = i * 2.4, d = Math.sqrt(i / 26) * 1.25; return part(ball(.42), [0xb5793a, 0x8a5a2c, 0xc99a3e, 0x9a4f2e][i % 4], Math.cos(a) * d, .95 - d * .42 + r() * .12, Math.sin(a) * d * .8, [1.15, .3, .8], r() * 1.2 - .6); }), this.skin);
    }
    g.add(g.lid);
    return g;
  }
  wins(k) { return ['The seedling is free!', 'Ribbit! What a voice!', 'Look at it glow!'][k]; }
  won(k, n) { this.want[k][n] = 1; }
  trail(parts) { this.parts = parts; super.trail(parts); }

  mood(ease) {
    const { u } = this, k = this.shy.calm ? 3 : Math.min(2, this.parts), to = MOODS[k], now = this.now ??= to.map((v) => (v.isColor ? v.clone() : v));
    to.forEach((v, i) => { if (v.isColor) now[i].lerp(v, ease); else now[i] += (v - now[i]) * ease; });
    u.top.value.copy(now[0]); u.low.value.copy(now[1]); u.far.value.copy(now[2]);
    this.sun.color.copy(now[3]); this.sun.intensity = now[4];
    this.air.color.copy(now[5]); this.air.groundColor.copy(now[6]); this.air.intensity = now[7];
    u.much.value = now[8]; this.scene.fog.far = now[9]; this.scene.fog.color.copy(now[1]).lerp(now[2], .35);
    this.beams.material.uniforms.much.value = now[10] * 1.7; this.beams.visible = now[10] > .01;
    u.night.value += ((k === 2 ? 1 : 0) - u.night.value) * ease;
    this.scene.environmentIntensity = .35 - u.night.value * .22;
  }

  step(dt, t, pos) {
    const calm = this.still ? 0 : t, { u, on, want, trick } = this;
    u.t.value = calm;
    if (dt) this.mood(this.still ? 1 : 1 - Math.exp(-dt * .9));
    on.forEach((l, k) => l.forEach((v, n) => { l[n] = v + (want[k][n] - v) * (1 - Math.exp(-dt * 1.8)); }));
    this.finds.forEach((c) => { // the lid is lifted off and shrinks away
      if (c.done) c.age += dt;
      const e = c.done ? 1 - Math.exp(-c.age * 2.6) : 0, { lid } = c.m;
      lid.foot ??= lid.position.y;
      lid.scale.setScalar(Math.max(.001, 1 - e)); lid.position.y = lid.foot + Math.sin(e * Math.PI) * 1.6; lid.rotation.y = e * 2;
    });
    AREAS[0].finds.forEach(([x, z], n) => { const v = on[0][n], s = .001 + v * (1 + Math.sin(Math.min(1, v) * Math.PI) * .12); this.young.setMatrixAt(n, M.compose(V.set(x, bed(x, z) - .05, z), Q.setFromEuler(E.set(Math.sin(calm * 1.1 + n) * .03, n * 2, Math.sin(calm * .9 + n * 2) * .04)), S.set(s, s, s))); });
    AREAS[1].finds.forEach(([x, z], n) => { // up on the stone, puffing its throat and hopping now and then
      const v = on[1][n], beat = (calm * .45 + n * .37) % 1, hop = beat < .16 && v > .9 ? Math.sin(beat / .16 * Math.PI) * .55 : 0, puff = Math.max(0, Math.sin(calm * 7 + n * 1.7)) * .07 * v, s = .001 + v * 1.15;
      this.frogs.setMatrixAt(n, M.compose(V.set(x, WATER + .27 + hop, z), Q.setFromEuler(E.set(-hop * .3, Math.atan2(-4 - x, 8 - z), 0)), S.set(s * (1 + puff), s * (1 - puff * .5), s * (1 + puff))));
    });
    this.young.instanceMatrix.needsUpdate = this.frogs.instanceMatrix.needsUpdate = true;
    this.caps.forEach((m, n) => { m.material.emissiveIntensity = on[2][n] * (.12 + u.night.value * (1.15 + Math.sin(calm * 1.3 + n * 2) * .2)); });
    for (let i = 0; i < 14; i++) { const v = (i / 14 + calm * .35) % 1, s = (.3 + v * .75) * Math.sin(v * Math.PI); this.spray.setMatrixAt(i, M.makeScale(s, s * .8, s).setPosition(FALLS[1][0] + Math.sin(i * 2.4) * 2.4, WATER + .1 + v * 1.1, FALLS[1][2] + .5 + Math.cos(i * 1.7) * .7 + v)); }
    this.spray.instanceMatrix.needsUpdate = true;
    // The handle waits at the top, and hangs over the rider on the way down.
    const [hx, hy, hz] = ride(trick ? trick.v : 0), turn = Math.atan2(WAY[0], WAY[1]);
    this.handle.position.set(hx, hy + 2.4, hz); this.handle.rotation.set(0, turn, trick ? trick.lean * .3 : Math.sin(calm * 1.2) * .05, 'YXZ');
    FRUIT.forEach(([v, side], k) => { const [x, y, z] = ride(v), s = trick?.had?.[k] ? .001 : 1; this.fruit.setMatrixAt(k, M.compose(V.set(x + LEFT[0] * side * 1.25, y + 1.75 + Math.sin(calm * 2 + k) * .08, z + LEFT[1] * side * 1.25), Q.setFromEuler(E.set(0, calm + k, 0)), S.setScalar(s))); });
    this.fruit.instanceMatrix.needsUpdate = true;
    this.knots.visible = this.shy.root.visible && this.shy.ease < .98;
    this.live(dt, calm, pos);
  }
  /** Is there room for the camera at [p]? */
  open(p) {
    return p.y > Math.max(WATER, bed(p.x, p.z)) + .5 && (p.y > 9 || FIGS.every(([x, z]) => Math.hypot(p.x - x, p.z - z) > 1.3))
      && [...PALMS, ...FERNS].every(([x, z], k) => Math.hypot(p.x - x, p.z - z) > 1.2 || Math.abs(p.y - bed(x, z) - (k < PALMS.length ? 5.2 : 2.7)) > 1.4);
  }
}
