// Where things stand on each island. Run `npm test` after changing it.
export const S = 3; // Blender units to world units
const GROW = 2.1;
export const BACK = 1.35; // as in tool/blender/islands.py: wide land, landmark towards the back
export const RADIUS = 2.4 * GROW * S - .6; // edge of the walkable top
export const DOOR = RADIUS - .15; // where paths step between island and bridge
export const BODY = .45; // hero's collision radius

export const centreOf = (i) => [i * 43, 0, i % 2 ? -14 : 0];
/** [x, z] from the island's centre. */
export const guardianOf = () => [-5.8, 4.2];
/** Where the boss waits, on the other side. */
export const bossOf = () => [9.4, 4.4];
/** The golden step that opens a zone, beside the pool in Story Springs. */
export const padOf = (id) => (id === 'story-springs' ? [-7, -.6] : [0, 3.2]);
/** The crystal that finished quests light up. */
export const crystalOf = () => [-10.6, 4.4];

/** The broken thing that quests mend, in the open grass at the front. */
export const siteOf = (id) => (id === 'adventure-arena' ? null : [5.4, 10]); // no quests there

/** Where what the child chose in the story stands. */
export const keepOf = (id) => (id === 'adventure-arena' ? null : [-5, 10.2]);

// Solid scenery as [front, side, radius] in Blender island units (see islands.py).
const LANDMARK = {
  'word-woods': [[0, 0, 1.05], [1.15, 1.2, .42], [1.2, -1.15, .22]],
  'number-nebula': [[-.4, .55, 1.0], [.35, -1.2, .5], [1.45, 1.03, .5]],
  'math-facts': [[-.45, -1.1, .4], [-.45, -.4, .4], [-.45, .4, .4], [-.45, 1.1, .4], [1.0, -1.15, .34], [1.35, -.35, .34], [1.05, .6, .34], [.95, 1.35, .34]],
  'story-springs': [[-.7, -.9, .9], [-.7, .9, .9], [.85, 0, 1.0, true], [.75, 1.65, .2]],
  'science-explorers': [[-.45, .75, 1.12], [.35, -1.05, .8]],
  'creative-corner': [[-.65, -.9, .4], [-.65, -.2, .4], [-.65, .5, .4], [-.1, 1.4, .5]],
  'puzzle-peaks': [[-.5, 0, 1.3], [-.2, -1.1, .8], [-.2, 1.1, .8], [.85, -.62, .4], [.85, 0, .4], [.85, .62, .4]],
  'adventure-arena': [[0, 0, .75], [1.2, -1.15, .42], [1.2, 1.15, .42],
    ...Array.from({ length: 14 }, (_, i) => (2 * i + 1) * Math.PI / 14).filter((a) => Math.cos(a) <= .72)
      .map((a) => [Math.cos(a) * 1.75, Math.sin(a) * 1.75, .17])],
};

export const IDS = Object.keys(LANDMARK);
const gapTo = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
/** Where the bridges on either side land. */
export function doorsOf(id) {
  const i = IDS.indexOf(id), [cx, , cz] = centreOf(i);
  return [i - 1, i + 1].filter((j) => IDS[j]).map((j) => {
    const [x, , z] = centreOf(j), d = Math.hypot(x - cx, z - cz);
    return [(x - cx) / d * DOOR, (z - cz) / d * DOOR];
  });
}

/** Scenery round the edge: tall behind, low in front, never on a path. */
function placeProps(id) {
  const busy = [guardianOf(id), bossOf(id), padOf(id), crystalOf(id), siteOf(id), keepOf(id)].filter(Boolean), doors = doorsOf(id), out = [];
  for (let k = 0; k < 400 && out.length < 19; k++) {
    const a = k * 2.39996, d = 9.2 + (k * 5 % 9) * .5, x = Math.cos(a) * d, z = Math.sin(a) * d;
    const low = z > -1, p = [x, z];
    if (z > -1 && (z < 7.5 || out.filter((q) => q.low).length > 4)) continue;
    if (Math.abs(x) < 5.5 && z < -6) continue; // the camera comes in here, behind the landmark
    if (doors.some((q) => gapTo(p, q) < 4 || gapTo(p, [q[0] * .7, q[1] * .7]) < 3) || busy.some((q) => gapTo(p, q) < 2.6)) continue;
    if (id === 'story-springs' && z > 0 && Math.abs(x) < 3) continue; // the river
    if (out.some((q) => gapTo(p, [q.x, q.z]) < 2.7) || LANDMARK[id].some(([f, s, r]) => gapTo(p, [s * S, (f - BACK) * S]) < r * S + 2)) continue;
    out.push({ x, z, low });
  }
  return out;
}
const PROPS = Object.fromEntries(IDS.map((id) => [id, placeProps(id)]));
export const propsOf = (id) => PROPS[id];

