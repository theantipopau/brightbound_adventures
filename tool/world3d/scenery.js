// Decoration only: sea, plants, butterflies, balloons and light. Nothing here
// affects where the hero can go. Repeated things are instanced (one draw each).
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { DESK, HOME, HOUSE, IDS, SPOTS, RADIUS, bossOf, centreOf, doorsOf, free, guardianOf, padOf, toyOf } from './layout.js';

import { ball, paint as clay, part, tube } from './things.js';

/** Seconds, shared by every moving shader. */
export const clock = { value: 0 };

// [tufts, flowers] for each island.
const PLANTS = {
  'word-woods': [0x3f9a3a, 0xff8fc0], 'number-nebula': [0x7a63d6, 0xffe066],
  'math-facts': [0xd9695f, 0xfff0b8], 'story-springs': [0x4aa65a, 0x8fd3ff],
  'science-explorers': [0x35a58c, 0xd9ff8a], 'creative-corner': [0xd99a4a, 0xff6b9d],
  'puzzle-peaks': [0x8a5fc0, 0x8ff0ff], 'adventure-arena': [0xc78f45, 0xff7a5c],
};

const paint = (vertexShader, fragmentShader, extra) => new THREE.ShaderMaterial({ vertexShader, fragmentShader, ...extra });
const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), P = new THREE.Vector3(), V = new THREE.Vector3(), E = new THREE.Euler();

const LAND = [...IDS.map((_, i) => centreOf(i)), HOME].map(([x, , z]) => new THREE.Vector2(x, z));
/* A moving net of light, as the sun makes through water. */
export const NET = `float net(vec2 p, float s){
      p += .7 * vec2(sin(p.y * 1.3 + s), sin(p.x * 1.1 - s * .8));
      float a = abs(sin(p.x * 1.5 + 1.3 * sin(p.y * 1.2 + s * .4))), b = abs(sin(p.y * 1.6 + 1.3 * sin(p.x * 1.4 - s * .3)));
      return pow(1. - min(a, b), 7.);
    }`;
export function sea(top, low) {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(800, 460), paint(
    'varying vec3 w; void main(){ vec4 p = modelMatrix * vec4(position,1.); w = p.xyz; gl_Position = projectionMatrix * viewMatrix * p; }',
    // A net of light on the water, shallows round each island and a few glints.
    `varying vec3 w; uniform vec3 top, low; uniform float t; uniform vec2 land[${LAND.length}];
    ${NET}
    void main(){
      float away = distance(w, cameraPosition), far = smoothstep(50., 170., away), near = 1e3;
      for (int i = 0; i < ${LAND.length}; i++) near = min(near, distance(w.xz, land[i]));
      float swell = sin(w.x * .09 + t * .35 + sin(w.z * .07)) * .5 + .5, reef = 1. - smoothstep(9., 27., near + swell * 3.);
      float shine = net(w.xz * .17, t * .55) * .6 + net(w.zx * .31 + 4., t * .7) * .3;
      vec3 c = mix(top, low, .16 + swell * .16);
      c = mix(c, mix(top, vec3(.36, .95, .84), .72), reef * .7) + shine * (.13 + reef * .2) * (1. - far);
      vec2 g = w.xz * 1.7; float spark = pow(max(0., sin(g.x + t * 1.1) * sin(g.y - t * .9) * sin((g.x + g.y) * .37 + t * .6)), 26.);
      gl_FragColor = vec4(mix(c + spark * .55 * smoothstep(120., 40., away), low, far), 1.);
      #include <colorspace_fragment>
    }`, { uniforms: { top: { value: top }, low: { value: low }, t: clock, land: { value: LAND } } }));
  m.rotation.x = -Math.PI / 2;
  m.position.set(130, -15, 0);
  return m;
}

/**
 * Tufts and flowers that sway, placed off the paths and steps. Each island has
 * its own, so those behind the camera cost nothing, and thin(from, share)
 * draws fewer the further away they are.
 */
