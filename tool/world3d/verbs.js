// The hands-on job that finishes a quest. Each island has its own skill, done
// in a different way from one quest to the next. Nothing here is scored, and
// nobody can get stuck.
import { button, el } from './answers.js';

const any = (list) => list[Math.floor(Math.random() * list.length)];
const between = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const mix = (list) => { const out = [...list]; for (let i = out.length - 1; i > 0; i--) { const j = between(0, i); [out[i], out[j]] = [out[j], out[i]]; } return out; };
const level = (year, list) => list[Math.min(list.length - 1, Math.max(0, (year - 3) / 2))];

export const SIGNS = [
  [['ant', 'bird', 'cat', 'dog', 'emu'], ['beach', 'farm', 'lake', 'park', 'shop'], ['gum', 'hill', 'nest', 'path', 'tree']],
  [['beach', 'bird', 'boat', 'bridge', 'bush'], ['cabin', 'cliff', 'corner', 'creek', 'cut'], ['sand', 'shed', 'slope', 'spring', 'swamp']],
  [['station', 'steep', 'stone', 'straight', 'stump'], ['cascade', 'castle', 'cattle', 'caution', 'cavern'], ['harbour', 'harvest', 'hazard', 'hedge', 'heritage']],
];
export const SENTENCES = [
  ['The dog dug a hole.', 'We swam at the beach.', 'My nan bakes warm bread.', 'A frog sat by me.'],
  ['Possums raided our bins overnight.', 'Our team won before lunch.', 'Grey clouds drifted over town.', 'Quietly, Mia opened the gate.'],
  ['Although tired, Theo kept paddling.', 'Beneath the wharf, crabs scuttled.', 'Suddenly, thunder rattled every window.', 'Exhausted, the shearers finally rested.'],
];
const MIXES = [
  ['orange', '#ff9a3d', 'red + yellow'], ['green', '#35a35a', 'blue + yellow'], ['purple', '#8a5cd6', 'red + blue'],
  ['pink', '#ff9ec4', 'red + white'], ['grey', '#9a9a9a', 'black + white'],
];
export const LIVES = [
  ['A seed lies in the soil', 'A root pushes down', 'A shoot reaches the light', 'The plant grows leaves', 'A flower makes new seeds'],
  ['A frog lays eggs in the pond', 'Tadpoles hatch and swim', 'Back legs grow', 'Front legs grow and the tail shrinks', 'A young frog climbs out'],
  ['A butterfly lays an egg on a leaf', 'A tiny caterpillar hatches', 'The caterpillar eats and grows', 'It rests inside a chrysalis', 'A butterfly comes out'],
  ['The sun warms the sea', 'Water rises as vapour', 'The vapour cools into clouds', 'Rain falls on the hills', 'Rivers carry it back to the sea'],
];
export const STORIES = [
  ['Mia finds a seed', 'She plants it in the soil', 'A green shoot pops up', 'A yellow flower opens', 'Bees come to visit the flower'],
  ['A hen lays an egg', 'The egg starts to crack', 'A wet chick climbs out', 'Its feathers dry and fluff up', 'The fluffy chick goes exploring'],
  ['Dark clouds roll in', 'Rain begins to fall', 'Puddles fill the path', 'The sun comes back out', 'The puddles dry up'],
  ['Dad reads the cake recipe', 'We mix the batter', 'The cake bakes in the oven', 'We let the hot cake cool', 'We spread the icing on top'],
  ['Somebody leaves the gate open', 'Biscuit the dog runs out', 'Everyone looks for Biscuit', 'A neighbour finds him', 'Biscuit comes home for dinner'],
  ['Angus spots a lost joey', 'He tells his mum', 'They ring the wildlife carer', 'The carer feeds the joey', 'The joey goes home to the bush'],
  ['Poppy finds an old bike', 'She pumps up the tyres', 'She wobbles down the drive', 'She falls off and laughs', 'She rides all the way to the shop'],
  ['The team picks a captain', 'The umpire blows the whistle', 'Freya kicks the first goal', 'The final siren sounds', 'Both teams shake hands'],
  ['Ruby carries her board to the sea', 'She paddles out past the waves', 'A big wave lifts her up', 'She rides it all the way in', 'She steps off onto the sand'],
];
const PAINT = [
  ['red', '#e8413c', ['The colour of a ripe strawberry', 'The colour of a stop sign', 'Scarlet is a shade of it']],
  ['orange', '#ff9a3d', ['Red and yellow mixed together', 'The colour of a ripe mandarin', 'Amber is a shade of it']],
  ['yellow', '#ffd23f', ['The colour of a lemon', 'The colour of wattle flowers', 'Mustard is a shade of it']],
  ['green', '#35a35a', ['Blue and yellow mixed together', 'The colour of fresh grass', 'Emerald is a shade of it']],
  ['blue', '#3d7de0', ['The colour of a clear daytime sky', 'It cannot be mixed from red and yellow', 'Navy is a shade of it']],
];
const THINGS = [['leaf', '🍃', true], ['key', '🔑', false], ['apple', '🍎', true], ['spoon', '🥄', false], ['beach ball', '🏐', true], ['brick', '🧱', false], ['toy duck', '🦆', true], ['bolt', '🔩', false]];

