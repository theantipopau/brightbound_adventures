// The shop and wardrobe. The hero tries things on live, and paying is a sum:
// count out the price, or work out the change. Flutter owns every price, the
// purse and what the child has.
import { button, el } from './answers.js';

const $ = (id) => document.getElementById(id);
/** An amount in 5c coins, the way a shop writes it. */
export const money = (coins) => (coins && coins < 20 ? `${coins * 5}c` : `$${(coins / 20).toFixed(2)}`);
const dollars = (coins) => `$${(coins / 20).toFixed(2)}`;
const WORN = ['avatarAccessories', 'faces', 'neck', 'back'];
const STAYS = ['outfits', 'fur', 'looks', 'voices', 'cheers']; // swapped, never taken off
const COINS = [[400, '$20'], [200, '$10'], [100, '$5'], [40, '$2'], [20, '$1'], [10, '50c'], [4, '20c'], [2, '10c'], [1, '5c']];

/** What the hero looks like, with [pick] tried on as well. */
export function lookOf({ items }, pick, skin) {
  const on = items.filter((i) => i.on && i.kind !== pick?.kind);
  if (pick) on.push(pick);
  const one = (kind) => on.find((i) => i.kind === kind);
  const trait = (kind) => one(kind)?.id.split('_')[1];
  return {
    skin: one('fur')?.color ?? skin,
    outfit: (one('outfits') ?? items.find((i) => i.kind === 'outfits')).color,
    wears: on.filter((i) => WORN.includes(i.kind)).map((i) => i.model),
    sky: one('backgrounds')?.id ?? '',
    trail: one('effects')?.id ?? '',
    face: trait('looks'), voice: trait('voices'), joy: trait('cheers'),
  };
}

/** The sum for buying [item]: a count for beginners, change for the rest. */
export function sum(item, year) {
  const price = item.price;
  if (year < 5) {
    let left = price;
    const way = COINS.flatMap(([c, name]) => { const n = Math.floor(left / c); left -= n * c; return Array(n).fill(name); });
    return {
      q: { question: `The ${item.name} costs ${dollars(price)}. Count out the money.`, options: [dollars(price)], way: { kind: 'coins' } },
      hint: `One way is ${way.join(' + ')}.`,
      wrong(text) {
        const off = Math.round(parseFloat(text.slice(1)) * 20) - price;
        return off < 0 ? `${text} so far. You need ${money(-off)} more.` : `${text} is ${money(off)} too much.`;
      },
    };
  }
  const note = [100, 200, 400, 1000].find((n) => n > price);
  const next = Math.ceil(price / 20) * 20;
  const steps = [[next - price, next], [note - next, note]].filter(([c]) => c > 0);
  return {
    q: { question: `The ${item.name} costs ${dollars(price)}. You pay with a $${note / 20} note. How much change do you get?`, options: [dollars(note - price)], way: { kind: 'type', before: '$', after: '' } },
    hint: `Count up from ${dollars(price)}: ${steps.map(([c, to]) => `${money(c)} makes ${dollars(to)}`).join(', then ')}.${steps.length > 1 ? ' Add those up.' : ''}`,
    wrong: (text) => `Not ${text}. Try again!`,
  };
}

/** A small picture: the thing itself, its colour, or an emoji. */
function picture({ model, color, emoji, kind }) {
  if (kind === 'back') model = null; // its sprite is mostly behind the hero
  const p = el('span', 'thumb', color || model ? '' : emoji);
  p.setAttribute('aria-hidden', 'true');
  if (color) p.style.background = color;
  if (model) {
    // Where it sits on the 256-pixel sprite: how much to enlarge, then its middle.
    const [size, y, x = 128] = { headphones: [130, 88], bow: [260, 86, 152], star: [260, 90, 154], unicorn: [170, 76], snorkel: [130, 102], wattle: [200, 163], zinc: [230, 122], towel: [200, 175], galah: [220, 40], cuttlefish: [200, 48], headlamp: [190, 92] }[model]
      ?? { avatarAccessories: [170, 66], faces: [250, 92], neck: [250, 141] }[kind];
    p.style.background = `url(../assets/assets/images/heroes/${model}.webp) ${32 - x / 256 * size}px ${28 - y / 256 * size}px / ${size * 5}px ${size}px no-repeat, #dff1ff`;
  }
  return p;
}

let data, pick, kind = 'avatarAccessories', use;
/** Opens at this kind next time. */
export const browse = (k) => { kind = k; };
const find = (id) => data.items.find((i) => i.id === id);
export const shopping = () => $('closet').classList.contains('on');

