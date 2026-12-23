// The seven mini games. Each has its own small stage, shares one clock, and
// lasts two minutes. A wrong answer shows the right one and play goes on.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { stars } from './air.js';
import { between, buried, echo, gap, kites, shadow, star } from './rounds.js';
import { ball, muddlet, paint, part, tube } from './things.js';

const LONG = 120; // seconds
const $ = (id) => document.getElementById(id);
const mesh = (...parts) => { const m = new THREE.Mesh(mergeGeometries(parts), paint); m.castShadow = m.receiveShadow = true; return m; };
const box = (w, h, d) => new THREE.BoxGeometry(w, h, d);
const glowing = (hex) => new THREE.MeshStandardMaterial({ color: hex, emissive: hex, emissiveIntensity: .25, roughness: .35 });
const COLOURS = [0xff5c93, 0xffc21a, 0x35c2a5, 0x4dabff, 0xb07cff];
const ease = (now, want, dt, pace) => now + (want - now) * (1 - Math.exp(-dt * pace));

/**
 * One game being played. [d] is { id, year, rounds } from Flutter. Everything
 * to press is a real button that follows its place on the stage, so keyboards
 * and screen readers work without extra code.
 */
export class Game {
  constructor(d, { hero, bits, burst, still, sfx, tone, speak, over }) {
    Object.assign(this, { d, hero, bits, burst, still, sfx, tone, speak, over, scene: new THREE.Scene(), camera: new THREE.PerspectiveCamera(38, 1, .1, 400) });
    Object.assign(this, { spots: [], later: [], score: 0, tried: 0, left: LONG, clock: 0, ended: false, round: 0 });
    this.home = hero.root.parent;
    this.scene.add(hero.root, bits, new THREE.HemisphereLight(0xe8f2ff, 0xa89a90, 1.5));
    hero.root.position.set(0, 0, 0); hero.root.rotation.y = 0;
    const sun = new THREE.DirectionalLight(0xfff0d0, 2.6);
    sun.position.set(-7, 16, 12); sun.target.position.set(0, 5, 0); sun.castShadow = true;
    sun.shadow.mapSize.set(1024, 1024); sun.shadow.normalBias = .04;
    Object.assign(sun.shadow.camera, { left: -11, right: 11, top: 12, bottom: -12, near: 1, far: 50 });
    this.scene.add(sun, sun.target);
    this.sun = sun;
    $('arcade').hidden = false;
    document.body.classList.add('arcade');
    $('aleave').onclick = () => this.end();
    this.play = GAMES[d.id].make(this, d);
    this.fit();
    this.next();
  }

  /** The stage is ten units wide and [tall] high, always whole. The question is above it, or beside it on a phone held sideways. */
  fit() {
    const { tall = 12, mid = [0, 6, 0], tilt = 0 } = this.play, w = innerWidth, h = innerHeight, side = h < 480 && w > h, card = $('atop'), top = side ? 8 : card.offsetHeight + 14, left = side ? card.offsetWidth : 0, half = Math.tan(this.camera.fov * Math.PI / 360);
    this.camera.aspect = w / h;
    const far = Math.max(tall / 2 / half * h / Math.max(120, h - top), 5.2 / half / this.camera.aspect * w / (w - left));
    this.camera.position.set(mid[0], mid[1] + Math.sin(tilt) * far, mid[2] + Math.cos(tilt) * far);
    this.camera.lookAt(...mid);
    this.camera.setViewOffset(w, h, -left / 2, -top / 2, w, h);
    this.camera.updateMatrixWorld();
    this.unit = h / (2 * half * far); // pixels
  }

  ask(text, line = '') { $('aask').textContent = text; $('aline').textContent = line; this.fit(); }
  /** Does [run] after [s] seconds of play. */
  wait(s, run) { this.later.push([this.clock + s, run]); }
  clear() { for (const s of this.spots.splice(0)) s.el.remove(); }
  /** Something to read, or to press when it has [run]. [at] may move. */
  put(at, content, run, { cls = '', name, wide } = {}) {
    const el = document.createElement(run ? 'button' : 'span');
    el.className = `${cls} ${run ? 'card' : 'tag'}`;
    if (typeof content === 'string') el.textContent = content; else el.append(content);
    if (name) el.setAttribute('aria-label', name);
    if (wide) el.style.maxWidth = `${Math.floor(wide * this.unit)}px`;
    const spot = { el, at };
    if (run) el.onclick = () => { if (!this.ended) run(spot); };
    $('apicks').append(el);
    this.spots.push(spot);
    return spot;
  }
  freeze() { for (const s of this.spots) if (s.el.tagName === 'BUTTON') s.el.disabled = true; }
  good(at, points = 1) {
    this.score += points; this.tried++;
    $('ascore').textContent = this.score;
    this.sfx('correct');
    this.hero.cheer = 1.4;
    if (at) this.burst(at.x, at.y, at.z + .5, [0xffd23f, 0xffffff, 0x8fd36a], 26, 7);
  }
  bad(why) { this.tried++; this.sfx('wrong'); $('aline').textContent = why; }
  next() { this.clear(); if (!this.ended) this.play.next(this.round++); }

