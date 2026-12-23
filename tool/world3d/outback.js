// The shape of the red centre and where everything is. Run `npm test` after
// changing it. Behind the camera is north, so the sky turns the right way.
export const ARRIVE = [0, 7], HOST = [3.4, 1.8], RING = [-5.6, 8];

const smooth = (a, b, v) => { const t = Math.min(1, Math.max(0, (v - a) / (b - a))); return t * t * (3 - 2 * t); };
const gap = (x, z, [a, b]) => Math.hypot(x - a, z - b);

/** The cave: its middle, how far the walls are, and which way its mouth looks. */
export const CAVE = { at: [25, -12], wide: 12.2, mouth: Math.atan2(.714, -.7) };
export const WATER = [13, 12, 3.4]; // the waterhole
export const HILL = [2, -45]; // the hill with the telescopes
export const inCave = (x, z) => gap(x, z, CAVE.at) < CAVE.wide + .4;

/** The height of the sand. */
export function bed(x, z) {
  const dunes = .55 * Math.sin(x * .16 + z * .05) + .4 * Math.sin(z * .14 + 1 + Math.sin(x * .06)) + .3 * Math.sin((x - z) * .09);
  const flat = smooth(11, 21, gap(x, z, CAVE.at)) * smooth(3, 8, gap(x, z, WATER)) * smooth(3, 8, gap(x, z, [-29.5, -33]));
  return dunes * flat + 3 * Math.exp(-((x - HILL[0]) ** 2 + (z - HILL[1]) ** 2) / 210) - .9 * (1 - smooth(1.5, 4.6, gap(x, z, WATER)));
}

const round = (n, [x, z], r, from = 0) => Array.from({ length: n }, (_, k) => { const a = from + k * 2 * Math.PI / n; return [x + Math.cos(a) * r, z + Math.sin(a) * r]; });
/** The three parts of the story, each with five things to find as [x, z] and rocks as [x, z, radius]. */
export const AREAS = [
  { name: 'Red plain', at: [-23, -6], wide: 14,
    finds: [[-14, -2], [-23.5, 3], [-33, -5], [-27.5, -15], [-15.5, -13]],
    rocks: [[-22.5, -6, 1.9], [-35.5, -13, 2.5], [-31, 3.5, 1.6], [-9, -8, 1.4]] },
  { name: 'Crystal cave', at: CAVE.at, wide: CAVE.wide, finds: round(5, CAVE.at, 7.6, CAVE.mouth + Math.PI / 5), rocks: [[25, -12, 1.5]] },
  { name: 'Star hill', at: HILL, wide: 13, finds: [[-8, -41], [-5, -51], [4.5, -53.5], [13, -48], [11.5, -38]], rocks: [[2, -44.5, 1.3], [-13, -47.5, 1.7], [18, -42, 1.9]] },
];
export const TREES = [[-8, -20.5], [-14.5, 11], [22, 16], [-39, -21], [24, -36], [-16, -53], [27, -45], [7, -24]];

/** Where Dusty hides, where the hero stands for the battle, and the puffs of dust that lead there. */
export const HIDE = [-32, -33], STAND = [-26.8, -33];
export const TRAIL = Array.from({ length: 12 }, (_, k) => { const v = k / 11; return [-11 - 13 * v, -42 + 8 * v + Math.sin(v * 9) * 1.2]; });

/** The hill over the cave, as posts all the way round except at its mouth. */
const WALL = round(31, CAVE.at, 14.9, CAVE.mouth).filter((_, k) => k > 1 && k < 30).map((p) => [...p, 2.6]);
/** Everything solid, as [x, z, radius]. */
export const SOLIDS = [...AREAS.flatMap((a) => a.rocks), ...TREES.map((p) => [...p, .55]), WATER, ...WALL, [...RING, 1.1]];

