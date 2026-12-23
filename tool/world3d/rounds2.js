// Rounds for the reef dive, the market stall, backyard cricket and the treasure
// map, for each year level. No drawing here, so every rule can be tested.
import { any, between, mix } from './rounds.js';

const gcd = (a, b) => (b ? gcd(b, a % b) : a);
const frac = (n, d) => { const k = gcd(n, d); return d / k === 1 ? `${n / k}` : `${n / k}/${d / k}`; };
const mixed = (n, d) => { const whole = Math.floor(n / d), rest = n % d; return !rest ? `${whole}` : whole ? `${whole} ${frac(rest, d)}` : frac(rest, d); };
const parts = (n) => `${n} part${n === 1 ? '' : 's'}`;

// ---- reef dive ---------------------------------------------------------------

/** A rope from 0 down to [top], cut into [marks]. [at] is the mark to swim to. */
export function dive(year) {
  if (year < 5) {
    const marks = any([2, 3, 4, 5, 6, 8]), at = between(1, marks - 1);
    return { marks, top: 1, at, ask: `Dive ${at}/${marks} of the way down.`, why: `The rope has ${marks} equal parts. Count ${at} from the top.` };
  }
  if (year < 7) {
    const marks = any([4, 6, 8, 10]), at = between(1, marks - 1), k = gcd(at, marks);
    const way = marks === 10 && Math.random() < .5 ? `${at / 10}` : k > 1 ? frac(at, marks) : `${at * 2}/${marks * 2}`;
    return { marks, top: 1, at, ask: `Dive ${way} of the way down.`, why: `${way} is the same as ${at}/${marks}, so count ${parts(at)}.` };
  }
  const each = any([4, 5]), marks = each * 2;
  if (year < 9) {
    const at = any(Array.from({ length: marks - 1 }, (_, k) => k + 1).filter((n) => n !== each));
    const way = any([`${at / each}`, `${at * 100 / each}%`, ...(at > each ? [`${at}/${each}`, mixed(at, each)] : [frac(at, each)])]);
    return { marks, top: 2, at, ask: `Dive to ${way} on the rope.`, why: `Each part is 1/${each}, and ${way} is ${at} of them.` };
  }
  const at = between(2, marks - 1), kind = between(0, 2);
  let sum;
  if (kind === 0) { const a = between(1, at - 1); sum = `${frac(a, each)} + ${frac(at - a, each)}`; }
  else if (kind === 1) { const b = between(1, each * 2); sum = `${mixed(at + b, each)} − ${mixed(b, each)}`; }
  else { const n = [2, 3, 4].filter((k) => at % k === 0); if (!n.length) return dive(year); const k = any(n); sum = `${k} × ${mixed(at / k, each)}`; }
  return { marks, top: 2, at, ask: `Dive to ${sum} on the rope.`, why: `${sum} = ${mixed(at, each)}, which is ${parts(at)} of 1/${each}.` };
}

// ---- market stall: every amount is in cents ------------------------------------

export const money = (c) => (c < 100 ? `${c}c` : `$${c % 100 ? (c / 100).toFixed(2) : c / 100}`);
const long = (c) => `$${(c / 100).toFixed(2)}`;
const GOODS = [['mango', 'mangoes'], ['pineapple', 'pineapples'], ['honey jar', 'honey jars'], ['sausage roll', 'sausage rolls'], ['lamington', 'lamingtons'], ['sunflower', 'sunflowers']];
/** What to hand over: { give, ask, why, tray }. */
export function sale(year) {
  const [one, many] = any(GOODS), tray = [5, 10, 20, 50, 100, 200, ...(year > 5 ? [500, 1000] : [])];
  if (year < 5) {
    const give = between(10, 48) * 10;
    return { give, tray, ask: `Buy a ${one} for ${long(give)}. Pay the exact money.`, why: `It costs ${long(give)}.` };
  }
  let cost, says;
  if (year < 7) { cost = between(9, 190) * 5; says = `A ${one} costs ${long(cost)}.`; }
  else if (year < 9) { const n = between(2, 4), each = between(21, 90) * 5; cost = n * each; says = `${n} ${many} cost ${long(each)} each.`; }
  else { const off = any([10, 20, 25, 50]), full = between(4, 30) * 100; cost = full * (100 - off) / 100; if (cost % 5) return sale(year); says = `${many[0].toUpperCase()}${many.slice(1)} for ${long(full)} are ${off}% off.`; }
  const paid = [500, 1000, 2000, 5000].find((n) => n > cost);
  if (!paid || paid - cost > 2000) return sale(year);
  return { give: paid - cost, tray, ask: `${says} The customer pays with ${money(paid)}. Give the change.`, why: `${long(paid)} − ${long(cost)} = ${long(paid - cost)}` };
}