  frame(t, dt, renderer) {
    this.clock += dt;
    this.left -= dt;
    $('aclock').firstChild.style.transform = `scaleX(${Math.max(0, this.left / LONG)})`;
    for (const job of this.later.filter(([at]) => at <= this.clock)) { this.later.splice(this.later.indexOf(job), 1); if (!this.ended) job[1](); }
    if (this.left <= 0) this.end();
    if (this.ended) { renderer.render(this.scene, this.camera); return; }
    this.play.step?.(t, dt);
    this.hero.animate(dt, this.play.pace ?? 0, !!this.play.air);
    for (const { el, at } of this.spots) {
      P.copy(at).project(this.camera);
      const half = el.offsetWidth / 2 + 4, x = Math.min(innerWidth - half, Math.max(half, (P.x + 1) / 2 * innerWidth));
      el.style.transform = `translate(${x}px, ${(1 - P.y) / 2 * innerHeight}px) translate(-50%, -50%)`;
    }
    renderer.render(this.scene, this.camera);
  }

  /** The number keys press the buttons in order. */
  key(e) {
    if (e.code === 'Escape') return this.end();
    const n = /^Digit([1-9])$/.exec(e.code);
    if (n && !e.repeat) this.spots.filter((s) => s.el.tagName === 'BUTTON')[n[1] - 1]?.el.click();
  }

  end() {
    if (this.ended) return;
    this.ended = true;
    this.freeze();
    this.over({ id: this.d.id, right: this.score, tried: this.tried, extra: this.play.end?.() ?? '' });
  }

  /** Puts the hero back and clears the stage away. */
  close() {
    this.clear();
    this.home.add(this.hero.root, this.bits);
    this.hero.root.scale.setScalar(1);
    this.scene.traverse((o) => { o.geometry?.dispose(); if (o.material && o.material !== paint) o.material.dispose(); });
    this.sun.dispose();
    $('arcade').hidden = true;
    document.body.classList.remove('arcade');
  }
}
const P = new THREE.Vector3();
const at = (x, y, z = 0) => new THREE.Vector3(x, y, z);
/** Evenly spaced places for [n] things in a row. */
const row = (n, y, wide = 10, z = 0) => Array.from({ length: n }, (_, k) => at((k + .5) * wide / n - wide / 2, y, z));
const backdrop = (g, colour, fog) => { g.scene.background = new THREE.Color(colour); if (fog) g.scene.fog = new THREE.Fog(colour, 30, 90); };
const hills = (g, colour, y = 0) => { for (const [x, r, z] of [[-9, 6, -9], [3, 8, -14], [13, 6, -10], [-20, 9, -15], [24, 9, -16]]) { const m = mesh(part(ball(r), colour, 0, 0, 0, [1.3, .55, .6])); m.position.set(x, y - 1, z); m.castShadow = false; g.scene.add(m); } };

// ---- rocket race -------------------------------------------------------------

