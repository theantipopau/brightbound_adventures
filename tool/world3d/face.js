// Mouths and brows for every character. speech.js says how they move.
import * as THREE from 'three';

const TURN = Math.PI / 4, HEAD = .43; // models face between x and z; HEAD is the head's middle above its pivot
const at = (f, s, y) => new THREE.Vector3((f + s) * Math.SQRT1_2, HEAD + y, (f - s) * Math.SQRT1_2);
const mat = (color) => new THREE.MeshStandardMaterial({ color });
const DARK = mat(0x3a0f1e), TONGUE = mat(0xff7d8e), BEAK = mat(0xf0901c), BILL = mat(0x5a7188), BROW = mat(0x2a1a2e);
const oval = (material, sx, sy, sz, n = 12) => {
  const m = new THREE.Mesh(new THREE.SphereGeometry(1, n, Math.round(n * .66)), material);
  m.scale.set(sx, sy, sz);
  return m;
};
const FULL = { f: .655, y: -.262, w: .098 }, SMALL = { f: .6, y: -.25, w: .08 };
const MOUTH = {
  rabbit: SMALL, cat: SMALL, turtle: SMALL, koala: { f: .555, y: -.27, w: .1 },
  penguin: { beak: true }, owl: { beak: true }, platypus: { bill: true },
  kookaburra: { beak: true, tint: 0xead9b0, long: 2.1 }, cockatoo: { beak: true, tint: 0x33333d, long: .8 },
  emu: { bill: true, tint: 0x33333d, size: .7 }, echidna: { f: .93, y: -.265, w: .05 }, lizard: { f: .69, y: -.27, w: .11 },
};

const DOT = mat(0x8a4a2a), LASH = mat(0x17101c);
/** The faces a child can pick. [open] and [wide] shape the resting mouth, [lid] the eyes, the rest the brows. */
export const FACES = {
  grin: { open: .8, wide: 1.5, brow: .5 }, brave: { frown: 1.3, brow: -.7, lid: .92 }, cheeky: { cocked: 1.5, tongue: true, wide: 1.2 },
  sleepy: { lid: .45, brow: -.4, frown: -.4 }, freckles: { dots: true }, lashes: { lashes: true, brow: .4 },
};
const ray = new THREE.Raycaster();
/** The front of the head at [s] across and [y] up, whatever shape the animal is. */
function surface(head, s, y) {
  head.updateWorldMatrix(true, true);
  const from = head.localToWorld(at(3, s, y)), to = head.localToWorld(at(0, s, y));
  ray.set(from, to.sub(from).normalize());
  const hit = ray.intersectObject(head, true)[0];
  return hit ? head.worldToLocal(hit.point) : at(.55, s, y);
}
/** Freckles, eyelashes or a tongue poking out. */
function extras(head, look, jaw) {
  const put = (m, p, turn = 0) => { m.position.copy(p); m.rotation.set(0, TURN, turn, 'YXZ'); head.add(m); };
  for (const side of [-1, 1]) {
    if (look.dots) for (const [s, y] of [[.2, -.09], [.3, -.05], [.27, -.14]]) put(oval(DOT, .019, .019, .012, 8), surface(head, side * s, y));
    if (look.lashes) for (const [s, y, turn] of [[.075, .1, -.95], [.105, .055, -1.25], [.035, .135, -.5]]) {
      put(oval(LASH, .012, .042, .012, 6), at(.6, side * (.235 + s), .06 + y), side * turn);
    }
  }
  if (look.tongue && !jaw) put(oval(TONGUE, .05, .07, .03), surface(head, .03, -.3).add(at(.015, 0, -HEAD - .02)));
}

/** Adds a mouth and two brows to a head. Returns the nodes that move. */
export function addFace(head, name, style) {
  const look = FACES[style] ?? {};
  const m = MOUTH[name] ?? FULL, node = (id, p) => {
    const g = new THREE.Group();
    g.name = id; g.position.copy(p); g.rotation.y = TURN;
    head.add(g);
    return g;
  };
  const mouth = node('mouth', m.beak ? at(.6, 0, -.17) : m.bill ? at(.7, 0, -.2) : at(m.f, 0, m.y));
  if (m.beak) {
    const jaw = new THREE.Mesh(new THREE.ConeGeometry(.095, .2, 12).rotateX(Math.PI / 2).translate(0, 0, .1), m.tint ? mat(m.tint) : BEAK);
    jaw.scale.set(1, .5, m.long ?? 1);
    mouth.add(jaw);
  } else if (m.bill) {
    const k = m.size ?? 1, jaw = oval(m.tint ? mat(m.tint) : BILL, .3 * k, .055, .27 * k, 16);
    jaw.position.set(0, -.045, .03);
    mouth.add(jaw);
  } else {
    const tongue = oval(TONGUE, m.w * .6, .042, .03, 8);
    tongue.position.set(0, -.032, .03);
    mouth.add(oval(DARK, m.w, .075, .055), tongue);
  }
  mouth.userData.jaw = !!(m.beak || m.bill);
  const far = name === 'owl' || name === 'penguin' ? .6 : .535;
  const brows = [-1, 1].map((s) => {
    const b = node('brow', at(far, s * .235, .245));
    b.userData = { side: s, y: b.position.y };
    b.add(oval(BROW, .075, .017, .03, 8));
    return b;
  });
  extras(head, look, mouth.userData.jaw);
  return { mouth, brows, look };
}

const A = new THREE.Quaternion(), B = new THREE.Quaternion();
const X = new THREE.Vector3(1, 0, 0), Y = new THREE.Vector3(0, 1, 0), Z = new THREE.Vector3(0, 0, 1);
/** [open] 0 to 1; [wide] is 1 for a smile and .5 for "oo"; [brow] lifts, [frown] tilts. */
export function setFace({ mouth, brows, look }, open, wide, brow, frown) {
  open = Math.max(open, look.open ?? 0); wide *= look.wide ?? 1; brow += look.brow ?? 0; frown += look.frown ?? 0;
  if (mouth.userData.jaw) mouth.quaternion.setFromAxisAngle(Y, TURN).multiply(A.setFromAxisAngle(X, open * .5));
  else mouth.scale.set(wide, Math.max(.04, open), Math.min(1, .15 + open * 3));
  for (const b of brows) {
    b.position.y = b.userData.y + (brow + (b.userData.side > 0 ? look.cocked ?? 0 : 0)) * .06;
    b.quaternion.setFromAxisAngle(Y, TURN).multiply(B.setFromAxisAngle(Z, b.userData.side * (frown * .4 + .02)));
  }
}
