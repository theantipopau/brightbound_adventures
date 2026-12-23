// Five more mini games. Each is given the Game that runs it, from games.js.
import * as THREE from 'three';
import { SIDE, dive, hunt, innings, money, sale } from './rounds2.js';
import { COLOURS, at, backdrop, box, ease, glowing, hills, mesh, row } from './stage.js';
import { ball, muddlet, part, tube } from './things.js';

const cone = (r, h) => new THREE.ConeGeometry(r, h, 12);
const drop = (g, list) => { for (const m of list.splice(0)) { m.removeFromParent(); m.geometry.dispose(); } };

// ---- reef dive: fractions down a rope -----------------------------------------

export function reef(g, d) {
  backdrop(g, 0x1c86c9);
  g.scene.fog = new THREE.Fog(0x1c86c9, 24, 60);
  const TOP = 11.4, DEEP = 1.2, Y = (k, q) => TOP - k / q.marks * (TOP - DEEP), CORAL = [0xff6b8b, 0xffa63d, 0xb07cff, 0xff8fc4];
  const rock = [part(box(60, 2, 14), 0xf0dfae, 0, -.6, -2), ...[-9, -6.6, 5.4, 8.4].map((x, k) => part(ball(1.7), 0x5f7fa8, x, .3, -4, [1.2, 1 + k % 2 * .5, 1]))];
  for (let k = 0; k < 14; k++) { const x = (k % 2 ? 1 : -1) * (2.4 + k * .55); rock.push(part(k % 3 ? tube(.12, .22, 1.2 + k % 4 * .5, 8) : ball(.6), CORAL[k % 4], x, .9, -2.4 - k % 3)); }
  g.scene.add(mesh(...rock));
  const light = new THREE.MeshBasicMaterial({ color: 0xd8f6ff, transparent: true, opacity: .16, depthWrite: false });
  for (const x of [-4, .5, 4.6]) { const m = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 17), light); m.position.set(x, 6.5, -5); m.rotation.z = -.25; g.scene.add(m); }
  const line = mesh(part(tube(.07, .07, TOP - DEEP, 8), 0xf7ecd0, 0, (TOP + DEEP) / 2), part(tube(.62, .62, .34, 20), 0xe8413c, 0, TOP + .3), part(tube(.64, .64, .12, 20), 0xffffff, 0, TOP + .3), part(ball(.42), 0x4a5a78, 0, DEEP - .3));
  g.scene.add(line);
  const fish = [0, 1, 2, 3, 4].map((k) => { const m = mesh(part(ball(.34), COLOURS[k], 0, 0, 0, [1.3, .85, .5]), part(cone(.26, .4).rotateZ(-Math.PI / 2), COLOURS[k], -.52, 0)); g.scene.add(m); return m; });
  const knots = [], shell = new THREE.Group(), lid = mesh(part(ball(.62), 0xff9fc0, 0, .1, 0, [1, .42, .9])), pearl = new THREE.Mesh(new THREE.SphereGeometry(.24, 16, 12), glowing(0xffffff));
  lid.geometry.translate(0, 0, .55); lid.position.set(0, .1, -.55); pearl.position.y = .28;
  shell.add(mesh(part(ball(.62), 0xffc3d8, 0, 0, 0, [1, .42, .9])), lid, pearl);
  shell.visible = false; g.scene.add(shell);
  let deep = TOP - 1.4, open = 0;
  g.hero.wet = true;
  return {
    tall: 12.8, mid: [0, 6.2, 0], air: false,
    next() {
      const q = dive(d.year);
      drop(g, knots); shell.visible = false; open = 0; deep = TOP - 1.4;
      g.ask(q.ask);
      const high = (TOP - DEEP) / q.marks;
      for (let k = 0; k <= q.marks; k++) {
        const big = k % (q.marks / q.top) === 0, m = mesh(part(box(big ? 1.5 : .95, .13, .13), big ? 0xffffff : 0xffd23f));
        m.position.set(0, Y(k, q), .1); knots.push(m); g.scene.add(m);
        if (big) g.put(at(-1.4, Y(k, q)), `${k * q.top / q.marks}`, null, { cls: 'axis' });
      }
      const shut = [];
      for (let k = 1; k < q.marks; k++) {
        const c = mesh(part(ball(.42), 0xffc3d8, 0, -.05, 0, [1, .42, .9]), part(ball(.42), 0xff9fc0, 0, .07, 0, [1, .42, .9]));
        c.position.set(1.5, Y(k, q), .3); shut[k] = c; knots.push(c); g.scene.add(c);
        const s = g.put(at(1.4, Y(k, q)), '', () => {
          g.freeze();
          deep = Y(k, q);
          shell.position.set(1.5, Y(q.at, q), .4);
          g.wait(.8, () => {
            shell.visible = true; open = 1; shut[q.at].visible = false;
            if (k === q.at) { g.good(shell.position); g.wait(1.3, () => g.next()); }
            else { s.el.classList.add('miss'); deep = Y(q.at, q); g.bad(q.why); g.wait(3.6, () => g.next()); }
          });
        }, { cls: 'strip', name: `Mark ${k}, counting down from the top` });
        s.el.style.width = `${Math.floor(6.4 * g.unit)}px`; s.el.style.height = `${Math.floor(Math.min(high, 1.5) * g.unit)}px`;
      }
    },
    step(t, dt) {
      const y = g.hero.root.position.y + .9, to = ease(y, deep, dt, 4.5);
      g.hero.root.scale.setScalar(.72);
      g.hero.root.position.set(-3.1, to - .9, .6);
      g.hero.root.rotation.y = .5;
      if (!g.still && Math.abs(deep - y) > .4 && Math.random() < dt * 14) g.burst(-3.1, y + .8, 1, [0xe4fbff], 1, 1.2);
      lid.rotation.x = ease(lid.rotation.x, open ? -1 : 0, dt, 6);
      fish.forEach((m, k) => { const a = g.still ? k * 1.7 : t * (.25 + k * .05) + k * 1.7; m.position.set(Math.sin(a) * 7.5, 2.4 + k * 1.9 + Math.sin(t + k) * .2, -3.4); m.rotation.y = Math.cos(a) > 0 ? 0 : Math.PI; });
    },
    close() { g.hero.wet = false; g.hero.root.rotation.y = 0; },
  };
}