/** Everything solid, as [x, z, radius, low] from the island's centre. Low things hide nobody. */
export const SOLID = Object.fromEntries(IDS.map((id) => [id, [
  ...LANDMARK[id].map(([f, s, r, low]) => [s * S, (f - BACK) * S, r * S, low]),
  ...PROPS[id].map(({ x, z, low }) => [x, z, low ? .75 : .6, low]),
  [...crystalOf(id), 1.4, false],
  ...(siteOf(id) ? [[...siteOf(id), 1.5, true], [...keepOf(id), 1.05, true]] : []),
]]));

// The child's own island, out past Word Woods. Not part of the row, so it has no number.
export const HOME = [-44, 0, -12], HOUSE = [0, -8], DESK = [5.6, -4.4];
/** The swing on the child's island: how high its bar is, and how long its ropes. */
export const SWING = { high: 2.33, rope: 1.57 };
/** Ten places to put things from the shop. The world saves them by position, so only add to the end. */
export const SPOTS = [[-4.6, 3.4], [4.6, 3.4], [-9.4, 1.6], [9.4, 1.6], [-7.8, 7], [7.8, 7], [-2.9, 9.8], [2.9, 9.8], [-10.8, -3.8], [10.8, -3.8]];
/** [placed] says what is on each spot. Stepping stones are for walking on. */
export function setHome(placed) {
  SOLID.home = [[...HOUSE, 2.7, false], [...DESK, 1.25, true], ...SPOTS.flatMap((p, k) => (placed[k] && placed[k] !== 'home_stones' ? [[...p, 1.05, true]] : []))];
}

/** Can the hero stand at [x, z] from the island's centre? */
export const free = (id, x, z, gap = BODY) => Math.hypot(x, z) <= RADIUS &&
  SOLID[id].every(([sx, sz, r]) => Math.hypot(x - sx, z - sz) >= r + gap);

const freeOn = free, STEP = .3, CELL = STEP, NEXT = [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]];
/**
 * Walks around scenery from one point to another on the same island. If [to]
 * is inside something, ends at the closest spot that can be reached. For a place
 * that is not an island, [id] says whether the hero can stand at x, z.
 */
export function pathOn(id, from, to, CELL = STEP) {
  const free = typeof id === 'function' ? (_, x, z) => id(x, z) : freeOn;
  const cell = (v) => Math.round(v / CELL), at = (c) => c * CELL;
  const start = [cell(from[0]), cell(from[1])], came = new Map([[start.join(), null]]), queue = [start];
  let best = start, bestD = Infinity;
  for (let i = 0; i < queue.length; i++) {
    const c = queue[i], d = Math.hypot(at(c[0]) - to[0], at(c[1]) - to[1]);
    if (d < bestD) { bestD = d; best = c; }
    for (const [dx, dz] of NEXT) {
      const n = [c[0] + dx, c[1] + dz], k = n.join();
      if (!came.has(k) && free(id, at(n[0]), at(n[1]))) { came.set(k, c); queue.push(n); }
    }
  }
  const all = [];
  for (let c = best; c; c = came.get(c.join())) all.unshift([at(c[0]), at(c[1])]);
  if (free(id, ...to)) all.push(to);
  all[0] = from;
  const clear = (a, b) => {
    const n = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / .15);
    for (let i = 1; i < n; i++) if (!free(id, a[0] + (b[0] - a[0]) * i / n, a[1] + (b[1] - a[1]) * i / n)) return false;
    return true;
  };
  const out = []; // keep only the corners
  for (let i = 0; i < all.length - 1;) {
    let j = all.length - 1;
    while (j > i + 1 && !clear(all[i], all[j])) j--;
    out.push(all[j]);
    i = j;
  }
  return out;
}