function rocket(colour) {
  return mesh(part(tube(.95, .75, 1.7, 20), colour, 0, -.3), part(tube(1.02, 1.02, .22, 20), 0xffffff, 0, .55), part(ball(.32), 0x9fe3ff, 0, -.3, .72), part(tube(.45, .7, .4), 0x4a3f63, 0, -1.3),
    ...[-1, 1].map((s) => part(box(.7, .9, .2), 0xffc21a, s * 1.05, -.9, 0, [1, 1, 1], s * .5)));
}
function race(g, d) {
  backdrop(g, 0x17124a);
  const sky = stars(), sky2 = stars(), ship = rocket(0xe8413c), rival = new THREE.Group(), flame = mesh(part(tube(.05, .4, 1.3, 9), 0xffa63d), part(tube(.02, .22, 1, 9), 0xfff0a0, 0, .1, .15));
  rival.add(rocket(0x7a4fd0));
  const pilot = muddlet(0, false); pilot.position.y = .3; rival.add(pilot);
  flame.rotation.x = Math.PI; flame.position.y = -2; flame.castShadow = false;
  ship.add(flame);
  g.scene.add(sky, sky2, ship, rival);
  sky2.position.y = 190;
  g.hero.root.scale.setScalar(.8);
  const rings = [], me = at(0, 2.6);
  let to = null, lead = 0, shake = 0, deck = [];
  return {
    pace: 0,
    next() {
      for (const r of rings.splice(0)) { g.scene.remove(r); r.geometry.dispose(); r.material.dispose(); }
      to = null;
      const q = (deck = deck.length ? deck : [...d.rounds]).shift(), spots = row(q.options.length, 8.6);
      g.ask(q.question, lead > 0 ? `You are ${lead} ahead` : lead < 0 ? `The Muddler is ${-lead} ahead` : 'Neck and neck');
      spots.forEach((p, k) => {
        const r = new THREE.Mesh(new THREE.TorusGeometry(1.12, .15, 10, 40), glowing(COLOURS[k]));
        r.position.copy(p).setY(g.still ? 8.6 : 12); r.at = p;
        rings.push(r); g.scene.add(r);
        g.put(r.position, q.options[k], () => {
          g.freeze();
          to = r;
          if (k === q.correct) { lead++; g.wait(.45, () => g.good(r.position)); g.wait(1.3, () => g.next()); }
          else { lead--; shake = .6; r.material.color.set(0x777788); r.material.emissive.set(0); g.bad(`It is ${q.options[q.correct]}. ${q.explanation ?? ''}`); g.wait(3.2, () => g.next()); }
        }, { cls: 'pick', wide: 9.6 / q.options.length });
      });
    },
    step(t, dt) {
      if (!g.still) for (const s of [sky, sky2]) { s.position.y -= dt * (to ? 60 : 14); if (s.position.y < -190) s.position.y += 380; }
      for (const r of rings) r.position.y = ease(r.position.y, 8.6, dt, 6);
      shake = Math.max(0, shake - dt);
      me.x = ease(me.x, to ? to.position.x : 0, dt, 7); me.y = ease(me.y, to && !shake ? 8.2 : 2.6, dt, to ? 5 : 3);
      ship.position.set(me.x + Math.sin(t * 50) * shake * .4, me.y + (g.still ? 0 : Math.sin(t * 2) * .12), 1);
      ship.rotation.z = (me.x - ship.position.x) * .1 + Math.sin(t * 40) * shake * .3;
      flame.scale.y = to ? 1.7 : 1 + (g.still ? 0 : Math.sin(t * 30) * .15);
      g.hero.root.position.set(ship.position.x, ship.position.y - .15, 1);
      rival.position.set(-4.4, ease(rival.position.y, THREE.MathUtils.clamp(2.6 - lead * .8, -5, 10), dt, 2), -6);
    },
    end: () => (lead > 0 ? `You beat The Muddler by ${lead}.` : lead < 0 ? 'The Muddler was just ahead this time.' : 'It was a tie!'),
  };
}

// ---- word dig ------------------------------------------------------------------