export function plants(zones) {
  const tufts = [], flowers = [];
  zones.forEach((z, i) => {
    const [cx, , cz] = centreOf(i), doors = doorsOf(z.id), toy = toyOf(z.id);
    const keep = [padOf(z.id), guardianOf(z.id), bossOf(z.id), ...doors, ...doors.map((d) => d.map((v) => v * .85))];
    const [leaf, bloom] = PLANTS[z.id] ?? PLANTS['word-woods'];
    for (let k = 0; k < 640; k++) {
      const a = k * 2.39996, r = RADIUS * Math.sqrt((k + .5) / 640) * 1.02;
      const x = Math.cos(a) * r, y = Math.sin(a) * r;
      if (!free(z.id, x, y, .15) || z.id === 'story-springs' && y > 0 && Math.abs(x) < 1.7 || keep.some((p) => Math.hypot(x - p[0], y - p[1]) < 1.6) || Math.hypot(x - toy[0], y - toy[1]) < 2.1) continue;
      (k % 6 ? tufts : flowers).push([cx + x, cz + y, k, z.unlocked ? (k % 6 ? leaf : bloom) : 0x9c96a3]);
    }
  });
  for (let k = 0; k < 420; k++) { // the child's island, clear around the spots and the path
    const a = k * 2.39996, r = RADIUS * Math.sqrt((k + .5) / 420) * 1.02, x = Math.cos(a) * r, y = Math.sin(a) * r;
    if (Math.hypot(x - HOUSE[0], y - HOUSE[1]) < 3.4 || Math.abs(x) < 1.3 && y < 5.5 || [DESK, ...SPOTS].some((p) => Math.hypot(x - p[0], y - p[1]) < 1.7)) continue;
    (k % 4 ? tufts : flowers).push([HOME[0] + x, HOME[2] + y, k, k % 4 ? 0x5fbf45 : [0xff8fb3, 0xffd23f, 0xffffff][k / 4 % 3]]);
  }
  const sway = (m) => { // bend more towards the tip
    m.onBeforeCompile = (s) => {
      s.uniforms.sway = clock;
      s.vertexShader = `uniform float sway;\n${s.vertexShader}`.replace('#include <begin_vertex>',
        '#include <begin_vertex>\n transformed.x += sin(sway * 1.8 + instanceMatrix[3].x * .9 + instanceMatrix[3].z) * .22 * position.y;');
      // Both sides of a leaf take the light from above.
      s.fragmentShader = s.fragmentShader.replace('#include <normal_fragment_maps>', 'normal = normalize(vNormal);\n#include <normal_fragment_maps>');
    };
    return m;
  };
  const material = sway(new THREE.MeshStandardMaterial({ roughness: .8, side: THREE.DoubleSide, vertexColors: true }));
  const make = (geo, all, x0) => {
    // Shuffled, so that drawing only the first few still covers the island evenly.
    const list = all.filter(([x]) => Math.abs(x - x0) < RADIUS + 2).sort((a, b) => a[2] * .618 % 1 - b[2] * .618 % 1);
    const mesh = new THREE.InstancedMesh(geo, material, list.length);
    const c = new THREE.Color();
    list.forEach(([x, z, k, colour], n) => {
      const s = .7 + (k * 37 % 10) / 14;
      mesh.setMatrixAt(n, M.compose(P.set(x, 0, z), Q.setFromEuler(E.set(0, k, 0)), V.set(s, s, s)));
      mesh.setColorAt(n, c.set(colour).offsetHSL(0, 0, ((k % 5) - 2) * .025));
    });
    mesh.receiveShadow = true;
    mesh.renderOrder = 3; // after the hero, so grass never counts as hiding them
    mesh.computeBoundingSphere();
    mesh.all = list.length;
    mesh.at = x0;
    return mesh;
  };
  // Blades that curve over, dark at the root and bright at the tip.
  const at = [], shade = [];
  for (let k = 0; k < 6; k++) {
    const a = k * 1.047, c = Math.cos(a), d = Math.sin(a), tall = .5 + (k % 3) * .13, out = (r, w, y) => [c * r - d * w, y, d * r + c * w];
    const rows = [[.07, .055, 0], [.15, .045, tall * .55], [.34, 0, tall]], lit = [.62, .95, 1.3];
    const [[l0, r0], [l1, r1], [tip]] = rows.map(([r, w, y]) => [out(r, w, y), out(r, -w, y)]);
    at.push(...l0, ...r0, ...r1, ...l0, ...r1, ...l1, ...l1, ...r1, ...tip);
    for (const v of [0, 0, 1, 0, 1, 1, 1, 1, 2]) shade.push(lit[v], lit[v], lit[v] * .9);
  }
  const tuft = new THREE.BufferGeometry();
  tuft.setAttribute('position', new THREE.Float32BufferAttribute(at, 3));
  tuft.setAttribute('color', new THREE.Float32BufferAttribute(shade, 3));
  // Point straight up so tufts take the ground's light, not dark sides.
  tuft.setAttribute('normal', new THREE.Float32BufferAttribute(at.map((_, i) => (i % 3 === 1 ? 1 : 0)), 3));
  // Five petals round a golden middle, on a stem.
  const petal = new THREE.CircleGeometry(.12, 5).rotateX(-Math.PI / 2).scale(1.25, 1, .85).translate(.16, 0, 0).rotateZ(.28);
  const bit = (g, y, tint) => {
    const f = (g.index ? g.toNonIndexed() : g).translate(0, y, 0), n = f.attributes.position.count;
    f.deleteAttribute('uv');
    f.setAttribute('normal', new THREE.Float32BufferAttribute(Array.from({ length: n * 3 }, (_, i) => (i % 3 === 1 ? 1 : 0)), 3));
    return f.setAttribute('color', new THREE.Float32BufferAttribute(Array.from({ length: n }, () => tint).flat(), 3));
  };
  const flower = mergeGeometries([
    ...[0, 1, 2, 3, 4].map((k) => bit(petal.clone().rotateY(k * 1.2566), .36, [1.05, 1.05, 1.05])),
    bit(new THREE.OctahedronGeometry(.08), .4, [1.5, 1.1, .3]), bit(new THREE.CylinderGeometry(.018, .022, .36, 3, 1, true), .18, [.35, .75, .3]),
  ]);
  const group = new THREE.Group();
  for (const x of [...zones.map((_, i) => centreOf(i)[0]), HOME[0]]) group.add(make(tuft, tufts, x), make(flower, flowers, x));
  const all = [...group.children];
  group.thin = (from, share) => all.forEach((m) => {
    const d = Math.abs(m.at - from);
    m.count = Math.ceil(m.all * share * (d < 28 ? 1 : d < 60 ? .5 : d < 100 ? .2 : 0));
    m.visible = m.count > 0;
  });
  return group;
}

