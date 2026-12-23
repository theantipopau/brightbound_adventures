// The shape of the reef and where everything is. Run `npm test` after changing
// it. Heights are in metres from the sandy clearing where children arrive.
export const TOP = 13; // as high as a swimmer can go, just under the surface
export const ARRIVE = [0, 3], HOST = [3.4, -1.6], RING = [-4.2, 3.4];

const smooth = (a, b, v) => { const t = Math.min(1, Math.max(0, (v - a) / (b - a))); return t * t * (3 - 2 * t); };
/** The height of the sea floor. It falls away past the drop-off, to the wreck. */
export function bed(x, z) {
  const dunes = .32 * Math.sin(x * .23 + z * .06) + .26 * Math.sin(z * .19 + 1) - .3;
  const garden = 1.8 * Math.exp(-((x + 25) ** 2 + (z + 7) ** 2) / 190);
  return dunes + garden - 15 * smooth(23, 37, -z + 2.5 * Math.sin(x * .14));
}

/**
 * The three parts of the story. Each has five clams to open, as [x, z], and
 * rocks to swim around, as [x, z, radius].
 */
export const AREAS = [
  { name: 'Coral garden', at: [-25, -7], wide: 15,
    finds: [[-17, -2], [-29.5, -1.5], [-34.5, -11.5], [-24, -16.5], [-13.5, -11.5]],
    rocks: [[-23.5, -7.5, 3], [-29.5, -8, 1.9], [-18.5, -14.5, 2.1], [-31, 4.5, 2.5], [-38, -4.5, 2.4], [-30, -20.5, 2.6], [-20, 5, 2]] },
  { name: 'Sea grass meadow', at: [25, -5], wide: 14,
    finds: [[15.5, -4], [25.5, 3], [33.5, -4.5], [28.5, -14], [18.5, -13]],
    rocks: [[36.5, 3, 2.2], [12, -16, 2.2], [23.5, -6, 1.5], [35, -14, 2.4], [17, 5.5, 1.8]] },
  { name: 'Old wreck', at: [2, -46], wide: 17,
    finds: [[-12, -40], [-8, -53], [6, -55], [17, -49], [13.5, -38.5]],
    rocks: [[-18.5, -47, 3], [23, -42, 2.8], [-3, -36, 1.8], [12, -56, 1.9], [-14, -56, 2.2]] },
];
export const WRECK = [3, -46];

/** Where Smudge hides, where the hero stands for the battle, and the ink that leads there. */
export const HIDE = [-30.6, -38], STAND = [-25.4, -38];
export const INK = Array.from({ length: 13 }, (_, k) => { const v = k / 12; return [-9 - 15 * v, -44 + 5.4 * v + Math.sin(v * 9) * 1.3]; });

/** Everything solid, as balls: [x, y, z, radius]. */
export const SOLIDS = [
  ...AREAS.flatMap((a) => a.rocks.map(([x, z, r]) => [x, bed(x, z) + r * .15, z, r])),
  ...[-8, -4, 0, 4, 8].map((d) => [WRECK[0] + d, bed(WRECK[0] + d, WRECK[1]) + 1.4, WRECK[1], Math.abs(d) > 5 ? 2 : 3]),
];

const LOW = .15, BODY = .7, MIDDLE = 1; // how a swimmer fits
/** Keeps a swimmer above the sand, under the surface, out of rocks and inside the reef. */
export function keepIn(p) {
  for (const [x, y, z, r] of SOLIDS) {
    const dx = p.x - x, dy = p.y + MIDDLE - y, dz = p.z - z, d = Math.hypot(dx, dy, dz) || .01, room = r + BODY;
    if (d < room) { const k = (room - d) / d; p.x += dx * k; p.y += dy * k; p.z += dz * k; }
  }
  const out = Math.hypot(p.x / 44, (p.z + 20) / 42);
  if (out > 1) { p.x /= out; p.z = (p.z + 20) / out - 20; }
  p.y = Math.min(TOP, Math.max(p.y, bed(p.x, p.z) + LOW));
  return p;
}

/**
 * Animals to meet. Each swims round [x, z] in a ring [round] wide, [up] above
 * the sand. Every fact here is true.
 */
