// The shape of the rainforest and where everything is. Run `npm test` after
// changing it.
import { DOORS } from './doors.js';

export const ARRIVE = [0, 7], HOST = [3.4, 1.8], RING = [-5.6, 8];

const smooth = (a, b, v) => { const t = Math.min(1, Math.max(0, (v - a) / (b - a))); return t * t * (3 - 2 * t); };
const gap = (x, z, [a, b]) => Math.hypot(x - a, z - b);

/** The pool under the waterfall as [x, z, radius], the creek that leaves it, and how high the water is. */
export const POOL = [-25, -17, 9], CREEK = [POOL.slice(0, 2), [-31, -2], [-37, 11], [-52, 26], [-75, 34]], WATER = -.85;
/** The lip and the foot of the waterfall, as [x, y, z]. */
export const FALLS = [[-25, 8.6, -29.6], [-25, WATER, -25.4]];
export const RIDGE = [22, -58]; // where the flying fox starts

/** How far it is to the creek or the pool. Less than nothing is in the water. */
function shore(x, z) {
  let near = gap(x, z, POOL) - POOL[2];
  for (let k = 1; k < CREEK.length; k++) {
    const [a, b] = CREEK[k - 1], [c, d] = CREEK[k], l = (c - a) ** 2 + (d - b) ** 2, v = Math.min(1, Math.max(0, ((x - a) * (c - a) + (z - b) * (d - b)) / l));
    near = Math.min(near, gap(x, z, [a + (c - a) * v, b + (d - b) * v]) - 2.2);
  }
  return near;
}

/** The height of the ground. */
export function bed(x, z) {
  const roll = .35 * Math.sin(x * .16 + z * .05) + .25 * Math.sin(z * .14 + 2 + Math.sin(x * .08)) + .15 * Math.sin((x + z) * .11) + .35;
  const cliff = 9 * smooth(-26.5, -30, z) * Math.exp(-(((x - POOL[0]) / 12) ** 2)) * smooth(-62, -42, z);
  const ridge = 9 * Math.exp(-((x - RIDGE[0] - 2) ** 2 / 90 + (z - RIDGE[1] + 2) ** 2 / 110));
  const land = roll * smooth(4, 10, gap(x, z, HIDE)) * smooth(4, 10, gap(x, z, STAND)) + cliff + ridge, wet = 1 - smooth(-1.6, 1.8, shore(x, z));
  return land + (WATER - .5 - land) * wet;
}
export const inWater = (x, z) => bed(x, z) < WATER;

/** Where Twine hides, where the hero stands for the battle, and the knots of leaves that lead there. */
export const HIDE = [33, -37], STAND = [27.8, -37];
export const TRAIL = Array.from({ length: 9 }, (_, k) => { const v = k / 8; return [7 + 17 * v, -36 - v + Math.sin(v * 7) * 1.6]; });

const round = (n, [x, z], r, from = 0) => Array.from({ length: n }, (_, k) => { const a = from + k * 2 * Math.PI / n; return [x + Math.cos(a) * r, z + Math.sin(a) * r]; });
/** The three parts of the story, each with five things to find as [x, z] and boulders as [x, z, radius]. */
export const AREAS = [
  { name: 'Forest floor', at: [24, -5], wide: 14, finds: [[14, -3], [22.5, 4.5], [33, -1], [30, -14], [17.5, -14.5]], rocks: [[37, -8, 1.6]] },
  { name: 'Frog pool', at: POOL.slice(0, 2), wide: POOL[2], finds: round(5, POOL, 6.6, .3), rocks: [[-35.5, -21, 1.9], [-15.5, -26, 1.8], [-34, -28, 2.4]] },
  { name: 'Glowing logs', at: [-3, -58], wide: 14, finds: [[-12, -49], [2, -50], [8, -62], [-3, -68], [-14, -63]], rocks: [[-4, -58, 1.5]] },
];
/** Strangler figs, fan palms and tree ferns. */
export const FIGS = [[23.5, -6], [-6, -15], [10, -28], [-41, -10], [39, -22], [34, -52], [-21, -57], [-1, -78], [14, 16], [-20, 13]];
export const PALMS = [[8, -9], [16, 5], [37, 7], [-13, 7], [-22, 7], [26, -20], [21, -28], [-12, -38], [-5, -44], [14, -70], [-26, -70], [-9, 16], [36, -31], [29, 10]];
export const FERNS = [[-10, -3], [6, -15.5], [28, -9], [19, -1], [31, 5], [-12, -9.5], [-37, -17], [-10, -57], [5, -56], [-6, -63], [12, -53], [-30, 6], [13, -21], [3, -73]];