// ---- market stall: money and change --------------------------------------------

export function market(g, d) {
  backdrop(g, 0xffdf9e, true); hills(g, 0x9fce7a, 1.6);
  const fruit = [], tub = (x, hex, big) => { fruit.push(part(box(1.75, .7, 1.2), 0xb77a45, x, 6.05, 1.1)); for (let k = 0; k < 7; k++) fruit.push(part(ball(big), hex, x - .55 + k % 4 * .37, 6.5 + (k > 3 ? .2 : 0), .9 + (k > 3 ? .1 : k % 2 * .4))); };
  tub(-3.9, 0xffa63d, .3); tub(3.9, 0xe8413c, .27); tub(-2.05, 0x8fd36a, .25);
  g.scene.add(mesh(part(box(10.2, .4, 2.6), 0xd9a05b, 0, 5.5, .6), part(box(9.8, 7.4, 2.1), 0x35a08c, 0, 1.6, .5), ...[-4.9, 4.9].map((x) => part(box(.24, 5, .24), 0xffffff, x, 7.8, -.6)),
    ...Array.from({ length: 10 }, (_, k) => part(box(1.06, .22, 2.8), k % 2 ? 0xffffff : 0xe8506a, -4.77 + k * 1.06, 10.3, .3, [1, 1, 1], 0)), ...Array.from({ length: 10 }, (_, k) => part(tube(.53, .53, .12, 18).rotateX(Math.PI / 2), k % 2 ? 0xffffff : 0xe8506a, -4.77 + k * 1.06, 10.2, 1.7)), part(box(80, 1, 40), 0x8fcf6a, 0, -2, -8), ...fruit));
  const buyer = new THREE.Group(), given = [];
  g.scene.add(buyer);
  let quest = null, x = 7, gone = false, hop = 0, served = 0;
  const sum = () => given.reduce((n, c) => n + c.cents, 0);
  const lay = () => given.forEach((c, k) => { c.m.to = at(-.6 + k % 5 * .55, 5.85 + Math.floor(k / 5) * .16, 1.3 + k % 2 * .3); });
  const sweep = () => { for (const c of given.splice(0)) { c.m.removeFromParent(); c.m.geometry.dispose(); } };
  return {
    tall: 12, mid: [0, 4.8, 0],
    next() {
      sweep();
      buyer.traverse((o) => o.geometry?.dispose()); buyer.clear();
      const who = muddlet(g.round % 5, false); who.scale.setScalar(1.25); buyer.add(who);
      x = 7; gone = false;
      quest = sale(d.year);
      g.ask(quest.ask, 'Tap the money, then hand it over.');
      const show = () => { if (d.year < 5) $line(`On the counter: ${money(sum())}`); };
      const n = quest.tray.length, up = [...row(Math.ceil(n / 2), 4.2), ...row(Math.floor(n / 2), 2.25)];
      quest.tray.forEach((cents, k) => g.put(up[k], money(cents), () => {
        if (gone || given.length > 19) return;
        const note = cents >= 500, m = mesh(note ? part(box(.95, .06, .5), cents === 500 ? 0xff8fbf : 0x6fb4f5) : part(tube(.26, .26, .09, 18), cents >= 100 ? 0xffc21a : 0xcfd6e2));
        m.position.set(up[k].x, 4.6, 2); g.scene.add(m);
        given.push({ m, cents }); lay(); g.sfx('click'); show();
      }, { cls: `pick coin${cents >= 500 ? ` note${cents > 500 ? ' blue' : ''}` : cents >= 100 ? ' gold' : ''}` }));
      g.put(at(-2.4, .1), 'Take back', () => { const c = given.pop(); if (!c || gone) return; c.m.removeFromParent(); c.m.geometry.dispose(); g.sfx('click'); show(); }, { cls: 'pick soft', wide: 4.4 });
      g.put(at(2.4, .1), 'Hand over', () => {
        if (gone || !given.length) return;
        const out = sum();
        gone = true; g.freeze();
        if (out === quest.give) { served++; hop = 1.2; g.good(at(2, 8)); g.wait(1.5, () => g.next()); }
        else { g.bad(`That was ${money(out)}. ${quest.why}`); g.wait(4, () => g.next()); }
      }, { cls: 'pick yes', wide: 4.8 });
    },
    step(t, dt) {
      hop = Math.max(0, hop - dt);
      x = ease(x, gone && !hop ? 8 : 2.1, dt, 4);
      buyer.position.set(x, 5.6 + Math.abs(Math.sin(t * 9)) * (hop > 0 && !g.still ? .5 : 0), -1.6);
      buyer.rotation.y = -.35;
      for (const { m } of given) m.position.lerp(m.to, 1 - Math.exp(-dt * 12));
      g.hero.root.position.set(-1.7, 5.5, -1.6); g.hero.root.scale.setScalar(1.15); g.hero.root.rotation.y = .3;
    },
    end: () => (served ? `You served ${served} customer${served === 1 ? '' : 's'}.` : ''),
  };
}
const $line = (text) => { document.getElementById('aline').textContent = text; };

