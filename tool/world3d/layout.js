// Where things stand on each island. Run `npm test` after changing it.
export const S = 3; // island scale: Blender radius 2.4 becomes 7.2
export const RADIUS = 2.2 * S; // edge of the walkable top
export const DOOR = RADIUS - .15; // where paths step between island and bridge
export const BODY = .45; // hero's collision radius

export const centreOf = (i) => [i * 25, 0, i % 2 ? -8 : 0];
/** [x, z] from the island's centre; the arena's gate tower is in the way. */
export const guardianOf = (id) => (id === 'adventure-arena' ? [-2.3, 5.6] : [-3.1, 5.1]);
/** Where the boss waits, on the other side of the step. */
export const bossOf = (id) => ({ 'word-woods': [5.5, 2.6], 'number-nebula': [5.1, 3.3], 'math-facts': [4.7, 4.5], 'adventure-arena': [2.3, 5.6] })[id] ?? [4.4, 4.2];
/** The golden step that opens a zone, beside the pool in Story Springs. */
export const padOf = (id) => (id === 'story-springs' ? [-5.2, 2.6] : [0, 5.3]);

// Solid scenery as [front, side, radius] in Blender island units (see islands.py).
export const SOLID = {
  'word-woods': [[0, 0, 1.05], [1.15, 1.2, .42], [1.2, -1.15, .22]],
  'number-nebula': [[-.4, .55, 1.0], [.35, -1.2, .5], [1.45, 1.03, .5]],
  'math-facts': [[-.45, -1.1, .4], [-.45, -.4, .4], [-.45, .4, .4], [-.45, 1.1, .4], [1.0, -1.15, .34], [1.35, -.35, .34], [1.05, .6, .34], [.95, 1.35, .34]],
  'story-springs': [[-.7, -.9, .9], [-.7, .9, .9], [.85, 0, 1.0], [.75, 1.65, .2]],
  'science-explorers': [[-.45, .75, 1.12], [.35, -1.05, .8]],
  'creative-corner': [[-.65, -.9, .4], [-.65, -.2, .4], [-.65, .5, .4], [-.1, 1.4, .5]],
  'puzzle-peaks': [[-.5, 0, 1.3], [-.2, -1.1, .8], [-.2, 1.1, .8], [.85, -.62, .4], [.85, 0, .4], [.85, .62, .4]],
  'adventure-arena': [[0, 0, .75], [1.2, -1.15, .42], [1.2, 1.15, .42],
    ...Array.from({ length: 14 }, (_, i) => (2 * i + 1) * Math.PI / 14).filter((a) => Math.cos(a) <= .72)
      .map((a) => [Math.cos(a) * 1.75, Math.sin(a) * 1.75, .17])],
};

/** Can the hero stand at [x, z] from the island's centre? */
export const free = (id, x, z, gap = BODY) => Math.hypot(x, z) <= RADIUS &&
  SOLID[id].every(([f, s, r]) => Math.hypot(x - s * S, z - f * S) >= r * S + gap);

const CELL = .3, NEXT = [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]];
/**
 * Walks around scenery from one point to another on the same island. If [to]
 * is inside something, ends at the closest spot that can be reached.
 */
export function pathOn(id, from, to) {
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

/** [count] spots that are spread out, reachable and clear of scenery. */
function spread(id, count, busy) {
  const spots = [];
  const apart = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
  for (let x = -6; x <= 6; x += .4) for (let z = -6; z <= 6; z += .4) {
    if (Math.hypot(x, z) < RADIUS - .6 && free(id, x, z, .6) && busy.every((b) => apart(b, [x, z]) > 1.5)) {
      const end = pathOn(id, guardianOf(id), [x, z]).at(-1);
      if (end && apart(end, [x, z]) < .01) spots.push([x, z]);
    }
  }
  const out = [];
  while (out.length < count && spots.length) {
    const room = (p) => Math.min(...busy.map((q) => apart(p, q)), ...out.map((q) => apart(p, q)));
    out.push(spots.reduce((a, b) => (room(b) > room(a) ? b : a)));
  }
  return out;
}
const taken = (id) => [guardianOf(id), bossOf(id), padOf(id), [DOOR, 0], [-DOOR, 0]];
/** Where a quest's five lost letters hide. */
export const lettersOf = (id) => spread(id, 5, taken(id));
/** Where the island's friends stand, clear of the letters. */
export const friendsOf = (id, count) => (id === 'word-woods'
  ? [[3.1, 5.4], [-5.6, 2.8], [5.2, -2.9]] // the first island: seen at once, not behind the tree
  : spread(id, count, [...taken(id), ...lettersOf(id)]));