function dig(g, d) {
  backdrop(g, 0x8fd8f5);
  const sand = mesh(part(box(60, 1, 30), 0xf0d28a, 0, -.5, 0)), wet = mesh(part(box(60, 1, 20), 0x3fb6d8, 0, -.7, -20));
  g.scene.add(sand, wet);
  for (const [x, z] of [[-7, -4], [7.4, -5], [-8, 4], [8, 3]]) { const m = mesh(part(ball(.7), 0xb9a88c, 0, .2, 0, [1.2, .7, 1])); m.position.set(x, 0, z); g.scene.add(m); }
  const mounds = [];
  let deck = [], jump = 0;
  g.hero.root.scale.setScalar(.8);
  return {
    tall: 10.5, mid: [0, 0, .8], tilt: 1.05,
    next() {
      for (const m of mounds.splice(0)) { g.scene.remove(m); m.geometry.dispose(); }
      const [word, line] = (deck = deck.length ? deck : [...d.rounds]).shift(), letters = buried(word), wide = letters.length > 10 ? 5 : 4;
      let got = 0, slips = 0;
      const slots = () => [...word].map((c, k) => (k < got ? c : '_')).join(' ');
      const show = () => { g.ask(`Remember this word: ${word}`, line.replace('___', word)); };
      const hide = () => g.ask(slots(), line);
      show();
      if (window.speechSynthesis) g.speak(word);
      const begin = () => {
        hide();
        letters.forEach((c, k) => {
          const m = mesh(part(ball(1), 0xe0b565, 0, 0, 0, [.95, .5, .8]), part(ball(.4), 0xeec77c, .5, .12, .4, [1, .5, 1]));
          const rows = Math.ceil(letters.length / wide);
          m.position.set((k % wide - (wide - 1) / 2) * 9.6 / wide, 0, (Math.floor(k / wide) - (rows - 1) / 2) * 2.3 + 1.6);
          m.up = 0;
          g.scene.add(m); mounds.push(m);
          g.put(m.position.clone().setY(.6), c, (s) => {
            if (c !== word[got].toLowerCase()) {
              m.up = .5; g.sfx('wrong');
              if (++slips % 3 === 0) { show(); g.wait(1.8, hide); }
              return;
            }
            got++; s.el.disabled = true; s.el.classList.add('gone'); m.gone = true;
            g.burst(m.position.x, .5, m.position.z, [0xe0b565, 0xf5dfa8], 12, 5);
            g.sfx('click'); jump = .5; hide();
            if (got < word.length) return;
            g.freeze();
            g.good(at(0, 1.5, -2.4)); g.ask(word, slips ? 'You dug it all up!' : 'Perfect digging!');
            g.wait(1.7, () => g.next());
          }, { cls: 'pick letter' });
        });
      };
      g.wait(Math.max(2, word.length * .35), begin);
    },
    step(t, dt) {
      jump = Math.max(0, jump - dt);
      g.hero.root.position.set(0, Math.sin(jump * Math.PI * 2) * .7, -3.4);
      for (const m of mounds) { m.up = Math.max(0, m.up - dt); m.rotation.z = Math.sin(t * 40) * m.up * .3; m.scale.setScalar(Math.max(.01, ease(m.scale.x, m.gone ? .01 : 1, dt, 9))); }
    },
  };
}

// ---- kite sort -------------------------------------------------------------------

function kite(g, d) {
  backdrop(g, 0x7cc8ff, true);
  const land = mesh(part(ball(30), 0x7cc65a, 0, -29.1, -4, [1, 1, .6]));
  hills(g, 0x5fb06a, 0); g.scene.add(land);
  const flat = new THREE.OctahedronGeometry(1.5).scale(1, 1.25, .12), sail = new THREE.Mesh(flat, glowing(COLOURS[0])), tail = Array.from({ length: 5 }, (_, k) => { const m = mesh(part(box(.42, .16, .06), COLOURS[k])); g.scene.add(m); return m; });
  const rope = new THREE.Line(new THREE.BufferGeometry().setFromPoints([at(0, 0), at(0, 1)]), new THREE.LineBasicMaterial({ color: 0xffffff }));
  rope.frustumCulled = false;
  g.scene.add(sail, rope);
  const clouds = [];
  let set = null, i = 0, to = null, wobble = 0;
  const where = at(0, 14);
  return {
    next() {
      if (!set || i === set.kites.length) { set = kites(d.year, set?.ask); i = 0; }
      const [word, bin] = set.kites[i++], spots = row(set.bins.length, 3.9, 10, 0);
      for (const c of clouds.splice(0)) { g.scene.remove(c); c.geometry.dispose(); }
      to = null; where.set(between(-2, 2), g.still ? 8.8 : 15);
      sail.material.color.set(COLOURS[g.round % 5]); sail.material.emissive.set(COLOURS[g.round % 5]);
      g.ask(set.ask);
      g.put(sail.position, word, null, { cls: 'big', wide: 8 });
      spots.forEach((p, k) => {
        const c = mesh(part(ball(1), 0xffffff, 0, 0, 0, [1.35, .8, .6]), part(ball(.8), 0xffffff, .8, .1, 0, [1, .8, .6]), part(ball(.8), 0xffffff, -.8, .1, 0, [1, .8, .6]));
        c.position.copy(p).setZ(-.8); clouds.push(c); g.scene.add(c);
        g.put(p, set.bins[k], () => {
          g.freeze();
          if (k === bin) { to = p.clone().setY(4.6); g.good(p); g.wait(.9, () => g.next()); }
          else { wobble = .7; to = spots[bin].clone().setY(4.6); g.bad(`"${word}" belongs with "${set.bins[bin]}".`); g.wait(2.6, () => g.next()); }
        }, { cls: 'pick', wide: 9.6 / set.bins.length });
      });
    },
    step(t, dt) {
      wobble = Math.max(0, wobble - dt);
      where.x = ease(where.x, to?.x ?? 0, dt, to ? 5 : 1.5); where.y = ease(where.y, to?.y ?? 8.8, dt, to ? 5 : 3);
      const sway = g.still || to ? 0 : 1;
      sail.position.set(where.x + Math.sin(t * .9) * .7 * sway, where.y + Math.sin(t * 1.7) * .3 * sway, .4);
      sail.rotation.z = Math.sin(t * 1.3) * .14 * sway + Math.sin(t * 40) * wobble * .3;
      tail.forEach((m, k) => m.position.set(sail.position.x + Math.sin(t * 3 - k * .8) * .12 * (k + 1) * sway, sail.position.y - 2 - k * .42, .3));
      g.hero.root.position.set(0, .9, 1); g.hero.root.scale.setScalar(.75);
      rope.geometry.setFromPoints([at(.5, 2.2, 1.2), sail.position]);
    },
  };
}

