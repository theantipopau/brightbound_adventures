// Ways to answer a question by doing something. Each one ends by calling
// give(choice, words): choice is the option it matches, or -1 for none of them.

const el = (tag, cls = '', text = '', more = {}) => Object.assign(document.createElement(tag), { className: cls, textContent: text, ...more });
const button = (text, run, cls = '', label) => {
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

/** Pick up tiles in order: letters into a word, or numbers into a line. */
function build({ options }, { kind, items }, give) {
  const spell = kind === 'spell', glue = spell ? '' : ', ';
  const line = el('div', 'slots'), bank = el('div', 'slots bank');
  line.setAttribute('role', 'status');
  let used = [];
  const all = [...items].sort(() => Math.random() - .5).map((t) => button(t, (b) => { used.push(b); draw(); }, spell ? 'letter' : ''));
  bank.append(...all);
  const back = button('Undo', () => { used.pop(); draw(); });
  const check = button('Check', () => {
    const made = used.map((b) => b.textContent).join(glue);
    give(options.findIndex((o) => o.toLowerCase() === made.toLowerCase()), made);
  }, 'go');
  const draw = () => {
    line.replaceChildren(...used.map((b) => el('b', '', b.textContent)));
    line.setAttribute('aria-label', used.length ? `So far: ${used.map((b) => b.textContent).join(' ')}` : 'Nothing yet');
    all.forEach((b) => { b.disabled = used.includes(b); });
    back.disabled = !used.length;
    check.disabled = spell ? used.length < 2 : used.length < all.length;
  };
  draw();
  const buttons = el('div', 'pair');
  buttons.append(back, check);
  return {
    nodes: [line, bank, buttons], first: all[0], clear: () => { used = []; draw(); },
    key: (e) => {
      if (e.key === 'Backspace') return back.click();
      if (e.key.length === 1) all.find((b) => !b.disabled && b.textContent.toLowerCase() === e.key.toLowerCase())?.click();
    },
  };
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

const TITLES = { type: 'Type your answer', spell: 'Build the word', order: 'Tap them in order', tap: 'Tap the word', evidence: 'Tap the sentence that tells you', clock: 'Set the clock', coins: 'Count out the money' };
const WAYS = { type, spell: build, order: build, tap, evidence, clock, coins };

/** The controls for [q], or null when it is a plain A to D question. */
export function answers(q, give) {
  const made = WAYS[q.way?.kind]?.(q, q.way, give);
  return made && { ...made, how: TITLES[q.way.kind] };
}
