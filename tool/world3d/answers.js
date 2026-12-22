// Ways to answer a question by doing something. Each one ends by calling
// give(choice, words): choice is the option it matches, or -1 for none of them.

export const el = (tag, cls = '', text = '', more = {}) => Object.assign(document.createElement(tag), { className: cls, textContent: text, ...more });
export const button = (text, run, cls = '', label) => {
  const b = el('button', `card ${cls}`, text, { type: 'button', onclick: () => run(b) });
  if (label) b.setAttribute('aria-label', label);
  return b;
};
const value = (text) => Number(String(text).replace(/[^\d.\-−]/g, '').replace('−', '-'));

/** Type a number, on the keys shown or on a keyboard. */
function type({ options }, { before, after }, give) {
  // inputmode none keeps a phone's own keyboard from covering the question.
  const box = el('input', 'card', '', { inputMode: 'none', autocomplete: 'off', maxLength: 12 });
  box.setAttribute('aria-label', `Your answer${after ? ` in ${after}` : ''}`);
  const check = button('Check', () => {
    const v = value(box.value);
    if (!/\d/.test(box.value) || Number.isNaN(v)) return box.focus();
    give(options.findIndex((o) => value(o) === v), `${before}${box.value}${after ? ` ${after}` : ''}`);
  }, 'go');
  box.oninput = () => { box.value = box.value.replace(/[^\d.,\-− ]/g, ''); };
  box.onkeydown = (e) => { if (e.key === 'Enter') check.click(); };
  const put = (c) => () => { if (box.value.length < 12) box.value += c; };
  const has = (c) => options.some((o) => o.includes(c));
  const row = el('div', 'typed');
  row.append(el('span', '', before), box, el('span', '', after));
  const keys = el('div', 'keys');
  keys.append(...[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => button(n, put(n))),
    has('−') || has('-') ? button('−', put('−'), '', 'minus') : has('.') ? button('.', put('.'), '', 'point') : el('span'),
    button(0, put(0)),
    button('⌫', () => { box.value = box.value.slice(0, -1); }, '', 'Delete the last one'));
  if ((has('−') || has('-')) && has('.')) keys.append(button('.', put('.'), '', 'point'));
  return { nodes: [row, keys, check], first: box, clear: () => { box.value = ''; } };
}

/** Pick up tiles in order: letters, words, numbers or whole sentences. */
function build({ options }, { kind, items }, give) {
  const spell = kind === 'spell', events = kind === 'events', glue = spell ? '' : kind === 'words' ? ' ' : ', ';
  const plain = (s) => (kind === 'words' ? s.replace('.', '') : s).toLowerCase();
  const said = (b) => events ? 'ABCD'[items.indexOf(b.textContent)] : b.textContent;
  const line = el('div', `slots ${events ? 'tall' : ''}`), bank = el('div', `slots bank ${events ? 'tall' : ''}`);
  line.setAttribute('role', 'status');
  let used = [];
  const all = [...items].sort(() => Math.random() - .5).map((t) => button(t, (b) => { used.push(b); draw(); }, spell ? 'letter' : ''));
  bank.append(...all);
  const back = button('Undo', () => { used.pop(); draw(); });
  const check = button('Check', () => {
    const made = used.map(said).join(glue);
    give(options.findIndex((o) => plain(o) === plain(made)), events ? 'that order' : made);
  }, 'go');
  const draw = () => {
    line.replaceChildren(...used.map((b) => el('b', '', b.textContent)));
    line.setAttribute('aria-label', used.length ? `So far: ${used.map((b) => b.textContent).join(' ')}` : 'Nothing yet');
    all.forEach((b) => { b.disabled = used.includes(b); });
    back.disabled = !used.length;
    check.disabled = spell ? used.length < 2 : kind === 'words' ? used.length < 3 : used.length < all.length;
  };
  draw();
  const buttons = el('div', 'pair');
  buttons.append(back, check);
  return {
    nodes: [line, bank, buttons], first: all[0], clear: () => { used = []; draw(); },
    key: (e) => {
      if (e.key === 'Backspace') return back.click();
      if (spell && e.key.length === 1) all.find((b) => !b.disabled && b.textContent.toLowerCase() === e.key.toLowerCase())?.click();
    },
  };
}

