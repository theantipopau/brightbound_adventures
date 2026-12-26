// The sky path: a quest played as a run. Five islands each hold a question, the
// answers are blocks to jump up into, and an answer builds the next stretch.
// It is given the Game that runs it, from games.js, and [d.io], which reaches
// the hero's controls and the quest.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { BOUNCE, FALL, GATE, LEAP, PACE, above, across, course, crossing, there } from './course.js';
import { bouncer } from './horizon.js';
import { at, backdrop, box, ease, mesh } from './stage.js';
import { ball, balloon, paint, part, tube } from './things.js';

const HIGH = 5.1, APART = 2.75, UNDER = 4.25; // blocks: their middle, their gap and the height of a bump
const slab = (w, h, d, r = .3) => new RoundedBoxGeometry(w, h, d, 3, r);
const drop = (m) => { m.removeFromParent(); m.traverse((o) => { o.geometry?.dispose(); if (o.material && o.material !== paint) o.material.dispose(); }); };

const cone = (r, h, sides = 8) => new THREE.ConeGeometry(r, h, sides);
/** Each island of the world has its own sky path: sky, ground, soil, rock, path, bushes and what stands at the back. */
const THEMES = {
  'word-woods': { sky: 0x9fdcff, top: 0x7cc95e, soil: 0xb07a48, rock: 0x8d5f38, path: 0xf3dfae, bush: 0x4fa84a, stands: (x, z) => [part(tube(.16, .22, 1.2, 7), 0x8a5a34, x, .6, z), part(ball(.85), 0x4fa84a, x, 1.7, z), part(ball(.6), 0x69bd55, x + .4, 2.2, z + .2)] },
  'number-nebula': { sky: 0x3b2f7d, top: 0x9a86f0, soil: 0x5b48a8, rock: 0x43347f, path: 0xd9d0ff, bush: 0x6f5bd0, cloud: 0x7a6cc9, stands: (x, z) => [[0, 1.9, 0], [.5, 1.2, .35], [-.45, 1, -.3]].map(([a, h, lean]) => part(new THREE.OctahedronGeometry(.42), 0x7df3e1, x + a, h * .55, z, [.8, h, .8], lean)) },
  'math-facts': { sky: 0xffdfb0, top: 0xf6bd5a, soil: 0xc77f3f, rock: 0x9c5f30, path: 0xfff1cf, bush: 0xe0913a, cloud: 0xfff6e8, stands: (x, z) => [part(slab(1.1, 1.1, 1.1, .14), 0xff6b7d, x, .55, z), part(slab(.85, .85, .85, .12).rotateY(.5), 0x4dabff, x, 1.52, z), part(slab(.6, .6, .6, .1).rotateY(-.3), 0x35c2a5, x, 2.24, z)] },
  'story-springs': { sky: 0x9ee7e6, top: 0x58c49a, soil: 0x9a8a63, rock: 0x74694c, path: 0xe9f3d2, bush: 0x2f9d86, stands: (x, z) => [part(tube(.2, .28, 1.3, 9), 0xfff3e0, x, .65, z), part(new THREE.SphereGeometry(.95, 14, 7, 0, Math.PI * 2, 0, Math.PI / 2), 0xff7a6b, x, 1.2, z, [1, .8, 1]), part(ball(.16), 0xffffff, x + .3, 1.82, z + .45), part(ball(.13), 0xffffff, x - .4, 1.68, z + .5)] },
  'science-explorers': { sky: 0x164a63, top: 0x3fae8f, soil: 0x3a6b72, rock: 0x284e57, path: 0xb8f0d4, bush: 0x2b8b78, cloud: 0x4f8ba0, stands: (x, z) => [part(tube(.1, .16, 1.7, 7), 0xb8f0d4, x, .85, z), part(ball(.55), 0xffe66b, x, 1.95, z), part(tube(.08, .1, 1, 7), 0xb8f0d4, x + .7, .5, z + .3), part(ball(.32), 0x7df3e1, x + .7, 1.15, z + .3)] },
  'creative-corner': { sky: 0xffd3e8, top: 0xf79ac6, soil: 0xb65c98, rock: 0x8c4379, path: 0xfff3fa, bush: 0xd9649f, stands: (x, z) => [[0, 0x4dabff, 2], [.6, 0xffc21a, 1.4]].flatMap(([a, hex, h]) => [part(tube(.24, .24, h, 6), hex, x + a, h / 2, z), part(cone(.24, .45, 6), 0xf3dfae, x + a, h + .22, z), part(cone(.1, .18, 6), 0x3a2675, x + a, h + .37, z)]) },
  'puzzle-peaks': { sky: 0xbfdcf7, top: 0xf3f8ff, soil: 0x8da3c4, rock: 0x6c80a3, path: 0xcfe0f5, bush: 0xc3d6ee, stands: (x, z) => [part(tube(.14, .18, .6, 7), 0x7a5233, x, .3, z), ...[[.95, .9], [.72, 1.5], [.45, 2.1]].flatMap(([r, y]) => [part(cone(r, .95), 0x3f8f78, x, y, z), part(cone(r * .62, .5), 0xffffff, x, y + .26, z)])] },
};
const island = (look, hex, w = GATE.w, d = GATE.d) => mesh(part(slab(w, .7, d), look.top, 0, -.35), part(slab(w - .5, 1.2, d - .5), look.soil, 0, -1.1), part(cone(d * .52, 4.6, 9).rotateX(Math.PI), look.rock, 0, -3.7, 0, [1.15, 1, .85]),
  part(slab(2.6, .1, d - 1.4, .04), look.path, 0, .02), ...[-1, 1].flatMap((a) => look.stands(a * (w / 2 - .9), .9 - d / 2)), ...[[-1, 1], [1, 1]].flatMap(([a, b]) => [part(ball(.5), look.bush, a * (w / 2 - .7), .3, b * (d / 2 - .8), [1.2, .9, 1]), part(ball(.14), hex, a * (w / 2 - .7), .75, b * (d / 2 - .8) + .2)]));