// ---- backyard cricket -----------------------------------------------------------

const RUNS = [1, 1, 2, 2, 3, 4, 4, 6], hits = (n) => Array.from({ length: n }, () => any(RUNS)), total = (list) => list.reduce((a, b) => a + b, 0);
/** Four different answers with the right one among them. */
function among(right, near) {
  const out = [right];
  for (const n of mix(near)) if (out.length < 4 && n > 0 && !out.includes(n)) out.push(n);
  for (let k = 1; out.length < 4; k++) if (!out.includes(right + k)) out.push(right + k);
  const options = mix(out);
  return { options: options.map(String), correct: options.indexOf(right) };
}
/** The next ball or over from a score of [now]. [then] is the score afterwards. */
export function innings(year, now) {
  if (year < 5) {
    if (now > 92) now = 0;
    const [hit] = hits(1), then = now + hit;
    return { now, hit, then, ask: `You were on ${now}. You hit a ${hit}. What is the score now?`, why: `${now} + ${hit} = ${then}`, ...among(then, [then + 1, then - 1, then + 10, then - 2, then + 2]) };
  }
  if (year < 7) {
    if (now > 460) now = 0;
    const over = hits(between(3, 4)), sum = total(over), then = now + sum;
    return { now, hit: over.at(-1), then, ask: `You were on ${now}. Then you hit ${over.slice(0, -1).join(', ')} and ${over.at(-1)}. What is the score now?`, why: `${over.join(' + ')} = ${sum}, and ${now} + ${sum} = ${then}`, ...among(then, [then + 10, then - 10, then + 1, then - 1, then + 2]) };
  }
  if (year < 9) {
    if (Math.random() < .5) {
      const need = between(120, 320), got = between(40, need - 15), right = need - got;
      return { now: got, hit: any(RUNS), then: got, ask: `You need ${need} to win and you are on ${got}. How many more runs?`, why: `${need} − ${got} = ${right}`, ...among(right, [right + 10, right - 10, right + 1, right + 100, right - 1]) };
    }
    if (now > 460) now = 0;
    const six = between(2, 4), four = between(2, 5), one = between(2, 7), sum = six * 6 + four * 4 + one, then = now + sum;
    return { now, hit: 6, then, ask: `You were on ${now}. Then you hit ${six} sixes, ${four} fours and ${one} singles. What is the score now?`, why: `${six * 6} + ${four * 4} + ${one} = ${sum}, and ${now} + ${sum} = ${then}`, ...among(then, [then + 10, then - 10, then + 6, then - 4, then + 2]) };
  }
  if (Math.random() < .5) {
    const overs = any([4, 5, 8, 10, 12, 20]), rate = between(6, 16) / 2, runs = overs * rate;
    return { now: runs, hit: any(RUNS), then: runs, ask: `You made ${runs} runs in ${overs} overs. How many runs is that for each over?`, why: `${runs} ÷ ${overs} = ${rate}`, ...among(rate, [rate + .5, rate - .5, rate + 1, rate + 2, rate - 1]) };
  }
  const n = between(3, 4), mean = between(18, 60), list = Array.from({ length: n - 1 }, () => mean + between(-15, 15)), last = n * mean - total(list);
  if (last < 1) return innings(year, now);
  const all = [...list, last];
  return { now: mean, hit: any(RUNS), then: mean, ask: `You made ${all.slice(0, -1).join(', ')} and ${last} in ${n} games. What is your mean score?`, why: `${n * mean} runs ÷ ${n} games = ${mean}`, ...among(mean, [mean + 2, mean - 2, mean + 5, mean - 4, mean + 1]) };
}

