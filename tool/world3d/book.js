// The child's own book, kept in the cottage: skills learned, friends made and
// trophies earned. It says only what is saved, and never compares children.
import { button, el } from './answers.js';
import { CHAPTERS } from './story.js';

const $ = (id) => document.getElementById(id);
const WORDS = { mastered: ['⭐', 'I can do this'], practising: ['🌿', 'Getting there'], introduced: ['🌱', 'Just started'] };

/** What each page holds: { note, rows } or { note, cards }. Kept apart from the drawing so it can be checked. */
export function pages({ zones, items, skills, postcards = [], rare = [] }) {
  const met = skills.filter((s) => s.state !== 'introduced' || s.tries), can = met.filter((s) => s.state === 'mastered').length;
  const friends = zones.map((z) => ({ name: z.boss.name, model: z.boss.beaten ? z.boss.model : null, says: z.boss.beaten ? `Friend ${'★'.repeat((z.boss.stage ?? 0) + 1)}` : `On ${z.name}`, got: z.boss.beaten }));
  const made = zones.filter((z) => z.pick && CHAPTERS[z.id]?.picks[z.pick]).map((z) => ({ name: CHAPTERS[z.id].picks[z.pick][0].replace(/^(A|An) /, '').replace(/^./, (c) => c.toUpperCase()), emoji: '🎁', says: z.name, got: true }));
  const prizes = items.filter((i) => i.need).map((i) => ({ name: i.name, emoji: i.emoji, says: i.mine ? 'Earned' : `${Math.min(i.need.have, i.need.goal)} of ${i.need.goal}`, label: i.mine ? 'earned' : `${i.need.ask}. ${Math.min(i.need.have, i.need.goal)} of ${i.need.goal} so far`, got: i.mine }));
  const count = (n, one, many = `${one}s`) => `${n} ${n === 1 ? one : many}`;
  return {
    Skills: {
      note: met.length ? `You can do ${count(can, 'skill')}, and you are working on ${count(met.length - can, 'more', 'more')}.` : 'Finish a quest, and what you practise will be written here.',
      rows: zones.map((z) => ({ name: z.name, color: z.color, skills: met.filter((s) => s.zone === z.id).map((s) => ({ name: s.name, icon: WORDS[s.state][0], says: WORDS[s.state][1] })) })).filter((z) => z.skills.length),
    },
    Friends: { note: `${count(friends.filter((f) => f.got).length, 'boss is', 'bosses are')} your friend${friends.filter((f) => f.got).length === 1 ? '' : 's'}.`, cards: friends.sort((a, b) => b.got - a.got),
      rows: [rare.length && { name: 'Rare animals', color: '#35a35a', skills: rare }, postcards.length && { name: 'Postcards', color: '#ff8a3d', skills: postcards.map((v) => ({ name: `${v.name}, from ${v.place}`, icon: '✉️', says: v.fact })) }].filter(Boolean) },
    Trophies: { note: 'You earn these by learning. None of them can be bought.', cards: [...prizes.filter((p) => p.got), ...made, ...prizes.filter((p) => !p.got)] },
  };
}

function card(c) {
  const d = el('div', `item${c.got ? ' worn' : ''}`), p = el('span', 'thumb', c.model ? '' : c.emoji ?? '?');
  p.setAttribute('aria-hidden', 'true');
  if (c.model) p.style.background = `url(../assets/assets/images/heroes/${c.model}.webp) -23px -12px / 550px auto no-repeat, #dff1ff`;
  d.append(p, el('span', '', c.name), el('small', c.got ? '' : 'far', c.got ? c.says : `🔒 ${c.says}`));
  if (c.label) { d.setAttribute('role', 'img'); d.setAttribute('aria-label', `${c.name}, ${c.label}`); }
  return d;
}

let page = 'Skills';
export function openBook(d, done) {
  const all = pages(d);
  $('closet').classList.add('on', 'book');
  document.body.classList.add('shopping');
  $('ctitle').textContent = `${d.name}, level ${d.level}`;
  $('cabout').hidden = true;
  const draw = () => {
    const { note, rows, cards } = all[page];
    $('ckinds').replaceChildren(...Object.keys(all).map((k) => {
      const b = button(k, () => { page = k; draw(); $('citems').scrollTop = 0; $('ckinds').querySelector('.on').focus({ preventScroll: true }); });
      b.classList.toggle('on', k === page);
      b.setAttribute('aria-pressed', k === page);
      return b;
    }));
    $('citems').replaceChildren(el('p', 'note', note), ...(cards ?? []).map(card), ...(rows ?? []).map((z) => {
      const box = el('section', 'learned'), h = el('h3', '', z.name), list = el('ul');
      h.style.borderColor = z.color;
      list.append(...z.skills.map((s) => { const li = el('li'); li.append(el('span', '', s.name), el('small', '', `${s.icon} ${s.says}`)); return li; }));
      box.append(h, list);
      return box;
    }));
  };
  draw();
  $('cclose').onclick = done;
  $('cclose').focus({ preventScroll: true });
}