const LOOKS = {
  lift: (p) => mesh(part(slab(p.w, .7, p.d), 0xb07cff, 0, -.35), part(slab(p.w + .1, .22, p.d + .1, .1), 0xffffff, 0, -.42), part(tube(.35, .6, 1.3), 0x7a52c7, 0, -1.3)),
  blink: (p) => mesh(part(slab(p.w, .5, p.d, .2), 0x5fe0ea, 0, -.25), part(slab(p.w - .7, .06, p.d - .7, .03), 0xffffff, 0, .01)),
  swing: (p) => mesh(part(slab(p.w, .7, p.d), 0xffd23f, 0, -.35), part(slab(p.w + .1, .22, p.d + .1, .1), 0xffffff, 0, -.42), part(ball(.5), 0xffa63d, 0, -.8)),
  crumbles: (p) => mesh(part(slab(p.w, .8, p.d, .16), 0xd98a4f, 0, -.4), part(box(p.w - .3, .02, .09).rotateY(.5), 0x9a5a2c, 0, .01), part(box(p.w - .9, .02, .09).rotateY(-.7), 0x9a5a2c, .2, .012)),
  row: (p) => mesh(part(slab(p.w, .7, p.d), [0xff8fb3, 0x7cc4ff, 0xffd873][Math.round(p.x / 3) + 1], 0, -.35), part(slab(p.w - .3, .3, p.d - .3, .1), 0xffffff, 0, -.75)),
  plain: (p, look) => mesh(part(slab(p.w, .6, p.d), look.top, 0, -.3), part(slab(p.w - .3, .8, p.d - .3), look.soil, 0, -.85), part(ball(1), look.rock, 0, -1.2, 0, [p.w * .36, 1, p.d * .36])),
};
const looks = (p, look) => LOOKS[['swing', 'lift', 'blink', 'crumbles', 'row'].find((k) => p[k] !== undefined) ?? 'plain'](p, look);
const puffy = () => { const m = mesh(part(ball(.8), 0x6b4fc0, 0, .75), part(ball(.5), 0x8a6fdc, -.55, .5, .1), part(ball(.5), 0x8a6fdc, .55, .5, .1), part(ball(.4), 0x8a6fdc, .1, 1.4),
  ...[-.27, .27].flatMap((x) => [part(ball(.2), 0xffffff, x, .95, .62), part(ball(.1), 0x1c1233, x, .93, .79), part(box(.34, .08, .1), 0x3a2675, x, 1.2, .72, [1, 1, 1], x > 0 ? .35 : -.35)])); return m; };