// What hangs over the edge of each island, and the little rocks that float beside it.
const EDGE = {
  'word-woods': [0x4f9f3c, 0x7cc24a, 0x8a5a34], 'number-nebula': [0xa58bff, 0xffe066, 0x5b46a8],
  'math-facts': [0xffc21a, 0x2bb5a0, 0xb5483f], 'story-springs': [0x3fae93, 0x8fd3ff, 0x7a6058],
  'science-explorers': [0x35c2a5, 0xd9ff8a, 0x5c5a60], 'creative-corner': [0xff6b9d, 0x7c6cff, 0xb87a3a],
  'puzzle-peaks': [0x8ff0ff, 0xc79bff, 0x5a3f94], 'adventure-arena': [0xc9a04a, 0xe8604c, 0xb98a48],
};
/** Vines, and rocks drifting round the island. Nothing here can be walked on. */
export function edges(zones) {
  const group = new THREE.Group();
  zones.forEach((z, i) => {
    const [cx, , cz] = centreOf(i), [leaf, bud, rock] = z.unlocked ? EDGE[z.id] : [0x9c96a3, 0xb5afbd, 0x77717f], bits = [], doors = doorsOf(z.id);
    const clearOf = (a, gap) => doors.every(([x, y]) => Math.abs(Math.atan2(Math.sin(a - Math.atan2(y, x)), Math.cos(a - Math.atan2(y, x)))) > gap);
    for (let k = 0; k < 22; k++) {
      const a = k * .2856 + (k * 7 % 5) * .05, long = 3 + (k * 5 % 7) * .55;
      if (!clearOf(a, .28) || z.id === 'story-springs' && Math.abs(Math.sin(a) - 1) < .06) continue;
      for (let n = 0; n < long * 2; n++) {
        const y = -.25 - n * .42, r = RADIUS + .78 - Math.max(0, n - 2) * .1, turn = a + Math.sin(n * .9 + k) * .018;
        bits.push(part(new THREE.OctahedronGeometry(.29 - n * .013), n % 4 === 3 ? bud : leaf, Math.cos(turn) * r, y, Math.sin(turn) * r, [1, .8, 1]));
      }
    }
    for (let k = 0; k < 9; k++) {
      const a = k * .698 + .35, r = RADIUS + 3 + (k * 5 % 4) * 1.1, s = .45 + (k * 3 % 5) * .17, y = -2.2 - (k * 7 % 5) * .9;
      if (!clearOf(a, .4)) continue;
      bits.push(part(new THREE.DodecahedronGeometry(s), rock, Math.cos(a) * r, y - s * .8, Math.sin(a) * r, [1.1, 1.2, 1.1]), part(tube(s * 1.05, s * .9, s * .3, 9), leaf, Math.cos(a) * r, y + s * .45, Math.sin(a) * r));
      if (k % 2) bits.push(part(ball(s * .4), bud, Math.cos(a) * r, y + s * .85, Math.sin(a) * r));
    }
    const m = new THREE.Mesh(mergeGeometries(bits), clay);
    m.position.set(cx, 0, cz);
    group.add(m);
  });
  return group;
}

/** A soft column of light, so a child can see where to go from far away. */
export function beam(colour) {
  const m = new THREE.Mesh(new THREE.CylinderGeometry(1.25, 1.25, 4.6, 32, 1, true).translate(0, 2.4, 0), paint(
    'varying vec2 u; void main(){ u = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }',
    'varying vec2 u; uniform vec3 c; uniform float t; void main(){ float s = .75 + .25 * sin(u.x * 50. + t * 1.5); gl_FragColor = vec4(c, pow(1. - u.y, 2.) * .55 * s);\n#include <colorspace_fragment>\n}',
    { uniforms: { c: { value: new THREE.Color(colour) }, t: clock }, transparent: true, depthWrite: false, side: THREE.DoubleSide, forceSinglePass: true }));
  return m;
}

