// Rounds for Frog Hop, for each year level. No drawing here, so every rule can
// be tested.
import { any, between, mix } from './rounds.js';

const HOPS = 4, SHOWN = 3;
const signed = (n) => String(+n.toFixed(2)).replace('-', '−');
/** Adds [step] each time. */
const add = (from, step, rule) => ({ rule, at: (k) => from + step * k, step: Math.abs(step) });
const times = (from, by, rule) => ({ rule, at: (k) => from * by ** k, step: from });
const PRIMES = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47];

const RULES = {
  3: [
    () => { const s = any([2, 3, 5, 10]); return add(s * between(0, 6), s, `Count on by ${s}s.`); },
    () => { const s = any([2, 5, 10]); return add(s * between(9, 14), -s, `Count back by ${s}s.`); },
    () => add(between(1, 9) + 10 * between(0, 3), 10, 'Add 10 each time.'),
    () => add(between(1, 3) * 100, 100, 'Add 100 each time.'),
  ],
  5: [
    () => { const s = between(4, 9); return add(s * between(1, 5), s, `Add ${s} each time.`); },
    () => { const s = any([25, 50, 200]); return add(s * between(1, 5), s, `Add ${s} each time.`); },
    () => { const s = between(3, 9); return add(s * 7 + between(4, 40), -s, `Take away ${s} each time.`); },
    () => { const s = any([.1, .2, .5]); return add(between(1, 20) / 10, s, `Add ${s} each time.`); },
    () => times(between(2, 7), 2, 'Double it each time.'),
  ],
  7: [
    () => { const s = between(3, 9); return add(between(4, 14), -s, `Take away ${s} each time.`); },
    () => { const s = any([.25, .75, 1.5, .4]); return add(between(1, 8) / 2, s, `Add ${signed(s)} each time.`); },
    () => { const from = between(1, 5); return { rule: 'These are the square numbers.', at: (k) => (from + k) ** 2, step: 4 }; },
    () => { const from = between(0, 6); return { rule: 'These are the prime numbers.', at: (k) => PRIMES[from + k], step: 2 }; },
    () => times(between(1, 4), 3, 'Multiply by 3 each time.'),
    () => { const from = any([1, 2, 3, 5]) * 128; return { rule: 'Halve it each time.', at: (k) => from / 2 ** k, step: 2 }; },
  ],
  9: [
    () => { const from = between(1, 3); return { rule: 'These are the cube numbers.', at: (k) => (from + k) ** 3, step: 10 }; },
    () => { const c = any([-2, -1, 1, 2, 3]), from = between(1, 4); return { rule: `Square the counting numbers, then ${c < 0 ? `take away ${-c}` : `add ${c}`}.`, at: (k) => (from + k) ** 2 + c, step: 3 }; },
    () => { const from = between(2, 5); return { rule: 'Double it and take away 1 each time.', at: (k) => (from - 1) * 2 ** k + 1, step: 2 }; },
    () => { const a = between(1, 4), b = between(2, 6), list = [a, b]; while (list.length < 9) list.push(list.at(-1) + list.at(-2)); return { rule: 'Add the last two numbers to get the next.', at: (k) => list[k], step: 2 }; },
    () => times(between(1, 3), -2, 'Multiply by −2 each time.'),
    () => { const from = between(1, 6); return { rule: 'The jump grows by 1 each time.', at: (k) => (from + k) * (from + k + 1) / 2, step: 2 }; },
  ],
};

/** A pattern to follow: { shown, steps: [{ options, correct }], why }. Each step is a hop to the next number. */
export function hops(year) {
  const { rule, at, step } = any(RULES[year])(), n = Array.from({ length: SHOWN + HOPS }, (_, k) => at(k));
  return {
    shown: n.slice(0, SHOWN).map(signed), why: rule,
    steps: n.slice(SHOWN).map((right, k) => {
      const last = n[SHOWN + k - 1], options = [signed(right)];
      for (const w of mix([right + step, right - step, right + 1, last + 1, right - 1, right + 2 * step, last])) {
        const s = signed(w);
        if (options.length < 3 && !options.includes(s) && (w >= 0 || right < 0 || last < 0) && (Number.isInteger(w) || !Number.isInteger(right) || !Number.isInteger(last))) options.push(s);
      }
      const mixed = mix(options);
      return { options: mixed, correct: mixed.indexOf(signed(right)) };
    }),
  };
}