const DRAWN = [['paper clip', '📎', true], ['pencil', '✏️', false], ['steel bolt', '🔩', true], ['leaf', '🍃', false], ['steel scissors', '✂️', true], ['brick', '🧱', false], ['steel can', '🥫', true], ['T-shirt', '👕', false]];

/** Tap the right one at each step. After two misses the right one is ringed. */
function inTurn(steps, choices, { tick, done, say }, { keep, tall } = {}) {
  let at = 0, misses = 0;
  const line = el('p', 'step');
  const bank = el('div', `slots bank ${tall ? 'tall' : ''}`);
  const show = () => { line.textContent = steps[at].ask; line.hidden = !steps[at].ask; };
  bank.append(...choices.map(({ text, colour }) => {
    const b = button(text, () => {
      if (text !== steps[at].right) {
        say(steps[at].hint);
        if (++misses > 1) [...bank.children].find((c) => c.name === steps[at].right).classList.add('hinted');
        return;
      }
      b.classList.remove('hinted');
      misses = 0;
      say('');
      if (!keep) { b.disabled = true; b.classList.add('on'); b.prepend(`${at + 1}. `); }
      tick(at);
      if (++at === steps.length) done(); else show();
    });
    b.name = text;
    if (colour) { const dot = el('span', 'swatch'); dot.style.background = colour; b.prepend(dot); }
    return b;
  }));
  show();
  return [line, bank];
}

/** Add and take away fuel until the tank holds the exact amount. */
export function fuelFor(year) {
  if (year >= 7) { const n = between(112, 489); return { goal: n / 10, words: `${n} tenths`, sizes: [10, 1, .1] }; }
  const t = between(year >= 5 ? 10 : 2, year >= 5 ? 16 : 8), o = between(2, 9);
  if (year < 5) return { goal: t * 10 + o, words: `${t} tens and ${o} ones`, sizes: [10, 1] };
  const h = between(1, 6);
  return { goal: h * 100 + t * 10 + o, words: `${h} hundreds, ${t} tens and ${o} ones`, sizes: [100, 10, 1] };
}
function fuel(year, { tick, done, say }) {
  const { goal, words, sizes } = fuelFor(year), top = goal * 1.35;
  const tank = el('div', 'tank'), level_ = el('span'), read = el('output', 'time');
  tank.append(level_);
  let have = 0, misses = 0;
  const put = (n) => { have = Math.max(0, Math.round(n * 10) / 10); read.textContent = have; level_.style.width = `${Math.min(100, have / top * 100)}%`; };
  const rows = el('div', 'pumps');
  for (const s of sizes) rows.append(button(`− ${s}`, () => put(have - s), '', `Take out ${s}`), button(`+ ${s}`, () => { put(have + s); tick(between(0, 4)); }, '', `Add ${s}`));
  put(0);
  return [el('p', 'step', words), tank, read, rows, button('Go', () => {
    if (have === goal) return done();
    if (++misses > 2) return say(`You have ${have}. You need ${goal}.`);
    say(have < goal ? 'Not enough yet. Check each part of the number.' : 'Too much. Take some out.');
  }, 'go')];
}