/** Open spots that can be walked to, about one a step apart. */
const OPEN = {};
function openSpots(id) {
  if (OPEN[id]) return OPEN[id];
  const at = (c) => c * CELL, first = guardianOf(id).map((v) => Math.round(v / CELL));
  const seen = new Set([first.join()]), queue = [first];
  for (const c of queue) for (const [dx, dz] of NEXT) {
    const n = [c[0] + dx, c[1] + dz], k = n.join();
    if (!seen.has(k) && free(id, at(n[0]), at(n[1]))) { seen.add(k); queue.push(n); }
  }
  return (OPEN[id] = queue.filter(([a, b]) => a % 2 === 0 && b % 2 === 0).map((c) => c.map(at))
    .filter(([x, z]) => Math.hypot(x, z) < RADIUS - .8 && free(id, x, z, .7)));
}
/** [count] spots as far from each other and from [busy] as they can be. */
function spread(id, count, busy) {
  // Never straight behind the landmark, where nobody can see them.
  const out = [], spots = openSpots(id).filter((p) => (p[1] > -5 || Math.abs(p[0]) > 6) && busy.every((b) => gapTo(b, p) > 1.8));
  while (out.length < count && spots.length) {
    const room = (p) => Math.min(...[...busy, ...out].map((q) => gapTo(p, q)));
    out.push(spots.reduce((a, b) => (room(b) > room(a) ? b : a)));
  }
  return out;
}
const taken = (id) => [guardianOf(id), bossOf(id), padOf(id), crystalOf(id), chestOf(id), ...doorsOf(id)];
/** The treasure chest waits in a back corner, where it shows past the landmark. */
export const chestOf = (id) => openSpots(id).filter((p) => Math.abs(p[0]) > 7.5 && doorsOf(id).every((d) => gapTo(d, p) > 4))
  .reduce((a, b) => (b[1] < a[1] ? b : a));
const once = (make) => { const kept = {}; return (id, n) => (kept[`${id} ${n}`] ??= make(id, n)); };
/** Where a quest's five lost letters hide. Each is the closest one left to the last, starting from the guardian. */
export const lettersOf = once((id) => {
  const left = spread(id, 5, taken(id)), out = [];
  for (let at = guardianOf(id); left.length; out.push(at)) at = left.splice(left.indexOf(left.reduce((a, b) => (gapTo(b, at) < gapTo(a, at) ? b : a))), 1)[0];
  return out;
});
/** Where the island's friends stand, clear of the letters. */
export const friendsOf = once((id, count) => (id === 'word-woods'
  ? [[4.2, 5.2], [-10.8, -.4], [10.8, -.6]] // the first island: seen at once, not behind the tree
  : spread(id, count, [...taken(id), ...lettersOf(id)])));
/** Where muddlets live. They wander, so they only need room to start. */
export const muddletsOf = once((id) => spread(id, 3, [...taken(id), ...lettersOf(id), ...friendsOf(id, 2), bounceOf(id)]));
/** A toadstool to bounce on, clear of everything else. */
export const bounceOf = once((id) => spread(id, 1, [...taken(id), ...lettersOf(id), ...friendsOf(id, 2), ...(siteOf(id) ? [siteOf(id)] : [])])[0]);
/** Where a travelling visitor lands, and where quests plant things. Neither blocks the way. */
export const visitorOf = once((id) => (id === 'word-woods' ? [-1.4, 7.4] : spread(id, 8, [...taken(id), ...lettersOf(id), ...friendsOf(id, 3), ...muddletsOf(id), bounceOf(id), ...[siteOf(id), keepOf(id)].filter(Boolean)])
  .filter((p) => p[1] > 2).sort((p, q) => Math.abs(p[0]) - Math.abs(q[0]))[0])); // in front, where the child looks
