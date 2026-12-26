import { SWING } from './layout.js';

// What the things on the child's own island do when they are used. No drawing
// and no three.js here, so every ride can be tested: [x, y, z] is from the
// middle of the thing, and u goes from 0 to 1.
const hop = (u, high) => Math.sin(u * Math.PI) * high;
/** From the ground in front, up to [y], then [stay] for a while and back down. */
const upTo = (y, stay, edge = .18) => (u) => {
  if (u < edge) { const k = u / edge; return [0, y * k + hop(k, 1.4), 2.3 * (1 - k)]; }
  if (u > 1 - edge) { const k = (u - 1 + edge) / edge; return [0, y * (1 - k) + hop(k, 1.2), 2.3 * k]; }
  return stay((u - edge) / (1 - 2 * edge));
};
const every = (n, run) => Array.from({ length: n }, (_, k) => [.18 + (k + .5) / n * .64, (on) => run(on, k)]);
const TUNE = [262, 330, 392, 440, 392, 523, 440, 392, 330, 262];
const swing = (u) => Math.sin(u * Math.PI * 7) * Math.sin(u * Math.PI) * .8;

export const PLACES = [
  ['Nepal', 'Nepal is the only country with a flag that is not a rectangle.'],
  ['Brazil', 'Brazil touches every other country in South America except two: Chile and Ecuador.'],
  ['Canada', 'Canada has a longer coastline than any other country.'],
  ['Mongolia', 'Mongolia has more horses than people.'],
  ['New Zealand', 'A kiwi lays an egg that is huge for her size: about a fifth of what she weighs.'],
  ['Egypt', 'The Great Pyramid in Egypt is more than 4500 years old.'],
  ['Kenya', 'The equator runs right through Kenya. You could stand with one foot in each half of the world.'],
  ['Japan', 'Japan is made of thousands of islands.'],
];
export const HEAVENS = [
  ['The Moon', 'The same side of the Moon always faces the Earth.'],
  ['Jupiter', 'Jupiter is so big that 11 Earths would fit side by side across it.'],
  ['Venus', 'Venus turns so slowly that one spin takes longer than its whole year.'],
  ['Saturn', 'The rings of Saturn are made mostly of pieces of ice.'],
  ['The Sun', 'Light from the Sun takes about eight minutes to reach us. Never look straight at the Sun.'],
  ['The Southern Cross', 'These stars are on the Australian flag. They have helped people find south at night.'],
];
export const BONES = [
  ['Muttaburrasaurus', 'This plant eater was named after Muttaburra, the town in Queensland near where it was found.'],
  ['Australovenator', 'A fast hunter with huge claws. Its bones were found near Winton in Queensland.'],
  ['Living dinosaurs', 'Birds are the living relatives of dinosaurs. That makes a magpie a kind of dinosaur!'],
];
const PUNS = [
  ['Page 12', 'Why was the maths book sad? It had too many problems.'],
  ['Page 30', 'What is a bookworm\u2019s favourite snack? Anything it can digest a chapter at a time.'],
  ['Page 7', 'Why did the full stop break up with the comma? It wanted the sentence to end.'],
];

/**
 * Each is { text, long, path, act, at }: a ride for the hero with things that
 * happen on the way, or { text, go(on) } for something quicker, or { text,
 * read } for facts to turn over. [on] is what main.js lets them do.
 */
