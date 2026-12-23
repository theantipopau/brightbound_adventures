// The shape of the high country and where everything is. Run `npm test` after
// changing it.
export const ARRIVE = [0, 7], HOST = [3.4, 1.8], RING = [-5.6, 8];

const smooth = (a, b, v) => { const t = Math.min(1, Math.max(0, (v - a) / (b - a))); return t * t * (3 - 2 * t); };
const gap = (x, z, [a, b]) => Math.hypot(x - a, z - b);

export const LAKE = [-25, -13, 10.5]; // the middle, and how wide the ice is
export const LODGE = [-9.5, -3.5];
export const TOP = [0, -74]; // of the mountain
export const onIce = (x, z) => gap(x, z, LAKE) < LAKE[2];

/** The height of the snow. */
export function bed(x, z) {
  const drifts = .5 * Math.sin(x * .15 + z * .06) + .35 * Math.sin(z * .13 + 2 + Math.sin(x * .07)) + .25 * Math.sin((x + z) * .1);
  const flat = smooth(10.5, 17, gap(x, z, LAKE)) * smooth(4, 9, gap(x, z, LODGE)) * smooth(4, 10, gap(x, z, HIDE)) * smooth(4, 10, gap(x, z, STAND));
  return drifts * flat + 17 * Math.exp(-(x * x / 620 + (z - TOP[1]) ** 2 / 700));
}

/** Where Drift hides, where the hero stands for the battle, and the snowballs that lead there. */
export const HIDE = [33, -37], STAND = [27.8, -37];
export const TRAIL = Array.from({ length: 9 }, (_, k) => { const v = k / 8; return [7 + 17 * v, -34 - 3 * v + Math.sin(v * 7) * 1.6]; });

const round = (n, [x, z], r, from = 0) => Array.from({ length: n }, (_, k) => { const a = from + k * 2 * Math.PI / n; return [x + Math.cos(a) * r, z + Math.sin(a) * r]; });
/** The three parts of the story, each with five things to find as [x, z] and boulders as [x, z, radius]. */
export const AREAS = [
  { name: 'Snow gum woods', at: [24, -7], wide: 14,
    finds: [[14, -3], [22.5, 4.5], [33, -1], [30, -14], [17.5, -14.5]],
    rocks: [[23.5, -6, 1.9], [37, -9, 2.3], [28.5, 7.5, 1.5], [11.5, -11, 1.3]] },
  { name: 'Frozen lake', at: LAKE.slice(0, 2), wide: LAKE[2], finds: round(5, LAKE, 7.2, .3), rocks: [[LAKE[0], LAKE[1], 1.7]] },
  { name: 'Ski run', at: [0, -55], wide: 15, finds: [[-6.5, -38], [6.5, -45], [-6.5, -52], [6.5, -60], [-5, -68]], rocks: [[-21, -50, 2.2], [17, -61, 2.4], [14, -51, 1.5]] },
];
export const TREES = [[-10, -18], [9, -21], [22, -23], [39, -21], [-39, -23], [-36, 2], [38, 4], [27, 13], [-24, -31], [-29, -44], [24, -50], [16, 8], [28, -8.5], [20, .5]];

/** The ski lift, from the bottom to the top, and its towers. */
export const LIFT = [[-15, -29], [-13, -74]];
export const TOWERS = [.08, .36, .64, .92].map((v) => LIFT[0].map((a, k) => a + (LIFT[1][k] - a) * v));
/** Where a cabin's floor is, [v] of the way up. It starts and ends by the ground. */
export function ride(v) {
  const [x, z] = LIFT[0].map((a, k) => a + (LIFT[1][k] - a) * v);
  return [x, bed(x, z) + .35 + 2.4 * smooth(0, .15, Math.min(v, 1 - v)), z];
}
/** Skiing: pairs of poles to go between, and where the run ends. */
export const GATES = Array.from({ length: 8 }, (_, k) => [Math.sin(k * 1.15 + .6) * 4.4, -67 + k * 4.8]), END = -26, WIDE = 2.1;

/** Everything solid, as [x, z, radius]. */
export const SOLIDS = [...AREAS.flatMap((a) => a.rocks), ...TREES.map((p) => [...p, .5]), ...TOWERS.map((p) => [...p, .5]), [...LODGE, 3.6], [...RING, 1.1]];

const BODY = .5, REACH = [44, 56, -31]; // how far out children can walk
const edge = (x, z) => Math.hypot(x / REACH[0], (z - REACH[2]) / REACH[1]);
/** Can the hero stand here? */
export const free = (x, z) => edge(x, z) < 1 && SOLIDS.every(([a, b, r]) => Math.hypot(x - a, z - b) >= r + BODY);
/** Keeps the hero out of solid things and inside the snow. */
export function keepIn(p) {
  for (const [x, z, r] of SOLIDS) {
    const dx = p.x - x, dz = p.z - z, d = Math.hypot(dx, dz) || .01;
    if (d < r + BODY) { const k = (r + BODY - d) / d; p.x += dx * k; p.z += dz * k; }
  }
  const out = edge(p.x, p.z);
  if (out > 1) { p.x /= out; p.z = (p.z - REACH[2]) / out + REACH[2]; }
  return p;
}