export function skypath(g, d) {
  const { io, done } = d, plan = course(d.gates, crossing(d.year, d.words)), colour = new THREE.Color(d.colour).getHex(), look = THEMES[d.zone] ?? THEMES['word-woods'];
  backdrop(g, look.sky, true); g.scene.fog.near = 45; g.scene.fog.far = 105;
  const pos = g.hero.root.position, vel = at(0, 0), eye = at(0, 9, 20), aim = at(0, 2, 0);
  const isles = [...plan.gates, plan.goal].map((p) => { const m = island(look, colour); m.position.set(0, p.y, p.z); g.scene.add(m); return { ...p, w: GATE.w, d: GATE.d, x: 0, m, isle: true, up: 1 }; });
  const posts = isles.slice(0, -1).map((p) => { // a flag goes up on each island reached
    const m = mesh(part(tube(.08, .1, 3, 8), 0xffffff, 0, 1.5), part(ball(.16), 0xffd23f, 0, 3.05)), f = new THREE.Mesh(box(1.3, .8, .06).translate(.65, 0, 0), new THREE.MeshStandardMaterial({ color: 0xb9b4c9 }));
    f.position.set(.08, .9, 0); m.add(f); m.position.set(-GATE.w / 2 + 1.5, p.y, p.z + 2.6); m.flag = f; g.scene.add(m); return m;
  });
  const ride = new THREE.Mesh(balloon(), paint); ride.castShadow = true; ride.position.set(0, plan.goal.y, plan.goal.z - 1); g.scene.add(ride);
  const legs = plan.legs.map((leg) => ({ ...leg, open: false, row: 0, falls: 0, pads: leg.pads.map((p) => {
    const m = looks(p, look); m.visible = false; g.scene.add(m);
    if (p.spring) { const b = bouncer(0xff5c93); m.add(b); m.top = b; }
    return { ...p, m, base: p.x, foot: p.y, up: 0, shake: 0, gone: 0 };
  }), puffs: (leg.puffs ?? []).map((p) => { const m = puffy(); m.visible = false; g.scene.add(m); return { ...p, m, flat: 0 }; }) }));
  // Clouds below and beside show how fast the hero goes.
  const cloud = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 2), new THREE.MeshStandardMaterial({ color: look.cloud ?? 0xffffff, roughness: 1 }), 90), o = new THREE.Object3D();
  for (let k = 0; k < 90; k++) { const c = Math.floor(k / 3), a = c * 2.4; o.position.set((c % 2 ? 1 : -1) * (13 + c * 5 % 15) + (k % 3 - 1) * 2.1, plan.goal.y * c / 30 - 5 + Math.sin(a) * 5, 10 + (plan.goal.z - 25) * c / 30 + k % 3); o.scale.set(2.4, 1.5 - (k % 3 - 1) ** 2 * .45, 1.8); o.updateMatrix(); cloud.setMatrixAt(k, o.matrix); }
  cloud.frustumCulled = false; g.scene.add(cloud);
  const sparks = plan.sparks.map((p) => ({ at: at(...p), got: 0 })), glint = new THREE.InstancedMesh(new THREE.OctahedronGeometry(.34), new THREE.MeshStandardMaterial({ color: 0xffd23f, emissive: 0xffa800, emissiveIntensity: .5, roughness: .3 }), sparks.length);
  glint.frustumCulled = false; g.scene.add(glint);

  let stage = 0, asked = false, blocks = [], tries = 0, ground = isles[0], late = 0, airs = 0, auto = null, dazed = 0, foot = 0, flying = 0, near = 14, wide = 14, time = 0, facing = Math.PI, stuck = 0;
  pos.set(0, isles[0].y, isles[0].z + 2.4);
  const tell = (text, line) => g.ask(text, line);
  const total = d.gates + done, bar = () => { $('aclock').firstChild.style.transform = `scaleX(${Math.min(1, (stage + done + (legs[stage]?.open ? .5 : 0)) / total)})`; };
  const wipeBlocks = () => { for (const b of blocks) drop(b.m); blocks = []; g.clear(); $('aread').hidden = true; };
  tell('Run, jump and follow the path!', 'Each answer builds the next part. The balloon is at the end.');

  /** The question of this island, with its answers on blocks. [give](k) says what came of an answer. */
  function pose(q, give) {
    const here = isles[stage]; tries = 0;
    tell(q.question, `Letter ${stage + done + 1} of ${total}. Jump up into your answer!`);
    $('aread').hidden = !window.speechSynthesis;
    $('aread').onclick = () => g.speak(q.question);
    if (io.read()) g.speak(q.question);
    blocks = q.options.map((text, k) => {
      const m = mesh(part(slab(1.9, 1.7, 1.7, .22), 0xffc21a, 0, 0), ...[-.72, .72].flatMap((x) => [-.62, .62].map((y) => part(ball(.09), 0xb57500, x, y, .84))));
      m.position.set((k - (q.options.length - 1) / 2) * APART, here.y + HIGH, here.z - 1.4); g.scene.add(m);
      const b = { m, x: m.position.x, z: m.position.z, bump: 0, on: true };
      b.spot = g.put(m.position, text, () => { auto = { x: b.x, z: b.z, jump: true }; }, { cls: 'pick', wide: 2.6 });
      b.hit = () => {
        if (!b.on || g.ended) return;
        const { right, hint, why, letter } = give(k);
        b.bump = 1; auto = null;
        if (right) {
          g.hero.cheer = 1.4; g.sfx('correct'); g.burst(b.x, m.position.y, b.z + 1, [0xffd23f, 0xffffff, 0x8fd36a], 36, 8);
          wipeBlocks(); tell(`You found the ${letter}!`, why); return;
        }
        g.sfx('wrong'); b.on = false; b.spot.el.disabled = true; b.spot.el.classList.add('miss');
        if (++tries > 1) { wipeBlocks(); tell(`You found the ${letter}!`, ''); return; } // the panel shows how it works
        $('aline').textContent = `Not ${text}. Try again! ${hint ? `Hint: ${hint}` : ''}`; g.fit();
      };
      return b;
    });
  }
  /** Labels on the row of the puzzle that comes next. */
  function label(leg) {
    g.clear();
    const r = leg.rows[leg.row];
    if (!r) { tell('You are across!', leg.rows.at(-1).end ?? ''); return; }
    tell(r.ask, r.line ?? '');
    for (const p of leg.pads.filter((v) => v.row === leg.row && !v.gone)) g.put(at(p.x, p.y + .5, p.z), p.text, () => { auto = { x: p.x, z: p.z }; }, { cls: 'pick', wide: 3 });
  }
  function open(leg) {
    leg.open = true;
    leg.pads.forEach((p, k) => { p.wait = .15 + (leg.rows ? k % 3 : k) * (g.still ? 0 : .13); });
    leg.puffs.forEach((p) => { p.m.visible = true; });
    g.sfx('unlock');
    if (leg.rows) g.wait(1.6, () => { if (legs[stage] === leg) label(leg); });
  }
  function back() {
    const leg = legs[stage], safe = isles[stage];
    leg.falls++; auto = null; dazed = 0;
    g.sfx('whoosh');
    if (leg.falls > 5) { stage++; asked = false; g.clear(); pos.set(0, isles[stage].y + .5, isles[stage].z + 3); vel.set(0, 0, 0); tell('A cloud gave you a lift!', 'On to the next part.'); g.burst(pos.x, pos.y + 1, pos.z, [0xffffff], 30, 6); return; }
    const from = pos.z;
    pos.set(0, safe.y + 2.5, safe.z - 2); vel.set(0, 0, 0);
    aim.z += pos.z - from; eye.z += pos.z - from; // the view goes back too, so the hero never fills it
    g.burst(pos.x, pos.y + 1, pos.z, [0xffffff, 0xbfe6fb], 24, 5);
    if (leg.falls === 3 && !leg.rows) { // the way gets easier, so nobody is stuck
      for (const p of leg.pads) { p.w *= 1.7; p.m.scale.x = 1.7; if (p.m.top) p.m.top.scale.x = 1 / 1.7; p.swing = p.lift = 0; p.blink = p.crumbles = false; p.gone = 0; }
      for (const p of leg.puffs) { p.flat = 1; p.m.visible = false; }
      tell('The path grew wider!', 'Have another go.');
    }
  }
  function land(p) {
    if (p.isle) {
      const k = isles.indexOf(p);
      if (k > stage) { stage = k; asked = false; g.clear(); }
      return;
    }
    const leg = legs[stage];
    if (p.crumbles && !p.shake) p.shake = .001;
    if (p.row !== undefined && p.row === leg.row) {
      if (p.holds) { leg.row++; g.sfx('correct'); g.burst(p.x, p.y + .5, p.z, [0x8fd36a, 0xffffff], 18, 5); label(leg); } else {
        p.gone = 1e9; g.sfx('wrong'); g.clear(); $('aline').textContent = `Not ${p.text}. ${leg.rows[leg.row].hint ?? ''}`; g.fit(); g.wait(1.7, () => { if (legs[stage] === leg) label(leg); });
      }
    }
  }
  const holds = (p) => g.still || there(p, time) > 0;
  const solid = () => [...isles, ...legs.flatMap((l) => (l.open ? l.pads.filter((p) => p.up > .8 && !(p.gone > 0) && holds(p)) : []))];

  function walk(dt) {
    let [x, z] = io.wish(), jump = io.jump();
    if (x || z || jump) auto = null;
    if (auto) { // a tap on an answer walks there and jumps
      const dx = auto.x - pos.x, dz = auto.z - pos.z, far = Math.hypot(dx, dz), slow = Math.min(1, far / 1.4);
      if (far < .35 && ground) { jump = !!auto.jump; auto = null; } else { x = dx / far * slow; z = dz / far * slow; }
      if (auto && ground && !auto.jump && !ground.isle && (Math.abs(pos.x + x * .5 - ground.x) > ground.w / 2 || Math.abs(pos.z + z * .5 - ground.z) > ground.d / 2)) jump = true;
      if (auto && ground?.isle && !auto.jump && pos.z + z * .5 < ground.z - ground.d / 2) jump = true;
      if ((stuck += dt) > 5) auto = null;
    } else stuck = 0;
    const l = Math.hypot(x, z); if (l > 1) { x /= l; z /= l; }
    dazed = Math.max(0, dazed - dt);
    const k = 1 - Math.exp(-dt * (dazed ? 1.5 : ground ? 13 : 8));
    if (!dazed) { vel.x += (x * PACE - vel.x) * k; vel.z += (z * PACE - vel.z) * k; }
    late = ground ? .11 : Math.max(0, late - dt);
    if (ground) airs = io.hops();
    if (jump && (late > 0 || airs-- > 0)) { if (!late) g.burst(pos.x, pos.y, pos.z, [0xffffff, 0xbfe6fb], 14, 4); vel.y = LEAP; ground = null; late = 0; io.jumped(); g.sfx('jump'); }
    const was = pos.y;
    vel.y -= FALL * dt; pos.addScaledVector(vel, dt);
    const here = isles[stage], leg = legs[stage];
    if (leg && !leg.open) { pos.x = THREE.MathUtils.clamp(pos.x, -here.w / 2 + .4, here.w / 2 - .4); pos.z = THREE.MathUtils.clamp(pos.z, here.z - here.d / 2 + .4, here.z + here.d / 2 - .4); }
    const old = ground; ground = null;
    if (vel.y <= 0) for (const p of solid()) {
      if (Math.abs(pos.x - p.x) > p.w / 2 + .3 || Math.abs(pos.z - p.z) > p.d / 2 + .3 || was < p.y - (p.lift ? .9 : .4) || pos.y > p.y) continue;
      if (p.spring) { pos.y = p.y; vel.y = BOUNCE; g.hero.act = g.still ? null : { name: 'flip', at: 0, air: true }; g.sfx('boing'); g.burst(p.x, p.y + 1, p.z, [0xffffff, 0xff6b9d], 20, 6); break; }
      if (!old && vel.y < -6) { g.sfx('land'); g.burst(pos.x, p.y + .1, pos.z, [0xffffff], 5, 3); }
      pos.y = p.y; vel.y = 0; ground = p;
      if (p !== old) land(p);
      break;
    }
    for (const b of blocks) if (vel.y > 0 && pos.y - here.y + 2.5 > UNDER && Math.abs(pos.x - b.x) < 1.2 && Math.abs(pos.z - b.z) < 1.25) { vel.y = -1; g.sfx('bump'); b.hit(); break; }
    for (const p of leg?.puffs ?? []) {
      if (p.flat || !leg.open) continue;
      const px = p.m.position.x, dx = pos.x - px, dz = pos.z - p.z, far = Math.hypot(dx, dz), up = pos.y - p.y;
      if (far > 1.25 || up > 1.8) continue;
      if (vel.y < 0 && up > .5) { p.flat = 1; vel.y = 10; g.score += 3; g.sfx('coin'); g.burst(px, p.y + .8, p.z, [0x8a6fdc, 0xffd23f, 0xffffff], 34, 7); $('ascore').textContent = g.score; } else if (!dazed) { dazed = .4; vel.set(dx / (far || 1) * 8, 6, dz / (far || 1) * 8); g.sfx('bump'); }
    }
    if (l > .1 && !dazed) { const want = Math.atan2(vel.x, vel.z); facing += Math.atan2(Math.sin(want - facing), Math.cos(want - facing)) * (1 - Math.exp(-dt * 14)); }
    const speed = Math.hypot(vel.x, vel.z);
    if (ground && speed > 2 && (foot -= dt * speed) < 0) { foot = 2.6; io.step(); }
    if (pos.y < here.y - 6) back();
  }

  return {
    endless: true, pose, pace: 0, air: false, stage: () => stage, at: pos, blocks: () => blocks, plan, legs,
    next() {},
    fit() {
      const w = innerWidth, h = innerHeight, top = $('atop').offsetHeight, half = Math.tan(g.camera.fov * Math.PI / 360);
      g.camera.aspect = w / h; g.camera.setViewOffset(w, h, 0, -top / 2, w, h);
      near = THREE.MathUtils.clamp(4.9 / (half * g.camera.aspect), 14.5, 25); wide = Math.max(15.5, 5.9 / (half * g.camera.aspect), 5.1 / half * h / Math.max(120, h - top));
      g.unit = h / (2 * half * (blocks.length || legs[stage]?.rows ? wide : near));
    },
    step(t, dt) {
      if (!io.panel()) {
        time += g.still ? 0 : dt;
        if (flying) {
          flying += dt; ride.position.y += dt * Math.min(5, flying * 2.4); pos.set(ride.position.x, ride.position.y + .95, ride.position.z);
          if (flying > 3) g.end();
        } else walk(dt);
      }
      const leg = legs[stage];
      if (leg && !leg.open && io.found() > stage + done) { wipeBlocks(); open(leg); }
      if (leg && !leg.open && !asked && ground && io.found() === stage + done && !io.panel()) {
        asked = true; const flag = posts[stage].flag; flag.material.color.set(colour); flag.up = true;
        g.wait(stage ? .35 : 1.6, () => { if (asked && !legs[stage].open) io.ask(); });
      }
      if (!leg && !flying && ground?.isle) { if (Math.hypot(pos.x - ride.position.x, pos.z - ride.position.z) < 2.5) { flying = .01; vel.set(0, 0, 0); g.hero.cheer = 3; g.sfx('perfect'); tell('You made it to the end!', ''); g.burst(pos.x, pos.y + 3, pos.z, [0xffd23f, 0xff6b9d, 0x4dabff, 0xffffff], 60, 10); } else if (asked !== 'end') { asked = 'end'; tell('Hop into the balloon!', 'You have found every letter.'); } }
      bar();
      for (const p of posts) p.flag.position.y = ease(p.flag.position.y, p.flag.up ? 2.45 : .9, dt, 5);
      for (const b of blocks) { b.bump = Math.max(0, b.bump - dt * 3); b.m.position.y = isles[stage].y + HIGH + Math.sin(b.bump * Math.PI) * .6; if (!b.on) b.m.scale.setScalar(ease(b.m.scale.x, .72, dt, 8)); }
      for (const l of legs) {
        if (!l.open) continue;
        const next = legs.indexOf(l) >= stage;
        for (const p of l.pads) {
          if (p.row > l.row || (p.wait -= dt) > 0) continue; // a puzzle shows one row at a time
          p.m.visible = true; p.up = Math.min(1, p.up + dt * (g.still ? 9 : 2.6));
          if (p.crumbles && p.shake) { p.shake += dt; if (p.shake > .75) { p.gone = 2.4; p.shake = 0; } }
          const lost = p.gone > 0; if (lost) p.gone -= dt;
          const was = p.x; p.x = across({ ...p, x: p.base }, time);
          const low = p.y; p.y = p.foot + above(p, time);
          if (ground === p) { pos.x += p.x - was; pos.y += p.y - low; }
          if (p.blink !== undefined) p.m.scale.setScalar(g.still ? 1 : holds(p) ? .7 + .3 * there(p, time) : .2);
          p.sink = ease(p.sink ?? 0, lost ? -9 : 0, dt, lost ? 3 : 12);
          p.m.position.set(p.x + (p.shake ? Math.sin(p.shake * 60) * .05 : 0), p.y - (1 - p.up) ** 2 * 7 + p.sink, p.z);
          if (p.row !== undefined && p.row < l.row && !p.holds && !p.gone && next) p.gone = 1e9;
        }
        for (const p of l.puffs) { p.m.position.set(across(p, time), p.y + (g.still ? 0 : Math.abs(Math.sin(time * 5)) * .18), p.z); p.m.rotation.y = Math.cos(time * p.rate) * Math.sign(p.rate) * .7; if (p.flat) p.m.scale.y = ease(p.m.scale.y, .01, dt, 12); if (p.m.scale.y < .05) p.m.visible = false; }
      }
      sparks.forEach((s, k) => {
        const open = legs.some((l) => l.open && s.at.z <= l.pads[0].z + 3 && s.at.z >= l.end[1]);
        if (!s.got && open && Math.abs(s.at.y - pos.y - 1.1) < 1.6 && Math.hypot(s.at.x - pos.x, s.at.z - pos.z) < 1.25) { s.got = 1; g.score++; $('ascore').textContent = g.score; g.sfx('coin'); g.burst(s.at.x, s.at.y, s.at.z, [0xffd23f], 8, 5); }
        o.position.copy(s.at); o.rotation.set(0, time * 2.6 + k, 0); o.scale.set(.8, 1.2, .8).multiplyScalar(s.got || !open ? 0 : 1); o.updateMatrix(); glint.setMatrixAt(k, o.matrix);
      });
      glint.instanceMatrix.needsUpdate = true;
      if (!g.still) ride.position.x = flying ? Math.sin(flying) * .8 : 0;
      g.hero.root.rotation.y = facing;
      this.pace = io.panel() || flying ? 0 : Math.hypot(vel.x, vel.z); this.air = !ground && !flying;
      const asks = leg && !leg.open, here = isles[stage], far = asks || leg?.rows ? wide : near, quick = g.still ? 30 : 4.5;
      const tx = asks || leg?.rows ? 0 : pos.x * .75, ty = (asks ? here.y : pos.y) + (asks ? 3 : 2), tz = asks ? here.z : pos.z - 3.2;
      aim.set(ease(aim.x, tx, dt, quick), ease(aim.y, ty, dt, quick), ease(aim.z, tz, dt, quick));
      const high = asks ? .16 : .36;
      eye.set(aim.x, ease(eye.y - aim.y, Math.sin(high) * far, dt, quick) + aim.y, ease(eye.z - aim.z, Math.cos(high) * far, dt, quick) + aim.z);
      g.camera.position.copy(eye); g.camera.lookAt(aim); g.camera.updateMatrixWorld();
      g.sun.position.set(pos.x - 7, pos.y + 18, pos.z + 9); g.sun.target.position.set(pos.x, pos.y, pos.z - 2);
    },
    end: () => ({ done: stage === legs.length, got: g.score, of: sparks.length + 3 * legs.reduce((n, l) => n + l.puffs.length, 0) }),
    close() { g.hero.root.rotation.y = 0; $('aread').hidden = true; for (const m of [cloud, glint]) m.dispose(); },
  };
}
const $ = (id) => document.getElementById(id);