const BODY = .5, REACH = [44, 42, -18]; // how far out children can walk
const edge = (x, z) => Math.hypot(x / REACH[0], (z - REACH[2]) / REACH[1]);
/** Can the hero stand here? */
export const free = (x, z) => edge(x, z) < 1 && SOLIDS.every(([a, b, r]) => Math.hypot(x - a, z - b) >= r + BODY);
/** Keeps the hero out of solid things and inside the desert. */
export function keepIn(p) {
  for (const [x, z, r] of SOLIDS) {
    const dx = p.x - x, dz = p.z - z, d = Math.hypot(dx, dz) || .01;
    if (d < r + BODY) { const k = (r + BODY - d) / d; p.x += dx * k; p.z += dz * k; }
  }
  const out = edge(p.x, p.z);
  if (out > 1) { p.x /= out; p.z = (p.z - REACH[2]) / out + REACH[2]; }
  return p;
}

/** Animals to meet, as in depths.js. A [hop] is how high it jumps. Every fact here is true. */
export const ANIMALS = {
  kangaroo: { name: 'red kangaroo', icon: '🦘', at: [-1, -17], up: 0, round: 4, pace: 3.4, hop: 1.1, fact: 'The red kangaroo is the biggest marsupial in the world. One bound can carry it eight metres.' },
  thorny: { name: 'thorny devil', icon: '🦎', at: [-17, 5.5], up: 0, round: 1.3, pace: .35, fact: 'A thorny devil drinks through its skin. Tiny grooves carry the water from its feet to its mouth.' },
  emu: { name: 'emu', icon: '🪶', at: [3, -31], up: 0, round: 2.6, pace: 1.6, fact: 'A father emu sits on the eggs for about eight weeks, and hardly eats at all in that time.' },
  camel: { name: 'camel', icon: '🐪', at: [18.6, 13], up: 0, round: 0, pace: 0, turn: -1.7, fact: 'Camels came to Australia in the 1800s to carry loads across the desert. A hump stores fat, not water.' },
  perentie: { name: 'perentie', icon: '🐊', at: [-29, 9.5], up: 0, round: 1.8, pace: .6, fact: 'The perentie is the biggest lizard in Australia. It can grow longer than two metres.' },
  eagle: { name: 'wedge-tailed eagle', icon: '🦅', at: [-24, -23], up: 6.5, round: 7, pace: 4, fact: 'The wings of a wedge-tailed eagle can stretch more than two metres from tip to tip.' },
  bilby: { name: 'bilby', icon: '🐰', at: [18, -35], up: 0, round: 1.6, pace: .8, fact: 'A mother bilby has a pouch that opens backwards, so it does not fill with sand when she digs.' },
  bat: { name: 'ghost bat', icon: '🦇', at: CAVE.at, up: 4.4, round: 5, pace: 3, fact: 'Ghost bats rest in caves by day. Their wings are so thin and pale that they look like ghosts at night.' },
};
/** Where an animal is at time [t]: [x, y, z, the way it faces]. */
export function where(id, t) {
  const { at: [x, z], up, round, pace, hop = 0, turn = .5 } = ANIMALS[id], a = round ? t * pace / round : 0;
  const px = x + Math.cos(a) * round, pz = z + Math.sin(a) * round;
  return [px, bed(px, pz) + up + hop * Math.abs(Math.sin(t * 4)) + (up ? Math.sin(t * .7) * .4 : 0), pz, round ? -a : turn];
}

/** What the guide says before and after each part. */
export const STORY = [
  { says: 'A platypus in the desert! I packed plenty of water.\n\nIt rained here last week, so there should be wildflowers everywhere. But a dust storm blew through, and it frightened the rain clouds. Five of them are hiding on the red plain. Answer a question to cheer each one up!',
    after: 'Rain! The seeds were asleep in the sand, just waiting for it. Now look at all those flowers.\n\nThe dust blew into the cave as well. It used to sparkle in there.' },
  { says: 'The cave is in the big red hill on the right. Go in through its mouth. Five crystals are covered in dust, so it is very dark. You have a lantern, and I will wait here.',
    after: 'It sparkles again! The ghost bat says thank you.\n\nThere is one more thing. When the sun goes down, I like to look at the stars from the hill, but the dust has covered my telescopes.' },
  { says: 'Star hill is straight ahead, past the emu. The sun will set as you walk. Clean the five telescopes, and look up each time. The stars are in their real places for this desert on a night in late April.',
    after: 'There they all are! No street lights for hundreds of kilometres, so every star shows.\n\nWait. Can you see little puffs of dust, going down the hill to the left? Somebody is still out there. Follow them!' },
];