// ---- bridge builder ----------------------------------------------------------------

function bridge(g, d) {
  backdrop(g, 0xa9e4ff, true); hills(g, 0x6fb58a, 0);
  const W = 5.6, L = -W / 2, bank = (s) => part(box(40, 8, 5), 0xa9764a, s * (W / 2 + 20), 2.8, 0), top = (s) => part(box(40, .5, 5.2), 0x7cc65a, s * (W / 2 + 20), 7, 0);
  const cliffs = mesh(bank(-1), bank(1), top(-1), top(1)), water = mesh(part(box(80, 1, 40), 0x3f9fe0, 0, -.6, -4));
  g.scene.add(cliffs, water);
  const laid = [];
  let walk = 0, crossing = false, fall = 0, quest = null, game;
  const sum = () => laid.reduce((a, b) => a + b.p.mm, 0);
  const place = () => { let x = L; for (const b of laid) { const w = b.p.mm / quest.goal * W; b.m.scale.x = w; b.to = x + w / 2; x += w; } };
  const lift = () => { const b = laid.pop(); if (!b) return; g.scene.remove(b.m); b.m.geometry.dispose(); b.s.el.disabled = false; g.sfx('click'); };
  return (game = {
    tall: 12.4, pace: 0, air: false,
    next() {
      while (laid.length) { const b = laid.pop(); g.scene.remove(b.m); b.m.geometry.dispose(); }
      crossing = false; walk = 0; fall = 0; game.pace = 0;
      quest = gap(d.year);
      g.ask(`Fill the gap exactly: ${quest.says}`, 'Choose planks that add up to it.');
      g.put(at(0, 8.2), quest.says, null, { cls: 'big' });
      const spots = [...row(3, 3.6), ...row(3, 1.5)];
      quest.planks.forEach((p, k) => g.put(spots[k], p.text, (s) => {
        if (crossing || fall) return;
        const m = mesh(part(box(1, .32, 2.2), [0xd9a05b, 0xc98a45, 0xe3b273][laid.length % 3]));
        m.position.set(0, 10, 0);
        g.scene.add(m); laid.push({ m, p, s, to: 0 }); s.el.disabled = true; g.sfx('click'); place();
        if (sum() === quest.goal) { crossing = true; g.freeze(); g.wait(1.9, () => { g.good(at(L + W + 1, 8.4)); }); g.wait(2.8, () => g.next()); }
        else if (sum() > quest.goal) { fall = 1; g.sfx('wrong'); $('aline').textContent = 'That plank is too long, so it fell in. Try another.'; g.wait(1.1, () => { fall = 0; lift(); }); }
      }, { cls: 'pick', wide: 3.1 }));
      g.put(spots[5], 'Take back', () => { if (!crossing && !fall) lift(); }, { cls: 'pick soft', wide: 3.1 });
      g.put(at(0, 10.8), 'Skip', () => { crossing = true; g.freeze(); g.bad(`${quest.fit.map((mm) => `${mm / 10} cm`).join(' + ')} = ${quest.goal / 10} cm`); g.wait(3.4, () => g.next()); }, { cls: 'soft' });
    },
    step(t, dt) {
      laid.forEach((b, k) => { const drop = fall && k === laid.length - 1; b.m.position.x = b.to; b.m.position.y = drop ? b.m.position.y - dt * 9 : ease(b.m.position.y, 7.08, dt, 10); b.m.rotation.z = drop ? b.m.rotation.z - dt * 2 : 0; });
      if (crossing && laid.length && sum() === quest.goal) walk = Math.min(1, walk + dt / 1.9);
      game.pace = walk > 0 && walk < 1 ? 5 : 0;
      g.hero.root.scale.setScalar(.7);
      g.hero.root.position.set(L - 1 + walk * (W + 2), 7.25, .3);
      g.hero.root.rotation.y = game.pace ? Math.PI / 2 : 0;
    },
  });
}