// ---- backyard cricket: adding up a score -----------------------------------------

export function cricket(g, d) {
  backdrop(g, 0x9fdcff, true); hills(g, 0x6fb58a, 1);
  g.scene.add(mesh(part(box(80, 1, 40), 0x7cc65a, 0, -.5, -6), part(box(9, .06, 2.4), 0xdcc48c, 0, .03, 0),
    ...Array.from({ length: 24 }, (_, k) => part(box(.98, 2.2, .16), k % 2 ? 0xb98a5c : 0xc99a6a, -11.5 + k, 1.6, -7)), // the back fence
    part(box(8.6, 3.4, .4), 0x1f5a46, 0, 7.6, -3), part(box(9, .3, .6), 0xffffff, 0, 9.4, -3), ...[-3.6, 3.6].map((x) => part(box(.35, 7, .35), 0xffffff, x, 3, -3.2))));
  const stumps = mesh(...[-.22, 0, .22].map((z) => part(tube(.05, .05, 1.25, 8), 0xf3d9a0, 0, .62, z))), bails = mesh(part(box(.09, .09, .56), 0xe8413c, 0, 1.29, 0));
  stumps.position.x = bails.position.x = -4.3; g.scene.add(stumps, bails);
  const bowler = new THREE.Group(); bowler.add(muddlet(1, false)); bowler.position.set(4, 0, 0); bowler.rotation.y = -.9; g.scene.add(bowler);
  const bat = new THREE.Group(), blade = mesh(part(box(.34, 1.05, .14), 0xe9c48a, 0, -.95), part(tube(.07, .07, .6, 8), 0x2b1c50, 0, -.2)); bat.add(blade); g.scene.add(bat);
  const leather = new THREE.Mesh(new THREE.SphereGeometry(.19, 14, 10), glowing(0xd4342c)); leather.castShadow = true; g.scene.add(leather);
  let now = d.year < 5 ? 7 : d.year < 7 ? 48 : 0, q = null, fly = 9, how = '', swing = 0, over = 0;
  const from = at(3.6, 1.5, .4), crease = at(-2.5, .9, .5), away = at(0, 0, 0);
  return {
    tall: 11.6, mid: [0, 5, 0],
    next() {
      q = innings(d.year, now); now = q.now;
      how = ''; fly = 9; bails.position.y = 0; bails.rotation.z = 0;
      g.ask(q.ask);
      const said = g.put(at(0, 8.5, -2.7), `${now}`, null, { cls: 'big' });
      row(4, 6.9, 8.8, -2.6).forEach((p, k) => g.put(p, q.options[k], (s) => {
        g.freeze(); fly = 0;
        if (k === q.correct) {
          how = 'hit'; over++; away.set(between(-3, 6), 11, -9);
          g.wait(.55, () => { swing = .5; g.sfx('popup'); });
          g.wait(.8, () => { now = q.then; said.el.textContent = `${now}`; g.good(at(-2, 3)); }); g.wait(1.9, () => g.next());
        } else {
          how = 'miss'; s.el.classList.add('miss'); g.spots.filter((o) => o.el.tagName === 'BUTTON')[q.correct].el.classList.add('yes');
          g.wait(.8, () => { g.bad(q.why); now = q.then; }); g.wait(4, () => g.next());
        }
      }, { cls: 'pick', wide: 2.1 }));
    },
    step(t, dt) {
      fly += dt; swing = Math.max(0, swing - dt);
      const a = Math.min(1, fly / .6), b = Math.max(0, fly - .6);
      leather.visible = !how || b < 1.6;
      if (!how) leather.position.copy(from).y += g.still ? 0 : Math.sin(t * 3) * .1;
      else if (a < 1) { leather.position.lerpVectors(from, crease, a); leather.position.y += Math.abs(Math.cos(a * Math.PI * 1.5)) * .5 * (1 - a); }
      else if (how === 'hit') { leather.position.lerpVectors(crease, away, Math.min(1, b / 1.1)); leather.position.y += Math.sin(Math.min(1, b / 1.1) * Math.PI) * 2.5; }
      else leather.position.set(Math.max(-4.2, crease.x - b * 9), .7, .1);
      if (how === 'miss' && b > .2) { bails.position.y = Math.max(-1.2, .5 - (b - .2) * 3); bails.rotation.z = b * 5; bails.position.x = -4.5 - Math.min(1, b); } else bails.position.x = -4.3;
      const s = g.hero.root; s.position.set(-3.1, 0, .2); s.scale.setScalar(1.05); s.rotation.y = .75;
      bat.position.set(-2.55, 1.35, .75); bat.rotation.z = swing ? 2.2 * Math.sin((1 - swing / .5) * Math.PI) : -.35 + (g.still ? 0 : Math.sin(t * 5) * .06);
      if (!g.still) bowler.position.y = how && a < .4 ? .5 : 0;
    },
    end: () => (over ? `${over} over the fence!` : ''),
    close() { g.hero.root.rotation.y = 0; },
  };
}
const between = (a, b) => a + Math.floor(Math.random() * (b - a + 1));