/** Pair each word on the left with one on the right. */
function match({ options }, { left, items }, give) {
  const grid = el('div', 'match');
  let held = null, pairs = [];
  const mate = (b) => pairs.find((p) => p.includes(b));
  const pick = (b) => {
    pairs = pairs.filter((p) => !p.includes(b));
    if (held && held !== b && lefts.includes(held) !== lefts.includes(b)) {
      pairs.push(lefts.includes(b) ? [b, held] : [held, b]);
      held = null;
    } else held = held === b ? null : b;
    draw();
  };
  const lefts = left.map((t) => button(t, pick)), rights = items.map((t) => button(t, pick));
  lefts.forEach((b, i) => grid.append(b, rights[i]));
  const check = button('Check', () => {
    const made = lefts.map((b) => `${b.textContent} – ${mate(b)[1].textContent}`).join(', ');
    give(options.indexOf(made), made);
  }, 'go');
  const draw = () => {
    for (const b of [...lefts, ...rights]) {
      const p = mate(b), n = p && lefts.indexOf(p[0]) + 1;
      b.dataset.pair = n ?? '';
      b.classList.toggle('on', b === held);
      b.setAttribute('aria-pressed', b === held);
      b.setAttribute('aria-label', p ? `${b.textContent}, matched with ${p[p[0] === b ? 1 : 0].textContent}` : b.textContent);
    }
    check.disabled = pairs.length < left.length;
  };
  draw();
  return { nodes: [grid, check], first: lefts[0], clear: () => { pairs = []; held = null; draw(); } };
}

const NAMES = { ',': 'Comma', '.': 'Full stop', '?': 'Question mark', '!': 'Exclamation mark', ';': 'Semicolon', ':': 'Colon' };
/** Two choices of style are both right: a comma before the last "and" in a
 *  list, and a new sentence where a semicolon would do. */
export const loose = (s) => s.replace(/, and /g, ' and ').replace(/; (\w)/g, (_, c) => `. ${c.toUpperCase()}`);

/** Repair a sentence: pick a word, then add or take away capitals and marks. */
function fix({ options }, { start, marks, speech, capital, apostrophe }, give) {
  let all, at;
  const read = () => {
    all = start.split(' ').map((t) => {
      const [, open, core, mark, close] = /^("?)(.*?)([,.;:!?]?)("?)$/.exec(t);
      return { open: !!open, core: core.replace("'", ''), apos: core.indexOf("'"), mark, close: !!close };
    });
    at = all.length > 1 ? -1 : 0;
  };
  const text = (w) => `${w.open ? '"' : ''}${w.apos < 0 ? w.core : `${w.core.slice(0, w.apos)}'${w.core.slice(w.apos)}`}${w.mark}${w.close ? '"' : ''}`;
  const line = el('div', 'sentence'), bank = el('div', 'slots bank');
  line.setAttribute('role', 'status');
  const tool = (label, name, on, run) => {
    const b = button(label, () => { run(all[at]); draw(); }, '', name);
    return Object.assign(b, { on });
  };
  const upper = (c) => c !== c.toLowerCase();
  const tools = [
    ...(capital ? [tool('Aa', 'Capital letter', (w) => upper(w.core[0]), (w) => { w.core = (upper(w.core[0]) ? w.core[0].toLowerCase() : w.core[0].toUpperCase()) + w.core.slice(1); })] : []),
    ...marks.map((m) => tool(m, NAMES[m], (w) => w.mark === m, (w) => { w.mark = w.mark === m ? '' : m; })),
    ...(speech ? [tool('“…', 'Speech mark before', (w) => w.open, (w) => { w.open = !w.open; }), tool('…”', 'Speech mark after', (w) => w.close, (w) => { w.close = !w.close; })] : []),
    // Each press moves it along: near the end, at the end, then gone.
    ...(apostrophe ? [tool('’', 'Move the apostrophe', (w) => w.apos >= 0, (w) => {
      const n = w.core.length, stops = [-1, n - 2, n - 1, n].filter((p) => p > 0 || p === -1);
      w.apos = stops[(stops.indexOf(w.apos) + 1) % stops.length];
    })] : []),
  ];
  bank.append(...tools);
  const check = button('Check', () => {
    const made = all.map(text).join(' ');
    give(options.findIndex((o) => loose(o) === loose(made)), made);
  }, 'go');
  let words = [];
  const draw = () => {
    words.forEach((b, i) => { b.textContent = text(all[i]); b.classList.toggle('on', i === at); b.setAttribute('aria-pressed', i === at); });
    tools.forEach((b) => { b.disabled = at < 0; b.classList.toggle('on', at >= 0 && b.on(all[at])); b.setAttribute('aria-pressed', at >= 0 && b.on(all[at])); });
  };
  read();
  words = all.map((_, i) => button('', () => { at = i; draw(); }, 'word'));
  words.forEach((b) => line.append(b, ' '));
  draw();
  return { nodes: [line, bank, check], first: words[0], clear: () => { read(); draw(); } };
}