/** [hooks]: send, sfx, look(look), move(id), pose, done. */
export function openShop(d, hooks) {
  data = d; use = hooks; pick = null;
  $('ctitle').textContent = 'Shop';
  $('closet').classList.add('on');
  document.body.classList.add('shopping');
  draw();
  $('cclose').onclick = use.done;
  $('cclose').focus({ preventScroll: true });
}
export function closeShop() {
  if (!shopping()) return;
  $('closet').classList.remove('on', 'book');
  document.body.classList.remove('shopping');
  pick = null;
}
/** New facts from Flutter while the shop is open. */
export function shopNews(d) {
  data = d;
  pick = pick && find(pick.id);
  draw(d.bought ? `It is yours! You have ${dollars(d.purse)} left.` : '');
}

/** What the child has comes first, then the cheapest, then things to earn. */
const rank = (i) => (i.mine ? 0 : i.need ? 1e4 : i.price);

function draw(news = '') {
  $('cpurse').textContent = dollars(data.purse);
  $('ckinds').replaceChildren(...data.kinds.map((k) => {
    const b = button(k.name, () => { kind = k.id; pick = null; use.look(null); draw(); $('citems').scrollTop = 0; $('ckinds').querySelector('.on')?.focus({ preventScroll: true }); });
    b.classList.toggle('on', k.id === kind);
    b.setAttribute('aria-pressed', k.id === kind);
    return b;
  }));
  $('ckinds').querySelector('.on')?.scrollIntoView({ block: 'nearest', inline: 'center' });
  $('citems').replaceChildren(...data.items.filter((i) => i.kind === kind).sort((a, b) => rank(a) - rank(b)).map((i) => {
    const state = i.on ? 'Wearing' : i.mine ? 'Yours' : i.need ? `🔒 ${Math.min(i.need.have, i.need.goal)} of ${i.need.goal}` : money(i.price);
    const b = button('', () => choose(i), `item${i.on ? ' worn' : ''}${i.id === pick?.id ? ' on' : ''}`, `${i.name}, ${i.on && !WORN.includes(i.kind) ? 'in use' : state.replace('🔒 ', '')}`);
    b.dataset.id = i.id;
    b.append(picture(i), el('span', '', i.name), el('small', i.mine || data.purse >= i.price && !i.need ? '' : 'far', state));
    return b;
  }));
  about(news);
}

function choose(i) {
  pick = i;
  if (i.kind === 'emotes') use.move(i.id);
  else use.look(i);
  use.sfx('click');
  if (i.mine && !i.on && i.kind !== 'emotes' && i.kind !== 'home') use.send('wear', { id: i.id, on: true });
  draw();
  $('citems').querySelector(`[data-id="${i.id}"]`)?.focus({ preventScroll: true });
}

function about(news) {
  const box = $('cabout');
  box.hidden = !pick;
  if (!pick) return;
  const text = el('p'), acts = [];
  text.append(el('b', '', pick.name), ` ${news || pick.says}`);
  if (pick.need && !pick.mine) {
    const bar = el('progress', '', '', { max: pick.need.goal, value: Math.min(pick.need.have, pick.need.goal) });
    bar.setAttribute('aria-label', 'How far you are');
    acts.push(el('span', 'ask', `${pick.need.ask} to earn this.`), bar);
  } else if (!pick.mine) {
    const short = pick.price - data.purse;
    acts.push(short > 0
      ? el('span', 'ask', `It costs ${dollars(pick.price)}. You have ${dollars(data.purse)}, so you need ${money(short)} more.`)
      : button(`Buy for ${dollars(pick.price)}`, () => pay(pick), 'go'));
  } else if (pick.kind === 'emotes') acts.push(el('span', 'ask', 'Press Moves in the world to do this.'));
  else if (pick.kind === 'home') acts.push(el('span', 'ask', 'Walk to a spot on your island to put it there.'));
  else if (pick.on && !STAYS.includes(pick.kind)) acts.push(button('Take it off', () => { const { id } = pick; pick = null; use.send('wear', { id, on: false }); }));
  box.replaceChildren(text, ...acts);
}

function pay(item) {
  const { q, hint, wrong } = sum(item, data.year);
  let paid = false;
  use.pose('Time to pay', q, (i, text) => {
    if (paid) return;
    if (i !== 0) { use.sfx('wrong'); $('ptitle').textContent = wrong(text); return; }
    paid = true;
    use.paid();
    use.send('buy', { id: item.id });
  });
  $('tip').hidden = false;
  $('tip').onclick = () => { $('phint').textContent = hint; $('tip').hidden = true; };
  $('popts').append(button('Not now', use.paid));
}