// ---- echo cave -----------------------------------------------------------------------

const SIGNS = [['★', 'Star'], ['●', 'Circle'], ['▲', 'Triangle'], ['■', 'Square'], ['♥', 'Heart']];
function cave(g, d) {
  backdrop(g, 0x1d1838);
  g.sun.intensity = 1.1;
  const rock = [];
  for (let k = 0; k < 16; k++) { const a = k / 16 * Math.PI * 2; rock.push(part(new THREE.DodecahedronGeometry(3), k % 2 ? 0x4a3d70 : 0x3d3260, Math.cos(a) * 9.4, 6 + Math.sin(a) * 9.6, -4)); }
  rock.push(part(box(60, 1, 14), 0x4f4275, 0, -.5, 0), part(box(80, 50, 1), 0x2a2250, 0, 10, -8));
  g.scene.add(mesh(...rock));
  const where = [[-3.6, 4.8], [-2.3, 8.4], [0, 10], [2.3, 8.4], [3.6, 4.8]].map(([x, y]) => at(x, y, 0)), gems = where.map((p, k) => {
    const m = new THREE.Mesh(new THREE.OctahedronGeometry(1.15).scale(.9, 1.25, .7), glowing(COLOURS[k]));
    m.position.copy(p); m.lit = 0; g.scene.add(m); return m;
  });
  g.hero.root.scale.setScalar(.9);
  let length = Math.min(4, 2 + (d.year - 3) / 2), best = 0;
  const flash = (k) => { gems[k].lit = 1; g.tone(k); g.spots[k]?.el.classList.add('lit'); g.wait(.42, () => g.spots[k]?.el.classList.remove('lit')); };
  return {
    next() {
      const e = echo(d.year, length), want = e.back ? [...e.notes].reverse() : e.notes;
      let got = 0, ready = false;
      g.ask('Watch the crystals.', `${length} to remember`);
      where.forEach((p, k) => g.put(p, SIGNS[k][0], () => {
        if (!ready) return;
        flash(k);
        if (k !== want[got]) {
          ready = false; g.freeze(); g.bad(`It was ${want.map((n) => SIGNS[n][0]).join(' ')}`);
          length = Math.max(2, length - 1); g.wait(3, () => g.next());
        } else if (++got === want.length) {
          ready = false; g.freeze(); best = Math.max(best, length); length = Math.min(9, length + 1);
          g.wait(.4, () => g.good(at(0, 3))); g.wait(1.7, () => g.next());
        }
      }, { cls: 'gem', name: SIGNS[k][1] }));
      const beat = .75;
      e.notes.forEach((n, k) => g.wait(1 + k * beat, () => { flash(n); $('aask').textContent = `Watch the crystals: ${SIGNS[n][1]}`; }));
      g.wait(1 + e.notes.length * beat, () => { ready = true; g.ask(e.back ? 'Now copy it backwards.' : 'Now copy it.', e.back ? 'Start with the last one.' : ''); });
    },
    step(t, dt) {
      for (const m of gems) { m.lit = Math.max(0, m.lit - dt * 2.4); m.material.emissiveIntensity = .15 + m.lit * 1.3; m.scale.setScalar(1 + m.lit * .16); if (!g.still) m.rotation.y = Math.sin(t + m.position.x) * .4; }
      g.hero.root.position.set(0, .2, 0);
    },
    end: () => (best ? `Your longest echo was ${best}.` : ''),
  };
}

// ---- star maps ---------------------------------------------------------------------------