export const USES = {
  home_trampoline: { text: 'Have a bounce', long: 5.2, path: upTo(.8, (u) => [0, .8 + Math.abs(Math.sin(u * Math.PI * 5)) * (1.6 + u * 1.6), 0]), at: every(5, (on, k) => { on.sfx('boing'); on.puff(0xffffff, .9); if (k === 3) on.move('flip'); }) },
  home_pool: { text: 'Make a splash', long: 4.2, act: 'swim', path: upTo(.12, () => [0, .12, 0]), at: [[.18, (on) => { on.sfx('splash'); on.puff(0x8fe3ff, .8, 40); }], ...every(3, (on) => on.puff(0xbff1ff, .7, 16))] },
  home_marimba: { text: 'Play a tune', long: 5, path: upTo(.75, (u) => [-1.25 + 2.5 * Math.floor(u * 9.99) / 9, .75 + Math.abs(Math.sin(u * 9.99 * Math.PI)) * .45, 0]), at: every(10, (on, k) => { on.tone(TUNE[k]); on.puff(0xffd23f, 1.1, 4); }) },
  home_podium: { text: 'Take a bow', long: 5.6, act: 'champion', path: upTo(1.15, () => [0, 1.15, 0]), at: [[.2, (on) => on.sfx('unlock')], ...every(4, (on, k) => on.puff([0xffd23f, 0xff6b9d, 0x4dabff, 0x6fe3a0][k], 3, 26))] },
  home_slide: { text: 'Go down the slide', long: 2.8, act: 'sit', path: (u) => (u < .4 ? [0, 1.45 * u / .4 + hop(u / .4, .9), 2.3 - 2.8 * u / .4] : u < .75 ? [0, 1.45 - 1.3 * (u - .4) / .35, -.5 + 1.7 * (u - .4) / .35] : [0, .15 * (1 - u) / .25, 1.2 + 1.3 * (u - .75) / .25]), at: [[.4, (on) => on.sfx('whoosh')], [.76, (on) => on.puff(0xffffff, .2, 12)]] },
  home_swing: { text: 'Have a swing', long: 6.5, act: 'sit', swing, path: (u) => { const k = Math.min(1, u * 12, (1 - u) * 12), a = swing(u); return [0, k * (SWING.high - Math.cos(a) * (SWING.rope + .3) + .02) , k * Math.sin(a) * SWING.rope + (1 - k) * 2.3]; }, at: [[.3, (on) => on.sfx('whoosh')], [.6, (on) => on.sfx('whoosh')]] },
  home_balloon: { text: 'Float up high', go: (on) => { on.fly(16, 5); on.sfx('whoosh'); } },
  home_tent: { text: 'Have a nap', go: (on) => on.move('nap') },
  home_cricket: { text: 'Bowl a ball', go: (on) => { on.move('bowl'); on.later(1.2, () => { on.sfx('correct'); on.say('Howzat!', 'Straight through to the stumps.'); }); } },
  home_pond: { text: 'Feed the ducks', go: (on) => { on.puff(0xf0dfa0, .5, 14); [0, .25, .7].forEach((s) => on.later(s, () => on.cry('creature'))); on.say('Quack!', 'Oats and peas are better for ducks than bread.'); } },
  home_bbq: { text: 'Cook a sausage', go: (on) => { [0, .4, .8].forEach((s) => on.later(s, () => on.puff(0xcfcfd6, 1.9, 8))); on.sfx('popup'); on.say('Sizzle!', 'Onion or no onion?'); } },
  home_line: { text: 'Give it a spin', go: (on) => { on.spin(3); on.sfx('whoosh'); } },
  home_mill: { text: 'Pump some water', go: (on) => { on.puff(0x8fe3ff, .6, 24); on.sfx('whoosh'); on.say('Glug, glug!', 'The wind lifts water from deep underground.'); } },
  home_dunny: { text: 'Knock on the door', go: (on) => { on.tone(196); on.later(.25, () => on.tone(196)); on.later(1, () => { on.cry('creature'); on.say('Occupied!', 'Somebody is in there.'); }); } },
  home_ute: { text: 'Beep the horn', go: (on) => { on.tone(294); on.tone(370); on.later(.35, () => { on.tone(294); on.tone(370); }); on.puff(0xcfcfd6, .5, 10); } },
  home_frog_pond: { text: 'Listen to the frogs', go: (on) => { [0, .35, .7, 1.2].forEach((s, k) => on.later(s, () => { on.tone([196, 247, 175, 262][k]); on.puff(0x8fe3ff, .4, 6); })); on.say('Ribbit!', 'It is mostly male frogs that call.'); } },
  home_tree_fern: { text: 'Rest in the shade', go: (on) => { on.puff(0x7cc24e, 2, 14); on.move('nap'); } },
  home_glow_log: { text: 'Watch it glow', go: (on) => { [0, .3, .6, .9].forEach((s, k) => on.later(s, () => { on.tone([523, 659, 784, 1047][k]); on.puff(0xb8ffce, 1.1, 14); })); } },
  home_ice_lanterns: { text: 'Light the lanterns', go: (on) => { [0, .3, .6].forEach((s, k) => on.later(s, () => { on.tone([392, 523, 659][k]); on.puff(0xffd23f, 1, 12); })); } },
  home_cave_crystals: { text: 'Tap the crystals', go: (on) => [0, .25, .5, .75, 1].forEach((s, k) => on.later(s, () => { on.tone([523, 784, 659, 988, 1047][k]); on.puff([0xb07cff, 0x7fd6ff, 0xff9fca][k % 3], 1.2, 10); })) },
  home_wildflowers: { text: 'Water the flowers', go: (on) => { on.puff(0x8fe3ff, 1.4, 26); on.later(.6, () => on.puff(0xff9fca, .8, 20)); on.sfx('popup'); } },
  home_fish_tank: { text: 'Feed the fish', go: (on) => { on.puff(0xffc21a, 1.5, 10); on.sfx('popup'); on.say('Gulp!', 'Most fish have no eyelids, so they rest with their eyes open.'); } },
  home_star_dome: { text: 'Find the stars', read: HEAVENS },
  home_globe: { text: 'Spin the globe', spin: 4, read: PLACES },
  home_telescope: { text: 'Look through it', read: HEAVENS },
  home_dinosaur: { text: 'Study the bones', read: BONES },
  home_books: { text: 'Read a page', read: PUNS },
};