/** Tap the word in its own sentence. */
function tap({ question, options }, { any }, give) {
  const line = el('div', 'sentence');
  const left = options.map((o) => o.toLowerCase());
  for (const bit of question.split('\n').at(-1).split(/([A-Za-z'’-]+)/)) {
    const at = left.indexOf(bit.toLowerCase());
    if (!/[A-Za-z]/.test(bit) || at < 0 && !any) { line.append(bit); continue; }
    if (at >= 0) left[at] = null; // the same word twice counts once
    line.append(button(bit, (b) => { b.disabled = true; b.classList.add('no'); give(at, bit); }, 'word'));
  }
  return { nodes: [line], first: line.querySelector('button') };
}

/** Find the sentence that answers the question. */
function evidence({ correct }, { sentences, right }, give) {
  const text = el('div', 'passage');
  let chosen = -1;
  // Spans, not buttons, so sentences still flow as a paragraph.
  const lines = sentences.map((s, i) => {
    const line = el('span', '', i === sentences.length - 1 ? s.trim() : s, { tabIndex: 0, onclick: () => pick(i) });
    line.setAttribute('role', 'button');
    line.onkeydown = (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(i); } };
    text.append(line, s.endsWith('\n') ? '' : ' ');
    return line;
  });
  const check = button('Check', () => give(right.includes(chosen) ? correct : -1, 'that one'), 'go');
  const pick = (at) => {
    chosen = at;
    lines.forEach((l, i) => { l.classList.toggle('on', i === at); l.setAttribute('aria-pressed', i === at); });
    check.disabled = at < 0;
  };
  pick(-1);
  return { nodes: [text, check], first: lines[0], clear: () => { lines[chosen].classList.add('no'); pick(-1); } };
}

/** Turn the hands of a clock, by dragging them or with the sliders. */
function clock({ options }, { half, step }, give) {
  let h = 12, m = 0, pm = false, hand = '';
  const face = el('div', 'face');
  face.innerHTML = `<svg viewBox="-50 -50 100 100" role="img"><circle r="47" fill="#fff" stroke="#2b1c50" stroke-width="4"/>${
    Array.from({ length: 60 }, (_, k) => `<line y1="-44" y2="${k % 5 ? -42 : -39}" stroke="#2b1c50" stroke-width="${k % 5 ? .6 : 1.6}" transform="rotate(${k * 6})"/>`).join('')}${
    Array.from({ length: 12 }, (_, k) => `<text x="${Math.sin((k + 1) * Math.PI / 6) * 32}" y="${-Math.cos((k + 1) * Math.PI / 6) * 32 + 3.4}" text-anchor="middle" font-size="10" fill="#2b1c50">${k + 1}</text>`).join('')
  }<line class="h" y2="-19" stroke="#2b1c50" stroke-width="5" stroke-linecap="round"/><line class="m" y2="-36" stroke="#e8413c" stroke-width="3" stroke-linecap="round"/><circle r="3.4" fill="#2b1c50"/></svg>`;
  const svg = face.firstChild, read = el('output', 'time');
  const text = () => `${h}:${String(m).padStart(2, '0')}${half ? pm ? ' pm' : ' am' : ''}`;
  const slider = (name, min, max, by, set) => {
    const s = el('input', '', '', { type: 'range', min, max, step: by, oninput: () => { set(+s.value); draw(); } });
    const l = el('label', '', name);
    l.append(s);
    return [l, s];
  };
  const [hl, hs] = slider('Hour', 1, 12, 1, (v) => { h = v; }), [ml, ms] = slider('Minutes', 0, 60 - step, step, (v) => { m = v; });
  const noon = button('', () => { pm = !pm; draw(); });
  const draw = () => {
    svg.querySelector('.h').setAttribute('transform', `rotate(${h * 30 + m / 2})`);
    svg.querySelector('.m').setAttribute('transform', `rotate(${m * 6})`);
    hs.value = h; ms.value = m; read.textContent = text();
    svg.setAttribute('aria-label', `A clock showing ${text()}`);
    noon.textContent = pm ? 'Change to am' : 'Change to pm';
  };
  const move = (e) => {
    const r = svg.getBoundingClientRect(), x = e.clientX - r.left - r.width / 2, y = e.clientY - r.top - r.height / 2;
    const turn = (Math.atan2(x, -y) / Math.PI * 180 + 360) % 360;
    // Near the middle is the short hand. The hand picked up stays picked up.
    hand ||= Math.hypot(x, y) < r.width * .24 ? 'h' : 'm';
    if (hand === 'h') h = Math.round((turn - m / 2 + 360) % 360 / 30) || 12;
    else m = Math.round(turn / 6 / step) * step % 60;
    if (h > 12) h -= 12;
    draw();
  };
  svg.onpointerdown = (e) => { svg.setPointerCapture(e.pointerId); hand = ''; move(e); };
  svg.onpointermove = (e) => { if (svg.hasPointerCapture(e.pointerId)) move(e); };
  draw();
  const side = el('div', 'side');
  side.append(read, ...(half ? [noon] : []), hl, ml);
  const row = el('div', 'clock');
  row.append(face, side);
  return { nodes: [row, button('Check', () => give(options.indexOf(text()), text()), 'go')], first: hs };
}

/** Slide the marker along a number line. */
function line({ options }, { from, to, steps, at: goal, right }, give) {
  const box = el('div', 'numline'), x = (k) => 24 + k / steps * 312;
  let at = 0;
  box.innerHTML = `<svg viewBox="0 0 360 112" tabindex="0" role="slider" aria-label="Number line from ${from} to ${to}" aria-valuemin="0" aria-valuemax="${steps}"><line x1="24" x2="336" y1="66" y2="66" stroke="#2b1c50" stroke-width="5" stroke-linecap="round"/>${
    Array.from({ length: steps + 1 }, (_, k) => `<line x1="${x(k)}" x2="${x(k)}" y1="${k % steps ? 57 : 50}" y2="${k % steps ? 75 : 82}" stroke="#2b1c50" stroke-width="${k % steps ? 3 : 5}" stroke-linecap="round"/>`).join('')
  }<text x="${from.length > 3 ? 4 : 24}" y="104" text-anchor="${from.length > 3 ? 'start' : 'middle'}">${from}</text><text x="${to.length > 3 ? 356 : 336}" y="104" text-anchor="${to.length > 3 ? 'end' : 'middle'}">${to}</text><path class="pin" d="M0 -5 L-13 -25 A15.5 15.5 0 1 1 13 -25 Z" fill="#ff6b9d" stroke="#2b1c50" stroke-width="3.5" stroke-linejoin="round"/></svg>`;
  const svg = box.firstChild;
  const put = (k) => {
    at = Math.min(steps, Math.max(0, k));
    svg.querySelector('.pin').setAttribute('transform', `translate(${x(at)} 58)`);
    svg.setAttribute('aria-valuenow', at);
    svg.setAttribute('aria-valuetext', `${at} of ${steps} steps after ${from}`);
  };
  const drag = (e) => { const r = svg.getBoundingClientRect(); put(Math.round(((e.clientX - r.left) / r.width * 360 - 24) / 312 * steps)); };
  svg.onpointerdown = (e) => { svg.setPointerCapture(e.pointerId); drag(e); };
  svg.onpointermove = (e) => { if (svg.hasPointerCapture(e.pointerId)) drag(e); };
  svg.onkeydown = (e) => {
    const by = { ArrowLeft: -1, ArrowDown: -1, ArrowRight: 1, ArrowUp: 1, Home: -steps, End: steps }[e.key];
    if (by) { e.preventDefault(); put(at + by); }
  };
  put(0);
  const move = el('div', 'nudge');
  move.append(button('◀', () => put(at - 1), '', 'One step back'), button('▶', () => put(at + 1), '', 'One step on'));
  return { nodes: [box, move, button('Check', () => give(at === goal ? options.indexOf(right) : -1, 'that spot'), 'go')], first: svg };
}

/** A bar graph or picture graph. With [pick] each row is a button. */
export function graph({ title, rows, key }, pick) {
  const box = el('div', 'graph'), most = Math.max(...rows.map((r) => +r[1] || 0));
  box.append(el('div', 'gtitle', title), ...rows.map(([label, n]) => {
    const row = pick ? button('', (b) => pick(label, b), 'row', `${label}: ${n}`) : el('div', 'row');
    const mark = el('span', typeof n === 'number' ? 'mark' : 'signs', typeof n === 'number' ? '' : n);
    if (typeof n === 'number') mark.style.width = `${n / most * 100}%`;
    const track = el('span', 'track');
    track.append(mark, typeof n === 'number' ? el('span', 'n', n) : '');
    row.append(el('span', 'label', label), track);
    return row;
  }), key ? el('div', 'gkey', key) : '');
  return box;
}

/** Tap a row of the graph. */
function bars({ options }, { chart }, give) {
  const box = graph(chart, (label, b) => { b.disabled = true; b.classList.add('no'); give(options.indexOf(label), label); });
  return { nodes: [box], first: box.querySelector('button') };
}

/** Tap a square on a map: letters across, numbers up. */
function grid({ options }, { at: start }, give) {
  const box = el('div', 'squares'), all = [];
  let chosen = '';
  const pick = (name) => {
    chosen = name;
    for (const b of all) { b.classList.toggle('on', b.name === name); b.setAttribute('aria-pressed', b.name === name); }
    check.disabled = !name;
  };
  for (let up = 7; up; up--) {
    box.append(el('span', '', up));
    for (const c of 'ABCDEF') {
      const name = c + up, b = button(name === start ? '★' : '', () => pick(name), 'sq', name === start ? `${name}, you are here` : name);
      b.name = name;
      b.tabIndex = name === start ? 0 : -1;
      all.push(b);
      box.append(b);
    }
  }
  box.append(el('span'), ...[...'ABCDEF'].map((c) => el('span', '', c)));
  box.onkeydown = (e) => {
    const by = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -6, ArrowDown: 6 }[e.key], from = all.indexOf(document.activeElement), to = from + by;
    if (!by || from < 0) return;
    e.preventDefault();
    if (all[to] && (Math.abs(by) > 1 || Math.floor(to / 6) === Math.floor(from / 6))) { all[from].tabIndex = -1; all[to].tabIndex = 0; all[to].focus(); }
  };
  const check = button('Check', () => give(options.indexOf(chosen), chosen), 'go');
  pick('');
  return { nodes: [box, check], first: all.find((b) => b.name === start), clear: () => pick('') };
}

const COMPASS = ['north', 'east', 'south', 'west'];
/** Turn the arrow on a compass, a quarter turn at a time. */
function turn({ options }, { from }, give) {
  const box = el('div', 'compass'), first = COMPASS.indexOf(from);
  let at = first;
  box.innerHTML = `<svg viewBox="0 0 200 200" aria-hidden="true"><circle cx="100" cy="100" r="94" fill="#eaf4ff" stroke="#2b1c50" stroke-width="5"/>${
    ['N', 'E', 'S', 'W'].map((l, k) => `<text x="${100 + [0, 76, 0, -76][k]}" y="${101 + [-76, 0, 76, 0][k]}" text-anchor="middle" dominant-baseline="central">${l}</text>`).join('')
  }<g class="arrow"><path d="M100 42L128 92H111V146H89V92H72Z" fill="#ffd23f" stroke="#2b1c50" stroke-width="4" stroke-linejoin="round"/></g></svg>`;
  const says = el('output', 'time'), arrow = box.querySelector('.arrow');
  const facing = () => COMPASS[(at % 4 + 4) % 4];
  const put = (k) => { at = k; arrow.style.transform = `rotate(${at * 90}deg)`; says.textContent = `Facing ${facing()}`; };
  const move = el('div', 'nudge');
  move.append(button('↺ Left', () => put(at - 1), '', 'Quarter turn left, anticlockwise'), button('Right ↻', () => put(at + 1), '', 'Quarter turn right, clockwise'));
  const check = button('Check', () => give(options.indexOf(facing()), facing()), 'go');
  put(first);
  return { nodes: [box, says, move, check], first: move.lastChild, clear: () => put(first), key: (e) => { const by = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (by) { e.preventDefault(); put(at + by); } } };
}

const MONEY = [[5, '5c'], [10, '10c'], [20, '20c'], [50, '50c'], [100, '$1'], [200, '$2'], [500, '$5'], [1000, '$10'], [2000, '$20']];
/** Count out Australian coins and notes. */
function coins({ options }, _, give) {
  let used = [];
  const total = () => used.reduce((a, [c]) => a + c, 0);
  const show = (c) => `$${Math.floor(c / 100)}.${String(c % 100).padStart(2, '0')}`;
  const money = ([c, name], run, label) => button(name, run, `money ${c >= 500 ? 'note' : c >= 100 ? 'gold' : ''} c${c}`, label);
  const pile = el('div', 'slots'), read = el('output', 'time');
  const draw = () => {
    pile.replaceChildren(...used.map((c, k) => money(c, () => { used.splice(k, 1); draw(); }, `Take back ${c[1]}`)));
    read.textContent = show(total());
    check.disabled = !used.length;
  };
  const bank = el('div', 'slots bank');
  bank.append(...MONEY.map((c) => money(c, () => { if (used.length < 24) { used.push(c); used.sort((a, b) => b[0] - a[0]); draw(); } }, `Add ${c[1]}`)));
  const check = button('Check', () => give(options.findIndex((o) => Math.round(value(o) * 100) === total()), show(total())), 'go');
  draw();
  const row = el('div', 'counted');
  row.append(pile, read);
  return { nodes: [row, bank, check], first: bank.firstChild, clear: () => { used = []; draw(); } };
}

const SIZES = [[1000, 'thousand'], [100, 'hundred'], [10, 'ten'], [1, 'one']];
/** Build a number from thousands, hundreds, tens and ones. */
function blocks({ options }, { most }, give) {
  const sizes = SIZES.filter(([n]) => n <= most), have = {};
  const total = () => sizes.reduce((sum, [n]) => sum + n * have[n], 0);
  const base = el('div', 'base'), read = el('output', 'time');
  const columns = sizes.map(([n, name]) => {
    const column = el('div', 'column'), stack = el('div', `stack b${n}`), move = el('div', 'nudge'), count = el('span', 'count');
    const less = button('−', () => put(n, -1), '', `Take away one ${name}`), more = button('+', () => put(n, 1), '', `Add one ${name}`);
    move.append(more, less);
    column.append(stack, count, move);
    return { n, name, column, stack, count, less, more };
  });
  const put = (n, by) => { have[n] = Math.min(12, Math.max(0, have[n] + by)); draw(); };
  const draw = () => {
    for (const { n, name, stack, count, less, more } of columns) {
      stack.replaceChildren(...Array.from({ length: have[n] }, () => el('i')));
      count.textContent = `${have[n]} ${name}${have[n] === 1 ? '' : 's'}`;
      less.disabled = !have[n];
      more.disabled = have[n] === 12;
    }
    read.textContent = total();
    check.disabled = !total();
  };
  const clear = () => { for (const [n] of sizes) have[n] = 0; draw(); };
  const check = button('Check', () => give(options.findIndex((o) => value(o) === total()), String(total())), 'go');
  base.append(...columns.map((c) => c.column));
  clear();
  return { nodes: [base, read, check], first: columns[0].more, clear };
}

/** Add equal rows until they make the total. */
function array({ options }, { total, each, row }, give) {
  let rows = 0;
  const field = el('div', 'array', '', { role: 'img' }), read = el('output', 'time');
  const put = (n) => {
    rows = Math.min(12, Math.max(0, n));
    field.replaceChildren(...Array.from({ length: rows }, () => { const r = el('div'); r.append(...Array.from({ length: each }, () => el('i'))); return r; }));
    field.setAttribute('aria-label', `${rows} rows of ${each}`);
    read.textContent = rows ? `${rows} row${rows === 1 ? '' : 's'} of ${each} make${rows === 1 ? 's' : ''} ${rows * each}` : 'No rows yet';
    less.disabled = check.disabled = !rows;
    more.disabled = rows === 12;
  };
  const less = button('− Row', () => put(rows - 1), '', 'Take a row away'), more = button('+ Row', () => put(rows + 1), '', 'Add a row');
  const check = button('Check', () => give(options.findIndex((o) => value(o) === rows), String(rows)), 'go');
  const move = el('div', 'nudge');
  move.append(less, more);
  put(0);
  return { how: `${row}. Add rows until you reach ${total}`, nodes: [field, read, move, check], first: more, clear: () => put(0) };
}

const WEIGHTS = [1, 5, 10, 50, 100];
/** Add weights to the light side. The scales only move when the child checks. */
function scales({ options }, { left, right }, give) {
  let used = [];
  const total = () => used.reduce((a, b) => a + b, 0);
  const box = el('div', 'scales');
  box.innerHTML = `<svg viewBox="0 0 360 142" aria-hidden="true"><path d="M180 38 L160 136 H200 Z" fill="#b98a5a" stroke="#2b1c50" stroke-width="3.5" stroke-linejoin="round"/><g class="beam"><line x1="60" x2="300" y1="38" y2="38" stroke="#2b1c50" stroke-width="7" stroke-linecap="round"/>${
    [[75, `${left} + ?`], [285, right]].map(([x, t]) => `<g class="pan"><path d="M${x} 38 L${x - 40} 100 H${x + 40} Z" fill="none" stroke="#2b1c50" stroke-width="2.5"/><rect x="${x - 38}" y="62" width="76" height="36" rx="9" fill="#ffd23f" stroke="#2b1c50" stroke-width="3.5"/><text x="${x}" y="87" text-anchor="middle">${t}</text><path d="M${x - 52} 100 H${x + 52} Q${x + 42} 118 ${x} 118 Q${x - 42} 118 ${x - 52} 100 Z" fill="#8fd3ff" stroke="#2b1c50" stroke-width="3.5"/></g>`).join('')
  }</g><circle cx="180" cy="38" r="9" fill="#ff6b9d" stroke="#2b1c50" stroke-width="3.5"/></svg>`;
  const lean = (d) => box.style.setProperty('--lean', `${Math.sign(d) * Math.min(11, 4 + Math.abs(d) * .7)}deg`);
  const read = el('output', 'time');
  const weight = (n, run, label) => button(String(n), run, `weight w${n}`, label);
  const draw = () => {
    read.textContent = used.length ? `${used.length > 1 ? `${used.join(' + ')} = ` : ''}${total()}` : 'No weights yet';
    check.disabled = undo.disabled = !used.length;
    lean(0);
  };
  const bank = el('div', 'slots bank');
  bank.append(...WEIGHTS.filter((n) => n === 1 || n <= right).map((n) => weight(n, () => { if (used.length < 20) { used.push(n); draw(); } }, `Add ${n}`)));
  const undo = button('Take the last one off', () => { used.pop(); draw(); });
  const check = button('Check', () => {
    const off = right - left - total();
    lean(off);
    give(options.findIndex((o) => value(o) === total()), String(total()));
    if (off) read.textContent = off > 0 ? `${total()} is too light` : `${total()} is too heavy`;
  }, 'go');
  draw();
  return { nodes: [box, read, bank, undo, check], first: bank.firstChild };
}

const TITLES = { blocks: 'Build the number with blocks', scales: 'Add weights to the left so both sides will balance', type: 'Type your answer', spell: 'Build the word', order: 'Tap them in order', events: 'Tap what comes first, then what comes next', words: 'Tap words to build the sentence. Some do not belong', match: 'Tap a word, then its partner', fix: 'Tap a word, then a mark to add it or take it away', tap: 'Tap the word', evidence: 'Tap the sentence that tells you', clock: 'Set the clock', coins: 'Count out the money', line: 'Slide the marker to the right spot', bars: 'Tap it on the graph', grid: 'Tap the square where you end up. The star is your start', turn: 'Turn the arrow, then check' };
const WAYS = { blocks, array, scales, type, spell: build, order: build, events: build, words: build, match, fix, tap, evidence, clock, coins, line, bars, grid, turn };

/** The controls for [q], or null when it is a plain A to D question. */
export function answers(q, give) {
  const made = WAYS[q.way?.kind]?.(q, q.way, give);
  return made && { how: TITLES[q.way.kind], ...made };
}
