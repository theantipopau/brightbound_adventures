// Two more mini games: number patterns across a creek, and missing marks on a
// wire. Each is given the Game that runs it, from games.js.
import * as THREE from 'three';
import { hops } from './rounds3.js';
import { at, backdrop, box, ease, hills, mesh, row } from './stage.js';
import { ball, part, tube } from './things.js';

// ---- frog hop ------------------------------------------------------------------

const leaf = (hex) => mesh(part(new THREE.CylinderGeometry(1.15, 1.05, .14, 22, 1, false, .3, Math.PI * 2 - .55), hex, 0, 0), part(ball(.2), hex, 0, .06, 0, [1, .4, 1]));
const bloom = () => mesh(...Array.from({ length: 7 }, (_, k) => part(ball(.2), 0xff9fca, Math.cos(k * .9) * .24, .16, Math.sin(k * .9) * .24, [1, .6, 1])), part(ball(.13), 0xffd23f, 0, .26));

export function frogs(g, d) {
  backdrop(g, 0xbfeecb, true);
  const NEAR = 2.9, FAR = -1.9, BACK = 6.4;
  g.scene.add(mesh(part(box(60, 1, 60), 0x35b0c4, 0, -.62, -8), part(box(60, 1.3, 14), 0x6fbf5a, 0, -.55, -18)),
    mesh(...Array.from({ length: 26 }, (_, k) => { const s = k % 2 ? 1 : -1, tall = 1.4 + k % 5 * .4; return part(tube(.05, .09, tall, 5), k % 3 ? 0x4f9a48 : 0x7cc24e, s * (5.6 + k % 4 * .5), tall / 2 - .3, 5 - k * .62); }),
      ...Array.from({ length: 10 }, (_, k) => part(ball(.6 + k % 3 * .2), 0x8b938c, (k % 2 ? 1 : -1) * (6.4 + k % 3 * .6), -.1, 5 - k * 1.5, [1.2, .7, 1]))));
  hills(g, 0x5fae5a, 0);
  const pads = [], drop = (m) => { m.removeFromParent(); m.traverse((o) => o.geometry?.dispose()); };
  const pad = (x, z, k) => { const m = leaf(k % 2 ? 0x4fb04a : 0x68c257); if (k % 3 === 0) { const f = bloom(); f.position.set(.62, .02, -.5); m.add(f); } m.position.set(x, -1, z); m.rotation.y = k * 1.3; m.to = at(x, 0, z); g.scene.add(m); pads.push(m); return m; };
  let q = null, n = 0, on = null, air = 0, from = at(0, 0, NEAR), dip = 0, across = 0, hopped = 0;
  const said = () => { const list = [...q.shown, ...q.steps.slice(0, n).map((s) => s.options[s.correct])]; return `${list.slice(-4).join(',  ')},  ?`; };
  const leap = (m) => { from = g.hero.root.position.clone(); on = m; air = 1; g.sfx('jump'); };
  function offer() {
    g.clear();
    const s = q.steps[n], next = row(3, 0, 8.8, FAR).map((p, k) => pad(p.x, FAR, hopped * 3 + k + 1));
    g.ask(said(), 'Hop to the number that comes next.');
    next.forEach((m, k) => g.put(m.label = at(m.to.x, 1.05, FAR), s.options[k], (spot) => {
      g.freeze();
      const go = () => { g.clear(); hopped++; n++; for (const o of next) if (o !== next[s.correct]) o.to.y = -1.4; g.wait(.55, () => { // the creek slides past, so the pad is near again
        for (const o of pads) o.to.z += NEAR - FAR;
        for (const o of pads.filter((v) => v.to.z > BACK)) { o.to.y = -1.4; g.wait(.6, () => { pads.splice(pads.indexOf(o), 1); drop(o); }); }
        g.wait(.45, () => { if (n < q.steps.length) offer(); else { across++; g.hero.cheer = 1.4; g.sfx('unlock'); g.wait(.7, () => g.next()); } });
      }); };
      leap(m);
      if (k === s.correct) { g.wait(.45, () => { g.good(at(m.to.x, .6, FAR)); go(); }); return; }
      spot.el.classList.add('miss');
      g.wait(.45, () => { dip = 1.1; m.to.y = -1.4; g.sfx('splash'); g.burst(m.to.x, .4, FAR, [0xd6f6ff, 0x8fe3ff], 26, 6); g.bad(`It is ${s.options[s.correct]}. ${q.why}`); g.spots.filter((o) => o.el.tagName === 'BUTTON')[s.correct]?.el.classList.add('yes'); });
      g.wait(3.2, () => { leap(next[s.correct]); g.wait(.45, go); });
    }, { cls: 'pick', wide: 2.8 }));
  }
  return {
    tall: 10, mid: [0, .7, 1], tilt: .62,
    next() {
      q = hops(d.year); n = 0;
      if (!on) { on = pad(0, NEAR, 0); on.position.y = 0; }
      offer();
    },
    step(t, dt) {
      const quick = g.still ? 30 : 6, h = g.hero.root;
      pads.forEach((m, k) => { m.position.x = m.to.x; m.position.z = ease(m.position.z, m.to.z, dt, quick); m.position.y = ease(m.position.y, m.to.y + (g.still ? 0 : Math.sin(t * 1.8 + k) * .04), dt, 7); });
      air = Math.max(0, air - dt / .45); dip = Math.max(0, dip - dt);
      const v = 1 - air;
      if (air) h.position.lerpVectors(from, on.position, v).y += Math.sin(v * Math.PI) * 1.7 + .07;
      else { h.position.copy(on.position); h.position.y = Math.max(-.75, on.position.y) + .07 + (dip && !g.still ? Math.sin(dip * 14) * .08 : 0); }
      h.scale.setScalar(.82); h.rotation.y = Math.PI + (air ? Math.atan2(from.x - on.position.x, from.z - on.position.z) : 0);
    },
    end: () => (across ? `You followed ${across} pattern${across === 1 ? '' : 's'} to the end.` : ''),
    close() { g.hero.root.rotation.y = 0; },
  };
}

