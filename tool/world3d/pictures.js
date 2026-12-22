// Pictures for shape, angle, fraction, measuring and chance questions. Each one
// is drawn from the numbers in the question, so it is always true to scale.
const INK = '#2b1c50', FILL = '#8fd3ff', WARM = '#ffd23f', SW = `stroke="${INK}" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"`;
const rad = (d) => d * Math.PI / 180;
const f = (v) => Math.round(v * 10) / 10;
const pts = (list) => list.map((p) => p.map(f).join()).join(' ');
const poly = (list, fill = FILL, more = '') => `<polygon points="${pts(list)}" fill="${fill}" ${SW} ${more}/>`;
const line = (a, b, more = '') => `<line x1="${f(a[0])}" y1="${f(a[1])}" x2="${f(b[0])}" y2="${f(b[1])}" ${SW} ${more}/>`;
const text = (x, y, t, more = '') => `<text x="${f(x)}" y="${f(y)}" text-anchor="middle" dominant-baseline="central" ${more}>${t}</text>`;
const svg = (w, h, body) => `<svg viewBox="0 0 ${f(w)} ${f(h)}" aria-hidden="true">${body}</svg>`;
const regular = (n, r = 44, start = -90 + (n % 2 ? 0 : 180 / n)) => Array.from({ length: n }, (_, k) => [50 + Math.cos(rad(start + k * 360 / n)) * r, 50 + Math.sin(rad(start + k * 360 / n)) * r]);

const FLAT = {
  square: () => poly([[12, 12], [88, 12], [88, 88], [12, 88]]),
  rectangle: () => poly([[4, 25], [96, 25], [96, 75], [4, 75]]),
  triangle: () => poly([[50, 8], [94, 88], [6, 88]]),
  'equilateral triangle': () => poly(regular(3, 50).map(([x, y]) => [x, y + 10])),
  circle: () => `<circle cx="50" cy="50" r="42" fill="${FILL}" ${SW}/>`,
  oval: () => `<ellipse cx="50" cy="50" rx="46" ry="29" fill="${FILL}" ${SW}/>`,
  pentagon: () => poly(regular(5)), hexagon: () => poly(regular(6)), octagon: () => poly(regular(8)),
  trapezium: () => poly([[28, 22], [72, 22], [96, 78], [4, 78]]),
  rhombus: () => poly([[50, 6], [82, 50], [50, 94], [18, 50]]),
  parallelogram: () => poly([[28, 25], [98, 25], [72, 75], [2, 75]]),
  kite: () => poly([[50, 4], [80, 36], [50, 96], [20, 36]]),
};

/** A prism or pyramid on an n-sided base. Edges round the back are dashed. */
function solid(n, pyramid, [sx, sz, h, turn]) {
  const ring = (y) => Array.from({ length: n }, (_, k) => {
    const a = rad(turn + k * 360 / n), x = Math.cos(a) * sx, z = Math.sin(a) * sz;
    return [50 + x, y + z * .38];
  });
  const low = ring(76), high = pyramid ? low.map(() => [50, 76 - h]) : ring(76 - h);
  const faces = low.map((p, k) => { const j = (k + 1) % n; return pyramid ? [p, low[j], high[0]] : [p, low[j], high[j], high[k]]; });
  const area = (q) => q.reduce((s, [x, y], k) => { const [u, v] = q[(k + 1) % q.length]; return s + x * v - u * y; }, 0);
  const seen = faces.map((q) => area(q) > 0), tint = ['#8fd3ff', '#5fb4ee', '#a9deff'];
  const back = faces.filter((_, k) => !seen[k]), front = faces.filter((_, k) => seen[k]);
  const dash = 'stroke-dasharray="2 7" opacity=".75"';
  return front.map((q, k) => poly(q, tint[k % 3])).join('') + (pyramid ? '' : poly(high, '#d3efff'))
    + back.map((q) => line(q[0], q[1], dash)).join('')
    + low.map((p, k) => (!seen[k] && !seen[(k + n - 1) % n] ? line(p, high[k], dash) : '')).join('');
}
const BASE = { square: [4, [36, 36, 62, 20]], triangular: [3, [38, 38, 58, 75]], rectangular: [4, [48, 40, 40, 28]], pentagonal: [5, [38, 38, 52, 10]], hexagonal: [6, [40, 40, 52, 12]] };
const SOLID = {
  cube: () => solid(4, false, [36, 36, 50, 20]),
  sphere: () => `<circle cx="50" cy="50" r="42" fill="${FILL}" ${SW}/><path d="M8 50a42 13 0 0 0 84 0" fill="none" ${SW}/><path d="M8 50a42 13 0 0 1 84 0" fill="none" ${SW} stroke-dasharray="2 7" opacity=".75"/>`,
  cylinder: () => `<path d="M20 22v56a30 11 0 0 0 60 0v-56" fill="${FILL}" ${SW}/><ellipse cx="50" cy="22" rx="30" ry="11" fill="#d3efff" ${SW}/>`,
  cone: () => `<path d="M16 78L50 8L84 78a34 12 0 0 1 -68 0" fill="${FILL}" ${SW}/><path d="M16 78a34 12 0 0 1 68 0" fill="none" ${SW} stroke-dasharray="2 7" opacity=".75"/>`,
};
for (const [name, [n, size]] of Object.entries(BASE)) {
  SOLID[`${name} prism`] = () => solid(n, false, size);
  SOLID[`${name} pyramid`] = () => solid(n, true, size);
}
SOLID.pyramid = SOLID['square pyramid'];
SOLID.box = SOLID['rectangular prism'];
const SHAPES = { ...FLAT, ...SOLID };