// ---- treasure map: grid references and compass directions ---------------------------

const MARKS = {
  Palm: () => [part(tube(.05, .08, .6, 7), 0xa9764a, 0, .02), ...[0, 1, 2, 3, 4].map((k) => part(ball(.24), 0x3fae5a, Math.cos(k * 1.257) * .2, .36, Math.sin(k * 1.257) * .2, [1.1, .35, .7]))],
  Hut: () => [part(box(.55, .4, .3), 0xf6e2c0, 0, -.05), part(cone(.5, .36), 0xe8413c, 0, .32), part(box(.14, .24, .04), 0x7a4b2a, 0, -.12, .16)],
  Rock: () => [part(ball(.32), 0x8b90a8, -.05, 0, 0, [1.1, .85, .8]), part(ball(.2), 0xa7acc2, .24, -.1, .1)],
  Pond: () => [part(ball(.4), 0x35b8f0, 0, 0, 0, [1.1, .7, .2]), part(ball(.09), 0xff8fc4, .14, .04, .1)],
  Boat: () => [part(box(.62, .18, .26), 0xb5653a, 0, -.14), part(tube(.03, .03, .6, 6), 0x7a4b2a, 0, .2), part(cone(.26, .44), 0xffffff, .12, .24, 0, [.8, 1, .3])],
};
export function treasure(g, d) {
  backdrop(g, 0x2f9fd0);
  const STEP = 1.42, X = (k) => (k - (SIDE - 1) / 2) * STEP + .35, Y = (k) => 6.1 + (k - (SIDE - 1) / 2) * STEP, wide = SIDE * STEP;
  g.scene.add(mesh(part(box(wide + .9, wide + .9, .3), 0xc99a5c, .35, 6.1, -.75), part(box(wide + .5, wide + .5, .3), 0xf6e3b4, .35, 6.1, -.68),
    ...[[0, 0, 3.6, 3.1], [-1.4, 1.2, 2.2, 2], [1.6, -1.3, 2.1, 2.2]].map(([x, y, a, b]) => part(ball(1), 0xb9dd8a, .35 + x, 6.1 + y, -.55, [a, b, .1])),
    ...Array.from({ length: SIDE + 1 }, (_, k) => part(box(.04, wide, .04), 0xa27a48, X(k) - STEP / 2, 6.1, -.42)), ...Array.from({ length: SIDE + 1 }, (_, k) => part(box(wide, .04, .04), 0xa27a48, .35, Y(k) - STEP / 2, -.42))));
  const chest = mesh(part(box(.7, .4, .45), 0xa9643a, 0, -.08), part(tube(.225, .225, .7, 14).rotateZ(Math.PI / 2), 0xc27a48, 0, .13), part(box(.16, .22, .5), 0xffd23f, 0, .05)); chest.visible = false; g.scene.add(chest);
  const cross = mesh(...[1, -1].map((s) => part(box(.8, .17, .08), 0xe8413c, 0, 0, 0, [1, 1, 1], s * .785))); cross.visible = false; g.scene.add(cross);
  const marks = [];
  let grow = 0, found = 0;
  return {
    tall: 12.6, mid: [0, 6, 0],
    next() {
      const q = hunt(d.year), px = Math.floor(STEP * g.unit) - 3;
      drop(g, marks); chest.visible = cross.visible = false;
      g.ask(q.ask);
      for (const [name, [a, b]] of q.places) { const m = mesh(...MARKS[name]()); m.position.set(X(a), Y(b) + .14, -.1); marks.push(m); g.scene.add(m); g.put(at(X(a), Y(b) - .46, .2), name, null, { cls: 'place' }); }
      for (let k = 0; k < SIDE; k++) { g.put(at(X(k), Y(0) - STEP * .82), 'ABCDEF'[k], null, { cls: 'axis' }); g.put(at(X(0) - STEP * .82, Y(k)), `${k + 1}`, null, { cls: 'axis' }); }
      g.put(at(.35, Y(5) + STEP * .84), '\u25B2 North', null, { cls: 'axis' });
      for (let b = SIDE - 1; b >= 0; b--) for (let a = 0; a < SIDE; a++) {
        const there = q.places.find(([, p]) => p[0] === a && p[1] === b)?.[0], s = g.put(at(X(a), Y(b)), '', () => {
          g.freeze();
          cross.visible = true; cross.position.set(X(a), Y(b), 0);
          g.sfx('click'); g.burst(X(a), Y(b), .3, [0xe0b565, 0xf5dfa8], 14, 4);
          const show = () => { chest.visible = true; grow = 0; chest.position.set(X(q.at[0]), Y(q.at[1]), .3); };
          if (a === q.at[0] && b === q.at[1]) g.wait(.35, () => { cross.visible = false; show(); found++; g.good(chest.position); g.wait(1.3, () => g.next()); });
          else g.wait(.35, () => { s.el.classList.add('miss'); show(); g.bad(q.why); g.wait(3.8, () => g.next()); });
        }, { cls: 'dot square', name: `${'ABCDEF'[a]}${b + 1}${there ? `, ${there.toLowerCase()}` : ''}` });
        s.el.style.width = s.el.style.height = `${px}px`;
      }
    },
    step(t, dt) {
      grow = ease(grow, 1, dt, 8); chest.scale.setScalar(Math.max(.01, grow * 1.35)); chest.rotation.y = g.still ? 0 : Math.sin(t * 2) * .3;
      g.hero.root.scale.setScalar(.5); g.hero.root.position.set(-3.2, 10.8, -.5);
    },
    end: () => (found ? `You dug up ${found} chest${found === 1 ? '' : 's'}.` : ''),
  };
}

