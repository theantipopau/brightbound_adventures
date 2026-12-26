// A rougher copy of a model, for when it is a long way off.

/**
 * A short index for [geo]: every corner moves to the first one of its colour in
 * the same [cell]-sized box, and the triangles that vanish are left out. The
 * copy can share the original's corners.
 */
export function rough({ attributes: { position: p, color: c }, index: { array: old } }, cell) {
  const first = new Map(), to = new Uint32Array(p.count), index = [], seen = new Set();
  for (let i = 0; i < p.count; i++) {
    const key = [p.getX(i), p.getY(i), p.getZ(i)].map((v) => Math.round(v / cell)).join() + `,${c.getX(i).toFixed(3)},${c.getY(i).toFixed(3)},${c.getZ(i).toFixed(3)}`;
    if (!first.has(key)) first.set(key, i);
    to[i] = first.get(key);
  }
  for (let k = 0; k < old.length; k += 3) {
    const t = [to[old[k]], to[old[k + 1]], to[old[k + 2]]], id = [...t].sort((a, b) => a - b).join();
    if (new Set(t).size < 3 || seen.has(id)) continue;
    seen.add(id);
    index.push(...t);
  }
  return index;
}