/** One named shape, or null when there is no drawing of it. */
export const shape = (name) => (SHAPES[name] ? svg(100, 100, SHAPES[name]()) : null);

/** An arc at [c] from angle a to b, anticlockwise from east, or a square corner. */
function arc([x, y], a, b, r, fill = WARM) {
  const at = (d, k = r) => [x + Math.cos(rad(d)) * k, y - Math.sin(rad(d)) * k];
  if (Math.round(b - a) === 90) return poly([[x, y], at(a, r * .62), at(a + 45, r * .62 * Math.SQRT2), at(b, r * .62)], fill, 'stroke-width="2"');
  return `<path d="M${x} ${y}L${pts([at(a)])}A${r} ${r} 0 ${b - a > 180 ? 1 : 0} 0 ${pts([at(b)])}Z" fill="${fill}" stroke="${INK}" stroke-width="2"/>`;
}
const out = ([x, y], d, k) => [x + Math.cos(rad(d)) * k, y - Math.sin(rad(d)) * k];
const mark = (c, d, k, t) => text(...out(c, d, k), t, t === '?' ? 'class="ask"' : '');
const BLUE = '#bfe6ff';

const DRAW = {
  shape: ({ name }) => shape(name),
  angle({ parts, marks }) {
    const c = [130, 116], all = parts.reduce((a, b) => a + b, 0);
    let from = 0, body = '';
    parts.forEach((n, k) => {
      const thin = n < 28;
      body += arc(c, from, from + n, thin ? 56 : 38, k ? BLUE : WARM) + mark(c, from + n / 2, thin ? 80 : 64, marks[k]);
      from += n;
    });
    body += line(c, out(c, 0, 108));
    from = 0;
    for (const n of parts) body += line(c, out(c, from += n, 108));
    return svg(260, all > 180 ? 226 : 130, body);
  },
  cross({ n }) {
    const c = [130, 65], thin = Math.min(n, 180 - n) < 40, a = -n / 2;
    const k = n < 40 ? 74 : 52, r = n < 40 ? 48 : 30;
    return svg(260, 130, arc(c, a, a + n, r) + arc(c, a + 180, a + 180 + n, r, BLUE)
      + [a, a + n].map((d) => { const l = Math.min(118, 60 / Math.max(.01, Math.abs(Math.sin(rad(d))))); return line(out(c, d, l), out(c, d + 180, l)); }).join('')
      + mark(c, 0, thin && n > 90 ? 48 : k, `${n}°`) + mark(c, 180, thin && n > 90 ? 48 : k, '?'));
  },
  parallel({ n, name }) {
    // The crossing line leans d degrees. The asked-for angle is always above the bottom line.
    const inside = name === 'co-interior', d = inside ? 180 - n : n, top = 52, low = 144, lean = 46 / Math.tan(rad(d));
    const a = [130 + lean, top], b = [130 - lean, low], ask = [b, 0, d];
    const given = inside ? [a, d - 180, 0] : name === 'alternate' ? [a, 180, 180 + d] : [a, 0, d];
    const label = ([c, from, to], t) => mark(c, (from + to) / 2, to - from < 45 ? 62 : 44, t);
    return svg(260, 188, arc(...given, 26) + arc(...ask, 26, BLUE) + line([20, top], [240, top]) + line([20, low], [240, low])
      + line(out(a, d, 38), out(b, d + 180, 38)) + label(given, `${n}°`) + label(ask, '?'));
  },
  triangle({ parts: [a, b, c], marks }) {
    // Base along the bottom, corners a (left), b (right) and c (top).
    const side = Math.sin(rad(b)) / Math.sin(rad(c)), x = Math.cos(rad(a)) * side, y = Math.sin(rad(a)) * side;
    const lo = Math.min(0, x), hi = Math.max(1, x), k = Math.min(210 / (hi - lo), 112 / y), left = (260 - (hi - lo) * k) / 2 - lo * k;
    const A = [left, 134], B = [left + k, 134], C = [left + x * k, 134 - y * k];
    const mid = [(A[0] + B[0] + C[0]) / 3, (A[1] + B[1] + C[1]) / 3];
    // Labels sit outside each corner, where narrow corners cannot squash them.
    const label = (p, t) => { const d = Math.hypot(p[0] - mid[0], p[1] - mid[1]); return text(p[0] + (p[0] - mid[0]) / d * 24, p[1] + (p[1] - mid[1]) / d * 17, t, t === '?' ? 'class="ask"' : ''); };
    return `<svg viewBox="-34 -8 328 172" aria-hidden="true">${poly([A, B, C])}${arc(A, 0, a, 20)}${arc(B, 180 - b, 180, 20)}${arc(C, 180 + a, 360 - b, 20)}${label(A, marks[0])}${label(B, marks[1])}${label(C, marks[2])}</svg>`;
  },
  bars({ rows, marks }) {
    const left = marks ? 46 : 4, w = 292 - left;
    return svg(296, rows.length * 48 + 2, rows.map(([on, n], r) => Array.from({ length: n }, (_, k) =>
      `<rect x="${f(left + k * w / n)}" y="${r * 48 + 4}" width="${f(w / n)}" height="38" fill="${k < on ? '#ff8a5c' : '#fff'}" stroke="${INK}" stroke-width="2.5"/>`).join('')
      + (marks ? text(20, r * 48 + 23, marks[r]) : '')).join(''));
  },
  pie: ({ n }) => svg(120, 120, `<circle cx="60" cy="60" r="54" fill="#ffd9a0" ${SW}/>${n === 2 ? line([60, 6], [60, 114]) : Array.from({ length: n }, (_, k) => line([60, 60], out([60, 60], 90 + k * 360 / n, 54))).join('')}`),
  rect({ w, h, unit, inner }) {
    const k = Math.min(200 / w, 100 / h), W = w * k, H = h * k, x = (300 - W) / 2 - 14;
    let body = `<rect x="${f(x)}" y="4" width="${f(W)}" height="${f(H)}" fill="${inner ? '#a8e29a' : FILL}" ${SW}/>` + text(x + W / 2, H + 20, `${w} ${unit}`) + text(x + W + 32, H / 2 + 4, `${h} ${unit}`);
    if (inner) {
      const iw = inner[0] * k, ih = inner[1] * k, ix = x + (W - iw) / 2, iy = 4 + (H - ih) / 2;
      body += `<rect x="${f(ix)}" y="${f(iy)}" width="${f(iw)}" height="${f(ih)}" fill="${FILL}" ${SW}/>${text(ix + iw / 2, iy + ih / 2, `${inner[0]} × ${inner[1]}`, 'font-size="14"')}`;
    }
    return svg(300, H + 34, body);
  },
  height({ w, h }) {
    const k = Math.min(200 / w, 104 / h), W = w * k, H = h * k, x = (300 - W) / 2, top = [x + W * .36, 6];
    return svg(300, H + 36, poly([top, [x + W, H + 6], [x, H + 6]]) + line(top, [top[0], H + 6], 'stroke-dasharray="3 7"')
      + text(x + W / 2, H + 23, `${w} cm`) + (W > 110 ? text(top[0] + 28, H * .68 + 6, `${h} cm`) : text(x + W + 30, H / 2, `${h} cm`)));
  },
  right({ w, h, marks }) {
    const k = Math.min(190 / w, 104 / h), W = w * k, H = h * k, x = (300 - W) / 2, side = (u, v, t) => text(u, v, t, t === '?' ? 'class="ask"' : '');
    return svg(300, H + 36, poly([[x, 6], [x, H + 6], [x + W, H + 6]]) + `<path d="M${f(x)} ${f(H - 8)}h14v14" fill="none" stroke="${INK}" stroke-width="2.5"/>`
      + text(x + W / 2, H + 23, marks[0]) + side(x - 30, H / 2 + 6, marks[1]) + side(x + W / 2 + (marks[2] === '?' ? 18 : 34), H / 2 - 6, marks[2]));
  },
  circle: ({ n }) => svg(130, 124, `<circle cx="65" cy="62" r="56" fill="${FILL}" ${SW}/><circle cx="65" cy="62" r="4" fill="${INK}"/>${line([65, 62], [121, 62])}${text(92, 47, `${n} cm`, 'font-size="16"')}`),
  ruler({ from, to }) {
    const n = Math.max(to + 1, 10), x = (k) => 14 + k / n * 292, every = n > 18 ? 5 : n > 11 ? 2 : 1;
    return svg(320, 92, `<rect x="${f(x(from))}" y="6" width="${f(x(to) - x(from))}" height="18" rx="4" fill="#c98544" ${SW}/>`
      + `<rect x="2" y="34" width="316" height="52" rx="6" fill="#ffe9a8" ${SW}/>`
      + Array.from({ length: n + 1 }, (_, k) => `<line x1="${f(x(k))}" x2="${f(x(k))}" y1="35" y2="${k === from || k === to ? 56 : 48}" stroke="${INK}" stroke-width="${k === from || k === to ? 4 : 2}"/>`
        + (k % every && k !== from && k !== to || (k !== from && k !== to && every > 1 && (Math.abs(k - from) < 2 || Math.abs(k - to) < 2)) ? '' : text(x(k), 70, k, `font-size="${n > 11 ? 14 : 17}"`))).join(''));
  },
  clips({ rows }) {
    const most = Math.max(...rows.map((r) => r[1])), w = 296 / most;
    return svg(300, rows.length * 58, rows.map(([name, n], r) => {
      const y = r * 58, c = r ? '#ff8fb0' : '#ffd23f';
      return poly([[2, y + 6], [n * w - 12, y + 6], [n * w + 2, y + 17], [n * w - 12, y + 28], [2, y + 28]], c) + text(n * w / 2 - 4, y + 17, name, 'font-size="15"')
        + Array.from({ length: n }, (_, k) => `<rect x="${f(k * w + 4)}" y="${y + 36}" width="${f(w - 4)}" height="11" rx="5.5" fill="none" stroke="#5b6b86" stroke-width="3"/>`).join('');
    }).join(''));
  },
  bag({ rows }) {
    const tint = { red: ['#e8413c', '#fff'], blue: ['#2f6fd6', '#fff'], green: ['#1f8a4c', '#fff'], yellow: ['#ffd23f', INK] };
    // Sorted by colour, each with its first letter, so it can be read without colour.
    const all = rows.flatMap(([c, n]) => Array(n).fill(c)), across = Math.min(10, Math.max(6, Math.ceil(all.length / 2)));
    const down = Math.ceil(all.length / across);
    return svg(across * 29 + 20, down * 29 + 16, `<rect x="2" y="2" width="${across * 29 + 16}" height="${down * 29 + 12}" rx="20" fill="#f3e3cc" ${SW}/>` + all.map((c, k) => {
      const x = 24.5 + (k % across) * 29, y = 22.5 + Math.floor(k / across) * 29;
      return `<circle cx="${x}" cy="${y}" r="12" fill="${tint[c][0]}" stroke="${INK}" stroke-width="2"/>${text(x, y + 1, c[0].toUpperCase(), `font-size="14" style="fill:${tint[c][1]}"`)}`;
    }).join(''));
  },
};

/** The picture for a question, read aloud as [says]. */
export function picture(p) {
  const box = document.createElement('div');
  box.className = `pic ${p.draw}`;
  box.setAttribute('role', 'img');
  box.setAttribute('aria-label', `Picture: ${p.says}`);
  box.innerHTML = DRAW[p.draw](p);
  return box;
}