// ---- word surf: meanings --------------------------------------------------------------

export function surf(g, d) {
  backdrop(g, 0xffd3a8); g.scene.fog = new THREE.Fog(0xffd3a8, 30, 70);
  const sun = new THREE.Mesh(new THREE.CircleGeometry(4.2, 40), new THREE.MeshBasicMaterial({ color: 0xfff0b8, fog: false })); sun.position.set(3, 14, -58);
  const sea = mesh(part(box(90, 1, 90), 0x1fa6c9, 0, -.7, -30)), foam = [], swell = [];
  for (let k = 0; k < 7; k++) { const m = mesh(part(ball(1), 0x35bfd8, 0, 0, 0, [16, .55, 1.2]), part(ball(1), 0xeafcff, 0, .3, .3, [14, .3, .4])); swell.push(m); }
  for (let k = 0; k < 26; k++) { const m = mesh(part(box(1.3, .05, .16), 0xdff8ff)); m.position.set((k * 7.3 % 22) - 11, -.16, -k * 1.7); m.castShadow = false; foam.push(m); }
  g.scene.add(sun, sea, ...swell, ...foam);
  const board = new THREE.Group(); board.add(mesh(part(ball(1), 0xffd23f, 0, 0, 0, [.52, .1, 1.7]), part(box(.13, .05, 3), 0xe8506a, 0, .09), part(cone(.2, .4), 0xe8506a, 0, -.2, 1.2))); g.scene.add(board);
  const buoys = [];
  let deck = [], to = 0, x = 0, up = 0, air = 0, dip = 0, run = 0, best = 0, near = 0;
  return {
    tall: 11, mid: [0, 2.6, 0], tilt: .3,
    next() {
      const q = (deck = deck.length ? deck : [...d.rounds]).shift(), spots = row(3, 4.4, 10, -7);
      drop(g, buoys); to = 0; near = 0;
      g.ask(q.same ? `Which word means nearly the same as "${q.word}"?` : `Which word is the opposite of "${q.word}"?`, run > 1 ? `${run} in a row` : '');
      spots.forEach((p, k) => {
        const m = mesh(part(ball(.8), COLOURS[k], 0, 0, 0, [1, .8, 1]), part(tube(.12, .16, 1.9, 9), 0xffffff, 0, 1.2), part(ball(.24), COLOURS[k], 0, 2.2));
        m.position.set(p.x, 0, -40); buoys.push(m); g.scene.add(m);
        const where = at(p.x, 4, -40); m.word = where; m.scale.y = k === 1 ? 1.7 : 1; // the middle word is higher, so long words do not touch
        g.put(where, q.options[k], (s) => {
          g.freeze(); to = p.x;
          if (k === q.correct) { run++; best = Math.max(best, run); g.wait(.4, () => { air = 1; g.good(at(p.x, 2, -2)); }); g.wait(1.3, () => g.next()); }
          else { run = 0; dip = 1.2; s.el.classList.add('miss'); g.spots[q.correct].el.classList.add('yes'); g.bad(`"${q.word}" and "${q.options[q.correct]}" ${q.same ? 'mean nearly the same' : 'are opposites'}.`); g.wait(3.2, () => g.next()); }
        }, { cls: 'pick', wide: 5.2 });
      });
    },
    step(t, dt) {
      const pace = g.still ? 0 : 9;
      near = g.still ? 1 : ease(near, 1, dt, 3.5);
      buoys.forEach((m, k) => { m.position.z = -40 + near * 33; m.position.y = g.still ? 0 : Math.sin(t * 2 + k) * .16; m.rotation.z = g.still ? 0 : Math.sin(t * 1.6 + k) * .1; m.word.set(m.position.x, m.position.y + 3.3 * m.scale.y, m.position.z); });
      foam.forEach((m) => { m.position.z += pace * dt; if (m.position.z > 7) m.position.z -= 44; });
      swell.forEach((m, k) => m.position.set(0, -.35, ((k * 8 + (g.still ? 0 : t * 5)) % 56) - 50));
      const was = x; x = ease(x, to, dt, 5); air = Math.max(0, air - dt * 1.3); dip = Math.max(0, dip - dt);
      up = Math.sin(air * Math.PI) * 2.4 - Math.sin(Math.min(1, dip) * Math.PI) * .5 + (g.still ? 0 : Math.sin(t * 2.4) * .12);
      const lean = THREE.MathUtils.clamp((was - x) / Math.max(dt, .001) * .05, -.5, .5);
      const ride = Math.max(...swell.map((m) => .5 * Math.exp(-((m.position.z - 1.4) ** 2) / 3))); // up and over each swell
      up += ride;
      board.position.set(x, .05 + up, 1.4); board.rotation.set(-air * .3, air && !g.still ? air * Math.PI * 2 : 0, lean);
      const h = g.hero.root; h.scale.setScalar(.95); h.position.set(x, .15 + up, 1.4); h.rotation.y = 1.1 + (air && !g.still ? air * Math.PI * 2 : 0);
    },
    end: () => (best > 1 ? `Your longest ride was ${best} in a row.` : ''),
    close() { g.hero.root.rotation.y = 0; },
  };
}