// ---- treasure map ------------------------------------------------------------------

export const PLACES = ['Palm', 'Hut', 'Rock', 'Pond', 'Boat'], SIDE = 6;
const WAYS = { north: [0, 1], east: [1, 0], south: [0, -1], west: [-1, 0], 'north-east': [1, 1], 'south-east': [1, -1], 'south-west': [-1, -1], 'north-west': [-1, 1] };
export const BEARINGS = { north: '000°', 'north-east': '045°', east: '090°', 'south-east': '135°', south: '180°', 'south-west': '225°', west: '270°', 'north-west': '315°' };
const inside = ([x, y]) => x >= 0 && y >= 0 && x < SIDE && y < SIDE;
const cell = ([x, y]) => `${'ABCDEF'[x]}${y + 1}`, squares = (n) => `${n} square${n === 1 ? '' : 's'}`;
/** Four places on a map of squares and one to dig: { places: [[name, [x, y]]], ask, at, why }. */
export function hunt(year) {
  const cells = mix(Array.from({ length: SIDE * SIDE }, (_, k) => [k % SIDE, Math.floor(k / SIDE)])), places = mix(PLACES).slice(0, 4).map((p, k) => [p, cells[k]]);
  const [name, from] = places[0], straight = ['north', 'east', 'south', 'west'], go = ([x, y], way, n) => [x + WAYS[way][0] * n, y + WAYS[way][1] * n];
  const first = any(year < 7 ? straight : Object.keys(WAYS)), across = ['north', 'south'].includes(first) ? ['east', 'west'] : ['north', 'south'];
  const second = first.includes('-') || (year < 5 && Math.random() < .5) ? null : any(across), a = between(1, 3), b = between(1, 3);
  const mid = go(from, first, a), at = second ? go(mid, second, b) : mid;
  if (!inside(mid) || !inside(at) || places.some(([, p]) => p.join() === at.join())) return hunt(year);
  const the = `the ${name.toLowerCase()}`, right = cell(at);
  let ask;
  if (year < 5) ask = `Start at ${the}. Go ${squares(a)} ${first}${second ? `, then ${squares(b)} ${second}` : ''}.`;
  else if (year < 7) ask = `Start at ${Math.random() < .5 ? cell(from) : the}. Go ${squares(a)} ${first}, then ${squares(b)} ${second}.`;
  else if (year < 9) ask = second ? `Each square is 50 m wide. From ${the}, walk ${a * 50} m ${first}, then ${b * 50} m ${second}.` : `Dig ${squares(a)} ${first} of ${the}.`;
  else if (second) ask = `Each square is 25 m wide. From ${the}, walk ${a * 25} m on a bearing of ${BEARINGS[first]}, then ${b * 25} m on ${BEARINGS[second]}.`;
  else ask = Math.random() < .5 ? `From ${the}, go ${squares(a)} corner to corner on a bearing of ${BEARINGS[first]}.` : `${the[0].toUpperCase()}${the.slice(1)} is ${squares(a)} ${Object.keys(WAYS).find((w) => WAYS[w][0] === -WAYS[first][0] && WAYS[w][1] === -WAYS[first][1])} of the treasure. Where is the treasure?`;
  return { places, ask, at, why: `From ${the}, that is ${squares(a)} ${first}${second ? ` and ${squares(b)} ${second}` : ''}: ${right}.` };
}