/** Words for the panels, and where the way in is on the island. */
export const SAY = {
  title: 'The red centre', scene: 'Outback', zone: 'science-explorers', colour: '#b5502b', gate: [-9.5, -13.6], from: [-8, -10.5], near: 3.6, go: 'Fly to the red centre',
  tips: ['Follow the arrow, or tap where you want to go.', 'Follow the arrow, or click where you want to go.'], puff: 0xd98a5a,
  story: 'After the dust', more: 'It is a lovely day for a walk. Where shall we go?', idle: 'Just look around',
  open: 'Help here', goal: 'Look for the beams of light', look: 'See where to go next', kind: 'desert', on: 'Walk on', stay: 'Keep exploring',
  won: 'You did it!', again: 'All five, once more!', thanks: 'The desert is glad you came back. Thank you for looking after it!',
  shy: 'the little dust storm', clue: 'Follow the puffs of dust', follow: 'Follow the dust',
};

// ---- the night sky ---------------------------------------------------------

/** South at the end of April, a little after eight o'clock, from the middle of Australia. */
export const SKY = { lat: -25, hour: 10.8 };
/** [hours east, degrees north] to a direction: -z is south, -x is east. */
export function toward(ra, dec) {
  const h = (SKY.hour - ra) * Math.PI / 12, d = dec * Math.PI / 180, l = SKY.lat * Math.PI / 180;
  return [Math.cos(d) * Math.sin(h), Math.sin(d) * Math.sin(l) + Math.cos(d) * Math.cos(h) * Math.cos(l), Math.sin(d) * Math.cos(l) - Math.cos(d) * Math.cos(h) * Math.sin(l)];
}
/** Real stars, as [hours, degrees, how faint], and the lines people draw between them. */
export const STARS = [
  { name: 'the Southern Cross', stars: [[12.443, -63.1, .8], [12.519, -57.11, 1.6], [12.795, -59.69, 1.3], [12.252, -58.75, 2.8], [12.356, -60.4, 3.6]], lines: [[0, 1], [2, 3]] },
  { name: 'the Pointers', stars: [[14.66, -60.83, -.3], [14.064, -60.37, .6]], lines: [[0, 1]] },
  { name: 'the Scorpion', stars: [[16.09, -19.81, 2.6], [16.006, -22.62, 2.3], [15.981, -26.11, 2.9], [16.353, -25.59, 2.9], [16.49, -26.43, 1], [16.598, -28.22, 2.8], [16.836, -34.29, 2.3], [16.864, -38.05, 3], [16.91, -42.36, 3.6], [17.203, -43.24, 3.3], [17.622, -43, 1.9], [17.793, -40.13, 3], [17.708, -39.03, 2.4], [17.56, -37.1, 1.6]],
    lines: [[0, 1], [1, 2], [1, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9], [9, 10], [10, 11], [11, 12], [12, 13]] },
  { name: 'the Great Dog', stars: [[6.752, -16.72, -1.4], [6.378, -17.96, 2], [7.14, -26.39, 1.8], [6.977, -28.97, 1.5], [7.402, -29.3, 2.4]], lines: [[0, 1], [0, 2], [2, 3], [2, 4]] },
  { name: 'Orion, the Hunter', stars: [[5.919, 7.41, .5], [5.242, -8.2, .1], [5.419, 6.35, 1.6], [5.533, -.3, 2.2], [5.604, -1.2, 1.7], [5.679, -1.94, 1.8], [5.796, -9.67, 2.1], [5.588, -5.4, 2.8]], lines: [[0, 2], [2, 3], [3, 4], [4, 5], [5, 0], [5, 6], [6, 1], [1, 3]] },
];