/** Animals to meet, as in outback.js. Every fact here is true. */
export const ANIMALS = {
  wombat: { name: 'wombat', icon: '🐻', at: [6.5, -14.5], up: 0, round: 1.8, pace: .6, fact: 'A wombat does poos shaped like cubes. No other animal is known to do that.' },
  possum: { name: 'mountain pygmy possum', icon: '🐭', at: [24, -18.5], up: 0, round: 1, pace: .6, fact: 'People only knew this possum from fossils. Then, in 1966, a live one turned up in a ski hut.' },
  lyrebird: { name: 'lyrebird', icon: '🦚', at: [-4, -25], up: 0, round: 1.4, pace: .7, fact: 'A lyrebird copies the songs of other birds. Some have copied camera clicks and car alarms.' },
  echidna: { name: 'echidna', icon: '🦔', at: [-14, 11.5], up: 0, round: 1.3, pace: .4, fact: 'An echidna lays an egg and carries it in a pouch. The baby is called a puggle.' },
  dingo: { name: 'dingo', icon: '🐕', at: [14, -27.5], up: 0, round: 2.2, pace: 1.8, fact: 'Dingoes do not bark much. They howl to tell each other where they are.' },
  wallaby: { name: 'wallaby', icon: '🦘', at: [-35, -32], up: 0, round: 2.2, pace: 2.4, hop: .8, fact: 'A mother wallaby can make two kinds of milk at once, for a newborn and for an older joey.' },
  rat: { name: 'broad-toothed rat', icon: '🐀', at: [-21, 5], up: 0, round: 1.5, pace: 1, fact: 'Broad-toothed rats make tunnels under the snow and eat grass down there all winter.' },
  cockatoo: { name: 'yellow-tailed black cockatoo', icon: '🐦‍⬛', at: [17, -19], up: 6, round: 6, pace: 3.8, fact: 'A black cockatoo can tear open a tree trunk with its beak to reach the grubs inside.' },
};
/** Where an animal is at time [t]: [x, y, z, the way it faces]. */
export function where(id, t) {
  const { at: [x, z], up, round, pace, hop = 0 } = ANIMALS[id], a = t * pace / round, px = x + Math.cos(a) * round, pz = z + Math.sin(a) * round;
  return [px, bed(px, pz) + up + hop * Math.abs(Math.sin(t * 4)) + (up ? Math.sin(t * .7) * .4 : 0), pz, -a];
}

/** What the guide says before and after each part. */
export const STORY = [
  { says: 'Brr! Welcome to the high country. A blizzard came through last night.\n\nFive burrows in the snow gum woods are snowed in, and somebody lives in each one. Answer a question to dig out each door!',
    after: 'Five doors dug out, and five warm lights on. Everybody is safe and cosy.\n\nNow for the lake. It is frozen, but the blizzard blew out all the lanterns.' },
  { says: 'The frozen lake is on the left. Light the five lanterns on the ice. You will slide, so steer early!\n\nI checked this ice, and it is very thick. Never walk on a real frozen lake by yourself.',
    after: 'Look at it glow! Have a skate whenever you like.\n\nThere is one job left, and it is the best one. The ski run!' },
  { says: 'The mountain is straight ahead. The blizzard knocked down five flags on the ski run. Climb up, or ride the ski lift, and stand each one up again. Then you can ski!',
    after: 'The run is open! Go to the top and ski down whenever you like.\n\nThat is odd. Big snowballs are rolling off to the right of the mountain. Somebody made those. Follow them!' },
];

/** Words for the panels, and where the way in is on the island. */
export const SAY = {
  title: 'The high country', scene: 'Snow', zone: 'puzzle-peaks', colour: '#2b69a3', gate: [-9.5, -13.6], from: [-8, -10.5], near: 3.6, go: 'Fly to the high country',
  tips: ['Follow the arrow, or tap where you want to go.', 'Follow the arrow, or click where you want to go.'], puff: 0xffffff,
  story: 'After the blizzard', more: 'What a day to be outside! Where shall we go?', idle: 'Just look around',
  open: 'Help here', goal: 'Look for the beams of light', look: 'See where to go next', kind: 'mountain', on: 'Walk on', stay: 'Keep exploring',
  won: 'You did it!', again: 'All five, once more!', thanks: 'Good as new. Thank you for looking after the mountain!',
  shy: 'the big snowdrift', clue: 'Follow the snowballs', follow: 'Follow the snowballs',
  lift: 'Ride the ski lift', ski: 'Ski down',
};