export const ANIMALS = {
  clownfish: { name: 'clownfish', icon: '🐠', at: [-10, -6], up: 1.5, round: .5, pace: .6, fact: 'Slimy skin keeps a clownfish safe from the stings of the anemone it lives in.' },
  turtle: { name: 'green turtle', icon: '🐢', at: [-6, -15], up: 3.4, round: 5, pace: 1.3, fact: 'Grown-up green turtles eat mostly sea grass and seaweed.' },
  clam: { name: 'giant clam', icon: '🐚', at: [-36, 1.5], up: 0, round: 0, pace: 0, fact: 'A giant clam can weigh more than 200 kilograms. That is as heavy as two or three grown-ups.' },
  dugong: { name: 'dugong', icon: '🌿', at: [22, -1], up: 1, round: 3.4, pace: .7, fact: 'Dugongs eat sea grass. They pull up whole plants and leave long trails in the sand.' },
  shark: { name: 'epaulette shark', icon: '🦈', at: [9, -9], up: .32, round: 2.4, pace: .6, fact: 'An epaulette shark can walk over the reef on its fins when the tide is out.' },
  manta: { name: 'manta ray', icon: '🌊', at: [2, -28], up: 11, round: 9, pace: 2, fact: 'Manta rays have no sting. They eat plankton, some of the smallest food in the sea.' },
  cod: { name: 'potato cod', icon: '🐟', at: [-10, -46], up: 2.4, round: 2.6, pace: .8, fact: 'A potato cod is named after the dark patches on its skin, which are shaped like potatoes.' },
  octopus: { name: 'octopus', icon: '🐙', at: [8.5, -41], up: .1, round: 0, pace: 0, fact: 'An octopus has three hearts and blue blood.' },
};
/** Where an animal is at time [t]: [x, y, z, the way it faces]. */
export function where(id, t) {
  const { at: [x, z], up, round, pace } = ANIMALS[id], a = round ? t * pace / round : .6;
  const px = x + Math.cos(a) * round, pz = z + Math.sin(a) * round;
  // Tall enough to clear the highest sand in its ring.
  return [px, bed(px, pz) + up + (round > 1 ? Math.sin(t * .5) * .3 * Math.min(1, up) : 0), pz, round ? -a : .5];
}

/** What Pip says before and after each part. */
export const STORY = [
  { says: 'This reef was a rainbow once. Then the storm washed ink into the sea, and the colours faded.\n\nFive glowing clams in the coral garden have kept their colours safe inside. Answer a question to open each one!',
    after: 'The garden remembers its colours! Look, the fish are coming home.\n\nNow for the sea grass. The dugong is hungry, and there is nothing green to eat.' },
  { says: 'The meadow is past the sand, to the right. Five clams are hiding in the grey grass. Open them, and it will grow green again.',
    after: 'Breakfast time for the dugong! Listen to that happy munching.\n\nThere is one place left. It is down the drop-off, where the old wreck is. The water is deep blue there, but you can breathe as long as you like.' },
  { says: 'The old wreck is at the bottom of the drop-off, straight ahead and down. Its five clams are the last ones. I will be cheering for you!',
    after: 'Every colour is home, and the whole reef is singing. You did it!\n\nI found something odd by the wreck. It is a trail of ink. Follow it, and find out who left it!' },
];

/** Words for the panels, and where the way in is on the island. */
export const SAY = {
  title: 'The reef', scene: 'Reef', swims: true, zone: 'story-springs', colour: '#126a9c', gate: [1.3, 0], from: [0, -1.5], stand: [1.3, 3], near: 5, go: 'Dive to the reef',
  tips: ['Hold Up and Down to swim higher and deeper.', 'Space swims up. C swims down.'],
  story: 'The lost colours', more: 'Some clams have made new pearls. Where shall we look today?', idle: 'Just swim',
  open: 'Open the clam', goal: 'Open the glowing clams', look: 'Look for new pearls', kind: 'reef', on: 'Swim on', stay: 'Keep swimming',
  won: 'The colours are back!', again: 'Five more pearls!', thanks: 'The reef is shining. Thank you for looking after it!',
  shy: 'the shy cuttlefish', clue: 'Follow the trail of ink', follow: 'Follow the ink',
};
