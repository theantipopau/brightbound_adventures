// What to do next. The world shows it as a button, a light and a trail of dots.

/**
 * [zones] as Flutter sends them, [at] the island the hero was last on, [letters]
 * true during a quest, [focus] the islands a parent would like first. Returns { kind, zone, text } or null when all is done.
 */
export function nextGoal({ zones, at, stars, place, letters, trail, focus = [] }) {
  if (letters) return { kind: 'letter', zone: at, text: trail ? 'Go to a tall light' : 'Find a lost letter' };
  const open = zones.map((_, i) => i).filter((i) => zones[i].unlocked).sort((a, b) => focus.includes(zones[b].id) - focus.includes(zones[a].id) || (b === at) - (a === at) || a - b);
  for (const i of open) {
    const z = zones[i], where = i === at ? '' : ` in ${z.name}`;
    const quests = z.guardian?.quests && ((z.crystal ?? 0) < 3 || place);
    if (quests) return { kind: 'guardian', zone: i, text: `Talk to ${z.guardian.name}${where}` };
    if (z.boss && !z.boss.beaten) return { kind: 'boss', zone: i, text: `Challenge ${z.boss.name}${where}` };
  }
  const shut = zones.find((z) => !z.unlocked);
  if (!shut) return null;
  const n = shut.required - stars;
  return { kind: 'pad', zone: at, text: `Win ${n} more star${n === 1 ? '' : 's'} to open ${shut.name}` };
}

/** What the next star is for. */
export function starLine({ zones, stars }) {
  const shut = zones.find((z) => !z.unlocked), n = shut && shut.required - stars;
  return shut ? `${n} more star${n === 1 ? ' opens' : 's open'} ${shut.name}` : 'Every island is open!';
}
/** What the map says under an island. */
export function mapLine(z, { stars, here }) {
  if (!z.unlocked) { const n = z.required - stars; return `Opens with ${n} more star${n === 1 ? '' : 's'}`; }
  if (here) return 'You are here';
  const of = (z.guardian?.quests ? 3 : 0) + (z.boss ? 1 : 0), won = (z.guardian?.quests ? Math.min(3, z.crystal ?? 0) : 0) + (z.boss?.beaten ? 1 : 0);
  return of ? `${won} of ${of} stars` : 'Open';
}
/** For each open island: [name, stars from quests or null where there are none, 1 when the boss is a friend]. */
export const starRows = (zones) => zones.filter((z) => z.unlocked).map((z) => [z.name, z.guardian?.quests ? Math.min(3, z.crystal ?? 0) : null, +!!z.boss?.beaten]);

/** Points every [gap] along [path] from [from], the first at [start]. At most [count]. */
export function dotsAlong(from, path, start, gap, count) {
  const out = [];
  let left = start, [x, z] = from;
  for (const [px, pz] of path) {
    let d = Math.hypot(px - x, pz - z);
    while (d >= left && out.length < count) {
      x += (px - x) / d * left; z += (pz - z) / d * left;
      d -= left; left = gap;
      out.push([x, z]);
    }
    left -= d; x = px; z = pz;
  }
  return out;
}