/** The flying fox, from the platform on the ridge to the ground, and where a rider's feet are [v] of the way along. */
export const LIFT = [RIDGE, [-9, -26]];
const along = LIFT[1].map((v, k) => v - LIFT[0][k]), far = Math.hypot(...along);
/** The way it goes, and the way to the rider's left. */
export const WAY = along.map((v) => v / far), LEFT = [WAY[1], -WAY[0]];
export function ride(v) {
  const [x, z] = LIFT[0].map((a, k) => a + along[k] * v), high = bed(...LIFT[0]) + .5;
  return [x, high + (bed(...LIFT[1]) + 1 - high) * v - 4 * v * (1 - v) * .4, z];
}
/** Fruit to catch on the way down: how far along it is, and on which side. */
export const FRUIT = [1, -1, 1, 1, -1, -1, 1, -1].map((side, k) => [.15 + k * .1, side]), REACHED = .45;

/** Everything solid, as [x, z, radius]. */
export const SOLIDS = [...AREAS.flatMap((a) => a.rocks), ...FIGS.map((p) => [...p, 2]), ...PALMS.map((p) => [...p, .3]), ...FERNS.map((p) => [...p, .35]), ...LIFT.map(([x, z], k) => [x + LEFT[0] * 2.4, z + LEFT[1] * 2.4, .4]), [...RING, 1.1]];

const BODY = .5, REACH = [44, 56, -31]; // how far out children can walk
const edge = (x, z) => Math.hypot(x / REACH[0], (z - REACH[2]) / REACH[1]);
/** Can the hero stand here? */
export const free = (x, z) => edge(x, z) < 1 && SOLIDS.every(([a, b, r]) => Math.hypot(x - a, z - b) >= r + BODY);
/** Keeps the hero out of solid things and inside the forest. */
export function keepIn(p) {
  for (const [x, z, r] of SOLIDS) {
    const dx = p.x - x, dz = p.z - z, d = Math.hypot(dx, dz) || .01;
    if (d < r + BODY) { const k = (r + BODY - d) / d; p.x += dx * k; p.z += dz * k; }
  }
  const out = edge(p.x, p.z);
  if (out > 1) { p.x /= out; p.z = (p.z - REACH[2]) / out + REACH[2]; }
  return p;
}

