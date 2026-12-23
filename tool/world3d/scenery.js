// Decoration only: sea, plants, butterflies, balloons and light. Nothing here
// affects where the hero can go. Repeated things are instanced (one draw each).
import * as THREE from 'three';
import { DESK, HOME, HOUSE, SPOTS, RADIUS, bossOf, centreOf, doorsOf, free, guardianOf, padOf } from './layout.js';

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

export function sea(top, low) {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(800, 460), paint(
    'varying vec3 w; void main(){ vec4 p = modelMatrix * vec4(position,1.); w = p.xyz; gl_Position = projectionMatrix * viewMatrix * p; }',
    `varying vec3 w; uniform vec3 top, low; uniform float t;
    void main(){
      vec2 p = w.xz * .16;
      float a = sin(p.x * 1.7 + t * .5 + sin(p.y * 1.3 + t * .3) * 1.6), b = sin(p.y * 2.1 - t * .45 + sin(p.x * 1.1 - t * .25) * 1.8);
      float foam = smoothstep(.9, .985, a * b), wave = a * .5 + b * .5;
      vec3 c = mix(top, low, .3 + wave * .1) + foam * .3;
      float far = smoothstep(50., 170., distance(w, cameraPosition));
      gl_FragColor = vec4(mix(c, low, far), 1.);
      #include <colorspace_fragment>
    }`, { uniforms: { top: { value: top }, low: { value: low }, t: clock } }));
  m.rotation.x = -Math.PI / 2;
  m.position.set(130, -15, 0);
  return m;
}

/** Tufts and flowers that sway, placed off the paths and steps. */
export function plants(zones) {
  const tufts = [], flowers = [];
  zones.forEach((z, i) => {
    const [cx, , cz] = centreOf(i), doors = doorsOf(z.id);
    const keep = [padOf(z.id), guardianOf(z.id), bossOf(z.id), ...doors, ...doors.map((d) => d.map((v) => v * .85))];
    const [leaf, bloom] = PLANTS[z.id] ?? PLANTS['word-woods'];
    for (let k = 0; k < 420; k++) {
      const a = k * 2.39996, r = RADIUS * Math.sqrt((k + .5) / 420) * 1.02;
      const x = Math.cos(a) * r, y = Math.sin(a) * r;
      if (!free(z.id, x, y, .15) || z.id === 'story-springs' && y > 0 && Math.abs(x) < 1.7 || keep.some((p) => Math.hypot(x - p[0], y - p[1]) < 1.6)) continue;
      (k % 4 ? tufts : flowers).push([cx + x, cz + y, k, z.unlocked ? (k % 4 ? leaf : bloom) : 0x9c96a3]);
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
  const make = (geo, list, size) => {
    const mesh = new THREE.InstancedMesh(geo, sway(new THREE.MeshStandardMaterial({ roughness: .8, side: THREE.DoubleSide })), list.length);
    const c = new THREE.Color();
    list.forEach(([x, z, k, colour], n) => {
      const s = size * (.7 + (k * 37 % 10) / 14);
      mesh.setMatrixAt(n, M.compose(P.set(x, 0, z), Q.setFromEuler(E.set(0, k, 0)), V.set(s, s, s)));
      mesh.setColorAt(n, c.set(colour).offsetHSL(0, 0, ((k % 5) - 2) * .025));
    });
    mesh.receiveShadow = true;
    mesh.renderOrder = 3; // after the hero, so grass never counts as hiding them
    return mesh;
  };
  const blade = [];
  for (let k = 0; k < 5; k++) {
    const a = k * 1.256, x = Math.cos(a) * .13, z = Math.sin(a) * .13;
    blade.push(x - .07, 0, z, x + .07, 0, z, x * 2.4, .55 + (k % 2) * .2, z * 2.4);
  }
  const tuft = new THREE.BufferGeometry();
  tuft.setAttribute('position', new THREE.Float32BufferAttribute(blade, 3));
  // Point straight up so tufts take the ground's light, not dark sides.
  tuft.setAttribute('normal', new THREE.Float32BufferAttribute(blade.map((_, i) => (i % 3 === 1 ? 1 : 0)), 3));
  // Five petals seen from above, lifted on their stem height.
  const shape = new THREE.Shape();
  for (let k = 0; k <= 20; k++) {
    const a = k / 20 * Math.PI * 2, r = .17 + Math.abs(Math.cos(a * 2.5)) * .17;
    shape[k ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r);
  }
  const flower = new THREE.ShapeGeometry(shape).rotateX(-Math.PI / 2 + .45).translate(0, .34, 0);
  const group = new THREE.Group();
  group.add(make(tuft, tufts, 1), make(flower, flowers, 1));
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