// ---- birds on the wire -----------------------------------------------------------

/** A lorikeet, looking to the right. */
function lorikeet(bright = true) {
  const g = new THREE.Group(), wing = mesh(part(ball(.24), 0x2fae4a, 0, -.08, 0, [.5, 1.25, .3]));
  g.add(mesh(part(ball(.3), bright ? 0xff7a2f : 0xffb52e, .02, .02, 0, [.85, 1.15, .8]), part(ball(.26), 0x3558d8, .06, .42, 0), part(ball(.12), 0xe8413c, .3, .4, 0, [1.2, .8, .7]), part(ball(.055), 0x1c1233, .17, .5, .19), part(box(.16, .6, .1), 0x2fae4a, -.2, -.42, 0, [1, 1, 1], -.35)), wing);
  wing.position.set(-.05, .08, .24); g.wing = wing;
  return g;
}
export function wire(g, d) {
  backdrop(g, 0xffc9a0, true); hills(g, 0x7a9a6a, 0);
  const LINES = [8.7, 6.6, 4.5, 2.4], WIDE = 9.7;
  const sun = new THREE.Mesh(new THREE.CircleGeometry(3.2, 36), new THREE.MeshBasicMaterial({ color: 0xffe9a8, fog: false })); sun.position.set(-4, 9, -40); g.scene.add(sun);
  g.scene.add(mesh(part(box(60, 1, 30), 0xb9a45c, 0, -.5, -4), ...[-5.3, 5.3].flatMap((x) => [part(tube(.13, .18, 10.4, 8), 0x7a5a42, x, 5, -.6), ...LINES.map((y) => part(box(.9, .14, .16), 0x7a5a42, x, y + .62, -.6))])));
  const wires = LINES.map((y) => { const m = mesh(part(box(10.6, .045, .045), 0x3a3048, 0, y + .68, -.45)); g.scene.add(m); return m; });
  const flock = [0, 1, 2].map((k) => { const b = lorikeet(k % 2); b.home = at(-3 + k * 2.1, LINES[0] + 1.12, -.45); b.position.copy(b.home); g.scene.add(b); return b; });
  let deck = [], to = null, lift = 0, landed = 0, flyer = 0, glad = 0;
  return {
    tall: 12.2, mid: [0, 5.5, 0],
    next() {
      const q = (deck = deck.length ? deck : [...d.rounds]).shift(), cards = [];
      to = null; flyer = g.round % 3;
      g.ask(q.ask);
      q.words.forEach((word, k) => cards.push(g.put(at(0, 0, 0), word, () => {
        const land = (n) => { to = cards[n].at; lift = 1; g.wait(.55, () => { cards[n].el.textContent = q.fixed; cards[n].el.classList.add('yes'); }); };
        g.freeze();
        if (k === q.at) { land(k); g.wait(.6, () => { landed++; glad = 1; g.good(at(to.x, to.y + 1)); $line(q.why); }); g.wait(2.3, () => g.next()); }
        else { cards[k].el.classList.add('miss'); g.bad(q.why); g.wait(.5, () => land(q.at)); g.wait(4.6, () => g.next()); }
      }, { cls: 'pick word' })));
      // Words sit in rows, as wide as they really are.
      const gap = .22, wide = cards.map((c) => c.el.offsetWidth / g.unit), rows = [[]];
      let used = 0;
      wide.forEach((w, k) => { if (used + w > WIDE && rows.at(-1).length) { rows.push([]); used = 0; } rows.at(-1).push(k); used += w + gap; });
      rows.forEach((list, r) => { let x = -(list.reduce((s, k) => s + wide[k] + gap, -gap)) / 2; for (const k of list) { cards[k].at.set(x + wide[k] / 2, LINES[r + (rows.length < 3 ? 1 : 0)] ?? LINES.at(-1) - (r - 3) * 1.6, 0); x += wide[k] + gap; } });
      wires.forEach((m, r) => { m.visible = r === 0 || r <= rows.length; });
    },
    step(t, dt) {
      glad = Math.max(0, glad - dt);
      flock.forEach((b, k) => {
        const mine = k === flyer && to, near = to && !mine && to.y === LINES[0] && Math.abs(b.home.x - to.x - .5) < .9, x = mine ? to.x + .5 : b.home.x + (near ? (b.home.x < to.x + .5 ? -.9 : .9) : 0), y = mine ? to.y + 1.12 : b.home.y;
        lift = k === flyer ? Math.max(0, lift - dt * 1.6) : lift;
        const far = Math.hypot(x - b.position.x, y - b.position.y), quick = g.still ? 40 : 6.5;
        b.position.x = ease(b.position.x, x, dt, quick); b.position.y = ease(b.position.y, y + (mine ? Math.sin(lift * Math.PI) * .8 : 0), dt, quick);
        b.wing.rotation.x = far > .15 && !g.still ? Math.sin(t * 40) * 1.1 : 0;
        if (Math.abs(x - b.position.x) > .1) b.rotation.y = x > b.position.x ? 0 : Math.PI; else b.rotation.y = 0;
        b.rotation.z = g.still ? 0 : Math.sin(t * 1.3 + k * 2) * .06 + (mine && glad ? Math.sin(t * 16) * .18 : 0);
        b.position.z = -.35;
      });
      g.hero.root.position.set(-3.6, 0, 1); g.hero.root.scale.setScalar(.8); g.hero.root.rotation.y = .5;
    },
    end: () => (landed ? `${landed} bird${landed === 1 ? '' : 's'} landed in the right place.` : ''),
    close() { g.hero.root.rotation.y = 0; },
  };
}
const $line = (text) => { document.getElementById('aline').textContent = text; };
