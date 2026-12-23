// The rounds of the mini games that make their own questions, for each year
// level. No drawing here, so every rule can be tested.

export const any = (list) => list[Math.floor(Math.random() * list.length)];
export const between = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
export const mix = (list) => { const out = [...list]; for (let i = out.length - 1; i > 0; i--) { const j = between(0, i); [out[i], out[j]] = [out[j], out[i]]; } return out; };
const signed = (n) => String(n).replace('-', '−');
const spot = ([x, y]) => `(${signed(x)}, ${signed(y)})`;

/** Right answers for bronze, silver and gold. Flutter holds the same numbers. */
export const MEDALS = { dig: [3, 6, 9], rocket: [6, 12, 18], bridge: [3, 6, 9], kite: [8, 16, 24], cave: [3, 6, 9], shadow: [5, 10, 15], stars: [5, 10, 15] };
export const medalsFor = (id, best = 0) => MEDALS[id].filter((n) => best >= n).length;

// ---- kite sort -------------------------------------------------------------

export const SORTS = {
  3: [
    ['What kind of word is it?', { 'Naming word': ['teacher', 'elephant', 'jacket', 'kitchen', 'island', 'pillow'], 'Doing word': ['carry', 'listen', 'bring', 'forget', 'sing', 'eat'], 'Describing word': ['happy', 'enormous', 'tiny', 'noisy', 'hungry', 'wooden'] }],
    ['Is it living?', { Living: ['wattle tree', 'wombat', 'spider', 'grass', 'magpie', 'mushroom'], 'Not living': ['rock', 'bicycle', 'cloud', 'spoon', 'robot', 'river'] }],
    ['Is it even or odd?', { Even: ['8', '14', '30', '46', '52', '70'], Odd: ['7', '13', '25', '39', '51', '87'] }],
  ],
  5: [
    ['What kind of word is it?', { Noun: ['freedom', 'mountain', 'kindness', 'engineer', 'library', 'oxygen'], Verb: ['arrive', 'explain', 'discover', 'believe', 'describe', 'choose'], Adverb: ['quickly', 'carefully', 'often', 'gently', 'never', 'loudly'] }],
    ['What is it at room temperature?', { Solid: ['steel', 'glass', 'wood', 'salt', 'plastic'], Liquid: ['water', 'milk', 'vinegar', 'olive oil', 'orange juice'], Gas: ['oxygen', 'helium', 'carbon dioxide', 'nitrogen', 'air'] }],
    ['Is it a multiple of 3?', { 'Multiple of 3': ['27', '42', '51', '66', '78', '96'], 'Not a multiple': ['25', '32', '47', '58', '76', '91'] }],
    ['Which animal group?', { Mammal: ['dingo', 'dolphin', 'fruit bat', 'platypus', 'wombat'], Bird: ['emu', 'penguin', 'cassowary', 'galah', 'kookaburra'], Reptile: ['goanna', 'sea turtle', 'crocodile', 'gecko', 'taipan'] }],
  ],
  7: [
    ['Is it a prime number?', { Prime: ['2', '17', '29', '41', '53', '61', '97'], 'Not prime': ['9', '21', '39', '51', '57', '87', '91'] }],
    ['Is it a fact or an opinion?', { Fact: ['Canberra is a city', 'Emus lay eggs', 'Ice is frozen water', 'A year has 12 months'], Opinion: ['Canberra is dull', 'Emus look silly', 'Winter is the best', 'Maths is fun'] }],
    ['Can this energy source run out?', { Renewable: ['wind', 'sunlight', 'waves', 'flowing rivers', 'tides'], 'Will run out': ['coal', 'oil', 'natural gas', 'diesel', 'petrol'] }],
    ['Simile or metaphor?', { Simile: ['as brave as a lion', 'It ran like the wind', 'as cold as ice', 'eyes like stars'], Metaphor: ['The sun was an oven', 'Her voice is velvet', 'Time is a thief', 'The road was a ribbon'] }],
  ],
  9: [
    ['Is it a rational number?', { Rational: ['0.75', '√49', '−3', '2/7', '√0.25', '1.333…'], Irrational: ['π', '√2', '√5', '3√7', 'π/4', '√10'] }],
    ['What is it made of?', { Element: ['gold', 'oxygen', 'copper', 'helium', 'iron'], Compound: ['water', 'table salt', 'carbon dioxide', 'methane', 'rust'], Mixture: ['air', 'sea water', 'soil', 'brass', 'milk'] }],
    ['Is its graph a straight line?', { 'Straight line': ['y = 3x', 'y = 5 − x', 'x + y = 8', 'y = x/2', 'y = 4'], 'Not straight': ['y = x²', 'y = 6/x', 'xy = 12', 'y = 2ˣ', 'y = x² − 1'] }],
    ['Which kind of clause is it?', { 'Main clause': ['the storm passed', 'we caught the bus', 'she laughed', 'the bell rang'], 'Subordinate clause': ['because it rained', 'although I was tired', 'when the bell rang', 'if you can swim'] }],
  ],
};
/** One set of kites, already mixed: { ask, bins, kites: [[text, bin]] }. */
export function kites(year, last) {
  const [ask, groups] = any(SORTS[year].filter(([a]) => a !== last)), bins = Object.keys(groups);
  return { ask, bins, kites: mix(bins.flatMap((b, k) => mix(groups[b]).slice(0, 4).map((w) => [w, k]))) };
}