function maps(g, d) {
  backdrop(g, 0x141046);
  g.scene.add(stars());
  const board = new THREE.Group(), found = [];
  g.scene.add(board);
  const small = new THREE.SphereGeometry(.13, 10, 8), dim = new THREE.MeshBasicMaterial({ color: 0x9fb0ff }), thin = new THREE.LineBasicMaterial({ color: 0x4a4f9a }), axis = new THREE.LineBasicMaterial({ color: 0xffffff }), gold = glowing(0xffd23f);
  gold.emissiveIntensity = .9;
  const line = (a, b, mat) => board.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints([a, b]), mat));
  let size = '';
  g.hero.root.visible = true;
  const lay = (s) => {
    size = String(s.xs);
    for (const o of [...board.children]) board.remove(o);
    const n = s.xs.length, step = 8.6 / n, X = (k) => (k - (n - 1) / 2) * step + .4, Y = (k) => 7.4 + (k - (n - 1) / 2) * step;
    s.xs.forEach((v, k) => { line(at(X(k), Y(0)), at(X(k), Y(n - 1)), v === 0 ? axis : thin); line(at(X(0), Y(k)), at(X(n - 1), Y(k)), s.ys[k] === 0 ? axis : thin); });
    for (let a = 0; a < n; a++) for (let b = 0; b < n; b++) { const m = new THREE.Mesh(small, dim); m.position.set(X(a), Y(b), 0); board.add(m); }
    return { X, Y, step };
  };
  let grid = null;
  return {
    tall: 12.6, mid: [0, 6.2, 0],
    next() {
      const s = star(d.year);
      if (String(s.xs) !== size) grid = lay(s);
      const { X, Y, step } = grid, n = s.xs.length, name = (v) => String(v).replace('-', '−');
      g.ask(s.ask);
      const low = at(0, Y(0) - step * .72), side = X(0) - step * .72;
      s.xs.forEach((v, k) => g.put(at(X(k), low.y), name(v), null, { cls: 'axis' }));
      s.ys.forEach((v, k) => g.put(at(side, Y(k)), name(v), null, { cls: 'axis' }));
      const px = Math.floor(step * g.unit);
      for (let b = n - 1; b >= 0; b--) for (let a = 0; a < n; a++) {
        const p = at(X(a), Y(b)), here = `${name(s.xs[a])}, ${name(s.ys[b])}`;
        const spot = g.put(p, '', () => {
          g.freeze();
          const hit = s.xs[a] === s.at[0] && s.ys[b] === s.at[1], goal = at(X(s.xs.indexOf(s.at[0])), Y(s.ys.indexOf(s.at[1])));
          const m = new THREE.Mesh(new THREE.IcosahedronGeometry(.34), gold); m.position.copy(goal); board.add(m);
          if (hit) { if (found.length) line(found.at(-1), goal, axis); found.push(goal); g.good(goal); g.wait(1.1, () => g.next()); }
          else { spot.el.classList.add('miss'); g.bad(s.why); g.wait(3.4, () => { board.remove(m); g.next(); }); }
        }, { cls: 'dot', name: here });
        spot.el.style.width = spot.el.style.height = `${px}px`;
      }
    },
    step(t) { gold.emissiveIntensity = g.still ? .9 : .8 + Math.sin(t * 4) * .3; g.hero.root.scale.setScalar(.55); g.hero.root.position.set(4.2, .5, 0); },
    end: () => (found.length > 2 ? `Your constellation has ${found.length} stars.` : ''),
  };
}

// ---- shape shadows ------------------------------------------------------------------------------