const onto = ([x, z]) => [x, z + .98]; // the side of a trunk that children see
/** Animals to meet, as in outback.js. Every fact here is true. */
export const ANIMALS = {
  cassowary: { name: 'cassowary', icon: '🐦', at: [3, -22], up: 0, round: 2, pace: 1, fact: 'A cassowary swallows fruit whole and drops the seeds far away. That is how it plants new trees.' },
  treeroo: { name: 'tree-kangaroo', icon: '🦘', at: onto(FIGS[2]), up: 3, round: 0, pace: 0, turn: Math.PI, fact: 'A tree-kangaroo can walk along a branch, one back foot at a time. It climbs down a trunk bottom first.' },
  ratroo: { name: 'musky rat-kangaroo', icon: '🐹', at: [17, -21.5], up: 0, round: 1.4, pace: 1.6, fact: 'This is the smallest cousin of the kangaroos. It runs on all four feet instead of hopping.' },
  flyingfox: { name: 'spectacled flying fox', icon: '🦇', at: [0, -36], up: 6.5, round: 6, pace: 3.8, fact: 'Flying foxes are bats. They carry pollen from flower to flower, which helps the forest to grow.' },
  butterfly: { name: 'Ulysses butterfly', icon: '🦋', at: [9.5, 2], up: 1.5, round: 1.7, pace: 1.3, fact: 'The top of its wings is bright blue, but underneath they are brown. When it shuts them, it is hard to see.' },
  frog: { name: 'white-lipped tree frog', icon: '🐸', at: [-13.4, -17.5], up: 0, round: 0, pace: 0, turn: .9, fact: 'This is one of the biggest tree frogs in the world. Round pads on its toes help it to hold on to leaves.' },
  dragon: { name: "Boyd's forest dragon", icon: '🦎', at: onto(FIGS[1]), up: 3.3, round: 0, pace: 0, turn: Math.PI, fact: 'Most lizards lie in the sun to get warm. This one hardly ever does. It sits on a tree and waits for lunch to walk past.' },
  platypus: { name: 'platypus', icon: '🦆', at: [-25, -15], up: 0, round: 2.4, pace: 1, swims: true, fact: 'A platypus shuts its eyes under the water. Its bill can feel the tiny bits of electricity that its food makes.' },
};
/** Where an animal is at time [t]: [x, y, z, the way it faces]. */
export function where(id, t) {
  const { at: [x, z], up, round, pace, turn, swims } = ANIMALS[id], a = round ? t * pace / round : 0, px = x + Math.cos(a) * round, pz = z + Math.sin(a) * round;
  return [px, (swims ? WATER - .16 : bed(px, pz) + up) + (up && round ? Math.sin(t * .7) * .4 : 0), pz, round ? -a : turn];
}

/** What the guide says before and after each part. */
export const STORY = [
  { says: 'Welcome to the rainforest! I come here to paint, because it has every green there is.\n\nA cyclone knocked down some of the big trees. Now the sun can get in, so it is time for the little ones to grow. Five seedlings are stuck under broken branches on the forest floor. Answer a question to set each one free!',
    after: 'Up they go! One day, somebody will sit in their shade.\n\nCan you hear that? No? Neither can I. The frogs should be singing by now.' },
  { says: 'The frog pool is on the left, under the waterfall. Five frogs are hiding, because the storm gave them a fright. Answer a question to cheer each one up. It is starting to rain, and frogs love rain!\n\nAlways ask a grown-up before you go near a real creek up here. Crocodiles like creeks too.',
    after: 'What a choir! Every kind of frog has its own call, so they can find each other in the dark.\n\nSpeaking of the dark, the sun is going down. There is something I want to show you.' },
  { says: 'Walk straight ahead, past the big fig trees, to the fallen logs. Some mushrooms in the rainforest glow in the dark. It is true! The storm covered five patches of them with leaves. Clear the leaves away, and watch.',
    after: 'Oh, look at that. I have never mixed a green that good.\n\nHang on. Somebody has left a trail of leaves, off to the right, and every one is tied in a knot. Follow them!' },
];

/** Words for the panels, and where the way in is on the island. */
export const SAY = {
  ...DOORS.rainforest,
  tips: ['Follow the arrow, or tap where you want to go.', 'Follow the arrow, or click where you want to go.'], puff: 0x9c8a5a,
  story: 'After the cyclone', more: 'Listen to that! The forest is happy today. Where shall we go?', idle: 'Just look around',
  open: 'Help here', goal: 'Look for the beams of light', look: 'See where to go next', kind: 'rainforest', on: 'Walk on', stay: 'Keep exploring',
  won: 'You did it!', again: 'All five, once more!', thanks: 'Lovely work. The whole forest says thank you!',
  shy: 'the tangle of vines', clue: 'Follow the knotted leaves', follow: 'Follow the leaves',
  lift: 'Ride the flying fox',
};
