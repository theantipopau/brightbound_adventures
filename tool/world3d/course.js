// The sky path: where everything on it stands and what can be jumped. No
// drawing here, so every jump can be tested. The hero runs towards -z.
import { any, between, mix } from './rounds.js';
import { hops } from './rounds3.js';

export const PACE = 7, LEAP = 13.5, FALL = 34, BOUNCE = 23;
/** The island a question waits on: half its width and half its depth. */
export const GATE = { w: 12, d: 9 };
/** How far a jump at full speed goes before the hero is [rise] higher than the start. */
export function reach(rise, up = LEAP) {
  const left = up * up - 2 * FALL * rise;
  return left < 0 ? 0 : PACE * (up + Math.sqrt(left)) / FALL;
}

const pad = (x, y, z, w = 3, d = 3, more = {}) => ({ x, y, z, w, d, ...more });
// A pad's middle is about as far from the last edge as a full jump goes, so
// holding forward and jumping at the edge lands on it.
const DEEP = 3.4, AWAY = 4.4, STEP = AWAY + DEEP / 2, GAP = AWAY - DEEP / 2;
// Each stretch starts at an edge [z] at height [y] and returns { pads, end: [y, z], puffs }.
const KINDS = {
  stones(y, z) {
    const s = any([-1, 1]), pads = [0, 1, 2, 3].map((k) => pad((k % 2 ? -s : s) * 1.5, y + (k + 1) * .5, z - AWAY - k * STEP, 3.2, DEEP));
    return { pads, end: [y + 2.4, z - 4 * STEP - GAP] };
  },
  sliders(y, z) {
    const pads = [0, 1, 2].map((k) => pad(0, y + .3 * k, z - AWAY - k * STEP, 4, DEEP, { swing: 1.9, rate: .8 + k * .1, lag: k * 2 }));
    return { pads, end: [y + .6, z - 3 * STEP - GAP] };
  },
  spring(y, z) {
    return { pads: [pad(0, y, z - 4.7, 4.4, 4.6, { spring: true }), pad(0, y + 5, z - 11.4, 5.4, 6), pad(any([-1.8, 1.8]), y + 5.4, z - 18.8, 3.2, DEEP)], end: [y + 5.4, z - 23.2] };
  },
  crumbly(y, z) {
    return { pads: [0, 1, 2, 3].map((k) => pad(Math.sin(k * 1.4) * 1.3, y, z - 4.2 - k * 5.7, 3, 3, { crumbles: true })), end: [y, z - 25.5] };
  },
  // One is high while the next is low, so waiting a moment always helps.
  lifts(y, z) {
    const pads = [0, 1, 2].map((k) => pad(0, y + 1.1 + k * 1.8, z - AWAY - k * STEP, 3.6, DEEP, { lift: .95, rate: .9, lag: k * Math.PI }));
    return { pads, end: [y + 5.2, z - 3 * STEP - GAP] };
  },
  // Neighbours go at opposite times, so the next is always back before this one goes.
  blinks(y, z) {
    const s = any([-1, 1]), pads = [0, 1, 2, 3].map((k) => pad((k % 2 ? -s : s) * .9, y + k * .2, z - AWAY - k * STEP, 3.6, DEEP, { blink: true, rate: 1.1, lag: k * Math.PI }));
    return { pads, end: [y + .6, z - 4 * STEP - GAP] };
  },
  puffs(y, z) {
    return { pads: [pad(0, y + .4, z - 8.8, 8.5, 12, { lawn: true })], end: [y + .4, z - 17.4], puffs: [{ x: 0, y: y + .4, z: z - 6.6, swing: 2.8, rate: 1 }, { x: 0, y: y + .4, z: z - 11, swing: 2.8, rate: -1.2 }] };
  },
};
/** Four rows of three pads, only one of which holds in each row. */
export const ROW = 5.6, SIDE = 3.3;
function puzzle(y, z, given) {
  // The way across never jumps from one side to the other.
  let last = 1;
  const rows = given.map((r) => {
    if (Math.abs(r.correct - last) < 2) { last = r.correct; return r; }
    const options = [...r.options]; [options[1], options[r.correct]] = [options[r.correct], options[1]];
    last = 1;
    return { ...r, options, correct: 1 };
  });
  const pads = rows.flatMap(({ options, correct }, r) => options.map((text, k) => pad((k - 1) * SIDE, y, z - 4.1 - r * ROW, 2.9, 3, { row: r, text, holds: k === correct })));
  return { pads, end: [y, z - 4.1 - (rows.length - 1) * ROW - 4.2], rows };
}