const SIDES = ['up', 'right', 'down', 'left'], STEP = [[0, -1], [1, 0], [0, 1], [-1, 0]];
/** A 3 by 3 path puzzle. [open] is the two sides each tile joins. */
export function tilesFor() {
  const from = between(0, 2), to = between(0, 2), seen = new Set(), way = [];
  const walk = (x, y, came) => {
    if (x === 3 && y === to) { way.at(-1).push(1); return true; }
    if (x < 0 || x > 2 || y < 0 || y > 2 || seen.has(y * 3 + x)) return false;
    seen.add(y * 3 + x);
    for (const d of mix([0, 1, 2, 3])) {
      if (d === came || d === 1 && x === 2 && y !== to) continue;
      const tile = [y * 3 + x, came];
      way.push(tile);
      if (d === 1 && x === 2) { tile.push(1); return true; }
      tile.push(d);
      if (walk(x + STEP[d][0], y + STEP[d][1], (d + 2) % 4)) return true;
      way.splice(way.indexOf(tile));
    }
    seen.delete(y * 3 + x);
    return false;
  };
  walk(0, from, 3);
  const right = Object.fromEntries(way.map(([k, a, b]) => [k, [a, b]]));
  const open = Array.from({ length: 9 }, (_, k) => {
    const [a, b] = right[k] ?? any([[0, 1], [0, 2]]), by = right[k] ? between(1, (b - a + 4) % 4 === 2 ? 1 : 3) : between(0, 3);
    return [(a + by) % 4, (b + by) % 4];
  });
  const made = { from, to, open, right };
  return trace(made).joined ? tilesFor() : made; // once in a while the turns undo themselves
}
/** The tiles joined up from the start, and whether the last one reaches the end. */
export function trace({ from, to, open }) {
  const lit = [];
  let x = 0, y = from, came = 3;
  while (x >= 0 && x < 3 && y >= 0 && y < 3) {
    const k = y * 3 + x, sides = open[k];
    if (!sides.includes(came) || lit.includes(k)) return { lit, joined: false };
    lit.push(k);
    const d = sides[0] === came ? sides[1] : sides[0];
    x += STEP[d][0]; y += STEP[d][1]; came = (d + 2) % 4;
  }
  return { lit, joined: x === 3 && y === to };
}
function turnTiles(_, { tick, done, say }) {
  const p = tilesFor(), box = el('div', 'pathway'), spun = p.open.map(() => 0);
  let over = false;
  const place = (k) => `Row ${Math.floor(k / 3) + 1}, tile ${k % 3 + 1}`;
  const all = p.open.map(([a, b], k) => {
    const c = button('', () => spin(k), 'tile'), at = [[50, 0], [100, 50], [50, 100], [0, 50]];
    c.innerHTML = `<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M${at[a]}Q50 50 ${at[b]}" fill="none" stroke="currentColor" stroke-width="22"/></svg>`;
    return c;
  });
  const show = () => {
    const { lit, joined } = trace(p);
    all.forEach((c, k) => {
      c.classList.toggle('on', lit.includes(k));
      c.firstChild.style.transform = `rotate(${spun[k] * 90}deg)`;
      c.setAttribute('aria-label', `${place(k)}, joins ${p.open[k].map((d) => SIDES[d]).join(' and ')}${lit.includes(k) ? ', on the path' : ''}`);
    });
    return joined;
  };
  const spin = (k) => {
    if (over) return;
    p.open[k] = p.open[k].map((d) => (d + 1) % 4);
    spun[k]++;
    tick(k % 5);
    if (show()) { over = true; done(); }
  };
  for (let y = 0; y < 3; y++) {
    box.append(el('span', '', y === p.from ? '▶' : ''), ...all.slice(y * 3, y * 3 + 3), el('span', '', y === p.to ? '★' : ''));
  }
  show();
  const same = (k) => p.right[k].every((d) => p.open[k].includes(d));
  return [box, button('Give me a clue', () => {
    const k = Object.keys(p.right).find((c) => !same(c));
    if (k === undefined || over) return;
    say(`${place(+k)} has been turned for you.`);
    while (!same(k) && !over) spin(+k);
  })];
}

