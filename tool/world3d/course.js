// The sky path: where everything on it stands and what can be jumped. No
// drawing here, so every jump can be tested. The hero runs towards -z.
import { any, mix } from './rounds.js';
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

/** The four rows to cross for [year]: a number pattern, or words when [words] are sent. */
export function crossing(year, words) {
  if (words) return words.map((w) => ({ ask: `${w.same ? 'Jump to a word that means the same as' : 'Jump to the opposite of'} \u201c${w.word}\u201d.`, options: w.options, correct: w.correct, why: '' }));
  const q = hops(year);
  return q.steps.map((s, n) => ({ ask: `${[...q.shown, ...q.steps.slice(0, n).map((v) => v.options[v.correct])].slice(-4).join(',  ')},  ?`, ...s, why: q.why }));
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
export const across = (p, t) => p.x + (p.swing ? Math.sin(t * (p.rate ?? 1) + (p.lag ?? 0)) * p.swing : 0);
/** Can this question stand on blocks? Long ones, and those with a text, a picture or their own controls, are asked on the panel. */
export function fits(q) {
  const kind = q.way?.kind ?? 'choose';
  return ['choose', 'type', 'coins', 'clock', 'spell', 'array', 'scales'].includes(kind) && !q.way?.picture && !q.way?.chart && !q.question.includes('\n\n') && q.question.length <= 130
    && q.options.length <= 4 && q.options.every((o) => o.length <= 20 && o.split(/[\s-]/).every((w) => w.length <= 10));
}