const minus = (n) => String(n).replace('-', '\u2212');
const row = (ask, line, right, wrong, hint) => {
  const options = [minus(right)];
  for (const w of wrong) if (options.length < 3 && !options.includes(minus(w))) options.push(minus(w));
  const mixed = mix(options);
  return { ask, line, options: mixed, correct: mixed.indexOf(minus(right)), hint };
};
/** Sums that can follow the number [n]: [text, answer, hint]. */
function sums(n, year) {
  const a = between(2, year > 3 ? 9 : 5), b = year > 3 ? between(11, 48) : between(3, 9), t = minus(n), plus = ['Add the tens, then the ones.', `Count back from ${t}.`];
  const all = [[`${t} + ${b}`, n + b, plus[0]], [`${t} \u2212 ${b}`, n - b, plus[1]]];
  if (year < 7) all.push([`${t} \u00d7 ${a}`, n * a, `Think of ${a} lots of ${t}.`]);
  if (n > a && n % a === 0) all.push([`${t} \u00f7 ${a}`, n / a, `How many ${a}s fit into ${t}?`]);
  if (year > 5) all.push([`${t} \u00d7 \u22122`, n * -2, 'Double it, then change the sign.'], [`${t} \u2212 ${b + 40}`, n - b - 40, 'Going past zero makes a negative number.']);
  if (year > 7) { if (Math.abs(n) < 13) all.push([n < 0 ? `(${t})\u00b2` : `${t}\u00b2`, n * n, 'Squared means times itself.']); if (n > 3 && Number.isInteger(Math.sqrt(n))) all.push([`\u221a${t}`, Math.sqrt(n), 'Which number times itself makes this?'], [`\u221a${t}`, Math.sqrt(n), 'Which number times itself makes this?']); }
  const most = { 3: 40, 5: 150, 7: 120, 9: 150 }[year];
  return all.filter(([, v]) => v !== n && Math.abs(v) <= most && (year > 5 || v > 1));
}
/** Four sums, each starting from the last answer. */
export function chain(year) {
  let n = between(4, year > 3 ? 12 : 9);
  return Array.from({ length: 4 }, () => {
    const [text, right, hint] = any(sums(n, year)), from = n;
    n = right;
    return { ...row(`${text} = ?`, 'Your answer starts the next sum.', right, mix([right + 1, right - 1, right + 10, right - 10, right + 2, -right, from]).filter((v) => v !== right && (year > 5 || v > 0)), hint), end: 'Four sums in a row!' };
  });
}
/** Four numbers, each bigger than the last. */
export function climb(year) {
  let n = { 3: between(210, 480), 5: between(1, 4), 7: -between(24, 40), 9: between(3, 8) }[year];
  return Array.from({ length: 4 }, () => {
    let than, right, wrong, hint;
    if (year === 3) { than = n; right = n + between(4, 90); wrong = [n - between(1, 9), n - between(20, 99)]; hint = 'Compare the hundreds, then the tens.'; n = right; }
    if (year === 5) { than = `0.${n}${between(3, 6)}`; right = `0.${n + 1}`; wrong = [`0.${n}${between(0, 2)}${between(1, 9)}`, `0.${n - 1}${between(7, 9)}`]; hint = 'Compare the tenths first. More digits does not mean bigger.'; n++; }
    if (year === 7) { than = n; right = n + between(1, 8); wrong = [n - between(1, 4), n - between(5, 12)]; hint = 'Further right on the number line is bigger.'; n = right; }
    if (year === 9) { than = n; right = `\u221a${n * n + between(1, 2 * n)}`; wrong = [`\u221a${n * n - between(1, n - 1)}`, `\u221a${n * n - between(n, 2 * n - 2)}`]; hint = `${n} is the same as \u221a${n * n}.`; n++; }
    return { ...row(`Jump to a number bigger than ${minus(than)}.`, '', right, wrong, hint), end: 'Every number was bigger than the last.' };
  });
}
/** The four rows to cross for [year]: numbers, or words when [words] are sent. */
export function crossing(year, words) {
  if (words) return words.map((w) => ({ ask: `${w.same ? 'Jump to a word that means the same as' : 'Jump to the opposite of'} \u201c${w.word}\u201d.`, options: w.options, correct: w.correct, ...(w.ask && { ask: w.ask, line: w.line, hint: 'Say each sound slowly.' }) }));
  const other = any([null, chain, climb]);
  if (other) return other(year);
  const q = hops(year);
  return q.steps.map((s, n) => ({ ask: `${[...q.shown, ...q.steps.slice(0, n).map((v) => v.options[v.correct])].slice(-4).join(',  ')},  ?`, ...s, line: 'Jump to the number that comes next.', hint: q.why, end: q.why }));
}

/** A whole path of [gates] questions: { gates: [{ y, z }], legs: [{ pads, puffs, rows }], goal, sparks: [[x, y, z]] }. */
export function course(gates, rows) {
  const kinds = mix(Object.keys(KINDS)), out = { gates: [], legs: [], sparks: [] };
  let y = 0, z = 0; // the front edge of the next island
  for (let k = 0; k < gates; k++) {
    const mid = z - GATE.d / 2;
    out.gates.push({ y, z: mid });
    const from = z - GATE.d, leg = gates > 1 && k === Math.floor(gates / 2) ? puzzle(y, from, rows) : KINDS[kinds[k % kinds.length]](y, from);
    out.legs.push(leg);
    for (const p of leg.pads) if (!p.text) out.sparks.push(...(p.lawn ? [-3, 0, 3].flatMap((a) => [[-2.6, p.y + 1.1, p.z + a], [2.6, p.y + 1.1, p.z + a]]) : [[p.x, p.y + 1.2, p.z], ...(p.spring ? [2.2, 3.6, 5].map((h) => [p.x, p.y + h, p.z - (h - 2) * .7]) : [])]));
    [y, z] = leg.end;
  }
  out.goal = { y, z: z - GATE.d / 2 };
  return out;
}
/** Where a sliding pad or a puff is across the path at time [t]. */
const wave = (p, t) => Math.sin(t * (p.rate ?? 1) + (p.lag ?? 0));
export const across = (p, t) => p.x + (p.swing ? wave(p, t) * p.swing : 0);
/** How far a lift is above its middle. */
export const above = (p, t) => (p.lift ? wave(p, t) * p.lift : 0);
/** 1 while a blinking pad holds, less as it is about to go, 0 when it is gone. */
export const there = (p, t) => (p.blink ? Math.max(0, Math.min(1, (wave(p, t) + .7) * 1.6)) : 1);