// ---- bridge builder: every length is kept in millimetres --------------------

const PARTS = { 100: '1/10 m', 125: '1/8 m', 200: '1/5 m', 250: '1/4 m', 375: '3/8 m', 400: '2/5 m', 500: '1/2 m', 600: '3/5 m', 750: '3/4 m', 800: '4/5 m' };
export function lengthText(mm, year) {
  const ways = [];
  if (mm % 10 === 0) ways.push(`${mm / 10} cm`);
  if (year > 3 && mm % 10 === 0) ways.push(`${mm / 1000} m`);
  if (year > 5) ways.push(`${mm} mm`);
  if (year > 5 && PARTS[mm]) ways.push(PARTS[mm], PARTS[mm]);
  return any(ways);
}
/** A gap, and planks of which some fit it exactly. */
export function gap(year) {
  const step = { 3: 50, 5: 50, 7: 50, 9: 25 }[year], size = () => (year < 5 ? between(2, 8) * 50 : between(4, 18) * 50 + (step === 25 && Math.random() < .4 ? 25 : 0));
  const fit = Array.from({ length: year < 5 ? 2 : 3 }, size), goal = fit.reduce((a, b) => a + b, 0), planks = [...fit];
  while (planks.length < 5) planks.push(size());
  return { goal, says: year < 5 ? `${goal / 10} cm` : `${goal / 1000} m`, planks: mix(planks).map((mm) => ({ mm, text: lengthText(mm, year) })), fit };
}

// ---- star maps --------------------------------------------------------------

const span = (a, b) => Array.from({ length: b - a + 1 }, (_, k) => a + k);
/** A grid with one star to find: { xs, ys, ask, at, why }. */
export function star(year) {
  if (year < 5) {
    const xs = [...'ABCDE'], at = [any(xs), between(1, 5)];
    return { xs, ys: span(1, 5), at, ask: `Find the star at ${at.join('')}.`, why: `${at.join('')} is in column ${at[0]}, row ${at[1]}.` };
  }
  if (year < 7) {
    const at = [between(0, 5), between(0, 5)];
    return { xs: span(0, 5), ys: span(0, 5), at, ask: `Find the star at ${spot(at)}.`, why: `${spot(at)} is ${at[0]} across and ${at[1]} up.` };
  }
  const grid = { xs: span(-3, 3), ys: span(-3, 3) }, p = () => [between(-3, 3), between(-3, 3)];
  const at = p();
  if (year < 9) {
    if (Math.random() < .65) return { ...grid, at, ask: `Find the star at ${spot(at)}.`, why: `The first number goes across and the second goes up or down.` };
    const from = p(), dx = at[0] - from[0], dy = at[1] - from[1], steps = [dx && `${Math.abs(dx)} ${dx < 0 ? 'left' : 'right'}`, dy && `${Math.abs(dy)} ${dy < 0 ? 'down' : 'up'}`].filter(Boolean);
    if (!steps.length) return star(year);
    return { ...grid, at, ask: `Start at ${spot(from)}. Go ${steps.join(' and ')}.`, why: `You land on ${spot(at)}.` };
  }
  const kind = between(0, 2);
  if (!kind) {
    const x = Math.random() < .5, from = x ? [at[0], -at[1]] : [-at[0], at[1]];
    if (from.join() === at.join()) return star(year);
    return { ...grid, at, ask: `Reflect ${spot(from.map((n) => n || 0))} in the ${x ? 'x' : 'y'}\u00a0axis. Where does it land?`, why: `The ${x ? 'second' : 'first'} number changes sign, so it is ${spot(at)}.` };
  }
  if (kind === 1) {
    const dx = between(-Math.min(3 - at[0], at[0] + 3), Math.min(3 - at[0], at[0] + 3)), dy = between(-Math.min(3 - at[1], at[1] + 3), Math.min(3 - at[1], at[1] + 3));
    if (!dx && !dy) return star(year);
    return { ...grid, at, ask: `Which star is halfway between ${spot([at[0] - dx, at[1] - dy])} and ${spot([at[0] + dx, at[1] + dy])}?`, why: `Halfway is the mean of each pair of numbers: ${spot(at)}.` };
  }
  const m = any([-2, -1, 2]), c = at[1] - m * at[0];
  if (Math.abs(c) > 5 || !c) return star(year);
  return { ...grid, at, ask: `Which star is on the line y = ${m === -1 ? '−' : signed(m)}x ${c < 0 ? '−' : '+'} ${Math.abs(c)}, where x = ${signed(at[0])}?`, why: `When x = ${signed(at[0])}, y = ${signed(at[1])}.` };
}