/** Test each thing, then record what happened: those that did it end up at the top. */
const test = (all, did, didnt, asks, hint, look = 'water') => (_, { tick, done, say }) => {
  const up = mix(all.filter((t) => t[2])), down = mix(all.filter((t) => !t[2])), n = between(2, 3);
  const things = mix([...up.slice(0, n), ...down.slice(0, 5 - n)]), tested = new Set(), noted = new Set();
  const ask = el('p', 'step', 'Tap each thing to test it'), tank = el('div', look), bank = el('div', 'slots bank');
  tank.setAttribute('role', 'status');
  const check = button('Record', () => {
    if (things.every(([name, , floats]) => floats === noted.has(name))) return done();
    say(hint);
  }, 'go');
  check.hidden = true;
  bank.append(...things.map(([name, sign, floats], k) => button(`${sign} ${name}`, (b) => {
    if (tested.size < things.length) {
      if (tested.has(name)) return;
      tested.add(name);
      const drop = el('span', floats ? 'floats' : 'sinks', sign, { title: `${name} ${floats ? did : didnt}` });
      drop.style.left = `${8 + k * 18}%`;
      drop.setAttribute('role', 'img');
      drop.setAttribute('aria-label', `The ${name} ${floats ? did : didnt}.`);
      tank.append(drop);
      b.classList.add('done');
      tick(k);
      if (tested.size === things.length) {
        ask.textContent = asks;
        for (const c of bank.children) { c.classList.remove('done'); c.setAttribute('aria-pressed', false); }
        check.hidden = false;
      }
      return;
    }
    if (noted.has(name)) noted.delete(name); else noted.add(name);
    b.classList.toggle('on', noted.has(name));
    b.setAttribute('aria-pressed', noted.has(name));
  })));
  return [ask, tank, bank, check];
};