const DRAW = {
  square: '<rect x="20" y="20" width="60" height="60"/>', circle: '<circle cx="50" cy="50" r="33"/>', triangle: '<path d="M50 16 86 82H14Z"/>',
  rectangle: '<rect x="8" y="28" width="84" height="44"/>', hexagon: '<path d="M30 16h40l20 34-20 34H30L10 50Z"/>',
};
function picture(shape) {
  const box = document.createElement('div');
  const cells = typeof shape === 'string' ? DRAW[shape] : shape.flatMap((r, y) => r.map((on, x) => (on ? `<rect x="${8 + x * 28}" y="${8 + y * 28}" width="28.5" height="28.5"/>` : ''))).join('');
  box.innerHTML = `<svg viewBox="0 0 100 100" aria-hidden="true">${cells}</svg>`;
  return box.firstChild;
}
const told = (shape) => (typeof shape === 'string' ? shape : shape.map((r, k) => `${['top', 'middle', 'bottom'][k]} row ${r.map((on) => (on ? 'square' : 'gap')).join(' ')}`).join(', '));
const BUILT = {
  cube: () => box(2.8, 2.8, 2.8), ball: () => new THREE.SphereGeometry(1.7, 32, 20), cylinder: () => new THREE.CylinderGeometry(1.15, 1.15, 3.8, 40).toNonIndexed(), cone: () => new THREE.ConeGeometry(1.6, 3.2, 40),
  pyramid: () => new THREE.ConeGeometry(2, 3, 4).rotateY(Math.PI / 4), 'hexagonal prism': () => new THREE.CylinderGeometry(1.2, 1.2, 3.8, 6).rotateY(Math.PI / 6),
  'triangular prism': () => new THREE.CylinderGeometry(1.7, 1.7, 4, 3).rotateX(-Math.PI / 2),
};
function shadows(g, d) {
  backdrop(g, 0x3a2f6b);
  g.scene.add(mesh(part(box(80, 60, 1), 0x55479a, 0, 10, -7), part(box(80, 1, 20), 0x6a5ab0, 0, -.5, 0), part(tube(1.9, 2.3, .8, 32), 0xffc21a, 0, 5.3), part(tube(.7, 1.1, 5, 20), 0x7d6cc9, 0, 2.6)));
  const outer = new THREE.Group(), inner = new THREE.Group();
  outer.add(inner); outer.position.set(0, 8.4, 0); g.scene.add(outer);
  let turn = [.5, -.6];
  const wipe = () => { for (const o of [...inner.children]) { inner.remove(o); o.geometry.dispose(); o.material.dispose(); } };
  return {
    tall: 12.8, mid: [0, 6.2, 0],
    next() {
      wipe();
      const s = shadow(d.year);
      turn = [.5, -.6];
      const edge = () => new THREE.LineBasicMaterial({ color: 0x2b1c50 });
      const show = (geo, x, y, z, colour) => { const m = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color: colour, roughness: .5, flatShading: !['ball', 'cone', 'cylinder'].includes(s.solid) })), l = new THREE.LineSegments(new THREE.EdgesGeometry(geo, 25), edge()); for (const o of [m, l]) { o.position.set(x, y, z); inner.add(o); } m.castShadow = true; };
      if (s.solid) show(BUILT[s.solid](), 0, 0, 0, COLOURS[g.round % 5]);
      else s.towers.forEach((r, z) => r.forEach((h, x) => { for (let y = 0; y < h; y++) show(box(1.1, 1.1, 1.1), (x - 1) * 1.1, (y - 1) * 1.1, (z - 1) * 1.1, COLOURS[2 + (x + y + z) % 2]); }));
      const from = s.from === 'above' ? 'from above' : `from ${s.from}`;
      g.ask(`What shape is it ${from}?`, s.solid ? `This is a ${s.solid}.` : 'Every block sits on the one below it.');
      const front = at(0, 0, 0);
      const flag = g.put(front, 'Front', null, { cls: 'axis' });
      flag.follow = [0, -1.5, 2.6];
      this.flag = flag;
      row(3, 1.9).forEach((p, k) => g.put(p.setZ(3), picture(s.options[k]), (b) => {
        g.freeze(); flag.el.remove();
        turn = { above: [Math.PI / 2, 0], 'the front': [0, 0], 'the right': [0, -Math.PI / 2] }[s.from];
        if (k === s.right) { b.el.classList.add('yes'); g.good(at(0, 8.4, 2)); g.wait(1.8, () => g.next()); }
        else { b.el.classList.add('miss'); g.spots.filter((o) => o.el.tagName === 'BUTTON')[s.right].el.classList.add('yes'); g.bad('Look: it has turned to show you.'); g.wait(3.2, () => g.next()); }
      }, { cls: 'pick shape', name: told(s.options[k]) }));
    },
    step(t, dt) {
      const k = g.still ? 40 : 4;
      outer.rotation.x = ease(outer.rotation.x, turn[0], dt, k); inner.rotation.y = ease(inner.rotation.y, turn[1] + (turn[1] === -.6 && !g.still ? Math.sin(t * .7) * .25 : 0), dt, k);
      outer.updateMatrixWorld();
      if (this.flag) inner.localToWorld(this.flag.at.set(...this.flag.follow));
      g.hero.root.scale.setScalar(.65); g.hero.root.position.set(-3.7, 3.4, 0);
    },
  };
}

/** name, how to play, the island it lives on, and what makes it. */
export const GAMES = {
  dig: { name: 'Word Dig', zone: 'word-woods', how: 'A word shows for a moment, then hides in the sand. Dig up its letters in order.', make: dig },
  rocket: { name: 'Rocket Race', zone: 'number-nebula', how: 'Fly through the ring with the right answer. Each one puts you further ahead of The Muddler.', make: race },
  bridge: { name: 'Bridge Builder', zone: 'math-facts', how: 'Pick planks that add up to the gap exactly, then walk across.', make: bridge },
  kite: { name: 'Kite Sort', zone: 'story-springs', how: 'Read each kite and send it to the cloud where it belongs.', make: kite },
  cave: { name: 'Echo Cave', zone: 'science-explorers', how: 'Watch the crystals light up, then press them in the same order. It gets longer each time.', make: cave },
  shadow: { name: 'Shape Shadows', zone: 'creative-corner', how: 'Work out what the solid shape looks like from one side.', make: shadows },
  stars: { name: 'Star Maps', zone: 'puzzle-peaks', how: 'Use the numbers on the map to find each star and draw a constellation.', make: maps },
};