// ---- shape shadows -----------------------------------------------------------

/** What each solid looks like from the front and from above. */
export const SOLIDS = {
  cube: ['square', 'square'], ball: ['circle', 'circle'], cylinder: ['rectangle', 'circle'], cone: ['triangle', 'circle'],
  pyramid: ['triangle', 'square'], 'hexagonal prism': ['rectangle', 'hexagon'], 'triangular prism': ['triangle', 'rectangle'],
};
export const FLAT = ['square', 'circle', 'triangle', 'rectangle', 'hexagon'];
/** Squares seen when looking at [towers], heights by row from the back and then by column. */
export function seen(towers, from) {
  if (from === 'above') return towers.map((row) => row.map((h) => +(h > 0)));
  const tall = from === 'the front' ? [0, 1, 2].map((c) => Math.max(...towers.map((r) => r[c]))) : [2, 1, 0].map((r) => Math.max(...towers[r])); // from the right, the front row is on the left
  return [3, 2, 1].map((level) => tall.map((h) => +(h >= level)));
}
/** { solid | towers, from, options, right }: options are shape names or grids of squares. */
export function shadow(year) {
  if (year < 5 || (year < 7 && Math.random() < .5)) {
    const solid = any(Object.keys(SOLIDS)), k = between(0, 1), right = SOLIDS[solid][k];
    const options = mix([right, ...mix(FLAT.filter((f) => f !== right)).slice(0, 2)]);
    return { solid, from: ['the front', 'above'][k], options, right: options.indexOf(right) };
  }
  const most = year < 7 ? 2 : 3, make = () => [0, 1, 2].map(() => [0, 1, 2].map(() => Math.max(0, between(-1, most))));
  const from = any(year < 9 ? ['the front', 'above'] : ['the front', 'above', 'the right']);
  const towers = make(), shapes = [seen(towers, from)], key = (s) => s.join();
  if (towers.flat().filter(Boolean).length < 3) return shadow(year);
  while (shapes.length < 3) { const s = seen(make(), from); if (key(s).includes('1') && !shapes.some((o) => key(o) === key(s))) shapes.push(s); }
  const options = mix(shapes);
  return { towers, from, options, right: options.indexOf(shapes[0]) };
}

// ---- echo cave ---------------------------------------------------------------

/** Crystals to copy, [length] long, sometimes backwards for older children. */
export const echo = (year, length) => ({ notes: Array.from({ length }, () => between(0, 4)), back: year > 5 && Math.random() < .35 });

// ---- word dig ------------------------------------------------------------------

/** The letters of [word] with a few that do not belong, mixed up. */
export const buried = (word) => mix([...word.toLowerCase(), ...mix([...'aeioustrnlcm'].filter((c) => !word.toLowerCase().includes(c))).slice(0, Math.max(1, Math.min(3, 15 - word.length)))]);