/** Tap five things in the order they happen. */
const inOrder = (all, first, then) => (_, to) => {
  const steps = any(all);
  return inTurn(steps.map((right, k) => ({ right, hint: k ? then : first })), mix(steps).map((text) => ({ text })), to, { tall: true });
};
const signs = ['Tap the words in alphabetical order.', (year, to) => {
  const words = any(level(year, SIGNS));
  return inTurn(words.map((w, k) => ({ right: w, hint: year < 5 ? 'Say the alphabet. Which first letter comes next?' : k ? 'When letters match, look at the next letter.' : 'The first letters match, so look at the second.' })), mix(words).map((text) => ({ text })), to);
}];
const fuels = ['Fill it to exactly this much.', fuel];
/** Five steps along a skip count, up or down. */
export function countFor(year, down) {
  const by = level(year, [between(2, 5), between(6, 9), between(12, 15)]), from = by * between(0, level(year, [0, 4, 4]));
  const steps = [1, 2, 3, 4, 5].map((k) => from + by * k);
  return { by, right: down ? steps.reverse() : steps };
}
const count = (down) => ['', (year, to) => {
  const { by, right } = countFor(year, down), wrong = new Set(), sign = down ? '−' : '+';
  while (wrong.size < 3) { const w = any(right) + any([-1, 1, 2]); if (w > 0 && !right.includes(w)) wrong.add(w); }
  return inTurn(right.map((n, k) => ({
    right: `${n}`,
    ask: k ? `${right[k - 1]} ${sign} ${by} = ?` : `Count ${down ? 'back ' : ''}by ${by}s. Start at ${n}.`,
    hint: k ? (down ? `Take ${by} from ${right[k - 1]}.` : `Add ${by} to ${right[k - 1]}.`) : `Tap ${n} to begin.`,
  })), mix([...right, ...wrong]).map((n) => ({ text: `${n}` })), to);
}];
/** Five different numbers for a countdown, biggest first. */
export function launchFor(year) {
  const all = new Set(), tens = level(year, [10, 100, 1]), digits = between(1, 8);
  while (all.size < 5) all.add(year >= 7 ? between(-30, 30) / 10 : digits * tens + between(0, year >= 5 ? 99 : 19));
  return [...all].sort((a, b) => b - a);
}
const colours = (list, spare, clue, hint) => (year, to) => inTurn(
  list.map((c, k) => ({ right: c[0], ask: `${k + 1}. ${clue(c, year)}`, hint })),
  mix([...list, spare]).map(([text, colour]) => ({ text, colour })), to);
const rainbow = ['', colours(PAINT, ['purple', '#8a5cd6'], (c, year) => level(year, c[2]), 'Read the clue again and picture it.')];

/** What each island asks for, in the order of its three quests: [text, make]. */
const VERBS = {
  'word-woods': [signs, ['Tap the words to build the sentence.', (year, to) => {
    const words = any(level(year, SENTENCES)).split(' ');
    return inTurn(words.map((right, k) => ({ right, hint: k ? 'Say it from the start. Which word sounds right next?' : 'A sentence starts with a capital letter.' })), mix(words).map((text) => ({ text })), to);
  }], signs],
  'number-nebula': [fuels, ['Count down from the biggest number to the smallest.', (year, to) => {
    const all = launchFor(year);
    return inTurn(all.map((n) => ({ right: `${n}`.replace('-', '−'), hint: year >= 7 ? 'Below zero, the bigger the digits the smaller the number.' : 'Look at the digit on the left first, then the next one.' })), mix(all).map((n) => ({ text: `${n}`.replace('-', '−') })), to);
  }], fuels],
  'math-facts': [count(false), count(true), count(false)],
  'story-springs': [['Tap what happens first, then what happens next.', inOrder(STORIES, 'Which one starts the story?', 'What could only happen after the last one?')]],
  'science-explorers': [
    ['Which things float?', test(THINGS, 'floats', 'sinks', 'Now record it: tap everything that floated', 'Not quite. Look in the tank: which things are at the top?')],
    ['Put nature in order. What happens first?', inOrder(LIVES, 'Where does it all begin?', 'What has to happen before the others can?')],
    ['Which things does a magnet pull?', test(DRAWN, 'jumps up to the magnet', 'stays down', 'Now record it: tap everything the magnet pulled up', 'Not quite. Which things are up at the magnet?', 'water magnet')],
  ],
  'creative-corner': [rainbow, ['What do you get when you mix these paints?', colours(MIXES, ['brown', '#8a5a2b'], (c) => c[2], 'Picture the two paints swirling together.')], rainbow],
  'puzzle-peaks': [['Turn the tiles to join the arrow to the star.', turnTiles]],
};

/**
 * The last job of quest [turn] on [zone], or undefined. [to] hears tick(k) as
 * pieces go in, say(text) for a hint and done() at the end.
 */
export function verb(zone, turn, year, to) {
  const all = VERBS[zone], [text, make] = all?.[turn % all.length] ?? [];
  return make && { text, nodes: make(year, to) };
}