const busyOf = (id) => [...taken(id), ...lettersOf(id), ...friendsOf(id, 3), ...muddletsOf(id), bounceOf(id), visitorOf(id), ringOf(id), ...[siteOf(id), keepOf(id)].filter(Boolean)];
/** Three bushes that might hide somebody, and the note that says which. */
export const marksOf = (id) => ({ guardian: guardianOf(id), boss: bossOf(id), crystal: crystalOf(id), chest: chestOf(id), toadstool: bounceOf(id), ring: ringOf(id), pad: padOf(id) });
/** Where the day's find is buried: [x, z, the landmark it is beside]. [seed] picks among the landmarks. */
export function buriedOf(id, seed) {
  const names = ['crystal', 'chest', 'toadstool', 'ring'], marks = marksOf(id);
  const spots = names.flatMap((name) => Array.from({ length: 32 }, (_, n) => {
    const at = marks[name], a = (n + seed * 3) * Math.PI / 8, r = n < 16 ? 2.8 : 3.4;
    return [at[0] + Math.cos(a) * r, at[1] + Math.sin(a) * r, name];
  })).filter(([x, z, name]) => z > 2 // in front, where no tree hides it
    && free(id, x, z, .9) && busyOf(id).every((b) => b === marks[name] || gapTo(b, [x, z]) > 1.7) && names.every((o) => gapTo(marks[o], [x, z]) >= gapTo(marks[name], [x, z])));
  const beside = [...new Set(spots.map((p) => p[2]))];
  if (beside.length) return spots.find((p) => p[2] === beside[seed % beside.length]);
  return [...noteOf(id), 'note'];
}
/** For each bush, the landmark it is most clearly the closest to: [name, how clearly], where 0 is best and 1 is a tie. */
export const nearest = (id, spots) => spots.map((b, k) => Object.entries(marksOf(id)).map(([name, at]) => [name, gapTo(b, at) / Math.min(...spots.filter((_, j) => j !== k).map((o) => gapTo(o, at)))])
  .reduce((a, c) => (c[1] < a[1] ? c : a)));
export const bushesOf = once((id) => {
  const all = spread(id, 9, busyOf(id)), sets = all.flatMap((a, i) => all.slice(i + 1).flatMap((b, j) => all.slice(i + j + 2).map((c) => [a, b, c])));
  const doubt = (set) => { const m = nearest(id, set); return Math.max(...m.map(([, near]) => near)) + (new Set(m.map(([name]) => name)).size < 3); };
  return sets.reduce((a, b) => (doubt(b) < doubt(a) ? b : a));
});
export const noteOf = once((id) => spread(id, 1, [...busyOf(id), ...bushesOf(id)])[0]);
export const gardenOf = once((id) => spread(id, 5, [...bushesOf(id), noteOf(id), ...taken(id), ...lettersOf(id), ...friendsOf(id, 3), ...muddletsOf(id), bounceOf(id), visitorOf(id), ringOf(id), ...[siteOf(id), keepOf(id)].filter(Boolean)]));
/** Something to play with. It is flat or small, and never blocks the way. */
export const toyOf = once((id) => {
  const busy = [...busyOf(id), ...bushesOf(id), noteOf(id), ...gardenOf(id)];
  // The clearest grass (the bare earth in the middle is raised) that is not hidden behind the landmark.
  const room = (p) => Math.min(...busy.map((q) => gapTo(p, q) - 1.2), ...SOLID[id].map(([x, z, r]) => gapTo(p, [x, z]) - r), RADIUS + .5 - Math.hypot(...p));
  return openSpots(id).filter((p) => p[1] > -3 && Math.hypot(...p) > 8.8).reduce((a, b) => (room(b) > room(a) ? b : a));
});
/** The ring that opens the island's mini game. */
export const ringOf = once((id) => (id === 'word-woods' ? [9, 9.8] : spread(id, 9, [...taken(id), ...lettersOf(id), ...friendsOf(id, 3), ...muddletsOf(id), bounceOf(id), visitorOf(id), ...[siteOf(id), keepOf(id)].filter(Boolean)])
  .sort((p, q) => q[1] - p[1])[0]));
const GAP = 4.4; // between the two in a battle
/** In a battle, the clearest place to stand near the boss: to its left if possible. */
export function standFor(id, count) {
  const [bx, bz] = bossOf(id), friends = friendsOf(id, count);
  for (let k = 0; k < 16; k++) {
    const turn = Math.ceil(k / 2) * .2 * (k % 2 ? 1 : -1); // 0, .2, -.2, .4 ...
    const x = bx - Math.cos(turn) * GAP, z = bz + Math.sin(turn) * GAP;
    if (free(id, x, z, BODY + .1) && friends.every((f) => Math.hypot(f[0] - x, f[1] - z) > 1.5)) return { x, z, yaw: turn };
  }
  return { x: bx - GAP, z: bz, yaw: 0 };
}