/** The river through Story Springs, then over the edge into the sea. */
export function waterfall(length) {
  const flow = paint(
    'varying vec2 u; void main(){ u = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }',
    `varying vec2 u; uniform float t;
    void main(){
      float s = sin(u.x * 34. + sin(u.y * 9. + t * 3.) * .6) * .5 + sin(u.y * 26. + t * 9. + u.x * 9.) * .5;
      float edge = smoothstep(0., .12, u.x) * smoothstep(1., .88, u.x);
      gl_FragColor = vec4(mix(vec3(.25, .68, .95), vec3(1.), smoothstep(.1, .9, s) * .8 + (1. - u.y) * .25), edge * .9);
      #include <colorspace_fragment>
    }`, { uniforms: { t: clock }, transparent: true, side: THREE.DoubleSide, forceSinglePass: true });
  const geo = new THREE.PlaneGeometry(2.6, 1, 6, 24), p = geo.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const d = .5 - p.getY(i); // 0 at the lip, 1 at the sea
    const out = Math.min(d * 9, 1);
    p.setXYZ(i, p.getX(i) * (1 + d * .5), d < .06 ? .06 : .06 - (d - .06) * 16, -.6 + out * 1.9 + d * .8);
  }
  geo.computeVertexNormals();
  const river = new THREE.Mesh(new THREE.PlaneGeometry(2.6, length).rotateX(-Math.PI / 2).translate(0, .05, -length / 2 - .5), flow);
  return new THREE.Group().add(new THREE.Mesh(geo, flow), river);
}

/** Butterflies and balloons. Returns a function to call each frame. */
export function life(scene, count) {
  const N = count * 4;
  const wing = new THREE.CircleGeometry(.2, 10).translate(.17, 0, 0).rotateX(-Math.PI / 2);
  const wings = new THREE.InstancedMesh(wing, new THREE.MeshBasicMaterial({ side: THREE.DoubleSide }), N * 2);
  const c = new THREE.Color();
  for (let i = 0; i < N * 2; i++) wings.setColorAt(i, c.set([0xffa63d, 0xff6b9d, 0x5fc8ff, 0xfff07a][(i >> 1) % 4]));
  wings.frustumCulled = false;
  scene.add(wings);

  const balloons = [0xff5d5d, 0xffc21a, 0x7c6cff, 0x35b8a0].map((colour, i) => {
    const g = new THREE.Group();
    const skin = [colour, 0xfff6e6].map((k) => new THREE.MeshStandardMaterial({ color: k, roughness: .5 }));
    for (let k = 0; k < 8; k++) {
      const slice = new THREE.Mesh(new THREE.SphereGeometry(3.2, 6, 20, k * Math.PI / 4, Math.PI / 4), skin[k % 2]);
      slice.scale.y = 1.15;
      g.add(slice);
    }
    const basket = new THREE.Mesh(new THREE.CylinderGeometry(.8, .65, 1.1, 14), new THREE.MeshStandardMaterial({ color: 0xa8683a }));
    basket.position.y = -5.4;
    g.add(basket);
    for (const s of [-1, 1]) {
      const rope = new THREE.Mesh(new THREE.CylinderGeometry(.05, .05, 2.6), basket.material);
      rope.position.set(s * .9, -3.9, 0);
      rope.rotation.z = s * -.18;
      g.add(rope);
    }
    g.position.set(20 + i * 70, 9 + (i % 2) * 7, -36 - (i % 2) * 8);
    scene.add(g);
    return g;
  });

  return (t) => {
    for (let i = 0; i < N; i++) {
      const [x, , z] = centreOf(i >> 2), a = t * .35 + i * 1.7, r = 6 + Math.sin(t * .4 + i) * 3;
      P.set(x + Math.cos(a) * r, 1.6 + Math.sin(t * 1.3 + i * 2) * .6, z + 2 + Math.sin(a) * r);
      for (const side of [0, 1]) {
        const flap = Math.sin(t * 16 + i) * .9 + .3;
        Q.setFromEuler(E.set(0, -a + side * Math.PI, side ? flap : flap, 'YXZ'));
        wings.setMatrixAt(i * 2 + side, M.compose(P, Q, V.setScalar(1)));
      }
    }
    wings.instanceMatrix.needsUpdate = true;
    balloons.forEach((b, i) => { b.position.y = 9 + (i % 2) * 7 + Math.sin(t * .5 + i * 2) * 1.2; b.rotation.y = t * .12 + i; });
  };
}
