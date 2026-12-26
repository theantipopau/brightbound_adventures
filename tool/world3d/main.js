import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { answers, graph, button } from './answers.js';
import { Battle } from './battle.js';
import { Speech } from './speech.js';
import { addFace, setFace } from './face.js';
import { FRIENDS, GIFTS, TIES, favourOf, greeting, heartsOf, topics } from './friends.js';
import { aloud, choices, hardWord, pieces, stress } from './wording.js';
import { dotsAlong, mapLine, nextGoal, starLine, starRows } from './goal.js';
import { grain } from './grain.js';
import { rough } from './far.js';
import { bouncer, horizon } from './horizon.js';
import { BACK, BODY, DESK, DOOR, HOME, HOUSE, RADIUS, S, SOLID, SPOTS, buriedOf, bushesOf, gardenOf, noteOf, ringOf, visitorOf, bossOf, bounceOf, centreOf, chestOf, crystalOf, free, friendsOf, guardianOf, keepOf, muddletsOf, padOf, pathOn, setHome, siteOf, toyOf } from './layout.js';
import { toy } from './toys.js';
import { picture, shape } from './pictures.js';
import { fits } from './fits.js';
import { Quest, tiles } from './quest.js';
import { Site } from './sites.js';
import { verb } from './verbs.js';
import { beam, clock, edges, life, plants, sea, waterfall } from './scenery.js';
import { clue } from './friend.js';
import { browse, closeShop, lookOf, money, openShop, shopNews, shopping } from './shop.js';
import { airAt, drift, nightAir, southernCross, stars } from './air.js';
import { GAMES, MEDALS, medalsFor } from './gamelist.js';
import { plantMesh } from './garden.js';
import { clue as bushClue, hiding } from './clues.js';
import { RARE, an, bush, creature, scroll } from './secrets.js';
import { homeLand, onSpot } from './home.js';
import { keyOf, recorded } from './voice.js';
import { keepsake } from './keepsakes.js';
import { CHAPTERS, bare, tale } from './story.js';
import { balloon, chest, crystal, muddlet, paint as prop, props } from './things.js';
import { BESIDE, BURIED, nextStop, stopText, warmth } from './trip.js';
import { DOORS } from './doors.js';

const $ = (id) => document.getElementById(id);
const send = (type, data = {}) => parent.postMessage({ bb: type, ...data }, location.origin);
const sfx = (name, n) => { if (cfg.sound) try { parent.BBSounds.play(name, n); } catch (_) { /* no audio */ } };

const HALF_BRIDGE = 1.5, SPEED = 8.5, GRAVITY = 34, JUMP = 13.5;
const SIDE = new THREE.Vector3(Math.SQRT1_2, 0, -Math.SQRT1_2); // hero's right in model space
const FRONT = new THREE.Vector3(Math.SQRT1_2, 0, Math.SQRT1_2);

const SKIES = {
  '': [0x3f9df0, 0xd6f1ff], bg_space: [0x0d0b3a, 0x6b3fa0], bg_rainbow: [0x5bb8ff, 0xffe3f3],
  bg_ocean: [0x0a7fc4, 0xa9f0ee], bg_forest: [0x2c8f6a, 0xe4f7c5], bg_castle: [0xf08a5d, 0xffe6b8], bg_candy: [0xff8fc4, 0xffeed6],
  bg_outback: [0x6a4a9c, 0xffb27a], bg_cross: [0x0b1440, 0x3f5fa8],
};
const TRAILS = {
  effect_sparkles: [0xffffff, 0xffe066], effect_fireworks: [0xff4d4d, 0xffc21a, 0x4dabff],
  effect_rainbow: [0xff5d5d, 0xffa63d, 0xffe14d, 0x5fd068, 0x4dabff, 0xb07cff], effect_stars: [0xffd23f],
  effect_bubbles: [0x9fe0ff, 0xffffff, 0xd9c8ff], effect_leaves: [0x6fae5a, 0x9cc46a, 0xc98b5a],
  effect_snow: [0xffffff, 0xcfe8ff, 0x9fd0ff, 0xf0f8ff],
  effect_rainforest: [0x18a8ff, 0x7fd6ff, 0x2f6bf0],
  effect_petals: [0xffffff, 0xffd84d, 0xff9fd0, 0xc79bff],
  effect_ink: [0x8a5cf0, 0xff8fc0, 0x58d6b4, 0x5aa9ff],
  effect_wattle: [0xffd84d, 0xffb800, 0xfff0a0], effect_dust: [0xc8643c, 0xe08a55, 0xb5502b],
};

let cfg = { sound: false, zones: [] };
let paused = true, started = false, awake = true;

let renderer;
try {
  renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
} catch (err) {
  send('failed', { why: String(err) }); // straight to the illustrated map
  throw err;
}
document.body.prepend(renderer.domElement);
renderer.shadowMap.enabled = true;
renderer.shadowMap.autoUpdate = false; // drawn every second frame: half the cost, and nobody can tell
renderer.toneMapping = THREE.NeutralToneMapping; // keeps toy colours bright
const scene = new THREE.Scene();
const pmrem = new THREE.PMREMGenerator(renderer);
scene.environment = pmrem.fromScene(new RoomEnvironment(), .04).texture;
scene.environmentIntensity = .4;
pmrem.dispose();
const camera = new THREE.PerspectiveCamera(42, 1, .1, 260);
const loader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
const cache = new Map();
/** Home and school Wi-Fi drops requests; one lost file must not end the game. */
async function fetchModel(name, tries = 4) {
  try { return await loader.loadAsync(`models/${name}.glb`); } catch (err) {
    if (tries <= 1) throw err;
    await new Promise((r) => setTimeout(r, 400 * (5 - tries)));
    return fetchModel(name, tries - 1);
  }
}
const model = (name) => {
  if (!cache.has(name)) cache.set(name, fetchModel(name).then((g) => g.scene));
  return cache.get(name);
};

const sun = new THREE.DirectionalLight(0xfff0d0, 2.9);
sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048);
Object.assign(sun.shadow.camera, { left: -22, right: 22, top: 20, bottom: -20, near: 1, far: 90 });
sun.shadow.normalBias = .04;
const glow = new THREE.HemisphereLight(0xdff1ff, 0xb59a86, 1.25);
scene.add(sun, sun.target, glow);

const clay = (color, extra = {}) => new THREE.MeshStandardMaterial({ color, roughness: .6, ...extra });
const add = (geo, mat, x, y, z, to = scene) => {
  const m = new THREE.Mesh(geo, mat);
  m.position.set(x, y, z);
  m.castShadow = m.receiveShadow = true;
  to.add(m);
  return m;
};

// ---- characters -----------------------------------------------------------

const SHADOW = new THREE.Color(0x4a2a8a); // bosses, until they are friends

/** Many coloured pieces as one shape, each point tied to the bone that moves it. */
function melt(meshes, bones) {
  const total = (name) => meshes.reduce((n, m) => n + (name ? m.geometry.attributes[name] : m.geometry.index).count, 0);
  const n = total('position'), pos = new Float32Array(n * 3), nor = new Float32Array(n * 3), col = new Float32Array(n * 3);
  const joint = new Uint8Array(n * 4), weight = new Uint8Array(n * 4), index = new Uint32Array(total());
  const v = new THREE.Vector3(), turn = new THREE.Matrix3();
  let at = 0, i = 0;
  for (const m of meshes) {
    const { position, normal } = m.geometry.attributes, c = m.material.color;
    let b = m;
    while (!bones.includes(b)) b = b.parent;
    const bone = bones.indexOf(b);
    turn.getNormalMatrix(m.matrixWorld);
    for (const k of m.geometry.index.array) index[i++] = at + k;
    for (let k = 0; k < position.count; k++, at++) {
      v.fromBufferAttribute(position, k).applyMatrix4(m.matrixWorld).toArray(pos, at * 3);
      v.fromBufferAttribute(normal, k).applyMatrix3(turn).normalize().toArray(nor, at * 3);
      c.toArray(col, at * 3);
      joint[at * 4] = bone; weight[at * 4] = 255;
    }
  }
  const g = new THREE.BufferGeometry().setIndex(new THREE.BufferAttribute(index, 1));
  const set = (name, array, size, norm) => g.setAttribute(name, new THREE.BufferAttribute(array, size, norm));
  set('position', pos, 3); set('normal', nor, 3); set('color', col, 3);
  if (bones.length > 1) { set('skinIndex', joint, 4); set('skinWeight', weight, 4, true); }
  return g;
}

/**
 * Fuses a character's 20-odd pieces into one skinned mesh, so it costs one
 * draw call. The old nodes stay, hidden, as its bones.
 */
function fuse(body, moving) {
  body.updateMatrixWorld(true);
  const bones = [body, ...moving], meshes = [];
  body.traverse((o) => { if (o.isMesh) meshes.push(o); });
  const mesh = new THREE.SkinnedMesh(melt(meshes, bones), FUR);
  mesh.bind(new THREE.Skeleton(bones), new THREE.Matrix4());
  mesh.computeBoundingSphere();
  mesh.boundingSphere.radius *= 1.3; // room for raised arms
  mesh.castShadow = mesh.receiveShadow = true;
  body.visible = false;
  return mesh;
}
const FUR = grain(clay(0xffffff, { vertexColors: true, roughness: .55 }), 'fur');
const LAND = grain(clay(0xffffff, { vertexColors: true, roughness: .75 }), 'land');

class Actor {
  static async make(name, look = {}) {
    const worn = [look.accessory ?? []].flat();
    const [node, ...hats] = await Promise.all([model(name), ...worn.map((w) => model(w).catch(() => null))]);
    return new Actor(node, look, hats, name);
  }

  constructor(node, { skin, outfit, shadow, face, voice, joy }, hats, name) {
    this.root = new THREE.Group();
    const body = node.clone(true);
    body.rotation.y = -Math.PI / 4; // Blender "front" to +Z
    this.root.add(body);
    this.part = {};
    this.eyes = [];
    body.traverse((o) => {
      if (/^(body|head|armL|armR|legL|legR|tail|earL|earR)$/.test(o.name)) this.part[o.name] = o;
      if (o.name.startsWith('eye')) { this.eyes.push(o); o.userData.y = o.scale.y; }
      if (!o.isMesh) return;
      if (shadow) { o.material = o.material.clone(); o.material.color.lerp(SHADOW, .72); return; }
      const tint = { skin, outfit }[o.material.name];
      if (tint) { o.material = o.material.clone(); o.material.color.set(tint); lift(o.material.color); }
    });
    this.base = this.part.body?.position.y ?? 0;
    for (const hat of hats) for (const on of ['head', 'body']) { // hats and glasses, or neckwear
      const thing = hat?.getObjectByName(`${on}Mesh`);
      if (thing) this.part[on]?.add(thing.clone(true));
    }
    this.face = addFace(this.part.head, name, face);
    this.root.add(fuse(body, [...Object.values(this.part), ...this.eyes, this.face.mouth, ...this.face.brows]));
    this.voice = (VOICES[name] ?? 1) * (PITCH[voice] ?? 1);
    this.tone = voice === 'robot' ? 'square' : undefined;
    this.joy = JOYS[joy]; // how they celebrate
    this.habit = HABITS[name]; // a favourite thing to do while waiting
    this.speech = null; // what they are saying
    this.fidget = 3 + Math.random() * 6; // seconds until they do something while waiting
    this.phase = Math.random() * 9;
    this.age = this.phase; // idle clock: keeps blinks and breaths apart
    this.cheer = this.wave = this.land = 0; // seconds left of each
    this.think = false;
    this.stare = 0; // how far the head should turn, in radians
    this.body = body;
    this.rest = body.quaternion.clone();
    this.act = null; // a move being done: { name, at }
    this.pose = { split: 0, legL: 0, legR: 0, swingL: 0, swingR: 0, liftL: 0, liftR: 0, nod: 0, tip: 0, turn: 0, lean: 0, bob: 0, squash: 0, ears: 0, open: 0, wide: 1, brow: 0, frown: 0 };
  }

  /** Says [text] with moving lips. [each] hears how many letters are out. */
  say(text, each) { this.speech = new Speech(text, each); return this.speech; }

  /**
   * Works out where every part should be, then eases there, so one movement
   * melts into the next: idle, walk, run, jump, land, think, wave and cheer.
   */
  animate(dt, speed, airborne) {
    const run = Math.min(speed / SPEED, 1);
    this.phase += dt * (run > .05 ? 5 + run * 7 : 0);
    this.age += dt;
    if (this.wasUp && !airborne) this.land = .28;
    this.wasUp = airborne;
    for (const k of ['cheer', 'wave', 'land']) this[k] = Math.max(0, this[k] - dt);
    const step = Math.sin(this.phase), t = this.age, w = {
      split: 0,
      legL: step * (.35 + run * .65) * Math.min(run * 4, 1), legR: 0, swingL: Math.sin(t * 2.2) * .06, swingR: -Math.sin(t * 2.2) * .06,
      liftL: 0, liftR: 0, nod: 0, tip: Math.sin(t * 1.1) * .05, turn: this.stare, lean: run * .2,
      bob: run > .05 ? Math.abs(step) * (.04 + run * .1) : Math.sin(t * 2.2) * .02, squash: run > .05 ? 0 : Math.sin(t * 2.2) * .012,
      ears: run > .05 ? -.35 - Math.abs(step) * .25 : Math.max(0, Math.sin(t * .9) - .93) * 7 * Math.sin(t * 26), open: 0, wide: 1, brow: 0, frown: 0,
    };
    w.legR = -w.legL;
    if (run > .05) { w.swingL = -w.legL * .9; w.swingR = w.legL * .9; }
    let quick = 16, glee = null;
    if (this.wet) { // stretched out to swim along, upright and treading water when still
      const b = Math.sin(this.phase * .5), kick = Math.sin(t * (3.4 + run * 9)) * (.28 + run * .2), k = this.cheer || this.wave ? 0 : 1;
      this.prone = (this.prone ?? 0) + (run * 1.22 - (this.prone ?? 0)) * (1 - Math.exp(-dt * 5));
      Object.assign(w, { legL: kick, legR: -kick, bob: Math.sin(t * 1.6) * .07, squash: 0, lean: 0, nod: -run * .75, ears: -run * .6 });
      if (k) Object.assign(w, { swingL: -run * (1.5 + b * 1.1), swingR: -run * (1.5 + b * 1.1), liftL: -.75 - Math.sin(t * 2.4) * .3 * (1 - run) - Math.max(0, -b) * run * .8, liftR: .75 + Math.sin(t * 2.4) * .3 * (1 - run) + Math.max(0, -b) * run * .8 });
      glee = { flip: this.prone };
    }
    if (this.wet && !this.cheer && !this.wave) { /* the arms are busy swimming */ } else if (airborne) Object.assign(w, { legL: .75, legR: -.55, liftL: -1.9, liftR: 1.9, swingL: 0, swingR: 0, lean: .12, squash: .07, bob: 0, ears: .5, open: .55, wide: .6, brow: 1 });
    else if (this.cheer && this.joy) glee = { ...glee, ...this.joy(w, t) };
    else if (this.cheer) {
      const hop = Math.abs(Math.sin(t * 9));
      Object.assign(w, { liftL: -1.75 + Math.sin(t * 18) * .3, liftR: 1.75 - Math.sin(t * 18) * .3, nod: -.18, bob: hop * .08, squash: hop * .08 - .03, ears: hop * .5, open: .75 + hop * .25, wide: 1.15, brow: .8 });
      glee = { ...glee, up: hop * .25 }; // legs and all
    } else if (this.wave) Object.assign(w, { liftR: 1.65 + Math.sin(t * 13) * .4, swingR: 0, tip: -.16, open: .3 + Math.max(0, Math.sin(t * 9)) * .35, wide: 1.1, brow: .7 });
    else if (this.think && run < .05) Object.assign(w, { swingR: -1.9, liftR: 0, tip: .22, nod: Math.sin(t * 1.6) * .06 - .08, wide: .6, brow: .5, frown: .5 });
    const s = this.speech;
    if (this.act?.idle && (s || this.cheer || this.wave || this.think)) this.act = null;
    if (s) {
      const from = s.at;
      [w.open, w.wide] = s.step(dt);
      if (Math.floor(from / 4) !== Math.floor(s.at / 4) && !s.aloud && w.open > .1) babble(this.voice, this.tone);
      if (run < .05 && !this.cheer && !this.wave) { // hands talk too
        w.liftL = -.25 - Math.max(0, Math.sin(t * 2.6)) * .55; w.liftR = .25 + Math.max(0, Math.sin(t * 2.6 + 2.4)) * .55;
        w.swingL = w.swingR = -.55; w.nod = Math.sin(t * 5.2) * .05; w.tip = Math.sin(t * 1.9) * .1; w.brow = .4 + Math.sin(t * 2.3) * .5;
      }
      if (s.done) this.speech = null;
    }
    // Nobody stands like a statue: now and then they stretch, look round or play.
    if (run > .05 || airborne || this.wet || s || this.act || this.think || this.cheer || this.wave) this.fidget = Math.max(this.fidget, 3);
    else if (!cfg.reduceMotion && (this.fidget -= dt) < 0) {
      this.fidget = 6 + Math.random() * 8;
      this.act = { name: this.habit && Math.random() < .4 ? this.habit : WAITING[Math.floor(Math.random() * WAITING.length)], at: 0, idle: true };
    }
    let { spin = 0, flip = 0, up = 0, nap = false, roll = 0, balls = 0 } = glee ?? {};
    if (this.act && ((run > .05 || airborne) && !this.act.air || (this.act.at += dt) >= MOVES[this.act.name][0])) this.act = null;
    if (this.act) {
      const [long, move] = MOVES[this.act.name];
      ({ spin = 0, flip = 0, up = 0, nap = false, roll = 0, balls = 0 } = move(w, this.act.at / long, this.act.at) ?? {});
    }
    if (balls && !this.balls) {
      this.balls = [0xff5d5d, 0xffc21a, 0x4dabff].map((c) => new THREE.Mesh(new THREE.IcosahedronGeometry(.17, 1), clay(c)));
      this.root.add(...this.balls);
    }
    this.balls?.forEach((b, k) => { // each goes up from one paw and down to the other
      const a = (t * .75 + k / 3) % 1, right = a < .5, v = a * 2 % 1;
      b.visible = balls > 0; b.scale.setScalar(balls || .01);
      b.position.set((right ? 1 : -1) * (.5 - v), .95 + Math.sin(v * Math.PI) * 1.75, .85);
    });
    if (this.land && !airborne) { w.squash -= Math.sin(this.land / .28 * Math.PI) * .2; quick = 30; }
    const p = this.pose, k = 1 - Math.exp(-dt * quick);
    for (const key in w) p[key] += (w[key] - p[key]) * k;
    const set = (name, q) => this.part[name]?.quaternion.copy(q);
    set('legL', QA.setFromAxisAngle(FRONT, -p.split).multiply(QB.setFromAxisAngle(SIDE, p.legL)));
    set('legR', QA.setFromAxisAngle(FRONT, p.split).multiply(QB.setFromAxisAngle(SIDE, p.legR)));
    set('armL', QA.setFromAxisAngle(FRONT, p.liftL).multiply(QB.setFromAxisAngle(SIDE, p.swingL)));
    set('armR', QA.setFromAxisAngle(FRONT, p.liftR).multiply(QB.setFromAxisAngle(SIDE, p.swingR)));
    set('head', QA.setFromAxisAngle(UP, p.turn).multiply(QB.setFromAxisAngle(FRONT, p.tip)).multiply(QC.setFromAxisAngle(SIDE, p.nod)));
    set('tail', QA.setFromAxisAngle(UP, Math.sin(run > .05 ? this.phase : t * (this.cheer || this.wave ? 12 : 3.4)) * .35));
    set('earL', QA.setFromAxisAngle(SIDE, -p.ears * .5).multiply(QB.setFromAxisAngle(FRONT, -p.ears * .35)));
    set('earR', QA.setFromAxisAngle(SIDE, -p.ears * .5).multiply(QB.setFromAxisAngle(FRONT, p.ears * .35)));
    setFace(this.face, p.open, p.wide, p.brow, p.frown);
    this.body.quaternion.setFromAxisAngle(UP, spin).multiply(this.rest).multiply(QB.setFromAxisAngle(SIDE, p.lean + flip)).multiply(QC.setFromAxisAngle(FRONT, roll));
    // A flip goes round the hero's middle, not their feet.
    this.body.position.set(0, flip || roll ? 1.1 : 0, 0);
    if (flip || roll) this.body.position.sub(tmpF.set(0, 1.1, 0).applyQuaternion(this.body.quaternion));
    this.body.position.y += up;
    this.body.scale.set(1 - p.squash * .5, 1 + p.squash, 1 - p.squash * .5);
    if (this.part.body) this.part.body.position.y = this.base + p.bob;
    const beat = t % 9.3, shut = nap || beat < .14 || beat > 4 && beat < 4.12 || beat > 4.24 && beat < 4.36; // one blink, then a quick pair
    const lid = shut ? .15 : (this.cheer ? .72 : 1 + p.brow * .08) * (this.face.look.lid ?? 1);
    for (const e of this.eyes) e.scale.y = e.userData.y * lid;
  }
}
const wavy = (u) => Math.sin(u * Math.PI);
/** Moves the player can do: how long each lasts, and what it does to the pose. */
const VOICES = { bear: .75, wolf: .85, tiger: .85, dragon: .8, deer: 1.2, fox: 1.15, rabbit: 1.5, cat: 1.4, penguin: 1.3, koala: .95, panda: .9, owl: 1, otter: 1.35, quokka: 1.55, platypus: 1.1, turtle: .7, kangaroo: 1.05, echidna: 1.2, wombat: .8, kookaburra: 1.45, cockatoo: 1.6, devil: .9, lizard: 1.25, emu: .85 };
/** What the player's own voice and cheer change. */
const PITCH = { deep: .6, squeaky: 1.6, robot: .7 };
const JOYS = {
  pump: (w, t) => { const k = Math.max(0, Math.sin(t * 9)); Object.assign(w, { liftR: 2.7, swingR: -k * .5, liftL: -.5, swingL: -.9, tip: -.12, nod: -.1, open: .5 + k * .5, wide: 1.15, brow: .6, squash: k * .08 }); return { up: k * .35 }; },
  hops: (w, t) => { const k = Math.abs(Math.sin(t * 6)); Object.assign(w, { swingL: -1.5, swingR: -1.5, legL: -k * .7, legR: -k * .7, squash: k * .12 - .07, open: .4 + k * .4, wide: 1.1, brow: .8, ears: .8 - k * 1.6 }); return { up: k * .9 }; },
  wiggle: (w, t) => { const b = Math.sin(t * 11); Object.assign(w, { tip: b * .3, liftL: -1.1 - b * .5, liftR: 1.1 - b * .5, legL: b * .35, legR: -b * .35, open: .6, wide: 1.25, brow: .7, bob: Math.abs(b) * .1 }); return { spin: b * .45 }; },
};
const HABITS = { fox: 'spin', deer: 'dance', cat: 'nap', wolf: 'star_jump', dragon: 'flip', penguin: 'dance', otter: 'spin', panda: 'nap', rabbit: 'star_jump', tiger: 'stretch', quokka: 'dance', koala: 'nap', owl: 'bow', platypus: 'robot', turtle: 'yawn', bear: 'dance', kangaroo: 'hop', echidna: 'scratch', wombat: 'nap', kookaburra: 'dance', cockatoo: 'bow', devil: 'spin', lizard: 'star_jump', emu: 'look' };
const babble = (pitch, tone) => { if (cfg.sound) try { parent.BBSounds.voice(pitch, tone); } catch (_) { /* no audio */ } };
const swell = (u) => Math.min(1, u * 5, (1 - u) * 5);
const WAITING = ['look', 'look', 'stretch', 'yawn', 'scratch', 'tap', 'sway', 'hop'];
const MOVES = {
  look: [3.2, (w, u, t) => { const k = Math.sin(u * Math.PI * 2); Object.assign(w, { turn: k * .85, tip: 0, brow: Math.abs(k) * .8, ears: Math.abs(k) * .4 }); }],
  stretch: [2.6, (w, u, t) => { const k = swell(u); Object.assign(w, { liftL: -2.7 * k, liftR: 2.7 * k, nod: -.25 * k, squash: .09 * k, tip: Math.sin(t * 3) * .1 * k, brow: k }); }],
  yawn: [2.8, (w, u) => { const k = swell(u); Object.assign(w, { swingR: -2 * k, nod: -.22 * k, open: k, wide: .8, brow: k, ears: -.6 * k, squash: .04 * k }); return { nap: k > .9 }; }],
  scratch: [2.2, (w, u, t) => { const k = swell(u); Object.assign(w, { liftR: 2.45 * k, swingR: Math.sin(t * 26) * .22 * k, tip: .28 * k, wide: 1.15, frown: -.3 * k }); }],
  tap: [2.4, (w, u, t) => { Object.assign(w, { legR: -Math.max(0, Math.sin(t * 13)) * .32, liftL: -.45 * swell(u), liftR: .45 * swell(u), turn: .3 * swell(u) }); }],
  sway: [3.6, (w, u, t) => { const k = Math.sin(t * 3.5) * swell(u); Object.assign(w, { tip: k * .24, liftL: -.35 - k * .35, liftR: .35 - k * .35, wide: 1.15, brow: .4 }); return { spin: k * .18 }; }],
  hop: [1.2, (w, u) => { const o = Math.abs(Math.sin(u * Math.PI * 2)); Object.assign(w, { liftL: -o, liftR: o, open: o * .5, wide: 1.1, brow: o, ears: .6 - o }); return { up: o * .45 }; }],
  bow: [1.7, (w, u) => { Object.assign(w, { lean: wavy(u) * .42, nod: wavy(u) * .3, swingR: -1.1, liftR: -.5 }); }],
  spin: [1.3, (w, u) => { Object.assign(w, { liftL: -1.3, liftR: 1.3, bob: .06 }); return { spin: (u * u * (3 - 2 * u)) * Math.PI * 4 }; }],
  nap: [4.5, (w, u, t) => { Object.assign(w, { legL: -1.45, legR: -1.45, tip: .42, nod: .3 + Math.sin(t * 2) * .05, swingL: -.5, swingR: -.5, squash: Math.sin(t * 2) * .03, open: .25 + Math.sin(t * 2) * .2, wide: .6, ears: -.8 }); return { up: -.3 * Math.min(1, u * 9, (1 - u) * 9), nap: true }; }],
  star_jump: [2.1, (w, u, t) => { const o = Math.abs(Math.sin(t * Math.PI / .7)); Object.assign(w, { liftL: -2 * o, liftR: 2 * o, split: .6 * o, swingL: 0, swingR: 0 }); return { up: o * .75 }; }],
  dance: [4.2, (w, u, t) => { const b = Math.sin(t * 7.5); Object.assign(w, { tip: b * .25, liftL: -.9 - b * .9, liftR: .9 - b * .9, legL: Math.max(0, b) * -.7, legR: Math.max(0, -b) * -.7, bob: Math.abs(b) * .14, squash: Math.abs(b) * .05 }); return { spin: Math.sin(t * 3.75) * .5 * Math.min(1, u * 9, (1 - u) * 9) }; }],
  robot: [3.6, (w, u, t) => { const k = Math.floor(t / .45), odd = k % 2; Object.assign(w, { swingL: odd ? -1.57 : 0, swingR: odd ? 0 : -1.57, turn: [-.6, 0, .6, 0][k % 4], tip: 0, legL: odd ? -.4 : 0, legR: odd ? 0 : -.4, squash: 0, bob: 0 }); }],
  guitar: [3.8, (w, u, t) => { const k = swell(u), b = Math.sin(t * 9); Object.assign(w, { swingL: -1.1 * k, liftL: -.75 * k, swingR: (-.95 + Math.sin(t * 18) * .3) * k, liftR: .3 * k, nod: Math.max(0, b) * .32 * k, tip: b * .1, legR: -Math.max(0, b) * .4, open: .5 * k, wide: 1.2, brow: .7, squash: Math.abs(b) * .05 }); return { spin: .35 * k }; }],
  swim: [3.6, (w, u, t) => { const k = swell(u), b = Math.sin(t * 6); Object.assign(w, { lean: .95 * k, nod: -.5 * k, swingL: (-1.9 + b * 1.1) * k, swingR: (-1.9 - b * 1.1) * k, legL: Math.sin(t * 15) * .5 * k, legR: -Math.sin(t * 15) * .5 * k, tip: b * .12, open: Math.max(0, b) * .6 }); return { up: (.55 + Math.sin(t * 3) * .1) * k }; }],
  roo: [3, (w, u, t) => { const k = swell(u), b = Math.sin(t * 10); Object.assign(w, { swingL: (-.9 - Math.max(0, b) * .8) * k, swingR: (-.9 - Math.max(0, -b) * .8) * k, turn: b * .2 * k, frown: .35 * k, legL: -.15 * k, legR: -.15 * k, squash: Math.abs(b) * .07 }); return { up: Math.abs(Math.sin(t * 5)) * .4 * k }; }],
  surf: [4, (w, u, t) => { const k = swell(u), b = Math.sin(t * 3.2); Object.assign(w, { liftL: -1.35 * k, liftR: 1.35 * k, split: .5 * k, tip: b * .3 * k, lean: .18 * k, squash: (.1 + Math.abs(b) * .05) * k, open: .3 * k, wide: 1.2, brow: .5 }); return { spin: 1.2 * k, up: (.25 + Math.sin(t * 3.2 + 1) * .2) * k }; }],
  bowl: [2.2, (w, u, t) => { const run = u < .5, a = run ? 0 : Math.min(1, (u - .5) * 4), s = Math.sin(t * 16); Object.assign(w, run ? { legL: s * .8, legR: -s * .8, swingL: -s * .7, swingR: s * .7, lean: .15 } : { swingR: -Math.PI * (1 - a) - .7 * a, swingL: .6 * a, legL: -.7 * (1 - a), legR: .5 * a, lean: .45 * a, open: .7, wide: 1.2 }); return { up: run ? Math.abs(s) * .12 : (1 - a) * .5 }; }],
  swoop: [3, (w, u, t) => { const k = swell(u), s = Math.sin(t * 17); Object.assign(w, { liftL: -2.55 * k, liftR: 2.55 * k, legL: s * .7 * k, legR: -s * .7 * k, nod: .25 * k, squash: .1 * k, open: .8 * k, wide: .8, brow: k, turn: Math.sin(t * 4) * .4 * k }); return { spin: u * Math.PI * 4 }; }],
  sit: [99, (w, u, t) => { Object.assign(w, { legL: -1.4, legR: -1.4, liftL: -.5, liftR: .5, swingL: -.5, swingR: -.5, lean: Math.sin(t * 3) * .12, open: .5, wide: 1.25, brow: .8 }); }],
  cartwheel: [1.7, (w, u) => { const k = swell(u); Object.assign(w, { liftL: -2.7 * k, liftR: 2.7 * k, split: .75 * k, open: .6, wide: 1.2 }); return { roll: (u * u * (3 - 2 * u)) * Math.PI * 2, up: wavy(u) * .7 }; }],
  juggle: [4.5, (w, u, t) => { const k = swell(u), b = Math.sin(t * 9); Object.assign(w, { swingL: (-1.15 - b * .3) * k, swingR: (-1.15 + b * .3) * k, nod: -.28 * k, turn: Math.sin(t * 4.5) * .2 * k, open: .35, wide: .9, brow: .7 * k, bob: Math.abs(b) * .05 }); return { balls: k }; }],
  champion: [4, (w, u, t) => { const k = swell(u), b = Math.sin(t * 8), flex = u > .5; Object.assign(w, flex ? { liftL: (-1.5 + b * .15) * k, liftR: (1.5 - b * .15) * k, swingL: -.9 * k, swingR: -.9 * k, squash: .06 * b, lean: -.1, wide: 1.3, open: .3 } : { liftL: (-2.5 + b * .2) * k, liftR: (2.5 + b * .2) * k, tip: b * .16, open: .8, wide: 1.2, ears: .5 }, { brow: .8 }); return { up: flex ? 0 : Math.abs(b) * .28 * k, spin: flex ? Math.sin((u - .5) * Math.PI * 2) * .7 : 0 }; }],
  flip: [.95, (w, u) => { Object.assign(w, { legL: -1.2, legR: -1.2, swingL: -.8, swingR: -.8 }); return { up: wavy(u) * 2, flip: -(u * u * (3 - 2 * u)) * Math.PI * 2 }; }],
};
const tmpF = new THREE.Vector3();
const UP = new THREE.Vector3(0, 1, 0), QA = new THREE.Quaternion(), QB = new THREE.Quaternion(), QC = new THREE.Quaternion();

/** How far the hero is from the nearest tall thing on the way to the camera, or Infinity. */
function blocker(at, turn, wide) {
  if (here < 0 && !atHome) return Infinity;
  const c = atHome ? homeAt : islands[here];
  let near = Infinity;
  for (const [x, z, r, low] of SOLID[atHome ? 'home' : cfg.zones[here].id]) {
    const dx = c.x + x - at.x, dz = c.z + z - at.z, along = dx * Math.sin(turn) + dz * Math.cos(turn);
    if (low || r < wide || along < 0 || Math.abs(dx * Math.cos(turn) - dz * Math.sin(turn)) > Math.max(r, 1.2)) continue;
    near = Math.min(near, along - r);
  }
  return near;
}

/** A side-on view of the hero and whoever they talk to, from the side nearest the player's own view. */
let talking = null;
function frameTalk(at) {
  const mid = pos.clone().add(at).multiplyScalar(.5), side = Math.atan2(at.x - pos.x, at.z - pos.z) + Math.PI / 2;
  const off = (y) => Math.abs(Math.atan2(Math.sin(y - yaw), Math.cos(y - yaw)));
  const turn = [side, side + Math.PI].sort((a, b) => off(a) - off(b)).find((y) => blocker(mid, y, 0) > 14);
  if (turn !== undefined) foe = talking = { mid, yaw: turn, at };
}

/** Islanders look at the hero who comes close, and wave hello once. */
function notice(n) {
  const x = pos.x - n.at.x, z = pos.z - n.at.z, near = Math.hypot(x, z) < 5.5 && n !== pal;
  const to = Math.atan2(x, z) - n.a.root.rotation.y;
  n.a.stare = near ? THREE.MathUtils.clamp(Math.atan2(Math.sin(to), Math.cos(to)), -.9, .9) : 0;
  if (near && !n.near && !n.boss && !battle) n.a.wave = 1.5;
  if (talking && n.at === talking.at) n.a.stare *= .25; // the camera sees both faces
  n.near = near;
}

const lift = (c) => { // pure black loses all shading
  const h = c.getHSL({}, THREE.SRGBColorSpace);
  if (h.l < .16) c.setHSL(h.h, h.s, .16, THREE.SRGBColorSpace);
};
const shade = (o) => { o.traverse((m) => { if (m.isMesh) m.castShadow = m.receiveShadow = true; }); return o; };

// ---- world ----------------------------------------------------------------

const centre = (i) => new THREE.Vector3(...centreOf(i));
const bridges = []; // {a, b, dir, len, open, group}
const lands = [], coins = [], blocks = [], npcs = [], spinners = [];
let islands = [], hero, trail = null, clouds, alive, beyond;
const springs = []; // toadstools to bounce on
const vel = new THREE.Vector3(), pos = new THREE.Vector3();
let ground = true, facing = 0, here = -1, action = null;

function label(text, colour = '#fff', bg = '#2b1c50', width = 7) {
  const c = document.createElement('canvas');
  c.width = 512; c.height = 128;
  const g = c.getContext('2d');
  g.fillStyle = bg; g.beginPath(); g.roundRect(4, 4, 504, 120, 44); g.fill();
  g.lineWidth = 8; g.strokeStyle = colour; g.stroke();
  let px = 62;
  do g.font = `600 ${px}px Fredoka, sans-serif`; while (g.measureText(text).width > 450 && --px > 20);
  g.fillStyle = colour; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, 256, 68);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: t }));
  s.scale.set(width, width / 4, 1);
  return s;
}

/** The sun or the moon, where it hangs, its light on the sky, and how much cloud streaks the sky. */
function lights(id, now, dark) {
  const hour = now?.hour ?? (dark ? 'night' : 'day'), low = hour === 'dawn' || hour === 'dusk' || id === 'bg_outback';
  const shown = id === 'bg_space' || now?.weather === 'rain' ? 0 : 1;
  return {
    orb: { value: new THREE.Vector3(...(low ? [.3, .17, -.94] : [.36, .2, -.91])).normalize() },
    hue: { value: new THREE.Color(hour === 'night' ? 0xe8efff : low ? 0xfff0b8 : 0xfffbe0) },
    blush: { value: new THREE.Color(hour === 'night' ? 0x6f86d8 : hour === 'dawn' ? 0xffc0b0 : low ? 0xff8a6a : 0xffffff) },
    kind: { value: new THREE.Vector4(shown, hour === 'night' ? 1 : 0, low ? 1 : .35, id === 'bg_space' ? 0 : hour === 'night' ? .3 : low ? .75 : .55) }, // shown, moon, glow, streaks
  };
}
const HEAVENLY = `varying vec3 d; uniform vec3 top, low, orb, hue, blush; uniform vec4 kind; uniform float edge, t;
  void main(){
    vec3 v = normalize(d); float h = v.y;
    vec3 c = mix(low, top, smoothstep(edge, .4, h));
    float near = max(dot(v, orb), 0.), away = acos(min(near, 1.));
    float rise = smoothstep(0., .09, h); // the sea fades to the plain colour of the horizon, so the sky must meet it
    c = mix(c, blush, rise * kind.x * kind.z * .75 * pow(near, 7.) * (1. - smoothstep(0., .5, h)));
    float a = atan(v.x, -v.z), s = sin(a * 5. + t * .008 + sin(h * 19. + a * 3.) * 1.2) * sin(h * 46. + sin(a * 8. - t * .012) * 1.6);
    float streak = smoothstep(.25, .95, s) * smoothstep(.03, .12, h) * (1. - smoothstep(.3, .55, h));
    c = mix(c, mix(vec3(1.), blush, .45), streak * kind.w * .55);
    c += rise * hue * kind.x * (.34 * exp(-away * 9.) + .16 * exp(-away * 28.));
    float disc = 1. - smoothstep(.062, .066, away);
    float shade = kind.y * smoothstep(.02, .06, distance(v, normalize(orb + vec3(.03, .012, 0.))) ) ;
    c = mix(c, kind.y > .5 ? mix(hue * .82, hue, shade) : hue, disc * kind.x);
    gl_FragColor = vec4(c, 1.);
    #include <colorspace_fragment>
  }`;
let heavens, air = null, floating = null; // air: the hour, season and weather, once the game has begun
function sky(id) {
  if (heavens) { scene.remove(heavens); heavens.traverse((o) => { o.geometry?.dispose(); o.material?.dispose(); }); }
  heavens = new THREE.Group();
  scene.add(heavens);
  // A sky from the shop is always bright day. Without one, the sky follows the clock.
  const real = !id && air, [high, base, warm, bright, shine, fill] = real ? air.look : [...(SKIES[id] ?? SKIES['']), 0xfff0d0, 2.9, 0xdff1ff, 1.25];
  const [top, low] = [high, base].map((c) => new THREE.Color(c));
  sun.color.set(warm); sun.intensity = bright;
  glow.color.set(shine); glow.intensity = fill;
  floating = real && !cfg.reduceMotion ? drift(air) : null;
  if (floating) heavens.add(floating.mesh);
  const dark = real && air.hour === 'night' || id === 'bg_cross';
  if (dark) { const s = stars(); s.onBeforeRender = () => s.position.copy(camera.position); heavens.add(s); }
  if (id === 'bg_cross') heavens.add(southernCross());
  const dome = new THREE.Mesh(new THREE.SphereGeometry(200, 24, 16), new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, uniforms: { top: { value: top }, low: { value: low }, edge: { value: id === 'bg_space' ? -.6 : 0 }, // space has no sea to meet
      ...lights(id, real ? air : null, dark), t: clock },
    vertexShader: 'varying vec3 d; void main(){ d = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }',
    fragmentShader: HEAVENLY,
  }));
  dome.onBeforeRender = () => dome.position.copy(camera.position);
  dome.frustumCulled = false;
  heavens.add(dome);
  scene.fog = new THREE.Fog(low, 55, HAZE);

  const night = id === 'bg_space';
  const n = night ? 150 : 70;
  const puff = new THREE.InstancedMesh(
    new THREE.IcosahedronGeometry(1, night ? 0 : 1),
    night ? new THREE.MeshBasicMaterial({ color: 0xfff2b0, fog: false }) : clay(dark ? 0x8d9bd0 : 0xffffff, { roughness: 1, emissive: dark ? 0x3a4a8a : 0x9fb8cc, emissiveIntensity: .35 }), n);
  const m = new THREE.Matrix4();
  for (let i = 0; i < n; i++) {
    const cluster = Math.floor(i / 5), rx = Math.sin(cluster * 12.99) * .5 + .5;
    if (night) m.makeScale(.18, .18, .18).setPosition(Math.random() * 310 - 20, Math.random() * 60 - 30, -30 - Math.random() * 40);
    else m.makeScale(3.4 - (i % 5) * .35, 2 - (i % 5) * .18, 2.2).setPosition(
      cluster * 20 - 12 + ((i % 5) - 2) * 2.4, (cluster % 2 ? -13 : 9) + (i % 3) * .7 + rx * 4, -42 - rx * 14);
    puff.setMatrixAt(i, m);
  }
  heavens.add(puff);
  if (id === 'bg_rainbow' || real && air.weather === 'rainbow' && !dark) TRAILS.effect_rainbow.forEach((c, i) => {
    const arc = new THREE.Mesh(new THREE.TorusGeometry(46 - i * 2.1, 1.05, 5, 44, Math.PI), new THREE.MeshBasicMaterial({ color: c, fog: false }));
    arc.position.set(130, -16, -60);
    heavens.add(arc);
  });
  if (!night) heavens.add(sea(top, low));
  clouds = puff;
}

const coinGeo = new THREE.CylinderGeometry(.42, .42, .13, 24).rotateX(Math.PI / 2);
const coinMat = clay(0xffc21a, { metalness: .35, roughness: .25, emissive: 0x8a5500, emissiveIntensity: .35 });
function coin(x, y, z) { if (!cfg.coins) return; const c = add(coinGeo, coinMat, x, y, z); coins.push(c); spinners.push(c); }

let blockFace;
function questionBlock(x, z, i, done) {
  blockFace ??= (() => {
    const c = document.createElement('canvas');
    c.width = c.height = 128;
    const g = c.getContext('2d');
    g.fillStyle = '#ffb800'; g.fillRect(0, 0, 128, 128);
    g.strokeStyle = '#a65c00'; g.lineWidth = 12; g.strokeRect(6, 6, 116, 116);
    g.fillStyle = '#fff'; g.font = '600 96px Fredoka, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('?', 64, 70);
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  })();
  const m = add(new THREE.BoxGeometry(1.7, 1.7, 1.7), clay(0xffffff, { map: blockFace, emissive: 0xffb800, emissiveIntensity: .12 }), x, 5.1, z);
  const b = { m, id: `bridge-${i}`, zone: i, bump: 0, done };
  if (done) spend(b);
  blocks.push(b);
}
const spend = (b) => { b.done = true; b.m.material = clay(0xb08a5a); };

const gateText = (i, n = cfg.zones[i].required - cfg.stars) => `${n} more star${n === 1 ? '' : 's'}`;
function bridge(i) {
  const a = centre(i), b = centre(i + 1), dir = b.clone().sub(a).normalize(), len = a.distanceTo(b);
  const open = cfg.zones[i + 1].unlocked, right = new THREE.Vector3(-dir.z, 0, dir.x);
  const group = new THREE.Group();
  scene.add(group);
  bridges[i] = { a, b, dir, len, open, group };
  const from = RADIUS + .1, to = len - RADIUS - .1, n = Math.round((to - from) / .95);
  const planks = new THREE.InstancedMesh(new THREE.BoxGeometry(.82, .3, 3.5), clay(0xffffff), n);
  const yaw = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), -Math.atan2(dir.z, dir.x));
  const M = new THREE.Matrix4(), one = new THREE.Vector3(1, 1, 1), colour = new THREE.Color();
  for (let k = 0; k < n; k++) {
    const p = a.clone().addScaledVector(dir, from + (k + .5) * (to - from) / n);
    p.y = -.15;
    planks.setMatrixAt(k, M.compose(p, yaw, one));
    planks.setColorAt(k, colour.set(open ? [0xc98544, 0xb9763a, 0xd6954f][k % 3] : 0x9a8f8a));
  }
  planks.castShadow = planks.receiveShadow = true;
  group.add(planks);
  const post = new THREE.CylinderGeometry(.14, .16, 1.3, 12), wood = clay(0x7a4420);
  const posts = new THREE.InstancedMesh(post, wood, 6);
  const rails = new THREE.InstancedMesh(new THREE.CylinderGeometry(.06, .06, to - from, 8).rotateZ(Math.PI / 2), clay(0xf2dfb6), 2);
  const side = (s, t, y) => a.clone().addScaledVector(dir, t).addScaledVector(right, s * 1.8).setY(y);
  [-1, 1].forEach((s, k) => {
    [from, (from + to) / 2, to].forEach((t, j) => posts.setMatrixAt(k * 3 + j, M.makeTranslation(side(s, t, .45))));
    rails.setMatrixAt(k, M.compose(side(s, len / 2, .95), yaw, one));
  });
  posts.castShadow = rails.castShadow = true;
  group.add(posts, rails);
  const mid = a.clone().addScaledVector(dir, len / 2);
  if (open) {
    questionBlock(mid.x, mid.z, i, cfg.done.includes(`bridge-${i}`));
    for (const t of [-4, -2.6, 2.6, 4]) { const p = mid.clone().addScaledVector(dir, t); coin(p.x, 1.2, p.z); }
  } else {
    const g = a.clone().addScaledVector(dir, from + 1.6);
    const gate = add(new THREE.BoxGeometry(.35, 1.9, 3.7), clay(0x8b5cf6), g.x, .95, g.z, group);
    gate.quaternion.copy(yaw);
    const l = bridges[i].sign = label(gateText(i + 1), '#ffd23f', '#2b1c50', 6);
    l.position.set(g.x, 5, g.z);
    group.add(l);
  }
}

async function buildIsland(i) {
  const z = cfg.zones[i], c = centre(i);
  const g = (await model(z.id)).clone(true);
  if (!z.unlocked) g.traverse((m) => {
    if (!m.isMesh) return;
    m.material = m.material.clone();
    const h = m.material.color.getHSL({}, THREE.SRGBColorSpace);
    m.material.color.setHSL(h.h, h.s * .4, h.l * .85 + .06, THREE.SRGBColorSpace);
  });
  // Plain clay parts become one draw call; glass, gold and lights stay apart.
  g.updateMatrixWorld(true);
  const plain = [];
  g.traverse((m) => { if (m.isMesh && !m.material.transparent && !m.material.metalness && !m.material.emissive.getHex()) plain.push(m); });
  const land = new THREE.Mesh(melt(plain, [g]), LAND);
  plain.forEach((m) => m.removeFromParent());
  g.add(land);
  g.far = [land, land.geometry, Object.assign(new THREE.BufferGeometry().setIndex(rough(land.geometry, .2)), { attributes: land.geometry.attributes })];
  shade(g);
  g.rotation.y = -Math.PI / 4;
  g.scale.setScalar(S);
  g.position.set(c.x, -.11 * S, c.z - BACK * S); // the landmark stands towards the back
  scene.add(g);
  lands.push(g);
  if (z.id === 'story-springs') {
    const fall = waterfall(RADIUS - 2);
    fall.position.set(c.x, 0, c.z + RADIUS);
    scene.add(fall);
  }
  const l = label(z.name, '#fff', z.color, 9);
  l.position.set(c.x, 14.6, c.z - BACK * S);
  scene.add(l);
  z.parts = [g, l];
  z.sign = l;
  if (!z.unlocked) return;
  const pad = add(new THREE.CylinderGeometry(1.3, 1.45, .5, 40), clay(0xffd23f, { emissive: 0xffb300, emissiveIntensity: .5 }), c.x + padOf(z.id)[0], .12, c.z + padOf(z.id)[1]);
  pad.castShadow = false;
  z.pad = pad.position;
  for (let k = 0; k < 16; k++) {
    const a = k * Math.PI / 8 + .2, x = Math.cos(a) * 12, y = Math.sin(a) * 12;
    if (free(z.id, x, y)) coin(c.x + x, 1.2, c.z + y);
  }
  addFinds(i);
}

// ---- things to find --------------------------------------------------------

/** Puts every plant of island [i] in the ground, as grown as [stages] says. */
function grow(i, stages) {
  const z = cfg.zones[i], c = centre(i);
  for (const p of z.plants.splice(0)) { scene.remove(p); p.geometry.dispose(); }
  gardenOf(z.id).slice(0, stages.length).forEach(([x, y], k) => {
    const m = plantMesh(k + i, stages[k]);
    m.position.set(c.x + x, 0, c.z + y);
    m.rotation.y = k * 1.9;
    scene.add(m);
    z.plants.push(m);
  });
}

/** The last thing this child mended on an island, or the first to mend. */
const lastOf = (z) => Math.max(0, (z.crystal ?? 0) - 1);
const finds = []; // muddlets to help and chests to open
function addFinds(i) {
  const z = cfg.zones[i], c = centre(i), place = (m, [x, y]) => { m.position.set(c.x + x, 0, c.z + y); scene.add(m); return m; };
  z.gem = place(crystal(z.color, z.crystal ?? 0), crystalOf(z.id));
  springs.push(place(bouncer(0xff5c93), bounceOf(z.id)));
  if (siteOf(z.id)) z.site = new Site(z.id, [c.x + siteOf(z.id)[0], c.z + siteOf(z.id)[1]], scene, z.crystal ? 5 : 0, lastOf(z));
  if (keepOf(z.id)) z.keep = place(keepsake(z.pick), keepOf(z.id));
  z.ring = place(gameRing(), ringOf(z.id));
  z.toy = place(toy(z.id), toyOf(z.id));
  z.bushes = bushesOf(z.id).map((p) => place(bush(), p));
  z.note = place(scroll(), noteOf(z.id));
  if (cfg.rare?.includes(z.id)) z.rare = place(creature(z.id), beside(z));
  z.plants = [];
  grow(i, cfg.gardens?.[z.id] ?? []);
  muddletsOf(z.id).forEach((home, k) => {
    const id = `muddlet-${i}-${k}`, done = cfg.done.includes(id);
    finds.push({
      id, zone: i, done, home, wait: k, m: place(muddlet(k, done), home), walks: true,
      text: 'Help the muddlet', title: 'This muddlet is all mixed up', won: `The muddlet is happy again! +${money(5)}`,
      win() {
        scene.remove(this.m);
        this.m = place(muddlet(k, true), [this.m.position.x - c.x, this.m.position.z - c.z]);
        this.cheer = 2;
      },
    });
  });
  const id = `chest-${i}`, done = cfg.done.includes(id), m = place(chest(done), chestOf(z.id));
  finds.push({
    id, zone: i, done, m, text: 'Open the chest', title: 'The chest has a question lock', won: `Click! +${money(15)} to spend`,
    win() { this.opening = true; burst(m.position.x, 1.4, m.position.z, [0xffd23f, 0xfff3b0], 50, 10); },
  });
}
/** Muddlets potter about near home, and stop to look at the hero. */
function stepFinds(dt, t) {
  for (const f of finds) {
    if (f.opening && f.m.lid.rotation.x > -1.9) f.m.lid.rotation.x -= dt * 5;
    const p = f.m.position;
    if (!f.walks || Math.abs(p.x - pos.x) > 34) continue;
    const c = centre(f.zone), near = Math.hypot(pos.x - p.x, pos.z - p.z);
    f.cheer = Math.max(0, (f.cheer ?? 0) - dt);
    let want = null, hop = 0;
    if (near < 4.5 && !f.done || f.cheer) {
      want = Math.atan2(pos.x - p.x, pos.z - p.z);
      hop = f.cheer ? Math.abs(Math.sin(t * 9)) * .9 : 0;
      f.to = null;
    } else if (f.to) {
      const dx = f.to[0] - p.x, dz = f.to[1] - p.z, d = Math.hypot(dx, dz), go = dt * (f.done ? 2.4 : 1.4);
      const x = p.x + dx / d * go, z = p.z + dz / d * go;
      if (d < .2 || !free(cfg.zones[f.zone].id, x - c.x, z - c.z, .7) || Math.hypot(x - springs[f.zone].position.x, z - springs[f.zone].position.z) < 1.9 || Math.hypot(x - cfg.zones[f.zone].toy.position.x, z - cfg.zones[f.zone].toy.position.z) < 3) { f.to = null; f.wait = 1 + Math.random() * 2; } else { p.x = x; p.z = z; }
      want = Math.atan2(dx, dz);
      hop = Math.abs(Math.sin(t * 7 + f.zone)) * (f.done ? .5 : .28);
    } else if ((f.wait -= dt) < 0 && !cfg.reduceMotion) {
      const a = Math.random() * 6.3, r = 1 + Math.random() * 3;
      f.to = [c.x + f.home[0] + Math.cos(a) * r, c.z + f.home[1] + Math.sin(a) * r];
    }
    p.y = cfg.reduceMotion ? 0 : hop;
    if (want !== null) { const turn = want - f.m.rotation.y; f.m.rotation.y += Math.atan2(Math.sin(turn), Math.cos(turn)) * (1 - Math.exp(-dt * 8)); }
    f.m.scale.y = 1 + (cfg.reduceMotion ? 0 : Math.sin(t * 4 + f.home[0]) * .04);
  }
}
function lookAtCrystal(i) {
  const z = cfg.zones[i], n = z.crystal ?? 0, who = z.guardian?.name;
  open(`The ${z.name} crystal`, n >= 3 ? 'All three shards are shining. You did that!'
    : z.guardian?.quests ? `${n} of 3 shards are lit. Finish a quest for ${who} to light the next one.`
      : 'This crystal sleeps for now.', [['Keep exploring', close, 'go']]);
}

function lookAtKeep(i) {
  const z = cfg.zones[i], made = CHAPTERS[z.id].picks[z.pick];
  open(made ? made[0] : 'An empty stone', made ? `You chose this for ${z.name}. ${made[1]}` : `Something belongs here. ${z.crystal ? `Ask ${z.guardian.name} what it could be.` : `Finish a quest for ${z.guardian.name}, and you can choose what.`}`, [['Keep exploring', close, 'go']]);
}
/** The child's choice in the story, there to stay. */
function choose(i, pick) {
  const z = cfg.zones[i];
  z.pick = pick;
  send('story', { zone: z.id, pick });
  scene.remove(z.keep);
  z.keep.geometry.dispose();
  const m = z.keep = keepsake(pick), [x, , y] = centreOf(i);
  m.position.set(x + keepOf(z.id)[0], 0, y + keepOf(z.id)[1]);
  scene.add(m);
  close();
  if (!cfg.reduceMotion) { gaze.copy(m.position); gaze.y = 1.4; gazing = 2.6; }
  hero.cheer = 2;
  burst(m.position.x, 2, m.position.z, [z.color, 0xffffff, 0xffd23f], 60, 9);
  sfx('mend');
  banner(CHAPTERS[z.id].picks[pick][0], `Made for ${z.name}, by you`, z.color, 3000);
}
function lookAtSite(i) {
  const z = cfg.zones[i], s = z.site, on = quest?.zone === z.id;
  open(`The ${s.thing}`, s.count === 5 ? s.mended : on ? `${s.count} of 5 ${s.pieces} are back. Look for the tall lights to find the rest.`
    : `${s.broken}\n\nTalk to ${z.guardian.name} to help mend it.`, [['Keep exploring', close, 'go']]);
}
/** A letter came home: watch its piece go on, and the finale after the last. */
let mending = null;
function mend(site) {
  const n = site.count + 1, all = n === 5, still = cfg.reduceMotion;
  mending = site;
  if (!still) { gaze.set(site.x, 1.6, site.z); gazing = all ? 5 : 2.2; }
  setTimeout(() => {
    site.mend(still);
    burst(site.x, 2, site.z, [0xffd23f, 0xffffff, 0xff6b9d], 24, 7);
    sfx('mend');
    banner(`${n} of 5 ${site.pieces}`, all ? 'That is the last one!' : `The ${site.thing} ${/s$/.test(site.thing) ? 'are' : 'is'} coming together`, '#6b3fd4', 1700);
  }, 500);
  setTimeout(all ? () => lastJob(site) : () => { mending = null; next(); }, 2100);
}
/** With every piece back, the child sets it going with the island's own skill. */
function lastJob(site) {
  const finish = () => {
    if (panelOpen()) close();
    document.body.classList.remove('working');
    gaze.y = 1.6; gazing = 4;
    site.finale(cfg.reduceMotion);
    sfx('perfect');
    banner(site.mended, 'You did that!', '#2d7d32', 3000);
    setTimeout(() => { mending = null; next(); }, 3600);
  };
  const job = verb(site.id, site.turn, cfg.shop?.year ?? 3, {
    tick: (k) => { sfx('click'); site.pop(k, cfg.reduceMotion); },
    say: (text) => { if (text) sfx('wrong'); $('phint').textContent = text; },
    done: finish,
  });
  if (!job) return finish();
  open(site.job, job.text, [], false);
  document.body.classList.add('working');
  gaze.y = 1.8;
  gazing = 4;
  $('popts').className = 'does';
  $('popts').replaceChildren(...job.nodes);
  $('popts').querySelector('button')?.focus({ preventScroll: true });
}

async function addNpc(i, who, [x, z], { text, run, range, boss, stage, ...look }) {
  const a = await Actor.make(who.model, { accessory: who.wears, ...look });
  const c = centre(i);
  a.root.position.set(c.x + x, 0, c.z + z);
  a.root.rotation.y = x < 0 ? .5 : -.5;
  scene.add(a.root);
  if (stage != null) a.root.scale.setScalar(SIZES[stage]);
  const l = label(stage == null ? who.name : `${who.name} ${'★'.repeat(stage + 1)}`, look.shadow ? '#ffd23f' : '#2b1c50', look.shadow ? '#4a2a8a' : '#ffffff', 3.4);
  l.position.set(c.x + x, 3.9, c.z + z);
  scene.add(l);
  const n = { a, l, zone: i, home: i, spot: a.root.position.clone(), at: a.root.position, text, run, range, boss };
  npcs.push(n);
  return n;
}
function addPeople(i) {
  const z = cfg.zones[i], g = z.guardian;
  if (!z.unlocked) return;
  if (g) addNpc(i, g, guardianOf(z.id), { text: `Talk to ${g.name}`, run: () => talk(i), range: 2.6, outfit: z.color }).catch(() => {});
  addBoss(i)?.then((n) => { if (n && cfg.friend === z.id) { n.at.set(pos.x - 1.8, 0, pos.z + .8); pal = n; refill(); } });
  const who = FRIENDS[z.id] ?? [];
  friendsOf(z.id, who.length).forEach((at, k) => {
    const [name, animal, wears, outfit, talk] = who[k];
    addNpc(i, { name, model: animal, wears }, at, { text: `Say hello to ${name}`, run: () => chat(name), range: 1.7, outfit })
      .then((n) => Object.assign(n, { name, talk, said: 0, topic: 0 })).catch(() => {});
  });
}
function addBoss(i) {
  const z = cfg.zones[i], b = z.boss;
  return b && addNpc(i, b, bossOf(z.id), {
    text: b.beaten ? `Talk to ${b.name}` : `Challenge ${b.name}`,
    run: () => { if (z.boss.beaten) return befriend(i); if (early()) { open(b.name, `Finish a quest for ${z.guardian.name} first. Then come back and challenge me!`, [['See you soon', close, 'go']]); return; } sfx('whoosh'); send('boss', { zone: z.id }); }, range: 2.1, boss: true, shadow: !b.beaten, stage: b.beaten ? b.stage ?? 0 : null,
  }).catch(() => {});
}

/** Opens an island and its bridge while the child watches. */
async function unlock(i) {
  const z = cfg.zones[i], old = z.parts;
  z.unlocked = true;
  await buildIsland(i);
  scene.remove(...old);
  lands.splice(lands.indexOf(old[0]), 1);
  if (i) { scene.remove(bridges[i - 1].group); bridge(i - 1); }
  addPeople(i);
  const from = i ? bridges[i - 1] : null;
  const at = from ? from.a.clone().add(from.b).multiplyScalar(.5) : centre(i);
  if (!cfg.reduceMotion) { gaze.copy(at); gazing = 2.8; }
  burst(at.x, 2.5, at.z, [0xffd23f, 0xff6b9d, 0x4dabff], 60, 11);
  sfx('island');
  banner(`${z.name} is open!`, 'Walk over the bridge to visit.', z.color, 4500);
}

// ---- mini games -------------------------------------------------------------

let arcade = null; // the mini game being played
// ---- secrets ----------------------------------------------------------------

/** Next to the bush it hides in, a step nearer the middle. */
const beside = (z) => { const [x, y] = bushesOf(z.id)[hiding(z.id)], l = Math.hypot(x, y); return [x - x / l * 1.3, y - y / l * 1.3]; };
const noteWords = (z) => bushClue(z.id, cfg.shop.year ?? 3, { guardian: z.guardian?.name ?? 'the guardian', boss: z.boss.name });
function readNote(z) {
  z.read = true;
  sfx('page');
  const text = z.rare ? `This note led you to ${an(RARE[z.id].name)}.` : `"I am rare and shy, so I am hiding. ${noteWords(z)}"`;
  open('A hidden note', text, [['Keep exploring', close, 'go']]);
  $('say').hidden = !window.speechSynthesis;
  $('say').onclick = () => speak(text);
}
function rustle(z, k) {
  const b = z.bushes[k], { name, fact } = RARE[z.id];
  b.shake = 1; cry('rustle');
  burst(b.position.x, 1, b.position.z, [0x4fa85f, 0x357d48], 14, 4);
  if (z.rare) return open(`The ${name}`, fact, [['Bye for now', close, 'go']]);
  if (!z.read) return open('Rustle, rustle', 'Something moved, but nobody came out. There may be a note on this island that can help.', [['Keep looking', close, 'go']]);
  if (k !== hiding(z.id)) return open('Nobody here', `The note said: "${noteWords(z)}"`, [['Keep looking', close, 'go']]);
  const [x, y] = beside(z), c = centre(cfg.zones.indexOf(z));
  z.rare = creature(z.id);
  z.rare.position.set(c.x + x, 0, c.z + y);
  z.rare.rotation.y = Math.atan2(pos.x - z.rare.position.x, pos.z - z.rare.position.z);
  z.rare.leap = 1;
  scene.add(z.rare);
  (cfg.rare ??= []).push(z.id);
  send('rare', { zone: z.id });
  cry('creature');
  celebrate(z.rare.position);
  open(`You found ${an(name)}!`, `${fact}\n+${money(10)} to spend. The ${name} is in your book now.`, [['Wow!', close, 'go']]);
  $('say').hidden = !window.speechSynthesis;
  $('say').onclick = () => speak(fact);
}
function stepSecrets(dt, t) {
  for (const z of cfg.zones) for (const m of [...(z.bushes ?? []), z.rare]) {
    if (!m || Math.abs(m.position.x - pos.x) > 40) continue;
    m.shake = Math.max(0, (m.shake ?? 0) - dt * 1.4); m.leap = Math.max(0, (m.leap ?? 0) - dt * 1.6);
    const idle = m === z.rare && !cfg.reduceMotion;
    m.rotation.z = Math.sin(t * 34) * m.shake * .1;
    m.position.y = Math.sin(m.leap * Math.PI) * 1.4 + (idle ? Math.max(0, Math.sin(t * 2.3)) ** 6 * .22 : 0);
  }
}

// ---- changing scenes, winning and stopping -------------------------------------

/** The one way from scene to scene: a circle closes, [run] swaps what is behind it, and the circle opens. */
let wiping = false;
function wipe(run) {
  if (wiping) return;
  wiping = true;
  $('wipe').classList.add('on');
  setTimeout(() => {
    try { run(); } finally { setTimeout(() => { $('wipe').classList.remove('on'); wiping = false; }, 90); }
  }, cfg.reduceMotion ? 160 : 380);
}
/** The one way to win: three bursts, a cheer and a fanfare. */
function celebrate(p, sound = 'levelup') {
  hero.cheer = Math.max(hero.cheer, 2.5);
  sfx(sound);
  const { x, z } = p;
  [0, 260, 520].forEach((ms, k) => setTimeout(() => burst(x + [0, -1.4, 1.4][k], 2.6, z, [0xffd23f, 0xff6b9d, 0x4dabff, 0xffffff], cfg.reduceMotion ? 12 : 40, 9), ms));
}
const cry = (name, how) => { if (cfg.sound) try { parent.BBSounds[name]?.(how); } catch (_) { /* no audio */ } };

// Time spent playing today, kept through reloads. Nothing is ever cut off.
const today = () => new Date().toDateString();
const clocked = { day: today(), s: 0, saved: 0, at: 0 };
// Kept with the child's other saves, which Flutter stores as JSON strings.
const PLAYED = 'flutter.world3d_played';
try { localStorage.removeItem('bb-played'); localStorage.removeItem('bb-hero'); const [day, s] = JSON.parse(JSON.parse(localStorage.getItem(PLAYED)) ?? '[]'); if (day === clocked.day) clocked.s = +s || 0; } catch (_) { /* private browsing */ }
function tally(dt) {
  if (!cfg.rest) return;
  if (clocked.day !== today()) Object.assign(clocked, { day: today(), s: 0, saved: 0, at: 0 });
  clocked.s += dt;
  if (clocked.s - clocked.saved > 10) { clocked.saved = clocked.s; try { localStorage.setItem(PLAYED, JSON.stringify(JSON.stringify([clocked.day, Math.round(clocked.s)]))); } catch (_) { /* private browsing */ } }
  clocked.at ||= Math.max(cfg.rest * 60, clocked.s + (clocked.s > cfg.rest * 60 ? 600 : 0));
  if (clocked.s < clocked.at || paused || battle || mending || arcade || place || atHome || path.length || Math.hypot(vel.x, vel.z) > .5 || !ground) return;
  clocked.at = clocked.s + 600;
  hero.act = { name: 'yawn', at: 0 };
  paused = true;
  setTimeout(() => open('A good place to stop', `${cfg.name ? `${cfg.name} is` : 'Your hero is'} getting sleepy. You have played for ${Math.round(clocked.s / 60)} minutes today, and everything is saved.`,
    [['Sit by the campfire', () => wipe(camp), 'go'], ['10 more minutes', close]], false), 1500);
}
let fire = null;
function camp() {
  const g = new THREE.Group(), was = { air, sky: dress.sky };
  const log = (a) => { const m = add(new THREE.CylinderGeometry(.14, .16, 1.3, 9).rotateZ(Math.PI / 2), clay(0x7a4e2c), 0, .16, 0, g); m.rotation.y = a; };
  [0, 1.05, 2.1].forEach(log);
  const flames = [[.5, 1.3, 0xff7a2f], [.36, 1, 0xffa63d], [.2, .7, 0xfff0a0]].map(([r, h, c]) => { const m = new THREE.Mesh(new THREE.ConeGeometry(r, h, 9).translate(0, h / 2, 0), new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: .7, depthWrite: false })); m.position.y = .2; g.add(m); return m; });
  const light = new THREE.PointLight(0xffa04d, 26, 14); light.position.y = 1.6; g.add(light);
  const c = centre(Math.max(0, here)); // the open ground in front of the landmark
  pos.set(c.x - 1, 0, c.z + 4.6); vel.set(0, 0, 0); facing = .5;
  if (pal) { pal.at.set(pos.x - 1.7, 0, pos.z + .4); crumbs.length = 0; }
  g.position.set(pos.x + 1.9, 0, pos.z + .9);
  scene.add(g);
  air = nightAir; sky('');
  g.scale.setScalar(1.5);
  yaw = 0; pitch = .3;
  const near = zoom; zoom = .7;
  document.body.classList.add('camping');
  fire = { g, flames, light };
  open('Goodnight', 'Everything you did today is saved. See you next time!', [['Keep playing', () => wipe(() => {
    scene.remove(g); g.traverse((o) => { o.geometry?.dispose(); o.material?.dispose(); }); light.dispose();
    fire = null; hero.act = null; pitch = PITCHED; zoom = near; document.body.classList.remove('camping'); air = was.air; sky(was.sky); close();
  })]], false);
  document.activeElement?.blur();
}
function stepFire(t) {
  if (!fire) return;
  if (!hero.act || hero.act.at > 3) hero.act = { name: 'nap', at: .6 };
  if (cfg.reduceMotion) return;
  fire.flames.forEach((m, k) => m.scale.set(1 + Math.sin(t * 9 + k) * .08, 1 + Math.sin(t * 13 + k * 2) * .16, 1));
  fire.light.intensity = 24 + Math.sin(t * 11) * 3 + Math.sin(t * 17) * 2;
}

/** A ring of light on the ground, flat so nobody bumps into it. */
function gameRing() {
  const g = new THREE.Group(), glow = clay(0x35c2a5, { emissive: 0x1fae90, emissiveIntensity: .6 });
  const flat = add(new THREE.TorusGeometry(1.15, .13, 10, 40).rotateX(Math.PI / 2), glow, 0, .1, 0, g);
  const cube = add(new THREE.OctahedronGeometry(.5), clay(0xffd23f, { emissive: 0xffa800, emissiveIntensity: .5 }), 0, 1.5, 0, g);
  flat.castShadow = false;
  spinners.push(cube);
  return g;
}
/** The arena has every game from the islands that are open; the others have their own. */
const gamesAt = (zone) => Object.keys(GAMES).filter((id) => GAMES[id].zone === zone || zone === 'adventure-arena' && cfg.zones.find((z) => z.id === GAMES[id].zone)?.unlocked);
function offer(zone) {
  const ids = gamesAt(zone);
  if (ids.length === 1) return brief(ids[0]);
  open('Mini games', 'Which one would you like to play?', [...ids.map((id) => [`${GAMES[id].name} ${CUPS.slice(0, medalsFor(id, cfg.games?.[id])).join('')}`.trim(), () => brief(id)]), ['Not now', close, 'skip']]);
}
const CUPS = ['\u{1F949}', '\u{1F948}', '\u{1F947}'];
/** The three medals of a game, what each needs, and which are won. */
function medals(id, best = 0) {
  const row = document.createElement('span'), names = ['bronze', 'silver', 'gold'], won = medalsFor(id, best);
  row.className = 'medals';
  row.setAttribute('role', 'img');
  row.setAttribute('aria-label', MEDALS[id].map((n, k) => `${names[k]} for ${n} right${k < won ? ', won' : ''}`).join('; '));
  row.append(...MEDALS[id].map((n, k) => Object.assign(document.createElement('i'), { className: k < won ? 'on' : '', textContent: `${CUPS[k]} ${k < won ? '\u2713' : n}` })));
  $('pread').replaceChildren(row);
}
/** The mini games and the places, which wait until a child wants one. */
/** Asks twice, under another name, because a browser remembers a download that failed. */
const AGAIN = './more.js?again', fetchMore = () => import('./more.js').catch(() => import(AGAIN));
function brief(id) {
  fetchMore().catch(() => { /* asked for again on Play */ });
  const { name, how } = GAMES[id], best = cfg.games?.[id], paid = cfg.done.includes(`game-${id}`);
  open(name, `${how}\nIt takes two minutes.${best ? ` Your best is ${best}.` : ''}\n${paid ? 'You have earned today\u2019s coins here, so this one is just for fun.' : `Your first go today pays ${money(1)} for each right answer, up to ${money(10)}.`}`,
    [['Play', (b) => { b.disabled = true; send('game', { id }); }, 'go'], ['Not now', close]]);
  medals(id, best);
  $('say').hidden = !window.speechSynthesis;
  $('say').onclick = () => speak(how);
}
/** A soft note: one of five by number, or any pitch in hertz. */
const tone = (k) => cry('tone', [262, 330, 392, 523, 659][k] ?? k);
async function openGame(d) {
  try {
    const { Game } = await fetchMore();
    wipe(() => begins(d, Game));
  } catch (_) {
    open('The game could not be fetched', 'Check the internet, then load the page again.', [['Done', close, 'go']]);
  }
}
function begins(d, Game, over) {
  if (arcade) return;
  hush(); halt(); keys.clear();
  $('panel').classList.remove('on');
  paused = true;
  $('ascore').textContent = 0;
  hero.ghost.visible = false; hero.think = false;
  arcade = new Game(d, { hero, bits, burst, still: cfg.reduceMotion, sfx, tone, speak: (w) => cfg.sound && speak(w), over: over ?? ((r) => { played = r; if (r.right) sfx('unlock'); wipe(() => { arcade.close(); arcade = null; hero.act = null; send('played', r); }); }) });
}
/** The sky path: this quest's questions as a run with a start and a finish. */
const running = () => arcade?.d.id === 'sky';
async function skyPath() {
  let Game;
  try { ({ Game } = await fetchMore()); } catch (_) { open('The sky path could not be fetched', 'You can still find the letters here on the island.', [['Keep looking', close, 'go']]); return; }
  close();
  if (!quest?.run || paused || battle) return;
  const io = { wish, jump: () => wantJump > 0, jumped: () => { wantJump = 0; }, hops: () => power('jump'), step: () => cry('step', 'grass'), panel: panelOpen, read: () => cfg.read, found: () => quest?.found.length ?? 9, ask: () => { if (quest) ask(quest.letters[0]); } };
  yaw = 0;
  wipe(() => {
    document.body.classList.add('running');
    begins({ id: 'sky', zone: quest.zone, ...quest.run, colour: quest.colour, gates: quest.word.length - quest.found.length, done: quest.found.length, io }, Game, ({ extra }) => {
      wipe(() => {
        arcade.close(); arcade = null; asking = null; hero.act = null; paused = false;
        document.body.classList.remove('running');
        if (extra.done) news = { title: 'You reached the end!', says: `${extra.got} of ${extra.of} sparkles`, party: true };
        next();
      });
    });
  });
}
let played = null;
function results(d) {
  const { id, right, tried, extra } = played, had = medalsFor(id, cfg.games?.[id]), won = medalsFor(id, d.best), next = MEDALS[id][won];
  if (d.coins) { purse(d.purse); cfg.done.push(`game-${id}`); }
  (cfg.games ??= {})[id] = d.best;
  if (d.level || d.unlocks?.length) news ??= d;
  if (right) celebrate(pos); else sfx('popup');
  open(right ? 'Well played!' : 'Good try!', [`You got ${right} right${tried > right ? ` out of ${tried}` : ''}.`, extra, won > had ? `You won ${['bronze', 'silver', 'gold'][won - 1]}!` : d.record && right > 1 && 'That is your best so far!', next && won < 3 && `${next - d.best} more than your best wins ${['bronze', 'silver', 'gold'][won]}.`, d.coins && `+${money(d.coins)} to spend`].filter(Boolean).join('\n'),
    [['Play again', (b) => { b.disabled = true; send('game', { id }); }], ['Done', close, 'go']], false);
  medals(id, d.best);
}

// ---- the visitor -----------------------------------------------------------

let guest = null; // whoever has travelled here today
async function land(i) {
  const v = cfg.visitor, z = cfg.zones[i], at = visitorOf(z.id);
  if (!v || guest) return;
  const n = await addNpc(i, v, at, { text: `Talk to ${v.name}`, run: () => greet(v), range: 1.9, outfit: '#ff8a3d' });
  guest = { n, v, b: { id: 'visitor', zone: i, done: v.done, bump: 0, m: { position: n.at }, title: `${v.name}'s puzzle`, won: `Solved! +${money(15)} and a postcard`, win() { v.done = true; n.a.cheer = 2.5; } } };
  if (v.done || cfg.reduceMotion) return;
  n.at.y = 16;
}
function greet(v) {
  const from = `I am ${v.name}, and I come from ${v.place}.`;
  if (v.done) open(v.name, `${v.fact} Thanks for solving my puzzle! My postcard is in the book on your island.`, [['See you!', close, 'go']]);
  else open(v.name, `G'day! ${from} ${v.fact} I have a puzzle I cannot work out. Can you help?`, [['Show me', () => { $('panel').classList.remove('on'); ask(guest.b); }, 'go'], ['Not now', close]]);
  $('say').hidden = !window.speechSynthesis;
  $('say').onclick = () => speak($('ptext').textContent, guest.n.a);
}

// ---- friends ---------------------------------------------------------------

// ---- home ------------------------------------------------------------------

const homeAt = new THREE.Vector3(...HOME), kept = []; // kept: what stands on each spot
let atHome = false, back = null; // back: where the hero left the islands
function buildHome() {
  cfg.home ??= {};
  const land = homeLand();
  land.position.copy(homeAt);
  scene.add(land);
  lands.push(land);
  SPOTS.forEach((_, k) => stand(k));
}
function stand(k) {
  if (kept[k]) { scene.remove(kept[k]); kept[k].geometry.dispose(); }
  const m = kept[k] = onSpot(cfg.home[k], k);
  m.position.add(homeAt);
  scene.add(m);
  setHome(cfg.home);
}
/** To the child's island, or back to where they were. */
function travel() {
  if (paused || battle || mending || ride) return;
  again = null;
  halt(); keys.clear();
  burst(pos.x, 1.6, pos.z, [0xffffff, 0xffd23f, 0x4dabff], 40, 8);
  if (atHome) pos.copy(back); else { back = pos.clone().setY(0); pos.set(homeAt.x, 0, homeAt.z + 1); }
  atHome = !atHome;
  showTrip();
  vel.set(0, 0, 0); facing = 0; yaw = 0;
  crumbs.length = 0;
  if (pal) pal.at.set(pos.x - 1.6, 0, pos.z + .6);
  burst(pos.x, 1.6, pos.z, [0xffffff, 0xffd23f, 0x4dabff], 40, 8);
  sfx('travel');
  corner();
  if (atHome) banner('My island', 'Walk to a spot to put something there.', '#2f7fd6', 3000);
}
/** The corner button: the way back from a place or from home, or else the player's own menu. */
function corner() {
  const b = $('home'), away = !!place || atHome;
  b.classList.toggle('me', !away);
  if (away) b.textContent = place ? '🏝️' : '🗺️';
  else b.replaceChildren(document.createElement('i'), el('small', 'Menu'));
  if (!away) b.firstChild.style.backgroundImage = `url(../assets/assets/images/heroes/${cfg.hero}.webp)`;
  b.setAttribute('aria-label', away ? 'Back to the islands' : `${cfg.name}'s menu`);
}
$('home').onclick = () => {
  $('home').blur();
  if (place) { leave(); return; }
  if (paused || titled || battle || mending || ride) return;
  if (atHome) { wipe(travel); return; }
  sfx('popup');
  open(cfg.name, quest ? 'If you change player or hero now, this quest starts again. Everything else is saved.' : 'Everything you have done is saved.', [
    ['Keep playing', close, 'go'],
    ['Change player', () => { close(); send('players'); }],
    ['Change my hero', () => { close(); send('remake'); }],
    ...(early() ? [] : [['Go to my island', () => { close(); if (!paused) wipe(travel); }]]),
    ['How to play', () => { close(); learn(0); }],
    ['Grown-ups', () => { close(); send('grownups'); }],
  ]);
};

const owned = (id) => cfg.shop.items.find((i) => i.id === id);
/** Everything on the island to walk up to: [place, words, run]. */
const homeSpots = () => [
  [tmpHome.set(homeAt.x + DESK[0], 0, homeAt.z + DESK[1]), 'Sit at the writing desk', write],
  [tmpDoor.set(homeAt.x + HOUSE[0], 0, homeAt.z + HOUSE[1] + 3), 'Open my book', () => send('me')],
  ...SPOTS.map((_, k) => [kept[k].position, cfg.home[k] ? again === k ? USES[cfg.home[k]].text : `Look at the ${owned(cfg.home[k])?.name.toLowerCase()}` : 'Put something here', () => (cfg.home[k] ? again === k ? useThing(k) : lookAtThing(k) : fill(k))]),
];
const tmpHome = new THREE.Vector3(), tmpDoor = new THREE.Vector3();
function put(k, id) {
  if (id) cfg.home[k] = id; else delete cfg.home[k];
  send('place', { spot: k, id });
  stand(k);
  close();
  confine(pos, pos);
  const p = kept[k].position;
  burst(p.x, 1.6, p.z, [0xffd23f, 0xffffff, 0x6fe3a0], id ? 50 : 16, 8);
  sfx(id ? 'unlock' : 'click');
  if (id) hero.cheer = 1.6;
}
function fill(k) {
  const used = Object.values(cfg.home), spare = cfg.shop.items.filter((i) => i.kind === 'home' && i.mine && !used.includes(i.id));
  open('Put something here', spare.length ? 'What would you like on this spot?' : 'You have nothing spare to put here. The shop has things for your island, and some you can earn.', [
    ...spare.map((i) => [`${i.emoji} ${i.name}`, () => put(k, i.id)]),
    ['Visit the shop', () => { close(); browse('home'); send('shop'); }, spare.length ? '' : 'go'],
    ['Not now', close],
  ]);
  $('popts').classList.add('pairs');
}
/** The hero in front of the cottage with every boss they won over, and the book beside them. */
let guests = [];
async function book(d) {
  const { openBook, PLACES } = await fetchMore();
  if (!atHome || panelOpen() || battle) return;
  halt(); keys.clear();
  paused = closable = true;
  $('tray').hidden = true;
  pos.set(homeAt.x, 0, homeAt.z - 1);
  foe = talking = { mid: pos.clone(), yaw: 0, at: pos, shop: true, book: true };
  turned = 0;
  openBook({ ...d, rare: [...(cfg.rare ?? []).map((id) => ({ ...RARE[id], icon: '🐾' })), ...Object.entries(PLACES).flatMap(([id, { ANIMALS }]) => (cfg[id]?.seen ?? []).map((a) => ANIMALS[a]).filter(Boolean))].map((a) => ({ name: a.name.replace(/^./, (c) => c.toUpperCase()), icon: a.icon, says: a.fact })), name: cfg.name, zones: cfg.zones, items: cfg.shop.items }, close);
  hero.wave = 1.6;
  const here = talking, friends = cfg.zones.filter((z, i) => z.boss?.beaten && !(pal?.boss && pal.home === i)).map((z) => z.boss);
  const came = await Promise.all(friends.map((b) => Actor.make(b.model, { accessory: b.wears })));
  if (talking !== here) return;
  came.forEach((a, k) => {
    const side = k % 2 ? 1 : -1, out = Math.floor(k / 2);
    a.root.scale.setScalar(SIZES[friends[k].stage ?? 0]);
    a.root.position.set(pos.x + side * (1.5 + out * 1.35), 0, pos.z - .9 - out * .35);
    a.root.rotation.y = -side * .2;
    a.wave = 1.2 + k * .2;
    scene.add(a.root);
  });
  guests = came;
}

let USES = {}; // what each thing at home does, fetched when the first one is looked at
async function lookAtThing(k) {
  ({ USES } = await fetchMore());
  if (!atHome || panelOpen()) return;
  const i = owned(cfg.home[k]), use = USES[i.id];
  open(i.name, i.says, [...(use ? [[use.text, () => { close(); useThing(k); }, 'go']] : []), ['Swap it', () => fill(k)], ['Put it away', () => put(k, null)], ['Leave it here', close, use ? '' : 'go']]);
}
/** Uses the thing on spot [k]. While the hero stays beside it, the button does it again. */
let again = null, ride = null;
const turned2 = {};
function useThing(k) {
  const id = cfg.home[k], u = USES[id], m = kept[k], { x, z } = m.position;
  const soon = (s, run) => setTimeout(() => { if (atHome) run(); }, s * 1000);
  const on = {
    ...playground, sfx, tone, cry, later: soon,
    puff: (hex, y, n = 8) => burst(x, y, z, [hex, 0xffffff], n, 5),
    move: (name) => { hero.act = { name, at: 0, air: true }; },
    say: (title, small) => banner(title, small, '#2f7fd6', 2600),
    spin: (s) => { if (!cfg.reduceMotion) m.spin = s; },
  };
  again = k;
  halt(); keys.clear();
  if (u.spin) on.spin(u.spin);
  if (u.read) {
    const [title, fact] = u.read[(turned2[id] = (turned2[id] ?? Math.floor(Math.random() * u.read.length)) + 1) % u.read.length];
    open(title, fact, [['Another one', () => { close(); useThing(k); }], ['Done', close, 'go']]);
    $('say').hidden = !window.speechSynthesis;
    $('say').onclick = () => speak(fact, hero);
  } else if (u.go) u.go(on);
  else if (cfg.reduceMotion) { hero.cheer = 1.6; for (const [, run] of u.at) run(on); }
  else {
    ride = { u, m, on, t: 0 };
    facing = 0;
    if (u.act) hero.act = { name: u.act, at: 0, air: true };
  }
}
function stepRide(dt) {
  const { u, m, on } = ride, was = ride.t;
  ride.t = Math.min(1, was + dt / u.long);
  for (const [at, run] of u.at) if (at > was && at <= ride.t) run(on);
  const [x, y, z] = u.path(ride.t);
  pos.set(m.position.x + x, y, m.position.z + z);
  vel.set(0, 0, 0); ground = true; action = null;
  if (m.seat) m.seat.rotation.x = -u.swing(ride.t);
  if (ride.t < 1) return;
  pos.y = 0; hero.act = null; ride = null;
  confine(pos, pos);
}
/** Ideas for writing on real paper. Nobody marks it. */
let idea = 0;
function write() {
  if (!cfg.ideas) { open('One moment', 'The writing ideas are still on their way.', [['OK', close, 'go']]); return; }
  const w = cfg.ideas[idea % cfg.ideas.length], says = `${w.text}\n\n${w.check.map((c) => `• ${c}`).join('\n')}\n\nWrite it on paper, then read it to someone.`;
  open(w.kind === 'narrative' ? 'Write a story' : 'Change their mind', says, [['Another idea', () => { idea++; write(); }], ['Finished for now', close, 'go']]);
  $('say').hidden = !window.speechSynthesis;
  $('say').onclick = () => speak(says.replaceAll('• ', ''), hero);
}

let pal = null; // the friend walking with the hero
const crumbs = []; // where the hero has been, so a pal never cuts through scenery
const dayNumber = Math.floor((Date.now() - new Date().getTimezoneOffset() * 6e4) / 864e5);
const tie = (name) => heartsOf(cfg.pals.points[name]);
const helped = (name) => cfg.pals.today.includes(`favour:${name}`);
/** Flutter keeps the count, once a day for each. */
function moment(name, kind) {
  if (cfg.pals.today.includes(`${kind}:${name}`)) return;
  cfg.pals.today.push(`${kind}:${name}`);
  send('pal', { name, kind });
}
function closer(d) {
  const before = tie(d.name);
  cfg.pals.points[d.name] = d.points;
  const now = tie(d.name);
  if ('purse' in d) purse(d.purse);
  if (now > before) {
    if (pal?.name === d.name) helps++;
    news = { title: `${d.name} is your ${TIES[now].toLowerCase()}!`, says: `${GIFTS[now]} +${money(d.paid)}`, party: true };
    if (d.level) banner(`Level ${d.level}!`, d.unlocks.length ? `New: ${d.unlocks.join(', ')}` : 'You are getting stronger', '#6b3fd4', 3200);
  } else if (d.level) news = d;
  else if (d.paid) news = { title: `${d.name} is so happy!`, says: `+${money(d.paid)} to spend` };
  next();
}
/** A friend says [line], with the hearts you share above it. */
function says(n, line, options) {
  open(n.name, line, options);
  const now = tie(n.name), row = document.createElement('span');
  row.className = 'hearts';
  row.setAttribute('role', 'img');
  row.setAttribute('aria-label', `${TIES[now]}, ${now} of 3 hearts`);
  row.append(...[0, 1, 2].map((k) => Object.assign(document.createElement('i'), { className: k < now ? 'on' : '', textContent: k < now ? '\u2665' : '\u2661' })), TIES[now]);
  $('pread').replaceChildren(row);
  converse(n.a, line);
}
function chat(name) {
  const n = npcs.find((v) => v.name === name), z = cfg.zones[n.home];
  n.a.root.rotation.y = Math.atan2(pos.x - n.at.x, pos.z - n.at.z);
  n.a.cheer = 1;
  frameTalk(n.at);
  sfx('popup');
  if (deliver(name)) return;
  const mine = errand?.name === name, free = !mine && !errand && !helped(name) && !quest?.letters.length;
  const hat = cfg.shop.items.find((i) => i.on && i.kind === 'avatarAccessories' && i.model)?.name;
  const line = mine
    ? `Thank you for helping! ${errand.kind === 'carry' ? `${errand.to} is waiting for ${errand.thing}.` : `I was playing beside ${BESIDE[errand.beside]} when I lost it.`}`
    : greeting(n.talk, { met: name in cfg.pals.points, said: n.said++, helped: helped(name), me: cfg.name, hat, stars: cfg.stars, rare: cfg.rare?.includes(z.id) && `the ${RARE[z.id].name}`, along: pal && pal !== n ? pal.name ?? cfg.zones[pal.home].boss.name : '' });
  says(n, line, [
    ...(mine ? [['I am on my way', close, 'go'], ['I cannot do it today', () => { drop(); close(); }]] : free ? [['Can I help you?', () => favour(n), 'go']] : []),
    ['Let\u2019s chat', () => natter(n), mine || free ? '' : 'go'],
    ['High five!', () => {
      close();
      n.a.cheer = hero.cheer = 1.6;
      wantJump = .12;
      burst((n.at.x + pos.x) / 2, 2.6, (n.at.z + pos.z) / 2, [0xffd23f, 0xff6b9d, 0x4dabff], 30, 7);
      sfx('correct');
    }],
    n === pal
      ? ['Wait here', () => { bring(null); close(); }]
      : ['Come with me!', () => { bring(n); refill(); close(); }],
    ['See you later', close],
  ]);
  moment(name, 'hi');
}
/** One thing to talk about. What the child picks changes what comes back. */
function natter(n) {
  const all = topics(n.talk, tie(n.name)), [line, replies] = all[n.topic++ % all.length];
  const more = [['Tell me more', () => natter(n), 'go'], ['See you later', close]];
  n.a.cheer = .8;
  says(n, line, replies ? replies.map(([reply, answer]) => [reply, () => { n.a.cheer = 1.4; sfx('popup'); says(n, answer, more); }]) : more);
}

// ---- favours ---------------------------------------------------------------

let errand = null; // what the hero is carrying or looking for, and for whom
/** A picture on a round card that always faces the camera. */
function badge(icon, size = 1.1) {
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const g = c.getContext('2d');
  g.fillStyle = icon === '!' ? '#ffd23f' : '#ffffff'; g.strokeStyle = '#2b1c50'; g.lineWidth = 8;
  g.beginPath(); g.arc(64, 64, 58, 0, 7); g.fill(); g.stroke();
  g.font = icon === '!' ? '700 88px Fredoka, sans-serif' : '64px sans-serif';
  g.fillStyle = '#2b1c50'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(icon, 64, 70);
  const map = new THREE.CanvasTexture(c);
  map.colorSpace = THREE.SRGBColorSpace;
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map }));
  s.scale.setScalar(size);
  scene.add(s);
  return s;
}
function favour(n) {
  const z = cfg.zones[n.home], near = [z.guardian?.name, ...npcs.filter((v) => v.name && v !== n && v.home === n.home && v !== pal).map((v) => v.name)].filter(Boolean);
  const f = favourOf(n.name, dayNumber, near), later = ['Not now', close];
  if (f.kind === 'ask') {
    return says(n, 'I have a question here, and I am stuck. Will you work it out with me?', [['Show me', () => {
      $('panel').classList.remove('on');
      ask({ id: `pal-${n.name}`, zone: n.home, done: false, bump: 0, m: { position: n.at }, title: `Help ${n.name}`, won: `${n.name} gets it now!`, win() { n.a.cheer = 2.5; moment(n.name, 'favour'); } });
    }, 'go'], later]);
  }
  const [icon, thing] = n.talk[f.kind === 'carry' ? 'send' : 'lost'], go = (e) => () => { errand = { ...f, icon, thing, zone: n.home, card: badge(icon, f.kind === 'carry' ? 1 : 1.3), ...e }; asked = false; sfx('correct'); hero.cheer = 1.2; close(); };
  if (f.kind === 'carry') return says(n, `Could you take ${thing} to ${f.to} for me?`, [['I will take it', go({ got: true }), 'go'], later]);
  const [x, z2, beside] = buriedOf(z.id, dayNumber + 1 + (cfg.trip?.count ?? 0)), c = centre(n.home);
  return says(n, `I have lost ${thing}! I was playing beside ${BESIDE[beside]}. Can you help me look?`, [['I will find it', go({ got: false, beside, at: { x: c.x + x, z: c.z + z2 } }), 'go'], later]);
}
const yours = (e) => e.thing.replace(/^my /, `${e.name}\u2019s `).replace(/^this /, 'the ');
const drop = () => { if (errand) scene.remove(errand.card); errand = null; };
/** Hands over what [name] is waiting for. False when that is nothing. */
function deliver(name) {
  if (!errand?.got || errand.to !== name) return false;
  const e = errand, n = npcs.find((v) => v.name === name) ?? npcs.find((v) => v.text === `Talk to ${name}`);
  drop();
  hero.cheer = 1.6; n.a.cheer = 2.5;
  burst(n.at.x, 2.4, n.at.z, [0xffd23f, 0xff6b9d, 0xffffff], 40, 8);
  sfx('correct');
  const line = e.kind === 'carry' ? `Is ${e.thing.replace(/^this /, 'that ')} from ${e.name}? How kind! Thank you for bringing it all this way, ${cfg.name}.` : `You found ${e.thing}! Thank you, ${cfg.name}. I looked everywhere.`;
  const bye = [['Happy to help!', close, 'go']];
  if (n.talk) says(n, line, bye); else { open(name, line, bye); converse(n.a, line); }
  moment(e.name, 'favour');
  return true;
}
function errandGoal() {
  if (!errand || quest?.letters.length) return null;
  const e = errand, why = `A favour for ${e.name}`;
  if (!e.got) return { kind: 'errand', zone: e.zone, search: here === e.zone && !asked, text: `Find ${yours(e)}`, why, at: e.at };
  const n = npcs.find((v) => v.name === e.to) ?? npcs.find((v) => v.text === `Talk to ${e.to}`);
  return { kind: 'errand', zone: e.zone, text: e.kind === 'find' ? `Take ${e.thing.replace(/^my /, 'the ')} back to ${e.to}` : `Take ${yours(e)} to ${e.to}`, why, at: { x: n.spot.x, z: n.spot.z, step: 1.3, run: () => { facing = Math.PI; n.run(); } } };
}
/** Cards over heads, and picking up what was lost. */
function stepErrand(t) {
  const bob = cfg.reduceMotion ? 0 : Math.sin(t * 3) * .1, quiet = battle || talking || titled || atHome || place || arcade;
  for (const n of npcs) {
    if (!n.talk) continue;
    const on = !quiet && !errand && !early() && !helped(n.name) && !quest?.letters.length && n !== pal && Math.hypot(n.at.x - pos.x, n.at.z - pos.z) < 24;
    if (on) (n.card ??= badge('!', .9)).position.set(n.at.x, n.at.y + (n.l.visible ? 5 : 3.7) + bob, n.at.z);
    if (n.card) n.card.visible = on;
  }
  if (!errand) return;
  const { card, got, at } = errand;
  card.visible = !quiet;
  if (got) { card.position.set(pos.x, pos.y + 3.5 + bob, pos.z); return; }
  card.position.set(at.x, 1 + bob, at.z);
  if (paused || quiet || Math.hypot(at.x - pos.x, at.z - pos.z) > 1.4) return;
  errand.got = true;
  halt(); hero.cheer = 1.4; card.scale.setScalar(1);
  burst(at.x, 1, at.z, [0xffd23f, 0xffffff], 30, 6);
  sfx('unlock');
  banner(`You found ${yours(errand)}!`, `Take it back to ${errand.name}`, '#6b3fd4', 2600);
}
function bring(n) {
  if (pal?.boss && pal !== n) {
    burst(pal.at.x, 1.5, pal.at.z, [0xffffff, 0xd8c8ff], 24, 5);
    pal.at.copy(pal.spot);
    pal.zone = pal.home;
    pal.speed = 0;
    pal.l.position.set(pal.at.x, 3.9, pal.at.z);
  }
  pal = n;
  crumbs.length = 0;
  if (n) n.a.cheer = 1.5;
  cfg.friend = n?.boss ? cfg.zones[n.home].id : null;
  send('friend', { zone: cfg.friend });
}
const SIZES = [.85, 1, 1.15]; // a friend grows with every few right answers
let helps = 0; // times the friend can still help in this quest
const refill = () => { helps = pal?.boss ? 1 + (cfg.zones[pal.home].boss.stage ?? 0) : pal ? Math.max(0, tie(pal.name) - 1) : 0; };
function befriend(i) {
  const b = cfg.zones[i].boss, n = npcs.find((v) => v.boss && v.home === i), along = n === pal, left = b.left ?? 0;
  const line = along
    ? `${helps ? `Stuck on a question? Ask me! I can help ${helps === 1 ? 'once' : `${helps} times`} more.` : 'I am all out of clues. I will have more in our next quest!'}${left ? ` ${left} more right ${left === 1 ? 'answer' : 'answers'} and I will grow!` : ''}`
    : 'Take me with you! I can give you clues when a question is tricky.';
  n.a.root.rotation.y = Math.atan2(pos.x - n.at.x, pos.z - n.at.z);
  frameTalk(n.at);
  sfx('popup');
  open(b.name, line, [
    along ? ['Go back home', () => { bring(null); close(); }] : ['Come with me!', () => { bring(n); refill(); close(); }, 'go'],
    ...(along ? [] : [[`Rematch ${Math.min(3, (b.rank ?? 0) + 1)} of 3`, (v) => { v.disabled = true; sfx('whoosh'); send('boss', { zone: cfg.zones[i].id }); }]]),
    [along ? 'Keep exploring' : 'See you later', close, along ? 'go' : ''],
  ]);
  converse(n.a, line);
}
/** Flutter counted a right answer for the friend who is along. */
function grown(d) {
  const i = cfg.zones.findIndex((z) => z.id === d.zone), b = cfg.zones[i]?.boss, n = npcs.find((v) => v.boss && v.home === i);
  if (!b || !n) return;
  Object.assign(b, { stage: d.stage, left: d.left });
  if (!d.grew) return;
  helps++;
  n.a.root.scale.setScalar(SIZES[d.stage]);
  const l = label(`${b.name} ${'★'.repeat(d.stage + 1)}`, '#2b1c50', '#ffffff', 3.4);
  l.position.copy(n.l.position);
  scene.remove(n.l);
  scene.add(n.l = l);
  news = { title: `${b.name} grew!`, says: `They can help ${d.stage + 1} times in every quest now.` };
}
function walkPal(dt) {
  if (!pal) return;
  const end = crumbs.at(-1);
  if (!end || Math.hypot(end[0] - pos.x, end[1] - pos.z) > .5) crumbs.push([pos.x, pos.z]);
  const far = Math.hypot(pos.x - pal.at.x, pos.z - pal.at.z), to = crumbs[0];
  let speed = 0;
  if (to && far > 2.2) {
    const x = to[0] - pal.at.x, z = to[1] - pal.at.z, d = Math.hypot(x, z);
    speed = SPEED * (1 + .12 * power('feet')) * (far > 5 ? 1.25 : .95);
    const go = Math.min(d, speed * dt);
    if (d > .01) {
      pal.at.x += x / d * go; pal.at.z += z / d * go;
      const turn = Math.atan2(x, z) - pal.a.root.rotation.y;
      pal.a.root.rotation.y += Math.atan2(Math.sin(turn), Math.cos(turn)) * (1 - Math.exp(-dt * 12));
    }
    if (d - go < .1) crumbs.shift();
  }
  pal.at.y += (pos.y - pal.at.y) * (1 - Math.exp(-dt * 9)); // hops when the hero hops
  if (here >= 0) pal.zone = here;
  pal.l.position.set(pal.at.x, pal.at.y + 3.9, pal.at.z);
  pal.speed = speed;
}

let progress = null, prize = null, shine = null;

/** The stars at the top fill a bar towards the next island. */
const early = () => !cfg.stars && !cfg.zones.some((z) => z.crystal);
function showStars() {
  document.body.classList.toggle('early', early());
  const shut = cfg.zones.findIndex((z) => !z.unlocked), from = shut > 0 ? cfg.zones[shut - 1].required : 0;
  $('stars').textContent = shut < 0 ? cfg.stars : `${cfg.stars}/${cfg.zones[shut].required}`;
  $('starbar').hidden = shut < 0;
  $('starbar').firstChild.style.width = shut < 0 ? 0 : `${Math.max(6, Math.min(100, (cfg.stars - from) / (cfg.zones[shut].required - from) * 100))}%`;
  $('mystars').setAttribute('aria-label', `${cfg.stars} star${cfg.stars === 1 ? '' : 's'}. ${starLine(cfg)}. How to win stars.`);
}
$('mystars').onclick = () => {
  $('mystars').blur();
  if (paused || titled) return;
  sfx('popup');
  open(`You have ${cfg.stars} star${cfg.stars === 1 ? '' : 's'}`, `${starLine(cfg)}\n\nFinish quests and win over bosses. Each one is a star. Getting better at a skill brings more.`,
    [...(goal ? [[goal.text, () => { close(); walkToGoal(); }, 'go']] : []), ['Keep exploring', close, goal ? '' : 'go']]);
  const made = (tag, more) => Object.assign(document.createElement(tag), more);
  const row = (n, of) => { const s = made('span', { role: 'img', ariaLabel: `${n} of ${of}` }); s.append(...Array.from({ length: of }, (_, k) => made('i', { className: `star ${k < n ? '' : 'no'}` }))); return s; };
  const grid = made('div', { className: 'starrows' });
  grid.append(made('b', { textContent: 'Island' }), made('b', { textContent: 'Quests' }), made('b', { textContent: 'Boss' }));
  for (const [name, quests, boss] of starRows(cfg.zones)) grid.append(made('span', { textContent: name }), quests === null ? made('span') : row(quests, 3), row(boss, 1));
  for (const { gate } of cfg.zones) if (gate) grid.append(made('span', { textContent: DOORS[gate.id].title }), row(cfg[gate.id]?.parts ?? 0, 3), row(+!!cfg[gate.id]?.boss?.beaten, 1));
  $('phint').replaceChildren(grid);
};
/** What Flutter sent while a panel was open waits its turn. */
let news = null;
// ---- powers ----------------------------------------------------------------

const power = (id) => cfg.powers?.have[id] ?? 0;
let tell = null; // the island whose next part of the story is waiting
let putOff = 0; // picks the child has put off; a new level asks again
/** Each new level: one power to keep, chosen by the child. */
function choosePower() {
  const { level, left, offer } = cfg.powers;
  sfx('unlock');
  hero.cheer = 1.5;
  open(`Level ${level}: choose a power`, left > 1 ? `It is yours to keep. You have ${left} to choose.` : 'It is yours to keep.', [
    ...offer.map((p) => [p.name, (b) => { b.disabled = true; putOff = Infinity; send('power', { id: p.id }); close(); }, 'go']),
    ['Choose later', () => { putOff = left; close(); }],
  ]);
  [...$('popts').children].forEach((b, i) => { if (offer[i]) b.append(Object.assign(document.createElement('small'), { textContent: offer[i].says })); });
}
function gained(d) {
  const got = d.chose && cfg.powers.offer.find((p) => p.id === d.chose);
  cfg.powers = d;
  if (d.chose) putOff = 0;
  if (got) {
    news = { title: got.name, says: got.says };
    hero.cheer = 2;
    burst(pos.x, 2.4, pos.z, [0x6fe3a0, 0xffd23f, 0xffffff], 50, 9);
    sfx('levelup');
  }
  next();
}
/** Treasure nose: a green light over what is still to be found. */
function stepNose() {
  const rank = power('nose');
  if (!rank) return;
  for (const f of [...finds, ...blocks]) {
    const on = !f.done && (rank > 1 || f.id.startsWith('chest-')) && Math.abs(f.m.position.x - pos.x) < 60;
    if (!f.glow) { if (!on) continue; scene.add(f.glow = beam(0x2fd47a)); f.glow.scale.set(.6, 1.7, .6); }
    f.glow.visible = on;
    f.glow.position.set(f.m.position.x, 0, f.m.position.z);
  }
}
function next() {
  if (titled || !drawing || panelOpen() || mending || arcade) return;
  const site = quest && cfg.zones.find((z) => z.id === quest.zone).site;
  if (site && site.count < quest.found.length) { mend(site); return; }
  if (news) {
    const d = news;
    news = null;
    banner(d.title ?? `Level ${d.level}!`, d.says ?? (d.unlocks.length ? `New: ${d.unlocks.join(', ')}` : 'You are getting stronger'), '#6b3fd4', 3200);
    if (d.level || d.party) celebrate(pos);
    setTimeout(next, 3000);
    return;
  }
  if (place) { if (place.finds?.length && place.found === 5) finishPart(); return; }
  if (prize) { const p = prize; prize = null; reward(p); return; }
  if (shine) {
    const { z, n } = shine, at = z.gem.position;
    shine = null;
    z.gem.light(z.crystal = n);
    if (!cfg.reduceMotion) { gaze.copy(at); gazing = 2.4; }
    burst(at.x, 2.6, at.z, [z.color, 0xffffff, 0xffd23f], 60, 11);
    sfx('crystal');
    banner(n >= 3 ? 'The crystal is whole!' : 'A crystal shard lights up!', `${n} of 3 in ${z.name}`, z.color, 3200);
    setTimeout(next, 3000);
    return;
  }
  if (cfg.powers?.left > putOff && !battle && !quest) { choosePower(); return; }
  if (tell !== null && !battle && !quest) {
    const n = npcs.find((v) => v.text === `Talk to ${cfg.zones[tell].guardian.name}`), i = tell;
    tell = null;
    if (n) goTo(n.at.x + 1, n.at.z + 1.6, () => talk(i));
    return;
  }
  const p = progress;
  progress = null;
  if (!p) return;
  const won = p.stars - cfg.stars;
  cfg.stars = p.stars;
  showStars();
  bridges.forEach((b, i) => { // the gates count down
    if (b.open || p.zones[i + 1].unlocked) return;
    const { map } = label(gateText(i + 1), '#ffd23f', '#2b1c50', 6).material;
    b.sign.material.map.dispose();
    b.sign.material.map = map;
  });
  if (won > 0 && !p.zones.some((n, i) => n.unlocked && !cfg.zones[i].unlocked)) {
    banner(`+${won} star${won === 1 ? '' : 's'}!`, starLine(cfg), '#b86e00', 3600);
    for (let k = 0; k < Math.min(won, 5); k++) setTimeout(sfx, k * 190, 'star', k);
  }
  p.zones.forEach((n, i) => {
    cfg.zones[i].mastered = n.mastered;
    if (n.unlocked && !cfg.zones[i].unlocked) unlock(i).catch(() => {});
  });
}

// ---- particles ------------------------------------------------------------

const BITS = 160;
const bits = new THREE.InstancedMesh(new THREE.OctahedronGeometry(.16), new THREE.MeshBasicMaterial({ color: 0xffffff }), BITS);
bits.frustumCulled = false;
const bit = Array.from({ length: BITS }, () => ({ life: 0, p: new THREE.Vector3(), v: new THREE.Vector3() }));
let nextBit = 0;
const tmpM = new THREE.Matrix4(), tmpC = new THREE.Color(), tmpV = new THREE.Vector3();
bits.setColorAt(0, tmpC);
scene.add(bits);
function burst(x, y, z, colours, count, force) {
  for (let i = 0; i < count; i++) {
    const b = bit[nextBit];
    b.life = 1;
    b.p.set(x, y, z);
    b.v.set((Math.random() - .5) * force, Math.random() * force, (Math.random() - .5) * force);
    bits.setColorAt(nextBit, tmpC.set(colours[i % colours.length]));
    nextBit = (nextBit + 1) % BITS;
  }
  bits.instanceColor.needsUpdate = true;
}
function stepBits(dt) {
  bit.forEach((b, i) => {
    b.life = Math.max(0, b.life - dt * 1.5);
    b.v.y -= 9 * dt;
    b.p.addScaledVector(b.v, dt);
    bits.setMatrixAt(i, tmpM.makeScale(b.life, b.life, b.life).setPosition(b.p));
  });
  bits.instanceMatrix.needsUpdate = true;
}

// ---- input ----------------------------------------------------------------

const keys = new Set(), stick = { x: 0, y: 0 };
let hops = 0; // jumps left in the air
let wantJump = 0, path = [], arrive = null, blocked = 0;
const halt = () => { path = []; arrive = null; };
const PITCHED = .36;
let yaw = 0, pitch = PITCHED, zoom = 1; // the player's own view
const MOVE = { ArrowLeft: [-1, 0], KeyA: [-1, 0], ArrowRight: [1, 0], KeyD: [1, 0], ArrowUp: [0, -1], KeyW: [0, -1], ArrowDown: [0, 1], KeyS: [0, 1] };
addEventListener('keydown', (e) => {
  if (arcade && !(running() && (panelOpen() || MOVE[e.code] || e.code === 'Space'))) return arcade.key(e);
  if (panelOpen()) { if (e.code === 'Escape' && shopping() && $('panel').classList.contains('on')) $('panel').classList.remove('on'); else if (e.code === 'Escape' && closable) close(); else if (!e.repeat) typing?.(e); return; }
  if (MOVE[e.code]) { keys.add(e.code); halt(); e.preventDefault(); }
  if (/^Digit[1-9]$/.test(e.code) && !e.repeat) { const m = moves()[+e.code[5] - 1]; if (m) act(m.id); }
  if (e.code === 'KeyM' && !e.repeat) $('moves').click();
  if (e.code === 'Space') { if (!e.repeat) wantJump = .12; e.preventDefault(); }
  if (place?.data.SAY.swims && LIFT[e.code]) { rise.add(e.code); halt(); }
  if ((e.code === 'Enter' || e.code === 'KeyE') && !e.repeat && document.activeElement?.tagName !== 'BUTTON') action?.run();
});
addEventListener('keyup', (e) => { keys.delete(e.code); rise.delete(e.code); });
addEventListener('blur', () => { keys.clear(); rise.clear(); });
if (matchMedia('(pointer: coarse)').matches) document.body.classList.add('touch');
const pad = $('stick');
const drag = (e) => {
  const r = pad.getBoundingClientRect();
  let x = (e.clientX - r.left - r.width / 2) / 44, y = (e.clientY - r.top - r.height / 2) / 44;
  const l = Math.hypot(x, y);
  if (l > 1) { x /= l; y /= l; }
  stick.x = x; stick.y = y; halt();
  $('nub').style.transform = `translate(${x * 44}px, ${y * 44}px)`;
};
pad.onpointerdown = (e) => { pad.setPointerCapture(e.pointerId); drag(e); };
pad.onpointermove = (e) => { if (pad.hasPointerCapture(e.pointerId)) drag(e); };
pad.onpointerup = pad.onpointercancel = () => { stick.x = stick.y = 0; $('nub').style.transform = ''; };
$('jump').onpointerdown = () => { wantJump = .12; };
for (const [id, code] of [['jump', 'Space'], ['down', 'KeyC']]) {
  $(id).addEventListener('pointerdown', (e) => { if (place?.data.SAY.swims) { $(id).setPointerCapture(e.pointerId); rise.add(code); halt(); } });
  for (const end of ['pointerup', 'pointercancel']) $(id).addEventListener(end, () => rise.delete(code));
}
$('act').onclick = () => { action?.run(); $('act').blur(); };
$('map').onclick = () => {
  $('map').blur();
  if (paused || titled || ride) return;
  sfx('page');
  const to = (run) => () => { close(); if (!paused) wipe(run); };
  const spots = cfg.zones.flatMap((z, i) => [
    { name: z.name, line: mapLine(z, { stars: cfg.stars, here: here === i }), pic: `../assets/assets/images/zones/${z.id}/island.webp`, on: here === i, shut: !z.unlocked, next: goal?.zone === i && here !== i,
      run: here === i ? close : z.unlocked ? to(() => arriveAt(centre(i).x + 1.3, centre(i).z + 5)) : () => { close(); $('mystars').click(); } },
    ...(z.gate ? [{ name: DOORS[z.gate.id].title, line: `${saved(z.gate.id).parts + +!!saved(z.gate.id).boss?.beaten} of 4 stars`, icon: z.gate.id === 'reef' ? '🐠' : { snow: '❄️', rainforest: '🦋' }[z.gate.id] ?? '🦘', run: to(() => arriveAt(z.gate.at.x, z.gate.at.z)) }] : []),
  ]);
  spots.push({ name: 'My island', line: atHome ? 'You are here' : 'Your own place', icon: '🏠', on: atHome, run: atHome ? close : to(travel) });
  open('Where to?', '', [...spots.map((s) => [s.name, s.run]), ['Use the flat map', () => send('map'), 'skip']]);
  $('popts').className = 'opts chart';
  $('popts').removeAttribute('data-pairs');
  const made = (tag, more) => Object.assign(document.createElement(tag), more);
  spots.forEach((s, k) => {
    const b = $('popts').children[k];
    b.classList.toggle('on', s.on === true); b.classList.toggle('shut', !!s.shut); b.classList.toggle('next', !!s.next);
    b.prepend(s.pic ? made('img', { src: s.pic, alt: '', width: 96, height: 72 }) : made('span', { className: 'pic', textContent: s.icon, ariaHidden: 'true' }));
    b.append(made('small', { textContent: s.next ? `Go here next. ${s.line}` : s.line }));
  });
  ($('popts').querySelector('.on') ?? $('popts').firstChild).focus();
};
/** Puts the hero down somewhere on the islands. */
function arriveAt(x, z) {
  if (atHome) travel();
  halt(); keys.clear();
  pos.set(x, 0, z); vel.set(0, 0, 0); look.copy(pos); facing = yaw = 0; again = null;
  crumbs.length = 0;
  if (pal) pal.at.set(x - 1.6, 0, z + .6);
  burst(x, 1.6, z, [0xffffff, 0xffd23f, 0x4dabff], 40, 8);
  sfx('travel');
  next();
}
$('shop').onclick = () => { if (!paused) send('shop'); };

// Tap to walk or to use something, drag to look around, pinch or scroll to zoom.
const door = (k, end) => { // where bridge k meets island k (end 0) or k + 1 (end 1)
  const b = bridges[k], t = end ? b.len - DOOR : DOOR;
  return [b.a.x + b.dir.x * t, b.a.z + b.dir.z * t];
};
const onBridge = (x, z) => bridges.findIndex((b) => {
  const t = (x - b.a.x) * b.dir.x + (z - b.a.z) * b.dir.z, s = (x - b.a.x) * -b.dir.z + (z - b.a.z) * b.dir.x;
  return b.open && t > RADIUS && t < b.len - RADIUS && Math.abs(s) <= HALF_BRIDGE + 1;
});
const nearest = (x, z) => islands.reduce((best, c, i) =>
  (cfg.zones[i].unlocked && Math.hypot(x - c.x, z - c.z) < Math.hypot(x - islands[best].x, z - islands[best].z) ? i : best), 0);

/** The corners to turn at on the way to [x, z], over as many bridges as it takes. */
function route(x, z) {
  const c = homeAt;
  if (atHome) return pathOn('home', [pos.x - c.x, pos.z - c.z], [x - c.x, z - c.z]).map((v) => [v[0] + c.x, v[1] + c.z]);
  let path = [];
  const to = onBridge(x, z), from = onBridge(pos.x, pos.z);
  let i = nearest(pos.x, pos.z), at = [pos.x, pos.z];
  if (to >= 0 && to === from) path = [[x, z]];
  else {
    const goal = to < 0 ? nearest(x, z) : (i <= to ? to : to + 1);
    if (from >= 0) { i = goal > from ? from + 1 : from; at = door(from, goal > from ? 1 : 0); path.push(at); }
    const across = (p) => {
      const c = islands[i];
      path.push(...pathOn(cfg.zones[i].id, [at[0] - c.x, at[1] - c.z], [p[0] - c.x, p[1] - c.z]).map((v) => [v[0] + c.x, v[1] + c.z]));
      at = p;
    };
    while (i !== goal) {
      const up = goal > i, k = up ? i : i - 1;
      if (!bridges[k].open) break;
      across(door(k, up ? 0 : 1));
      at = door(k, up ? 1 : 0);
      path.push(at);
      i += up ? 1 : -1;
    }
    if (to >= 0) { across(door(to, goal === to ? 0 : 1)); path.push([x, z]); } else across([x, z]);
  }
  return path;
}
/** Walks to [x, z], then runs [then]. */
function goTo(x, z, then = null) {
  halt();
  path = route(x, z);
  arrive = then;
  blocked = 0;
  const end = path.at(-1);
  if (end) { ring.position.set(end[0], .14, end[1]); ringLife = 1; }
}

/** An arrow by the hero's feet, a trail of dots, and a marker over whoever is next. */
const guide = new THREE.Mesh(
  new THREE.ShapeGeometry(new THREE.Shape([[0, .62], [.52, -.1], [.2, -.1], [.2, -.5], [-.2, -.5], [-.2, -.1], [-.52, -.1]].map((p) => new THREE.Vector2(...p)))).rotateX(-Math.PI / 2).rotateY(Math.PI),
  new THREE.MeshBasicMaterial({ color: 0x2b1c50, transparent: true, depthWrite: false }));
guide.add(new THREE.Mesh(guide.geometry, new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, depthWrite: false })));
guide.scale.setScalar(1.35);
guide.children[0].scale.set(.68, 1, .74);
guide.children[0].position.y = .02;
guide.renderOrder = 4; // floats just over the grass
guide.children[0].renderOrder = 5;
scene.add(guide);
const DOTS = 11, DOT = new THREE.SphereGeometry(.34, 14, 8).scale(1, .5, 1);
const dots = new THREE.InstancedMesh(DOT, clay(0xffffff, { emissive: 0xffffff, emissiveIntensity: .55 }), DOTS);
dots.frustumCulled = false;
const marker = new THREE.Mesh(new THREE.ConeGeometry(.42, .8, 4).rotateX(Math.PI), clay(0xffc21a, { emissive: 0xffa000, emissiveIntensity: .7 }));
const light = beam(0xffd23f);
light.scale.set(.8, 2.6, .8);
scene.add(dots, marker, light);
let goal = null, way = [], cornered = [0, 0], thought = 0;
/** Where the goal is, and what happens there. */
function goalSpot(g) {
  if (g.kind === 'letter') {
    const b = quest.letters.reduce((a, l) => (Math.hypot(l.m.position.x - pos.x, l.m.position.z - pos.z) < Math.hypot(a.m.position.x - pos.x, a.m.position.z - pos.z) ? l : a));
    return { x: b.m.position.x, z: b.m.position.z, run: () => ask(b) };
  }
  const c = centre(g.zone), id = cfg.zones[g.zone].id;
  if (g.kind === 'pad') return { x: c.x + padOf(id)[0], z: c.z + padOf(id)[1], run: () => enter(g.zone) };
  const [x, z] = (g.kind === 'boss' ? bossOf : guardianOf)(id);
  const who = () => npcs.find((n) => n.zone === g.zone && (g.kind === 'boss' ? n.boss && n.home === g.zone : n.text === `Talk to ${cfg.zones[g.zone].guardian.name}`));
  return { x: c.x + x, z: c.z + z, run: () => { facing = Math.PI; who()?.run(); }, step: 1.3 };
}

// ---- the daily trip --------------------------------------------------------

let going = false, mound = null, asked = false; // asked: they would like to be shown
const heading = () => going && cfg.trip && !quest?.letters.length ? nextStop(cfg.trip) : -1;
const stopName = (s) => stopText(s, Object.fromEntries(cfg.zones.map((z) => [z.id, z.name])), Object.fromEntries(Object.entries(GAMES).map(([id, g]) => [id, g.name])));
/** The next stop as a goal for the arrow, the dots and the Go button. */
function tripGoal() {
  const k = heading(), s = cfg.trip?.stops[k];
  if (mound && s?.kind !== 'dig') { scene.remove(mound); mound = null; }
  if (!s) return null;
  const zone = cfg.zones.findIndex((z) => z.id === (s.kind === 'game' ? GAMES[s.id].zone : s.id)), c = centre(zone), why = `Stop ${k + 1} of 3 on your trip`;
  if (s.kind === 'chest') { const f = finds.find((v) => v.id === `chest-${zone}`), p = f.m.position; return { kind: 'chest', zone, text: stopName(s), why, at: { x: p.x, z: p.z, step: 1, run: () => { if (!f.done) ask(f); } } }; }
  if (s.kind === 'game') { const [x, z] = ringOf(cfg.zones[zone].id); return { kind: 'game', zone, text: stopName(s), why, at: { x: c.x + x, z: c.z + z, step: 1, run: () => brief(s.id) } }; }
  const [x, z, beside] = buriedOf(s.id, cfg.trip.count), at = { x: c.x + x, z: c.z + z };
  if (!mound) {
    mound = new THREE.Group();
    add(new THREE.SphereGeometry(.75, 18, 8), clay(0xb98a5a), 0, 0, 0, mound).scale.y = .22;
    for (const a of [-.8, .8]) add(new THREE.BoxGeometry(1, .06, .2).rotateY(a), clay(0xe8413c), 0, .19, 0, mound);
    mound.position.set(at.x, 0, at.z);
    scene.add(mound);
  }
  // Here, the child looks for it. The Go button still shows the way.
  const search = here === zone && !asked;
  return { kind: 'dig', zone, search, text: here === zone ? `Dig beside ${BESIDE[beside]}` : stopName(s), why, at: { ...at, step: .9, run: digUp } };
}
function digUp() {
  const s = cfg.trip?.stops[heading()];
  if (s?.kind !== 'dig' || !mound) return;
  halt(); paused = true;
  const { x, z } = mound.position, [name, icon, fact] = BURIED[cfg.trip.count % BURIED.length], still = cfg.reduceMotion;
  facing = Math.atan2(x - pos.x, z - pos.z);
  hero.cheer = 1.4;
  for (let k = 0; k < 3; k++) setTimeout(() => { burst(x, .5, z, [0xb98a5a, 0x8a6038], 16, 5); sfx('popup'); if (mound) mound.scale.setScalar(1 - k * .3); }, still ? 0 : k * 420);
  setTimeout(() => {
    scene.remove(mound); mound = null; asked = false;
    s.done = true;
    celebrate(pos, 'unlock');
    open(`${icon} You dug up ${name}!`, fact, [['Put it in my bag', () => { send('dug', { zone: s.id }); close(); }, 'go']], false);
    $('say').hidden = !window.speechSynthesis;
    $('say').onclick = () => speak(fact);
  }, still ? 0 : 1400);
}
function showTrip() {
  $('trip').hidden = !cfg.trip || atHome;
  if (!cfg.trip) { going = false; return; }
  const n = cfg.trip.stops.filter((s) => s.done).length;
  $('tripn').textContent = n === 3 ? 'Done' : `${n}/3`;
  $('trip').classList.toggle('new', !n && !going);
  $('trip').setAttribute('aria-label', `Today's trip. ${n} of 3 stops done.`);
}
$('trip').onclick = () => {
  $('trip').blur();
  if (paused || titled || !cfg.trip) return;
  sfx('popup');
  const { stops, count } = cfg.trip, all = nextStop(cfg.trip) < 0, left = 3 - count % 3;
  open(all ? 'Trip finished!' : 'Today\u2019s trip', all ? 'A new trip will be ready tomorrow.' : 'Three stops, about ten minutes.', [
    ...(all ? [] : [[going ? 'Keep going' : 'Let\u2019s go!', () => { going = true; showTrip(); close(); }, 'go']]),
    [all ? 'Keep exploring' : going ? 'Leave it for later' : 'Not now', () => { going = false; showTrip(); close(); }, all ? 'go' : '']]);
  const made = (tag, more) => Object.assign(document.createElement(tag), more), list = made('ul', { className: 'stops' });
  for (const s of stops) {
    const li = made('li');
    li.append(made('i', { textContent: s.done ? '\u2705' : { chest: '\u{1F9F0}', game: '\u{1F3AE}', dig: '\u{1F4CD}' }[s.kind], ariaHidden: 'true' }), made('span', { textContent: `${stopName(s)}${s.done ? ': done' : ''}` }));
    list.append(li);
  }
  $('phint').replaceChildren(list, made('p', { textContent: `${left === 1 ? 'One more trip brings' : `${left} more trips bring`} something new for you.` }));
};
/** Flutter has marked a stop. */
function tripped(d) {
  cfg.trip = d.trip;
  if (d.won) {
    going = false;
    purse(d.purse);
    news = { title: 'Trip finished!', says: `+${money(d.won)} to spend${d.unlocks.length ? `. New for you: ${d.unlocks.join(', ')}` : ''}`, party: true };
  } else if (going && cfg.trip) {
    const s = cfg.trip.stops[nextStop(cfg.trip)];
    if (s) news = { title: 'Stop done!', says: `Next: ${stopName(s)}` };
  }
  showTrip();
  next();
}

const walkToGoal = () => { if (!paused && goal) { const { x, z, run, step = 0 } = goal.at; if (place) placeTo(goal.at, run); else goTo(x, z + step, run); } };
$('goal').onclick = () => { if (goal?.search) asked = true; walkToGoal(); $('goal').blur(); };
function pointTheWay(t, dt) {
  const g = lesson >= 0 && lesson < 3 ? null : !atHome && !place && errandGoal() || !atHome && tripGoal() || !atHome && nextGoal({ zones: cfg.zones, at: Math.max(0, visited), stars: cfg.stars, letters: quest?.letters.length ? quest.found.length + 1 : 0, focus: cfg.focus });
  const at = g && (g.at ?? goalSpot(g)), key = g && `${g.text} ${g.why} ${at.x} ${at.z}`;
  if (key !== goal?.key) {
    goal = g && { ...g, at, key };
    way = []; thought = 0;
    $('goaltext').textContent = g?.text ?? '';
    $('goalwhy').textContent = g?.why ?? '';
    $('goal').setAttribute('aria-label', `Next: ${g?.text}. ${$('goalwhy').textContent}. Take me there.`);
  }
  const far = at ? Math.hypot(at.x - pos.x, at.z - pos.z) : 0, on = far > 3.2 && !paused && !mending && !battle && !talking;
  $('goal').style.display = on ? '' : 'none';
  if (g?.search) { const w = warmth(far); if ($('goalwhy').textContent !== w) $('goalwhy').textContent = w; }
  dots.visible = guide.visible = on && !g.search;
  marker.visible = light.visible = !!g && !g.search && g.kind !== 'letter' && !battle && !talking && !titled;
  if (marker.visible) {
    marker.position.set(at.x, 5.3 + (cfg.reduceMotion ? 0 : Math.abs(Math.sin(t * 3)) * .5), at.z);
    marker.rotation.y = cfg.reduceMotion ? 0 : t * 1.5;
    light.position.set(at.x, 0, at.z);
  }
  if (!on) return;
  // Finding a way round everything is slow, so only when the hero has left the old one.
  while (way.length > 1 && Math.hypot(way[0][0] - pos.x, way[0][1] - pos.z) < 1.6) cornered = way.shift();
  thought -= dt;
  const [ax, az] = cornered, [bx, bz] = way[0] ?? cornered, l2 = (bx - ax) ** 2 + (bz - az) ** 2;
  const u = l2 && THREE.MathUtils.clamp(((pos.x - ax) * (bx - ax) + (pos.z - az) * (bz - az)) / l2, 0, 1);
  if (thought < 0 && (!way.length || Math.hypot(ax + (bx - ax) * u - pos.x, az + (bz - az) * u - pos.z) > 2.5)) {
    way = route(at.x, at.z + (at.step ?? 0));
    cornered = [pos.x, pos.z];
    thought = 1;
  }
  const GAP = 1.5, slide = cfg.reduceMotion ? 0 : t * 1.4 % GAP;
  const spots = dotsAlong([pos.x, pos.z], way, 2.6 + slide, GAP, DOTS);
  for (let i = 0; i < DOTS; i++) {
    const [x, z] = spots[i] ?? [0, 0], size = !spots[i] ? 0 : Math.min(1, (i * GAP + slide) / GAP + .25, (DOTS - i - slide / GAP) / 3);
    dots.setMatrixAt(i, tmpM.makeScale(size, size, size).setPosition(x, .5, z));
  }
  dots.instanceMatrix.needsUpdate = true;
  const [nx, nz] = dotsAlong([pos.x, pos.z], way, 2, 9, 1)[0] ?? [at.x, at.z];
  const a = Math.atan2(nx - pos.x, nz - pos.z), out = 1.7 + (cfg.reduceMotion ? 0 : Math.sin(t * 4) * .15);
  guide.position.set(pos.x + Math.sin(a) * out, .8, pos.z + Math.cos(a) * out);
  guide.rotation.y = a;
}

const ray = new THREE.Raycaster(), plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
const ring = new THREE.Mesh(new THREE.RingGeometry(.5, .72, 40).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, depthWrite: false }));
let ringLife = 0;
scene.add(ring);

function tap(px, py) {
  if (posing) { hero.cheer = 1.6; sfx('popup'); }
  if (paused) return;
  if (ride) return;
  if (place) return tapPlace(px, py);
  // Everything useful gets a finger-sized target, however small it looks.
  const use = atHome ? [
    ...homeSpots().map(([p, , run]) => [p, .6, () => goTo(p.x, p.z + 1.3, run)]),
    [pos, 1.3, () => { hero.cheer = 1.2; wantJump = .12; sfx('popup'); }],
  ] : [
    ...npcs.map((n) => [n.at, 1.5, () => goTo(n.at.x, n.at.z + 1.3, () => { facing = Math.PI; n.run(); })]),
    ...(quest?.letters ?? []).map((b) => [b.m.position, 0, () => goTo(b.m.position.x, b.m.position.z, () => ask(b))]),
    ...finds.filter((f) => !f.done && !early()).map((f) => [f.m.position, .8, () => goTo(f.m.position.x, f.m.position.z + 1, () => ask(f))]),
    ...blocks.filter((b) => !b.done && !early()).map((b) => [b.m.position, 0, () => goTo(b.m.position.x, b.m.position.z, () => { wantJump = .2; })]),
    ...cfg.zones.flatMap((z) => (z.note ? [[z.note.position, .5, () => goTo(z.note.position.x, z.note.position.z, () => readNote(z))], ...z.bushes.map((b, k) => [b.position, .7, () => goTo(b.position.x, b.position.z, () => rustle(z, k))])] : [])),
    ...cfg.zones.flatMap((z) => (z.ring ? [[z.ring.position, .8, () => goTo(z.ring.position.x, z.ring.position.z, () => offer(z.id))]] : [])),
    ...cfg.zones.flatMap((z, k) => (z.gate ? [[z.gate.m.position, z.gate.id === 'reef' ? .8 : 1.5, () => goTo(centre(k).x + z.gate.stand[0], centre(k).z + z.gate.stand[1], z.gate.run)]] : [])),
    ...cfg.zones.flatMap((z, i) => (z.pad ? [[z.pad, .4, () => goTo(z.pad.x, z.pad.z, () => enter(i))]] : [])),
    [pos, 1.3, () => { hero.cheer = 1.2; wantJump = .12; sfx('popup'); }],
  ];
  let best = null, bestD = 44;
  for (const [p, up, run] of use) {
    tmpV.set(p.x, p.y + up, p.z).project(camera);
    if (tmpV.z > 1) continue;
    const d = Math.hypot((tmpV.x + 1) / 2 * innerWidth - px, (1 - tmpV.y) / 2 * innerHeight - py);
    if (d < bestD) { bestD = d; best = run; }
  }
  if (best) { best(); return; }
  ray.setFromCamera(tmpV.set(px / innerWidth * 2 - 1, 1 - py / innerHeight * 2, 0), camera);
  const hit = ray.intersectObjects(lands, true)[0];
  if (hit && hit.point.y > .8) { // poke the scenery: it sheds a few sparkles
    const c = cfg.zones[nearest(hit.point.x, hit.point.z)].color;
    burst(hit.point.x, hit.point.y, hit.point.z, [c, 0xffffff, c], 14, 6);
    sfx('click');
  }
  const p = hit?.point ?? ray.ray.intersectPlane(plane, new THREE.Vector3());
  if (!p) return;
  const near = Math.min(...(atHome ? [homeAt] : islands).map((c) => Math.hypot(p.x - c.x, p.z - c.z)));
  if (!atHome && Math.hypot(p.x - homeAt.x, p.z - homeAt.z) < RADIUS) return travel();
  if (near < RADIUS + 5 || onBridge(p.x, p.z) >= 0) goTo(p.x, p.z);
}

const fingers = new Map();
let moved = 0, spread = 0, turned = 0;
const canvas = renderer.domElement;
canvas.onpointerdown = (e) => {
  canvas.setPointerCapture(e.pointerId);
  fingers.set(e.pointerId, [e.clientX, e.clientY]);
  if (fingers.size === 1) moved = 0; else { moved = 99; spread = 0; }
};
canvas.onpointermove = (e) => {
  const f = fingers.get(e.pointerId);
  if (!f) return;
  const dx = e.clientX - f[0], dy = e.clientY - f[1];
  f[0] = e.clientX; f[1] = e.clientY;
  if (fingers.size > 1) {
    const [a, b] = [...fingers.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]);
    if (spread) setZoom(zoom * spread / d);
    spread = d;
    return;
  }
  moved += Math.hypot(dx, dy);
  if (moved < 10) return; // a wobbly tap is still a tap
  if (posing || talking?.shop) { turned += dx * .012; return; } // the hero turns, not the view
  yaw -= dx * .006;
  pitch = THREE.MathUtils.clamp(pitch + dy * .004, .12, 1.15);
};
canvas.onpointerup = (e) => { if (posing) parent.focus(); if (fingers.delete(e.pointerId) && !fingers.size && moved < 10) tap(e.clientX, e.clientY); };
canvas.onpointercancel = (e) => fingers.delete(e.pointerId);
const setZoom = (z) => { zoom = THREE.MathUtils.clamp(z, .5, 2.4); };
canvas.addEventListener('wheel', (e) => { e.preventDefault(); setZoom(zoom * Math.exp(e.deltaY * .001)); }, { passive: false });

// ---- panels ---------------------------------------------------------------

let closable = true, quest = null;
/** What comes before a blank line is a text to read, so it is set lighter. */
function words(text) {
  const cut = text.lastIndexOf('\n\n');
  $('pread').textContent = cut < 0 ? '' : text.slice(0, cut).trim();
  $('ptext').textContent = text.slice(Math.max(cut, 0)).trim();
}
let reading = null; // what is being read aloud
function hush() {
  reading = saying = null;
  try { parent.BBSounds.hush(); } catch (_) { /* no audio */ }
  window.speechSynthesis?.cancel();
  for (const a of [hero, ...npcs.map((n) => n.a)]) if (a) a.speech = null;
}
let saying = null; // the run of recorded lines being heard
/** Plays [lines] of [text] one after another. [speech] keeps the lips and the words to them. */
function voiceOver(text, lines, speech, mine = saying = {}) {
  if (saying !== mine) return;
  if (!lines.length) { saying = null; speech?.release(); speech?.finish(); return; }
  const [line, ...rest] = lines, from = text.indexOf(line);
  speech?.hold();
  try {
    parent.BBSounds.say(`voice/${keyOf(line)}.mp3`, (now, seconds) => {
      if (saying !== mine) return;
      if (now) speech?.follow(now, from, from + line.length, seconds); else { saying = null; speech?.release(); }
    }, () => voiceOver(text, rest, speech, mine));
  } catch (_) { speech?.release(); }
}
/** Words appear as [who] says them. All of them are there at once for a screen reader, and a tap shows them. */
function converse(who, text, wait = 0) {
  const node = [$('pread'), $('ptext')].find((p) => p.textContent.startsWith(text.split('\n')[0]) && p.textContent);
  if (!who || !node) return;
  const all = node.textContent, rest = document.createElement('span'), said = document.createTextNode('');
  const lines = recorded(text);
  $('say').hidden = !lines.length && !window.speechSynthesis;
  $('say').onclick = () => { if (!lines.length) return speak(text, who); who.speech?.finish(); hush(); voiceOver(text, lines, who.say(text)); };
  const start = (speech) => {
    if (!cfg.sound || !lines.length) return;
    const mine = saying = {};
    speech?.hold();
    setTimeout(voiceOver, wait, text, lines, speech, mine);
  };
  if (cfg.reduceMotion) { start(); return; }
  rest.className = 'unsaid';
  node.replaceChildren(said, rest);
  let shown = -1;
  const speech = who.say(text, (n) => {
    if (n === shown) return;
    shown = n;
    const at = n >= text.length ? all.length : n;
    said.data = all.slice(0, at);
    rest.textContent = all.slice(at);
  });
  $('sheet').onclick = () => speech.finish();
  start(speech);
}
function speak(text, who) {
  who?.speech?.finish();
  hush();
  const say = new SpeechSynthesisUtterance(text);
  // A voice on the device keeps the words on the device.
  const near = speechSynthesis.getVoices().filter((v) => v.localService && /^en/i.test(v.lang));
  say.voice = near.find((v) => /AU/i.test(v.lang)) ?? near.find((v) => /GB/i.test(v.lang)) ?? near[0] ?? null;
  say.lang = 'en-AU'; say.rate = .9;
  if (who) { // lips follow the voice, and catch up at every word
    say.pitch = Math.min(1.6, .6 + who.voice * .5);
    reading = say;
    say.onstart = () => { if (reading === say) who.say(text).aloud = true; };
    say.onboundary = (e) => { if (reading === say && who.speech) { who.speech.at = e.charIndex; who.speech.wait = 0; } };
    say.onend = () => { if (reading === say) who.speech = null; };
  }
  speechSynthesis.speak(say);
}
const panelOpen = () => $('panel').classList.contains('on') || shopping();
let typing = null;
/** A question's own controls when it has some, otherwise its choices as buttons. */
/** Sets what to find apart from the story, and offers the meaning of a hard word. */
function clearer(q) {
  const box = $('ptext'), text = box.textContent, made = (tag, more) => Object.assign(document.createElement(tag), more);
  const parts = pieces(text);
  box.replaceChildren(...parts.map(({ text: t, ask: asks }) => {
    const p = made('span', { className: asks ? 'asks' : 'tells' });
    p.append(...(asks ? stress(t).map(([w, key]) => (key ? made('b', { textContent: w }) : w)) : [t]));
    return p;
  }));
  const hard = hardWord(q.question, q.options[q.correct]);
  if (!hard) return;
  const b = made('button', { className: 'means', textContent: `What does \u201c${hard[0]}\u201d mean?` });
  b.onclick = () => { const p = made('span', { className: 'meaning', textContent: `${hard[0].replace(/^./, (c) => c.toUpperCase())}: ${hard[1]}.` }); p.setAttribute('role', 'status'); b.replaceWith(p); };
  box.append(b);
}
function pose(title, q, give) {
  const way = answers(q, (i, text) => give(i, text, way?.clear));
  open(title, q.way?.ask ?? (q.way?.kind === 'tap' ? q.question.split('\n').slice(0, -1).join('\n') : q.question),
    way ? [] : q.options.map((o, i) => [o, (b) => { if (!b.disabled) { b.disabled = true; b.classList.add('no'); give(i, o); } }]), false);
  $('say').hidden = !window.speechSynthesis;
  // A word to build is heard in its sentence, which the screen leaves out.
  $('say').onclick = () => speak(aloud((q.way?.say ?? q.question) + choices(q)));
  clearer(q);
  if (cfg.read && window.speechSynthesis) $('say').onclick();
  if (q.way?.picture) $('pread').append(picture(q.way.picture));
  if (!way) { // choices that are shapes show themselves
    const drawn = q.options.map(shape);
    if (drawn.every(Boolean)) [...$('popts').children].forEach((b, i) => { b.classList.add('drawn'); b.insertAdjacentHTML('afterbegin', drawn[i]); });
    return;
  }
  $('popts').className = 'does';
  if (q.way.title) $('pread').textContent = q.way.title;
  if (q.way.chart && q.way.kind !== 'bars') $('pread').append(graph(q.way.chart));
  $('popts').replaceChildren(el('p', q.way.kind === 'spell' && q.way.say && window.speechSynthesis ? `Tap \u201cRead aloud\u201d to hear the word. ${way.how}` : way.how), ...way.nodes);
  typing = way.key;
  way.first?.focus({ preventScroll: true });
}
const el = (tag, text) => Object.assign(document.createElement(tag), { textContent: text });
function open(title, text, options, canClose = true) {
  paused = true; closable = canClose;
  keys.clear();
  hush();
  $('say').hidden = $('tip').hidden = $('ask').hidden = true;
  $('sheet').onclick = null;
  $('phint').textContent = '';
  $('popts').className = 'opts';
  // Four or more short choices go side by side, so a face or a question still shows on a phone.
  $('popts').toggleAttribute('data-pairs', options.length > 3 && options.every(([name, , cls]) => cls === 'go' || name.length < 15));
  typing = null;
  $('ptitle').textContent = title;
  words(text);
  $('popts').replaceChildren(...options.map(([name, run, cls]) => {
    const b = document.createElement('button');
    b.className = `card ${cls ?? ''}`;
    b.textContent = name;
    b.onclick = () => run(b);
    return b;
  }));
  $('panel').classList.add('on');
  $('popts').firstChild?.focus({ preventScroll: true });
  $('sheet').scrollTop = 0;
}
function close() {
  for (const g of guests.splice(0)) scene.remove(g.root);
  if (shopping()) { closeShop(); dress(lookOf(cfg.shop, null, cfg.skin)); }
  talking = null; hush(); $('panel').classList.remove('on'); paused = false; focus(); next();
}
const purse = (n) => { $('purse').textContent = money(cfg.purse = n); };

function talk(i) {
  const z = cfg.zones[i];
  const who = npcs.find((n) => n.text === `Talk to ${z.guardian.name}`);
  who.a.cheer = 1.5;
  frameTalk(who.at);
  sfx('popup');
  if (deliver(z.guardian.name)) return;
  const on = quest?.zone === z.id, left = on ? quest.word.length - quest.found.length : 0;
  const fresh = !cfg.stars && z.guardian.quests && !on; // a new player: story first, and one thing to choose
  const story = !on && tale(cfg.zones, i);
  const start = (trail) => (b) => { b.disabled = true; send('quest', { zone: z.id, trail }); };
  const says = on ? `${left === 1 ? 'Only the last letter is' : `${left} letters are`} still lost. The next one is under the tall light. Follow the white dots!` : story?.says ?? z.guardian.says;
  if (story?.picks) {
    open(`${z.guardian.name}: ${story.title}`, says, story.picks.map(([id, name]) => [name, () => choose(i, id), 'go']));
    converse(who.a, says);
    return;
  }
  open(story ? `${z.guardian.name}: ${story.title}` : `${z.guardian.name}, ${z.guardian.title}`, says, [
    ...(on ? [...(quest.run ? [['Take the sky path', skyPath, 'go']] : []), ['Keep looking', close, 'go']] : z.guardian.quests ? [['Start a quest', start(false), 'go'], ...(cfg.place && !fresh ? [['Find my trail', start(true)]] : [])] : []),
    ...(fresh ? [] : [['Practise any skill', () => enter(i), on || z.guardian.quests ? '' : 'go']]),
    ...(z.gate && !on ? [[z.gate.text, z.gate.run]] : []),
    ...(on ? [] : [['Keep exploring', close]]),
  ]);
  converse(who.a, says);
}

function begin(q) {
  quest?.end();
  const i = cfg.zones.findIndex((z) => z.id === q.zone);
  quest = new Quest(q, i, centreOf(i), cfg.zones[i].color, scene);
  const site = cfg.zones[i].site;
  site?.build(q.turn ?? site.turn, q.found.length);
  refill();
}
function questReply(q) {
  if (!q) { open('No quest just now', 'Go inside to see what you can practise.', [['Keep exploring', close, 'go']]); return; }
  begin(q);
  quest.run = q.run;
  sfx('quest');
  const s = cfg.zones.find((z) => z.id === q.zone).site;
  const what = q.trail ? 'Ten questions show me which quests suit you best. Go to five tall lights, one after the other, with two questions at each. Some are meant to be tricky, and nothing is marked.' : `Find five lost letters, one after the other. A tall light shows where the next one is. Each question you answer wins a ${s.piece}.`;
  if (q.run) open(`Quest: ${q.skill}`, `${s.broken}\n\nThe letters blew up into the sky! Run along the sky path and jump into the right answers. Each one builds more of the path.`, [['Take the sky path', skyPath, 'go'], ['Look on the island', close]]);
  else open(`Quest: ${q.skill}`, `${s.broken}\n\n${what}`, [["Let's go!", close, 'go']]);
  const z = cfg.zones.find((v) => v.id === q.zone);
  if (talking) converse(npcs.find((n) => n.text === `Talk to ${z.guardian?.name}`)?.a, s.broken, 1150);
}
function reward(d) {
  const i = cfg.zones.findIndex((z) => z.id === d.zone);
  if (d.failed) {
    open('Your reward got stuck', 'Your answers are safe. Try again.', [['Try again', (b) => { b.disabled = true; $('panel').classList.remove('on'); send('claim'); }, 'go']], false);
    return;
  }
  if (d.crystal > (cfg.zones[i].crystal ?? 0)) shine = { z: cfg.zones[i], n: d.crystal };
  const word = quest?.word ?? '';
  quest?.end();
  quest = null;
  if (d.trail) cfg.place = false;
  purse(d.purse);
  const first = early();
  if (d.stars) { cfg.stars += d.stars; showStars(); }
  if (first && !early()) news ??= { title: 'There is more to do now!', says: 'Try the shop, question blocks and chests.' };
  hero.cheer = 3;
  if (d.garden) {
    const had = cfg.zones[i].plants.length;
    grow(i, d.garden);
    const seed = cfg.zones[i].plants[had];
    if (seed) { burst(seed.position.x, .8, seed.position.z, [0x8fd36a, 0xffd23f], 30, 6); d.planted = true; }
  }
  npcs.forEach((n) => { if (n.zone === i) n.a.cheer = 3; });
  burst(pos.x, 3.5, pos.z, [0xffd23f, 0xff6b9d, 0x4dabff, 0xffffff], 70, 12);
  sfx(d.level ? 'levelup' : 'perfect');
  for (let k = 0; k < Math.min(d.stars ?? 0, 3); k++) setTimeout(sfx, 1250 + k * 190, 'star', k);
  // A new shard is a new part of the story, and the trail leads to part one. Both come before the next quest.
  open(d.title, d.says, [shine || d.trail ? ['What happens next?', () => { tell = i; close(); }, 'go'] : ['Another quest', (b) => { b.disabled = true; send('quest', { zone: d.zone }); }, 'go'], ['Keep exploring', close]]);
  const span = (name, ...inside) => { const s = document.createElement('span'); s.className = name; s.append(...inside); return s; };
  // What was won stands out. Everything else is one short line each.
  const prizes = span('prizes', ...[
    d.stars > 0 && ['gain', '★', `+${d.stars} star${d.stars === 1 ? '' : 's'}`], d.coins && ['money', '$', `+${money(d.coins)}`],
    d.level ? ['level', d.level, `Level ${d.level}!`] : d.xp && ['level', 'XP', `+${d.xp}`],
  ].filter(Boolean).map(([kind, sign, text]) => {
    const icon = document.createElement('i');
    icon.textContent = sign;
    icon.setAttribute('aria-hidden', true);
    return span(`prize ${kind}`, icon, text);
  }));
  // The guardian cheers once the fanfare is over.
  const cheers = cfg.sound ? recorded(d.says) : [], fan = npcs.find((n) => n.text === `Talk to ${cfg.zones[i].guardian?.name}`)?.a, mine = saying = {};
  if (cheers.length) setTimeout(() => { if (saying === mine) voiceOver(d.says, cheers, fan?.say(d.says), mine); }, 2300);
  $('phint').replaceChildren(tiles(word, [...word].map((_, k) => k)), prizes, ...[
    d.right && `${d.right} of ${d.total} right first try.${d.planted ? ' A new plant is growing here.' : ''}`,
    d.unlocks.length && `New for you: ${d.unlocks.join(', ')}.`,
  ].filter(Boolean).map((t) => span('won', t)));
}
function enter(i) { sfx('whoosh'); wipe(() => send('enter', { zone: cfg.zones[i].id })); }

// ---- boss battles ----------------------------------------------------------

let resting = null; // the friend who sits this battle out
let battle = null, blend = 0, foe = null; // blend: 0 is the player's view, 1 the battle's
const later = (ms, run) => { const b = battle; setTimeout(() => { if (battle === b) run(); }, cfg.reduceMotion ? Math.min(ms, 300) : ms); };
function leaveBattle() {
  battle?.end(hero);
  battle = null;
  pal ??= resting;
  resting = null;
  send('bossLeave');
  close();
}
/** The hero goes on the left of a battle in a place, so the camera looks from the north or the south. */
const sideOn = () => (place.data.HIDE[0] > place.data.STAND[0] ? 0 : Math.PI);
/** Flutter sends the state of the fight after every step. */
function fight(d) {
  const i = cfg.zones.findIndex((z) => z.id === d.zone), z = DOORS[d.zone] ? { id: d.zone, boss: saved(d.zone).boss } : cfg.zones[i], name = z.boss.name;
  if (DOORS[d.zone] && d.zone !== trip) return;
  const npc = place ? { a: place.shy, at: place.shy.root.position } : npcs.find((n) => n.boss && n.home === i);
  if (!npc) return;
  if (d.step === 'meet') {
    npc.a.cheer = 1;
    if (!battle && place) foe = talking = { mid: pos.clone().add(npc.at).multiplyScalar(.5), yaw: sideOn(), at: npc.at };
    else if (!battle) frameTalk(npc.at);
    const how = ['Right answers knock off a star. A wrong answer costs a heart. Three right answers charge your star power.',
      `New move! ${name} can blow a bubble. One right answer pops it.`,
      `New move! ${name} will dare you to try a harder question. It is worth two stars. The other questions are a bit harder too.`,
      `The hardest rematch: two bubbles, more dares and ${d.maxHealth} stars.`][d.rank ?? 0];
    open(name, `${d.rank ? 'Ready for a rematch? I have been practising!' : d.taunt}\n${how}`, [
      ['Start the battle', (b) => {
        b.disabled = true;
        halt();
        if (pal) { resting = pal; pal = null; crumbs.length = 0; }
        battle?.end(hero);
        talking = null;
        foe = battle = new Battle(i, z.id, npc, place?.scene ?? scene, cfg.reduceMotion, place && { x: place.data.STAND[0], y: goalShy().y - .4, z: place.data.STAND[1], yaw: sideOn() });
        battle.name = name;
        battle.show(d, 'You', name);
        sfx('boss');
        later(500, () => send('bossAsk'));
      }, 'go'],
      ['Not now', leaveBattle],
    ], false);
    converse(npc.a, d.rank ? 'Ready for a rematch? I have been practising!' : d.taunt);
    return;
  }
  if (!battle) return;
  const popped = battle.shield && !d.bubble, blown = !battle.shield && d.bubble;
  const after = () => {
    battle.show(d, 'You', name);
    if (d.won) return victory(d, i);
    if (d.lost) {
      open('So close!', 'Every try makes you stronger. Have another go?', [
        ['Try again', (b) => { b.disabled = true; send('boss', { zone: z.id }); }, 'go'], ['Not now', leaveBattle]], false);
      return;
    }
    const power = (use) => (b) => { $('popts').querySelectorAll('button').forEach((v) => { v.disabled = true; }); send('bossPower', { use }); };
    const extra = [popped && 'You popped the bubble!', blown && `${name} blew a bubble! The next hit will pop it.`, d.powerReady && 'Star power is ready!', d.dares && `${name} dares you! A harder question is worth two stars. A normal one is worth one.`].filter(Boolean);
    const next = (dare) => (b) => { b.disabled = true; send('bossAsk', { dare }); };
    open(d.step === 'power' ? 'Star power!' : d.blocked ? 'Blocked!' : d.right ? 'Great hit!' : 'Good try.', [d.says, ...extra].filter(Boolean).join('\n'), [
      ...(d.powerReady ? [[`Mega hit: ${d.mega ?? 2} stars`, power('mega'), 'go']] : []),
      ...(d.canHeal ? [['Heal: 1 heart', power('heal'), 'go']] : []),
      ...(d.dares ? [['Take the dare', next(true), d.powerReady ? '' : 'go'], ['Normal question', next(false)]] : [[d.powerReady ? 'Save it for later' : 'Continue', next(false), d.powerReady ? '' : 'go']]),
    ], false);
  };
  // The panel steps aside so the hit can be seen.
  $('panel').classList.remove('on');
  if (d.blocked) { hero.cheer = 1.2; burst(pos.x, pos.y + 1.6, pos.z, [0x9fe3ff, 0xffffff], 34, 6); sfx('unlock'); later(700, after); return; }
  if (d.use === 'heal') { hero.cheer = 1.2; burst(pos.x, pos.y + 2.4, pos.z, [0xff6b9d, 0xffffff], 30, 6); sfx('heal'); later(700, after); return; }
  const hit = d.right || d.use === 'mega', at = hit ? battle.home : battle.stand;
  (hit ? hero : npc.a).cheer = 1;
  sfx(hit ? 'correct' : 'wrong');
  battle.strike(hit ? 'boss' : 'hero', d.use === 'mega' ? 3 : 1, () => {
    sfx(hit ? 'hit' : 'bump');
    burst(at.x, at.y + 1.8, at.z, hit ? [0xffd23f, 0xffffff, 0xff6b9d] : [0x5a3aa8, 0x8b6be0], d.use === 'mega' ? 60 : 26, 8);
    battle.show(d, 'You', name);
    later(650, after);
  });
}
let secondGo = null; // lets the child have a second go at a boss's question
function bossQuestion(q) {
  if (!battle || !q) return;
  let sent = false;
  pose(`${battle.name} asks`, q, (i, text, clear) => {
    if (sent) return;
    sent = true;
    const off = [...$('popts').querySelectorAll('button')].filter((b) => !b.disabled);
    off.forEach((b) => { b.disabled = true; });
    secondGo = (hint) => {
      sent = false; secondGo = null;
      off.forEach((b) => { b.disabled = false; });
      clear?.();
      sfx('wrong');
      $('ptitle').textContent = `Not ${text}. Block it!`;
      $('phint').textContent = `Get it right now and you lose no heart.${hint ? ` Hint: ${hint}` : ''}`;
    };
    send('bossAnswer', { choice: i });
  });
  if (!cfg.reduceMotion) battle.npc.a.say(q.question.slice(-90)); // the lips move; the words are all there at once
}
/** The shadow lifts, and a troublemaker turns into a friend. */
async function victory(d, i) {
  const b = battle, z = place ? { id: trip, boss: saved().boss } : cfg.zones[i], was = z.boss.beaten;
  if (place) { place.shy.calm = true; z.boss.beaten = true; if (!was) sfx('unlock'); } else if (!was) {
    z.boss.beaten = true;
    npcs.splice(npcs.indexOf(b.npc), 1);
    const n = await addBoss(i);
    scene.remove(b.npc.a.root, b.npc.l);
    if (n) b.npc = n;
  }
  if (battle !== b) return;
  hero.cheer = b.npc.a.cheer = 4;
  purse(d.purse);
  if (d.rank) z.boss.rank = Math.max(z.boss.rank ?? 0, d.rank);
  celebrate(b.mid);
  const clue = !was && CHAPTERS[z.id]?.clue;
  later(1700, () => open(was ? 'You won again!' : 'You made a friend!', `${z.boss.name}: "${d.farewell}${clue ? ` ${clue}` : ''}"\n\n${was ? '' : '+1 star\n'}${d.prize}`, [
    ...(was || place ? [] : [['Come with me!', () => { const n = b.npc; leaveBattle(); bring(n); refill(); }, 'go']]),
    ['Back to the adventure', leaveBattle, was || place ? 'go' : ''],
    ['Play again', (v) => { v.disabled = true; send('boss', { zone: z.id }); }]], false) ?? converse(b.npc.a, `${z.boss.name}: "${d.farewell}${clue ? ` ${clue}` : ''}"`));
}

let asking = null;
function ask(b) {
  if (b.done || asking) return;
  asking = b; b.bump = 1; paused = true;
  sfx('popup');
  send('ask', { block: b.id, zone: cfg.zones[b.zone].id });
}
function question(q) {
  const b = asking;
  if (!b) return;
  if (!q) { // the quest ended somewhere else
    asking = null; paused = false;
    if (b.letter) { quest?.end(); quest = null; }
    return;
  }
  let tries = 0, helped = false;
  if (running() && fits(q) && !q.options.every(shape)) { // the answers are blocks to jump into
    paused = false;
    arcade.play.pose(q, (i) => {
      const right = i === q.correct, why = q.explanation || `The answer is ${q.options[q.correct]}.`;
      if (!tries++) send('answered', { block: b.id, right, hint: false });
      if (right || tries > 1) {
        asking = null; quest.take(b); setTimeout(sfx, 380, 'letter'); send('solved', { block: b.id });
        if (!right) setTimeout(() => open('Here is how it works', why.includes(q.options[q.correct]) ? why : `The answer is ${q.options[q.correct]}. ${why}`, [['Keep going', close, 'go']]), 500);
      }
      return { right, why, hint: q.hint, letter: b.letter };
    });
    return;
  }
  const hint = () => { $('phint').textContent = `Hint: ${q.hint}`; $('tip').hidden = true; };
  const last = b.letter && quest.found.length + 1 === quest.word.length;
  const finish = (title) => {
    asking = null;
    const at = b.m.position;
    burst(at.x, place ? at.y + 1.2 : b.letter ? 1.8 : b.win ? 1.2 : 4.6, at.z, [0xffd23f, 0xff6b9d, 0x4dabff], 40, 9);
    if (q.trail === 1) { // a second question waits at the same light
      const t = `The answer is ${q.options[q.correct]}.`, why = q.explanation || '';
      open(title ?? 'You got it!', why.includes(q.options[q.correct]) ? why : `${t} ${why}`.trim(), [['Next question', () => { $('panel').classList.remove('on'); ask(b); }, 'go']], false);
      return;
    }
    if (b.letter) { quest.take(b); setTimeout(sfx, 380, 'letter'); }
    else if (b.win) { b.done = true; b.win(); }
    else spend(b);
    send('solved', { block: b.id });
    const right = q.options[q.correct], why = q.explanation || '';
    const told = `The answer is ${right}${/[.!?]$/.test(right) ? '' : '.'}`;
    open(title ?? (b.letter ? `You found the ${b.letter}!` : q.back && !tries ? `You cracked it this time! +${money(5)} to spend` : b.won ?? `You got it! +${money(5)} to spend`),
      title && !why.includes(right) ? `${told} ${why}`.trim() : why || told, [[last ? 'Finish the quest' : 'Keep going', close, 'go']]);
  };
  pose(q.trail ? `Question ${quest.found.length * 2 + q.trail} of 10` : b.letter ? `${q.again ? 'Warm-up: letter' : 'Letter'} ${quest.found.length + 1} of ${quest.word.length}` : q.back ? 'Another go at a tricky one' : b.title ?? 'Bonus question', q, (i, text, clear) => {
    if (asking !== b) return;
    // Only the first try counts. After the second the worked answer is shown.
    if (!tries) send('answered', { block: b.id, right: i === q.correct, hint: helped });
    if (i === q.correct) {
      hero.cheer = 1.6;
      if (pal) pal.a.cheer = 1.6;
      sfx('correct');
      return finish();
    }
    sfx('wrong');
    if (++tries > 1 || q.trail) return finish(q.trail ? 'Good try!' : 'Here is how it works');
    $('ptitle').textContent = `Not ${text}. Try again!`;
    clear?.();
    if (q.hint) hint();
  });
  $('tip').hidden = !q.hint || !!q.trail;
  if (q.trail) {
    $('popts').append(button("I haven't learnt this yet", () => {
      if (asking !== b) return;
      send('answered', { block: b.id, right: false });
      finish('That is good to know!');
    }, 'skip'));
  }
  $('tip').onclick = () => { if (!tries) helped = true; hint(); };
  const idea = pal && helps && !q.trail && clue(q, $('popts').className === 'opts');
  const friend = idea && (pal.name ?? cfg.zones[pal.home].boss.name);
  $('ask').hidden = !friend;
  $('ask').textContent = `Ask ${friend}`;
  $('ask').onclick = () => {
    helps--;
    if (!tries) helped = true;
    const { out, says } = idea;
    if (out != null) Object.assign($('popts').children[out], { disabled: true }).classList.add('no');
    $('phint').textContent = `${friend}: \u201c${says}\u201d`;
    $('ask').hidden = true;
    sfx('popup');
  };
}

// ---- loop -----------------------------------------------------------------

/** Keep [p] on an island or an open bridge, and out of scenery. No falling. */
function confine(p, from) {
  if (atHome) {
    const dx = p.x - homeAt.x, dz = p.z - homeAt.z, d = Math.hypot(dx, dz);
    if (d > RADIUS) { p.x = homeAt.x + dx / d * RADIUS; p.z = homeAt.z + dz / d * RADIUS; }
    pushOut(p, homeAt, 'home');
    return;
  }
  let ok = false;
  let best = null, bestD = Infinity;
  islands.forEach((c, i) => {
    if (!cfg.zones[i].unlocked) return;
    const dx = p.x - c.x, dz = p.z - c.z, d = Math.hypot(dx, dz);
    if (d <= RADIUS) ok = true;
    else if (d - RADIUS < bestD) { bestD = d - RADIUS; best = [c.x + dx / d * RADIUS, c.z + dz / d * RADIUS]; }
  });
  if (!ok) for (const b of bridges) {
    const t = (p.x - b.a.x) * b.dir.x + (p.z - b.a.z) * b.dir.z;
    const s = (p.x - b.a.x) * -b.dir.z + (p.z - b.a.z) * b.dir.x;
    const end = b.open ? b.len : RADIUS + 1;
    const ct = THREE.MathUtils.clamp(t, 0, end), cs = THREE.MathUtils.clamp(s, -HALF_BRIDGE, HALF_BRIDGE);
    const d = Math.hypot(t - ct, s - cs);
    if (d < 1e-6) { ok = true; break; }
    if (d < bestD) { bestD = d; best = [b.a.x + b.dir.x * ct - b.dir.z * cs, b.a.z + b.dir.z * ct + b.dir.x * cs]; }
  }
  if (!ok) { if (best && bestD < 3) { p.x = best[0]; p.z = best[1]; } else p.copy(from); }
  islands.forEach((c, i) => {
    if (Math.abs(p.x - c.x) <= RADIUS) pushOut(p, c, cfg.zones[i].id);
  });
}
function pushOut(p, c, id) {
  for (const [x, z, r] of SOLID[id] ?? []) {
    const dx = p.x - c.x - x, dz = p.z - c.z - z, d = Math.hypot(dx, dz) || .01, R = r + BODY;
    if (d < R) { p.x += dx / d * (R - d); p.z += dz / d * (R - d); }
  }
}

const prev = new THREE.Vector3(), look = new THREE.Vector3(), eye = new THREE.Vector3();
let moon = 0; // seconds of moon gravity left
/** What the toys can do in the world. */
const playground = { pos, vel, burst, sfx, cry, tone, get ground() { return ground; }, get still() { return cfg.reduceMotion; },
  fly(up, floaty = 0) { halt(); vel.y = up; ground = false; moon = floaty; if (!cfg.reduceMotion && !floaty) hero.act = { name: 'flip', at: 0, air: true }; } };

// ---- places of their own: the reef, the red centre and the high country ----

const LIFT = { Space: 1, KeyC: -1 }, rise = new Set(); // up and down in the water
let place = null, leaving = false, shore = null, trip = null; // shore: where the hero left the islands. trip: the id of the place
const zoneOf = (id) => cfg.zones.findIndex((z) => z.id === DOORS[id].zone);
/** What is saved about the place the hero is in. */
const saved = (id = trip) => (cfg[id] ??= { parts: 0, seen: [] });
/** Something to see at each island that has a way out: a buoy, or a balloon. */
function gates() {
  for (const [id, SAY] of Object.entries(DOORS)) {
    const i = zoneOf(id), c = islands[i];
    if (i < 0 || !cfg.zones[i].unlocked) continue;
    const g = id === 'reef' ? buoy() : new THREE.Mesh(balloon(), prop), l = label(SAY.title, '#fff', SAY.colour, 3.4);
    l.position.y = id === 'reef' ? 2.5 : 10;
    g.add(l);
    g.position.set(c.x + SAY.gate[0], id === 'reef' ? .5 : 0, c.z + SAY.gate[1]);
    scene.add(g);
    cfg.zones[i].gate = { id, m: g, at: new THREE.Vector3(c.x + SAY.from[0], 0, c.z + SAY.from[1]), stand: SAY.stand ?? SAY.from, text: SAY.go, run: () => visit(id) };
  }
}
function buoy() {
  const g = new THREE.Group();
  add(new THREE.SphereGeometry(.42, 18, 12), clay(0xe8413c), 0, .1, 0, g);
  add(new THREE.CylinderGeometry(.435, .435, .16, 18), clay(0xffffff), 0, .1, 0, g);
  add(new THREE.CylinderGeometry(.04, .04, 1.3, 6), clay(0x6b3f22), 0, .9, 0, g);
  add(new THREE.BoxGeometry(.8, .5, .04), clay(0x35bfd6), .42, 1.35, 0, g);
  return g;
}
async function visit(id) {
  if (place || leaving || battle || mending) return;
  leaving = true;
  close(); halt(); keys.clear(); paused = true;
  const { guardian } = cfg.zones[zoneOf(id)];
  let host, more, extra;
  try {
    [host, more, extra] = await Promise.all([Actor.make(guardian.model, { accessory: guardian.wears }), fetchMore(), id === 'rainforest' && model(id)]);
  } catch (_) {
    leaving = false; paused = false;
    open('That place could not be fetched', 'Check the internet, then load the page again.', [['Done', close, 'go']]);
    return;
  }
  const data = more.PLACES[id], { SAY, ARRIVE, bed } = data, Place = more[SAY.scene];
  wipe(() => {
    leaving = false;
    trip = id;
    shore = pos.clone().setY(0);
    const swims = !!SAY.swims, { parts, boss } = saved();
    if (swims) burst(pos.x, 1, pos.z, [0xffffff, 0x9fe0ff], 30, 7);
    pos.set(ARRIVE[0], swims ? 5 : bed(...ARRIVE), ARRIVE[1]); vel.set(0, swims ? -2 : 0, 0);
    hero.root.position.copy(pos); hero.root.rotation.order = 'YXZ';
    hero.wet = host.wet = swims; hero.act = null; ground = true;
    place = new Place({ data, extra, hero, bits, extras: [guide, ring], host, light: scene.environment, parts, friend: boss?.beaten, still: cfg.reduceMotion, share: THICK[quality], shade: sun.shadow.mapSize.x });
    here = -1; facing = Math.PI; yaw = 0; pitch = swims ? .2 : .26; zoom = 1; look.copy(pos); reach = 12;
    goal = null; way = []; dots.visible = marker.visible = light.visible = false;
    document.body.classList.add('away'); document.body.classList.toggle('diving', swims);
    if (swims) $('jump').textContent = 'Up';
    corner();
    paused = false;
    sfx(swims ? 'splash' : 'travel');
    banner(SAY.title, SAY.tips[+!matchMedia('(pointer: coarse)').matches], SAY.colour, 4200);
  });
}
/** Back to the island, with everything in the place thrown away. */
function leave() {
  if (!place || paused) return;
  halt(); keys.clear(); rise.clear();
  wipe(() => {
    const p = place, { swims } = p.data.SAY;
    place = trip = null;
    p.close([guide, ring]);
    hero.wet = false; hero.prone = 0; hero.root.rotation.x = 0; hero.act = null;
    pos.copy(shore); vel.set(0, 0, 0); ground = true; yaw = 0; pitch = PITCHED; facing = 0; look.copy(pos); reach = 20;
    goal = null; way = [];
    document.body.classList.remove('away', 'diving');
    $('jump').textContent = 'Jump';
    corner();
    if (swims) burst(pos.x, 1.4, pos.z, [0xffffff, 0x9fe0ff], 40, 8);
    sfx(swims ? 'splash' : 'travel');
    next();
  });
}
const goBack = ['Back to the islands', () => { close(); leave(); }];
const hostName = () => cfg.zones[zoneOf(trip)].guardian.name;
function talkHost() {
  const { AREAS, SAY, STORY } = place.data, { parts } = saved(), busy = place.finds?.length && place.found < 5;
  const go = (k) => () => { place.hunt(k); for (const c of place.finds) c.zone = zoneOf(trip); sfx('unlock'); close(); };
  if (busy) open(hostName(), `${5 - place.found} to go in the ${AREAS[place.part].name.toLowerCase()}. Look for the beams of light!`, [['Keep looking', close, 'go'], goBack]);
  else if (parts < STORY.length) open(`${hostName()}: ${SAY.story}, part ${parts + 1} of 3`, STORY[parts].says, [["Let's go!", go(parts), 'go'], ['Look around first', close]]);
  else open(hostName(), SAY.more, [...AREAS.map((a, k) => [a.name, go(k), 'go']), [SAY.idle, close, 'skip']]);
  place.host.cheer = 1;
  converse(place.host, $('ptext').textContent);
}
function finishPart() {
  const k = place.part, { SAY, STORY } = place.data, first = k >= saved().parts;
  place.tidy();
  send('part', { place: trip, part: k });
  if (first) place.trail(saved().parts = k + 1);
  celebrate(pos);
  open(first ? SAY.won : SAY.again, first ? `${STORY[k].after}\n+1 star` : SAY.thanks, [
    ...(first && k + 1 < STORY.length ? [[`${SAY.swims ? 'Swim' : 'Walk'} back to ${hostName()}`, () => { close(); placeTo(goalHost(), talkHost); }, 'go']] : first ? [[SAY.follow, () => { close(); placeTo(goalShy(), meetShy); }, 'go']] : []), [SAY.stay, close, first ? '' : 'go'], goBack]);
}
function meet(id) {
  const { ANIMALS, SAY } = place.data, a = ANIMALS[id], { seen } = saved(), fresh = !seen.includes(id);
  if (fresh) { seen.push(id); send('spotted', { place: trip, id }); sfx('unlock'); hero.cheer = 1.4; } else sfx('popup');
  open(fresh ? `You met ${an(a.name)}!` : a.name.replace(/^./, (c) => c.toUpperCase()), `${a.fact}\n\n${seen.length} of ${Object.keys(ANIMALS).length} ${SAY.kind} animals met.`, [[SAY.on, close, 'go']]);
  $('say').hidden = !window.speechSynthesis;
  $('say').onclick = () => speak(a.fact);
}
const goalHost = () => { const { HOST: [x, z], bed } = place.data; return { x: x - 1, y: bed(x, z) + .8, z: z + 1.8 }; };
const goalShy = () => { const { STAND, bed } = place.data; return { x: STAND[0], y: bed(...STAND) + .6, z: STAND[1] }; };
const meetShy = () => { halt(); send('boss', { zone: trip }); };
/** Everything useful in the place: [where, how close, words, run, how high its middle is]. */
const placeSpots = () => {
  const { SAY, ANIMALS } = place.data, { boss } = saved();
  return [
    ...(place.finds ?? []).filter((c) => !c.done).map((c) => [c.m.position, 3.4, SAY.open, () => ask(c), .8]),
    [place.host.root.position, 3.4, `Talk to ${hostName()}`, talkHost, 1.2],
    ...(place.shy.root.visible ? [[place.shy.root.position, 5.6, `Talk to ${boss?.beaten ? boss.name : SAY.shy}`, meetShy, 1.5]] : []),
    [place.ring.position, 2.6, goBack[0], leave, .6],
    ...(SAY.lift ? [[place.data.LIFT[0], SAY.lift, rideUp], ...(place.run ? [[place.data.TOP, SAY.ski, readyToSki]] : [])].map(([[x, z], text, run]) => [{ x, y: place.data.bed(x, z), z }, 3.6, text, run, 1.2]) : []),
    ...place.herd.map((v) => [v.g.position, 4.4, `Look at the ${ANIMALS[v.id].name}`, () => meet(v.id), .3, true]),
  ];
};
/** Sends the hero somewhere: straight through the water, or round things on land. */
function placeTo({ x, y, z }, then = null) {
  halt();
  const { SAY, bed, free } = place.data;
  path = SAY.swims ? [[x, z, y]] : pathOn((a, b) => free(a, b), [pos.x, pos.z], [x, z], .9);
  arrive = then; blocked = 0;
  ring.position.set(x, bed(x, z) + .2, z); ringLife = 1;
}
function tapPlace(px, py) {
  const { bed, SAY } = place.data;
  let best = null, bestD = 48;
  for (const [p, , , run, up] of placeSpots()) {
    tmpV.set(p.x, p.y + up, p.z);
    if (tmpV.distanceTo(camera.position) > 60) continue;
    tmpV.project(camera);
    if (tmpV.z > 1) continue;
    const d = Math.hypot((tmpV.x + 1) / 2 * innerWidth - px, (1 - tmpV.y) / 2 * innerHeight - py);
    if (d < bestD) { bestD = d; best = [p, run]; }
  }
  if (best) { // stop just short of it, on this side
    const [p, run] = best, from = tmpV.copy(pos).sub(p).setY(0), l = from.length() || 1, k = Math.min(1, 2 / l);
    placeTo({ x: p.x + from.x * k, y: p.y + .3, z: p.z + from.z * k }, run);
    return;
  }
  ray.setFromCamera(tmpV.set(px / innerWidth * 2 - 1, 1 - py / innerHeight * 2, 0), camera);
  let hit = null;
  for (let d = 4; d < 60 && !hit; d += .5) { ray.ray.at(d, tmpV); if (tmpV.y < bed(tmpV.x, tmpV.z) + (SAY.swims ? .4 : 0)) hit = tmpV; } // the ground, a step at a time
  if (!hit && !SAY.swims) return; // the sky
  const to = hit ?? ray.ray.at(24, tmpV);
  placeTo({ x: to.x, y: to.y + (hit ? .8 : 0), z: to.z });
}
/** What the child is asking for, turned so that up is away from the camera. */
function wish() {
  let x = stick.x, z = stick.y;
  for (const k of keys) { x += MOVE[k][0]; z += MOVE[k][1]; }
  return [x * Math.cos(yaw) + z * Math.sin(yaw), z * Math.cos(yaw) - x * Math.sin(yaw)];
}
function swim(dt) {
  let [x, z] = wish(), y = 0;
  for (const k of rise) y += LIFT[k];
  if (path.length && !x && !z && !y) {
    const [tx, tz, ty] = path[0], far = Math.hypot(tx - pos.x, ty - pos.y, tz - pos.z);
    if (far < .7) { const run = arrive; halt(); run?.(); } else {
      const slow = Math.min(1, far / 3);
      x = (tx - pos.x) / far * slow; y = (ty - pos.y) / far * slow; z = (tz - pos.z) / far * slow;
    }
  }
  const l = Math.hypot(x, z);
  if (l > 1) { x /= l; z /= l; }
  const pace = SPEED * .95 * (1 + .12 * power('feet')), ease = 1 - Math.exp(-dt * 3.4); // gliding to a stop
  vel.x += (x * pace - vel.x) * ease; vel.y += (THREE.MathUtils.clamp(y, -1, 1) * pace * .75 - vel.y) * ease; vel.z += (z * pace - vel.z) * ease;
  prev.copy(pos);
  pos.addScaledVector(vel, dt);
  place.keepIn(pos);
  // Stuck behind a rock on the way somewhere: go up and over it.
  blocked = path.length && prev.distanceTo(pos) < pace * dt * .25 ? blocked + dt : Math.max(0, blocked - dt * .5);
  if (path.length && blocked > .15) vel.y = pace * .8;
  if (blocked > 2.5) halt();
  if (vel.length() > 2 && (footT -= dt * vel.length()) < 0) { footT = 5.5; sfx('stroke'); }
  if (Math.hypot(vel.x, vel.z) > .6) turnTo(dt, 7);
}
function turnTo(dt, quick) { const want = Math.atan2(vel.x, vel.z); facing += Math.atan2(Math.sin(want - facing), Math.cos(want - facing)) * (1 - Math.exp(-dt * quick)); }
/** Walking and jumping over uneven ground. */
function roam(dt) {
  let [x, z] = wish();
  if (path.length && !x && !z) {
    x = path[0][0] - pos.x; z = path[0][1] - pos.z;
    if (Math.hypot(x, z) < .4) {
      path.shift();
      if (!path.length && arrive) { const run = arrive; halt(); run(); }
      x = z = 0;
    }
  }
  const l = Math.hypot(x, z);
  if (l > 1 || path.length && l) { x /= l; z /= l; }
  if (l) place.sight = 0; // the child wants to see where they walk
  const pace = SPEED * (1 + .12 * power('feet')), ease = 1 - Math.exp(-dt * (place.data.onIce?.(pos.x, pos.z) && !path.length ? 1.5 : 12)); // ice is slippery
  vel.x += (x * pace - vel.x) * ease; vel.z += (z * pace - vel.z) * ease;
  wantJump = Math.max(0, wantJump - dt);
  if (ground) hops = power('jump');
  if (wantJump && (ground || hops-- > 0)) { vel.y = JUMP; ground = false; wantJump = 0; sfx('jump'); }
  prev.copy(pos);
  if (!ground) vel.y -= GRAVITY * dt;
  pos.addScaledVector(vel, dt);
  place.keepIn(pos);
  const low = place.data.bed(pos.x, pos.z);
  if (ground || pos.y <= low) { if (!ground) { burst(pos.x, low + .1, pos.z, [place.data.SAY.puff], 6, 3); if (vel.y < -6) sfx('land'); } pos.y = low; vel.y = 0; ground = true; }
  blocked = path.length && Math.hypot(pos.x - prev.x, pos.z - prev.z) < pace * dt * .1 ? blocked + dt : 0;
  if (blocked > .5) halt();
  if (l > .1) turnTo(dt, 14);
  if (ground && Math.hypot(vel.x, vel.z) > 2 && (footT -= dt * Math.hypot(vel.x, vel.z)) < 0) { footT = 2.6; cry('step', underfoot()); }
}
/** On the ski lift, the flying fox or skis. */
function rideUp() {
  halt(); vel.set(0, 0, 0); place.trick = { lift: true, v: 0, lean: 0, got: 0, had: [], was: zoom }; sfx('whoosh');
  const { WAY } = place.data;
  if (WAY) { facing = Math.atan2(...WAY); yaw = facing + Math.PI; pitch = .3; zoom = camera.aspect < 1 ? .7 : .85; }
}
/** Hanging from the flying fox, leaning to each side to catch fruit. */
function hang(dt) {
  const { trick } = place, { FRUIT, LEFT, LIFT, REACHED, bed, ride } = place.data, from = trick.v;
  halt();
  const [x, z] = wish(), to = THREE.MathUtils.clamp(x * LEFT[0] + z * LEFT[1], -1, 1);
  trick.lean += (to - trick.lean) * (1 - Math.exp(-dt * 6));
  trick.v = Math.min(1, trick.v + dt / (cfg.reduceMotion ? 12 : 9));
  const [a, y, b] = ride(trick.v);
  pos.set(a + LEFT[0] * trick.lean * .9, y, b + LEFT[1] * trick.lean * .9); ground = false;
  FRUIT.forEach(([v, side], k) => {
    if (from >= v || trick.v < v || trick.lean * side < REACHED) return;
    trick.had[k] = true; tone(262 * 2 ** (++trick.got / 7)); burst(pos.x, pos.y + 1.9, pos.z, [0x2f6bf0, 0x9fd0ff, 0xffd23f], 16, 5);
  });
  if (trick.v < 1) return;
  const { got, was } = trick, all = got === FRUIT.length;
  place.trick = null; zoom = was; yaw = 0; pos.y = bed(pos.x, pos.z); ground = true; sfx('land');
  if (all) celebrate(pos); else hero.cheer = 1.6;
  open(all ? 'Every single one!' : 'Wheee!', `You caught ${got} of the ${FRUIT.length} blue quandongs. ${got ? 'The cassowary will eat them, and plant the seeds.' : 'Lean left and right to catch them next time.'}`, [['Ride again', () => { close(); wipe(() => { pos.set(LIFT[0][0], bed(...LIFT[0]), LIFT[0][1]); rideUp(); }); }, 'go'], ['Keep exploring', close]]);
}
function ski() {
  const { TOP: [x, z], bed } = place.data;
  halt(); vel.set(0, 0, 3); pos.set(x, bed(x, z), z + 1); ground = true; facing = 0; hero.root.rotation.y = 0;
  place.trick = { time: 0, got: 0, was: zoom };
  yaw = Math.PI; pitch = .42; zoom = camera.aspect < 1 ? .55 : .85; // close, so the top of the hill hides nobody
  sfx('whoosh');
}
const readyToSki = () => open('Ready to ski?', 'Steer left and right, and go between the poles.', [['Go!', () => { close(); ski(); }, 'go'], ['Not yet', close]]);
function glide(dt) {
  const { trick } = place, { GATES, WIDE, END, bed, ride } = place.data;
  action = null; prev.copy(pos);
  if (place.data.FRUIT) return hang(dt);
  if (trick.lift) {
    halt();
    trick.v = Math.min(1, trick.v + dt / 9);
    const [x, y, z] = ride(trick.v);
    pos.set(x + 1.1, y + .12, z); facing = Math.PI; ground = true;
    if (trick.v === 1) { place.trick = null; pos.x += 1.8; pos.y = bed(pos.x, pos.z); sfx('unlock'); if (place.run) { yaw = Math.PI; placeTo({ x: place.data.TOP[0], y: 0, z: place.data.TOP[1] }); } }
    return;
  }
  const [x, z] = wish(), to = path.length && !x ? THREE.MathUtils.clamp((path[0][0] - pos.x) / 2, -1, 1) : THREE.MathUtils.clamp(x, -1, 1);
  trick.time += dt;
  vel.x += (to * 7 - vel.x) * (1 - Math.exp(-dt * 4.5));
  vel.z += ((z < -.4 ? 4.5 : cfg.reduceMotion ? 6 : 8.5) - vel.z) * (1 - Math.exp(-dt * 1.1)); // pulling back slows down
  wantJump = Math.max(0, wantJump - dt);
  if (wantJump && ground) { vel.y = JUMP * .7; ground = false; wantJump = 0; sfx('jump'); }
  if (!ground) vel.y -= GRAVITY * dt;
  pos.addScaledVector(vel, dt);
  place.keepIn(pos);
  const low = bed(pos.x, pos.z);
  if (ground || pos.y <= low) { pos.y = low; vel.y = 0; ground = true; if (Math.random() < dt * 30) burst(pos.x, low + .1, pos.z, [0xffffff, 0xdcebff], 2, 2); if ((footT -= dt) < 0) { footT = .24; cry('step', 'ski'); } }
  turnTo(dt, 8);
  const gate = GATES.findIndex((g) => prev.z < g[1] && pos.z >= g[1]);
  if (gate >= 0 && Math.abs(pos.x - GATES[gate][0]) < WIDE) { trick.got++; tone(262 * 2 ** (trick.got / 7)); burst(pos.x, pos.y + 1.4, pos.z, [0xffd23f, 0xff5a5f, 0x35b8f0], 18, 6); }
  if (pos.z < END) return;
  const { got, time, was } = trick, all = got === GATES.length;
  place.trick = null; vel.set(0, 0, 0); halt(); yaw = 0; zoom = was;
  if (all) celebrate(pos); else hero.cheer = 1.6;
  open(all ? 'A perfect run!' : 'What a run!', `You went between ${got} of the ${GATES.length} pairs of poles in ${time.toFixed(1)} seconds.`, [['Go up again', () => { close(); wipe(() => { const [x, z] = place.data.TOP; pos.set(x, bed(x, z), z); ski(); }); }, 'go'], ['Keep exploring', close]]);
}
/** The closest useful thing goes on the yellow button. */
function reachable() {
  action = null;
  let near = Infinity;
  const { swims } = place.data.SAY;
  for (const [p, room, text, run, up, animal] of placeSpots()) { // on land an eagle counts from underneath
    if (animal && action) continue; // one that wanders by does not take the button from a find
    const d = Math.hypot(p.x - pos.x, swims ? p.y + up - pos.y - 1 : 0, p.z - pos.z) / room;
    if (d < 1 && d < near) { near = d; action = { text, run }; }
  }
}
/** An arrow by the hero that points at the next find, the shy one or the host. */
function pointAway(t) {
  const { SAY } = place.data, { parts, boss } = saved(), ink = place.shy.root.visible && !boss?.beaten;
  const c = (place.finds ?? []).filter((v) => !v.done).sort((a, b) => a.m.position.distanceTo(pos) - b.m.position.distanceTo(pos))[0];
  const text = c ? `${SAY.goal}: ${place.found} of 5` : parts < 3 ? `Talk to ${hostName()}` : ink ? SAY.clue : SAY.look, at = c ? { x: c.m.position.x, y: c.m.position.y + 1.2, z: c.m.position.z + 1.8, run: () => ask(c) } : ink ? { ...goalShy(), run: meetShy } : { ...goalHost(), run: talkHost };
  if (goal?.key !== text) { $('goaltext').textContent = text; $('goalwhy').textContent = parts < 3 ? '1 star for each part' : ink ? '1 star at the end of it' : ''; $('goal').setAttribute('aria-label', `Next: ${text}. Take me there.`); }
  goal = { key: text, text, at };
  const high = SAY.swims ? at.y - pos.y : 0, far = Math.hypot(at.x - pos.x, high, at.z - pos.z), on = far > 4 && !paused && !place.trick;
  $('goal').style.display = on ? '' : 'none';
  guide.visible = on;
  const a = Math.atan2(at.x - pos.x, at.z - pos.z), out = 1.9 + (cfg.reduceMotion ? 0 : Math.sin(t * 4) * .15), x = pos.x + Math.sin(a) * out, z = pos.z + Math.cos(a) * out;
  guide.position.set(x, SAY.swims ? pos.y + .7 : place.data.bed(x, z) + .25, z);
  guide.rotation.y = a;
}
function away(t, dt) {
  const { swims } = place.data.SAY;
  if (paused) { vel.multiplyScalar(Math.exp(-dt * 5)); if (!swims) { vel.set(0, 0, 0); pos.y = Math.max(place.data.bed(pos.x, pos.z), pos.y - 9 * dt); ground = true; } } else if (place.trick) glide(dt); else { (swims ? swim : roam)(dt); reachable(); }
  hero.root.position.copy(pos);
  hero.root.rotation.set(swims ? -Math.atan2(vel.y, Math.max(2.5, Math.hypot(vel.x, vel.z))) * .7 : 0, facing, place.trick && !place.trick.lift ? -vel.x * .045 : 0);
  hero.ghost.visible = false;
  hero.think = panelOpen() && !!asking;
  if (talking) facing = Math.atan2(talking.at.x - pos.x, talking.at.z - pos.z) - .5;
  if (battle) {
    facing = battle.facing - .65;
    battle.npc.a.root.rotation.y = battle.facing + Math.PI + .65;
    battle.animate(dt, hero, pos);
  }
  hero.animate(dt, paused || place.trick ? 0 : swims ? vel.length() : Math.hypot(vel.x, vel.z), !ground);
  if (!panelOpen()) place.sight = Math.max(0, (place.sight ?? 0) - dt);
  place.step(dt, t, pos);
  stepBits(dt); music(); tally(dt);
  ringLife = Math.max(0, ringLife - dt * (path.length ? .4 : 2));
  ring.visible = ringLife > 0; ring.material.opacity = Math.min(1, ringLife * 2);
  pointAway(t);
  hud();
  follow(cfg.reduceMotion ? 1 : 1 - Math.exp(-dt * 6));
  renderer.render(place.scene, camera);
  tune(timer.getDelta());
}

let footT = 0, trailT = 0, wasMoving = false;
/** What the hero is walking on. */
const underfoot = () => (place ? place.data.onIce?.(pos.x, pos.z) ? 'ice' : place.data.inWater?.(pos.x, pos.z) ? 'water' : trip === 'snow' ? 'snow' : trip === 'rainforest' ? 'grass' : 'sand' : here < 0 && !atHome ? 'wood' : 'grass');
/** What the air sounds like where the hero is: a key of AIR in web/sounds.js. */
const around = () => (!cfg.sound || shutting ? '' : place ? trip : !atHome && cfg.zones[here]?.id === 'number-nebula' ? 'space' : air.hour === 'night' ? 'night' : 'day');
let shutting = false, airy = '';
addEventListener('pagehide', () => { shutting = true; hush(); parent.BBSounds?.air?.(''); });
function step(dt) {
  let x = stick.x, z = stick.y;
  for (const k of keys) { x += MOVE[k][0]; z += MOVE[k][1]; }
  [x, z] = [x * Math.cos(yaw) + z * Math.sin(yaw), z * Math.cos(yaw) - x * Math.sin(yaw)]; // up is away from the camera
  if (path.length && !x && !z) {
    x = path[0][0] - pos.x; z = path[0][1] - pos.z;
    if (Math.hypot(x, z) < .35) {
      path.shift();
      if (!path.length && arrive) { const run = arrive; halt(); run(); }
      x = z = 0;
    }
  }
  const l = Math.hypot(x, z);
  if (l > 1 || path.length && l) { x /= l; z /= l; }
  const ease = 1 - Math.exp(-dt * 12);
  const pace = SPEED * (1 + .12 * power('feet'));
  vel.x += (x * pace - vel.x) * ease;
  vel.z += (z * pace - vel.z) * ease;
  wantJump = Math.max(0, wantJump - dt);
  if (ground) hops = power('jump');
  if (wantJump && (ground || hops-- > 0)) {
    if (!ground) burst(pos.x, pos.y, pos.z, [0xffffff, 0xbfe6fb], 14, 4);
    vel.y = JUMP; ground = false; wantJump = 0; sfx('jump');
  }
  prev.copy(pos);
  moon = Math.max(0, moon - dt);
  vel.y -= GRAVITY * (moon ? .3 : 1) * dt;
  pos.addScaledVector(vel, dt);
  if (pos.y <= 0) { if (!ground) { burst(pos.x, .1, pos.z, [0xffffff], 5, 3); if (vel.y < -6) sfx('land'); } pos.y = 0; vel.y = 0; ground = true; }
  confine(pos, prev);
  for (const s of springs) {
    if (vel.y > 0 || pos.y > .9 || Math.hypot(s.position.x - pos.x, s.position.z - pos.z) > 1.05) continue;
    vel.y = 23; ground = false; s.squash = 1;
    if (!cfg.reduceMotion) hero.act = { name: 'flip', at: 0, air: true };
    burst(s.position.x, 1.1, s.position.z, [0xffffff, 0xffd23f, 0xff6b9d], 22, 6);
    sfx('boing');
  }
  blocked = path.length && Math.hypot(pos.x - prev.x, pos.z - prev.z) < SPEED * dt * .1 ? blocked + dt : 0;
  if (blocked > .5) halt();
  if (l > .1) {
    const want = Math.atan2(vel.x, vel.z);
    facing += Math.atan2(Math.sin(want - facing), Math.cos(want - facing)) * (1 - Math.exp(-dt * 14));
  }

  for (let i = coins.length - 1; i >= 0; i--) {
    const c = coins[i];
    if (Math.hypot(c.position.x - pos.x, c.position.z - pos.z) < 1.1 && Math.abs(c.position.y - pos.y - 1) < 1.6) {
      coins.splice(i, 1); spinners.splice(spinners.indexOf(c), 1); scene.remove(c);
      send('coin');
      sfx('coin');
      burst(c.position.x, c.position.y, c.position.z, [0xffd23f], 8, 5);
    }
  }
  action = null;
  for (const b of blocks) {
    if (b.done || early()) continue;
    const near = Math.hypot(b.m.position.x - pos.x, b.m.position.z - pos.z);
    if (near < 1.5 && vel.y > 0 && pos.y + 2.5 > 4.25) { vel.y = 0; ask(b); }
    else if (near < 2.6) action = { text: 'Open the ? block', run: () => ask(b) };
  }
  if (mound && heading() === 2 && Math.hypot(mound.position.x - pos.x, mound.position.z - pos.z) < 1.8) action = { text: 'Dig here', run: digUp };
  for (const f of finds) if (!f.done && !early() && Math.hypot(f.m.position.x - pos.x, f.m.position.z - pos.z) < 2.1) action = { text: f.text, run: () => ask(f) };
  for (const b of quest?.letters ?? []) {
    if (Math.hypot(b.m.position.x - pos.x, b.m.position.z - pos.z) < 1.25 && pos.y < 2) { halt(); ask(b); break; }
  }
  here = -1;
  islands.forEach((c, i) => {
    if (Math.hypot(pos.x - c.x, pos.z - c.z) > RADIUS + 1) return;
    here = i;
    const zone = cfg.zones[i];
    const n = npcs.find((v) => v !== pal && !(v.boss && !cfg.zones[v.home].boss.beaten && early()) && v.zone === i && Math.hypot(pos.x - v.at.x, pos.z - v.at.z) < v.range);
    // A toy wins over whoever has wandered up behind the hero, but not over somebody closer.
    const gap = (p) => Math.hypot(pos.x - p.x, pos.z - p.z), toGo = zone.toy?.text ? gap(zone.toy.position) : 9;
    const play = toGo < 1.9 && !(n && gap(n.at) < toGo) && !finds.some((f) => !f.done && gap(f.m.position) < toGo);
    if (play) action = { text: zone.toy.text, run: () => zone.toy.go(playground) };
    else if (zone.gate && !(n && gap(n.at) < 2) && gap(zone.gate.at) < DOORS[zone.gate.id].near) action = zone.gate;
    else if (zone.pad && Math.hypot(pos.x - zone.pad.x, pos.z - zone.pad.z) < 1.5) action = { text: 'Practise any skill', run: () => enter(i) };
    else if (n) action = errand?.got && [n.name, n.text].some((v) => v === errand.to || v === `Talk to ${errand.to}`) ? { text: `Give it to ${errand.to}`, run: n.run } : n;
    else if (!action && zone.note && Math.hypot(pos.x - zone.note.position.x, pos.z - zone.note.position.z) < 1.5) action = { text: 'Read the note', run: () => readNote(zone) };
    else if (!action && zone.bushes?.some((b) => Math.hypot(pos.x - b.position.x, pos.z - b.position.z) < 1.7)) { const k = zone.bushes.findIndex((b) => Math.hypot(pos.x - b.position.x, pos.z - b.position.z) < 1.7); action = { text: zone.rare && k === hiding(zone.id) ? `Look at the ${RARE[zone.id].name}` : 'Look in the bush', run: () => rustle(zone, k) }; }
    else if (!action && zone.ring && Math.hypot(pos.x - zone.ring.position.x, pos.z - zone.ring.position.z) < 1.7) action = { text: gamesAt(zone.id).length > 1 ? 'Play a mini game' : `Play ${GAMES[gamesAt(zone.id)[0]].name}`, run: () => offer(zone.id) };
    else if (!action && zone.site && Math.hypot(pos.x - zone.site.x, pos.z - zone.site.z) < 2.9) action = { text: `Look at the ${zone.site.thing}`, run: () => lookAtSite(i) };
    else if (!action && zone.keep && Math.hypot(pos.x - zone.keep.position.x, pos.z - zone.keep.position.z) < 2.3) action = { text: zone.pick ? `Look at your ${bare(CHAPTERS[zone.id].picks[zone.pick][0])}` : 'Look at the empty stone', run: () => lookAtKeep(i) };
    else if (!action && zone.gem && Math.hypot(pos.x - zone.gem.position.x, pos.z - zone.gem.position.z) < 2.9) action = { text: 'Look at the crystal', run: () => lookAtCrystal(i) };
    else if (pal && !action && Math.hypot(vel.x, vel.z) < .5) action = pal;
  });
  if (atHome) {
    const far = ([p]) => Math.hypot(pos.x - p.x, pos.z - p.z), [p, text, run] = homeSpots().reduce((a, b) => (far(b) < far(a) ? b : a));
    if (again !== null && far([kept[again].position]) > 3.4) again = null;
    action = far([p]) < 2.4 ? { text, run } : pal && Math.hypot(vel.x, vel.z) < .5 ? pal : null;
  }

  const speed = Math.hypot(vel.x, vel.z);
  if (trail && speed > 2 && (trailT -= dt) < 0) { trailT = .06; burst(pos.x, pos.y + .5, pos.z, [trail[Math.floor(Math.random() * trail.length)]], 1, 2); }
  if (ground && speed > 2 && (footT -= dt * speed) < 0) { footT = 2.6; cry('step', underfoot()); }
  wasMoving = speed > .5;
}

let shown = '', visited = -1;
function banner(title, small, colour, ms) {
  const b = $('banner');
  b.style.background = colour;
  b.replaceChildren(title, Object.assign(document.createElement('small'), { textContent: small }));
  b.classList.add('on');
  clearTimeout(banner.t);
  banner.t = setTimeout(() => b.classList.remove('on'), ms);
}
function hud() {
  const text = !paused && action ? action.text : '';
  if (text !== shown) { shown = text; $('act').textContent = text; $('act').style.display = text ? 'block' : 'none'; }
  if (here >= 0 && here !== visited && !paused) {
    visited = here;
    const z = cfg.zones[here];
    banner(z.name, z.mastered || !z.guardian ? `${z.mastered} of ${z.total} skills mastered` : `Home of ${z.guardian.name}`, z.color, 2600);
    send('at', { zone: z.id });
  }
}

const timer = new THREE.Timer();
timer.connect(document);
const gaze = new THREE.Vector3();
let gazing = 0; // seconds left looking at something new
let reach = 20;
const shift = new THREE.Vector2(), tmpS = new THREE.Vector2();
function follow(k) {
  const narrow = camera.aspect < 1;
  // Orbit the hero; the view eases after them and never jolts when they jump.
  // In a battle or a chat the camera swings side on, and looks low so the panel hides nobody.
  const shot = battle ?? talking;
  blend += ((shot ? 1 : 0) - blend) * Math.min(1, k * .7);
  if (blend < .002) blend = 0;
  const mix = (mine, theirs) => mine + (theirs - mine) * blend;
  const turn = foe ? Math.atan2(Math.sin(foe.yaw - yaw), Math.cos(foe.yaw - yaw)) * blend + yaw : yaw;
  // It comes in close rather than sit inside a tree or a mountain.
  const wish = mending && gazing > 0 ? (narrow ? 24 : 15) : (titled ? narrow ? 19 : 12 : (narrow ? 34 : 20) * zoom), room = Math.max(4.6, blocker(pos, yaw, 1.1) - .5) / Math.cos(pitch);
  reach += (Math.min(wish, room) - reach) * k;
  const tilt = mix(pitch + Math.max(0, 7 - reach) * .12, .24); // and looks down when it is close
  const far = mix(reach, shot?.shop ? narrow ? 13 : 9 : battle ? narrow ? 21 : 13 : narrow ? 17 : 9.5), flat = Math.cos(tilt) * far;
  if (shot?.shop) eye.copy(shot.mid).setY(1.5);
  else if (shot) eye.copy(shot.mid).setY((place ? shot.mid.y : 0) + (battle ? narrow ? -2.4 : -1.1 : narrow ? -1.6 : -.35));
  else if (gazing > 0) eye.copy(gaze); else eye.set(pos.x, place ? pos.y + (place.data.SAY.swims ? 1.3 : 2) : 2.2 + pos.y * .3, pos.z);
  look.lerp(eye, k);
  camera.position.set(look.x + Math.sin(turn) * flat, look.y + Math.sin(tilt) * far, look.z + Math.cos(turn) * flat);
  if (shot && place) camera.position.y = Math.max(camera.position.y, place.data.bed(camera.position.x, camera.position.z) + .6);
  else if (place) { // in front of a slope or a rock, never inside it
    const clear = (up) => {
      let room = 2.6;
      eyeTo.copy(camera.position).y += up;
      for (let d = room; d <= far && place.open(tmpV.lerpVectors(look, eyeTo, d / far)); d += .5) room = d;
      return room;
    };
    const up = [0, 4, 8, 12].find((v) => clear(v) > Math.min(far - .6, 7)) ?? 12; // over the top when there is no room behind
    place.over = (place.over ?? 0) + (up - (place.over ?? 0)) * k;
    const room = clear(place.over);
    camera.position.y += place.over;
    camera.position.sub(look).multiplyScalar(room / far).add(look);
    camera.position.y = THREE.MathUtils.clamp(camera.position.y, place.data.bed(camera.position.x, camera.position.z) + .5, place.data.SAY.swims ? 16 : 60);
  }
  camera.lookAt(look);
  if (place?.view) { // up at the stars for a moment
    place.up = (place.up ?? 0) + ((place.sight > 0 ? 1 : 0) - (place.up ?? 0)) * Math.min(1, k * .5);
    if (place.up > .003) { ray.ray.direction.copy(look).sub(camera.position).normalize().lerp(place.view, place.up); camera.lookAt(tmpV.copy(camera.position).add(ray.ray.direction)); }
  }
  const wide = camera.aspect < 1 && place?.up > .003 ? 1 - place.up * .45 : 1; // a whole constellation fits on a phone held upright
  if (camera.zoom !== wide) { camera.zoom = wide; camera.updateProjectionMatrix(); }
  // The shop, or a last job, covers part of the screen, so the view moves to the middle of the rest.
  const job = document.body.classList.contains('working') || !!place && !shot && panelOpen();
  const side = shot?.shop ? $('closet').firstElementChild : job ? $('sheet') : null, low = narrow || job, was = shift.lengthSq();
  shift.lerp(tmpS.set(side && !low ? (side.offsetWidth + 16) / 2 : 0, side && low ? (side.offsetHeight - 40) / 2 : 0), side ? k : 1);
  if (was || shift.lengthSq()) camera.setViewOffset(innerWidth, innerHeight, shift.x, shift.y, innerWidth, innerHeight);
  sun.position.set(pos.x - 14, 30, pos.z + 16);
  sun.target.position.copy(pos);
}
let playing = '';
/** Music for wherever the hero is. Between islands, the last one keeps playing. */
function music() {
  const tune = titled ? 'menu' : battle ? 'battle' : fire ? 'campfire' : place ? trip : atHome ? 'home' : here >= 0 ? cfg.zones[here].id : playing;
  if (tune && tune !== playing) send('tune', { place: playing = tune });
  const a = around();
  if (a !== airy) try { parent.BBSounds.air(airy = a); } catch (_) { /* no audio */ }
}
for (const type of ['pointerup', 'keydown']) addEventListener(type, () => parent.BBSounds?.wake?.(), true);
function frame(now) {
  timer.update(now);
  renderer.shadowMap.needsUpdate = !(renderer.info.render.frame & 1);
  const dt = Math.min(timer.getDelta(), .05), t = timer.getElapsed();
  if (arcade) { wantJump = Math.max(0, wantJump - dt); stepBits(dt); arcade.frame(t, dt, renderer); tune(timer.getDelta()); return; }
  if (place) { away(t, dt); return; }
  opening(t, dt);
  if (ride) stepRide(dt); else if (!paused) step(dt); else { vel.x = vel.z = 0; if (!ground) { pos.y = Math.max(0, pos.y - 9 * dt); ground = pos.y === 0; } }
  hero.root.position.copy(pos);
  if (battle) {
    facing = battle.facing - .65; // both turn a little to the camera, so their faces show
    battle.npc.a.root.rotation.y = battle.facing + Math.PI + .65;
    battle.animate(dt, hero, pos);
  }
  document.body.classList.toggle('talking', !!talking && !talking.shop && !battle);
  if (talking && !talking.shop && !battle) { // each looks at the other, and a little to the camera
    const turn = (from, to) => { const a = Math.atan2(to.x - from.x, to.z - from.z), d = talking.yaw - a; return a + THREE.MathUtils.clamp(Math.atan2(Math.sin(d), Math.cos(d)), -.85, .85); };
    const ease = (now, want) => now + Math.atan2(Math.sin(want - now), Math.cos(want - now)) * (1 - Math.exp(-dt * 8));
    const n = npcs.find((v) => v.at === talking.at);
    if (n) n.a.root.rotation.y = ease(n.a.root.rotation.y, turn(n.at, pos));
    facing = ease(facing, turn(pos, talking.at));
  }
  if (talking?.shop) facing = talking.yaw + turned + (cfg.reduceMotion || hero.act || turned ? .3 : Math.sin(t * .8) * .6);
  hero.root.rotation.y = facing;
  hero.ghost.visible = !battle && !talking && blocker(pos, yaw, 0) < reach - 1;
  hero.think = panelOpen() && !!(asking || battle);
  hero.animate(dt, paused ? 0 : Math.hypot(vel.x, vel.z), !ground);
  // Everyone else gives a battle some room.
  const clear = (p) => {
    if (battle) return Math.hypot(p.x - battle.mid.x, p.z - battle.mid.z) < 8.5;
    if (!talking) return false;
    if (talking.shop) return Math.hypot(p.x - pos.x, p.z - pos.z) < 7;
    const x = p.x - talking.mid.x, z = p.z - talking.mid.z, s = Math.sin(talking.yaw), c = Math.cos(talking.yaw);
    return x * s + z * c > 1.2 && Math.abs(x * c - z * s) < 7; // between the talk and the camera
  };
  for (const n of npcs) {
    n.a.root.visible = Math.abs(n.at.x - pos.x) < 60 && (n === battle?.npc || n.at === talking?.at || !clear(n.at));
    n.l.visible = !battle && !talking && !titled && n.l.position.distanceTo(camera.position) > 7;
  }
  for (const f of finds) f.m.visible = Math.abs(f.m.position.x - pos.x) < 60 && !early() && !clear(f.m.position);
  for (const c of [...coins, ...springs]) c.visible = !clear(c.position);
  cfg.zones.forEach((z, i) => {
    if (z.gem) z.gem.visible = !clear(z.gem.position);
    if (z.toy) z.toy.visible = !clear(z.toy.position);
    for (const m of [...(z.bushes ?? []), z.note, ...(z.plants ?? [])]) if (m) m.visible = !clear(m.position);
    if (z.site) z.site.group.visible = !clear(z.site.group.position);
    if (z.sign) z.sign.visible = i !== here; // the banner has said where we are
  });
  for (const n of npcs) if (n.name) n.l.visible &&= Math.hypot(n.at.x - pos.x, n.at.z - pos.z) < 6; // fewer names in the way
  for (const g of guests) g.animate(dt, 0, false);
  for (const n of npcs) if (Math.abs(n.at.x - pos.x) < 40) notice(n), n.a.animate(dt, n === pal ? n.speed ?? 0 : 0, n.at.y > .4);
  floating?.step(t, pos);
  stepErrand(t);
  music(); stepSecrets(dt, t); stepFire(t); if (!titled) tally(dt);
  if (guest?.n.at.y > 0 && !titled) {
    guest.n.at.y = Math.max(0, guest.n.at.y - 5 * dt);
    guest.n.l.position.y = 3.9 + guest.n.at.y;
    if (!guest.n.at.y) { burst(guest.n.at.x, .2, guest.n.at.z, [0xffffff, 0xffd23f], 24, 6); guest.n.a.wave = 2; }
  }
  if (atHome) for (const m of kept) if (m.spin > 0) { m.spin = Math.max(0, m.spin - dt); m.rotation.y = m.spin * m.spin * 1.5 % (Math.PI * 2); }
  if (!cfg.reduceMotion) for (const s of spinners) s.rotation.y = t * 2.6;
  for (const s of springs) if (s.squash > 0) { s.squash = Math.max(0, s.squash - dt * 1.6); s.scale.y = 1 - Math.sin(s.squash * 14) * s.squash * .45; }
  for (const b of blocks) { b.m.visible = !early(); b.bump = Math.max(0, b.bump - dt * 3); b.m.position.y = 5.1 + Math.sin(b.bump * Math.PI) * .7; }
  thin(pos.x, THICK[quality]);
  if (!cfg.reduceMotion) {
    clock.value = t;
    alive(t);
    beyond(t, pos.x);
    clouds.position.x = Math.sin(t * .03) * 9;
  }
  ringLife = Math.max(0, ringLife - dt * (path.length ? .4 : 2));
  ring.visible = ringLife > 0;
  ring.material.opacity = Math.min(1, ringLife * 2);
  ring.scale.setScalar(1 + Math.sin(t * 8) * .1);
  if (here >= 0 && !battle) cfg.zones[here].toy?.step(dt, t, playground);
  if (!paused) { gazing -= dt; walkPal(dt); stepFinds(dt, t); stepNose(); }
  quest?.animate(dt, t, yaw, pos, cfg.reduceMotion);
  for (const z of cfg.zones) z.site?.animate(dt, burst);
  if (mending?.fire?.visible) gaze.y = 1.6 + mending.fire.position.y * .8;
  pointTheWay(t, dt);
  teach(dt);
  stepBits(dt);
  hud();
  follow(cfg.reduceMotion ? 1 : 1 - Math.exp(-dt * (gazing > 0 ? 3 : 6)));
  farOff(() => renderer.render(scene, camera));
  tune(timer.getDelta());
}

/**
 * Draws without what cannot be made out: small things a long way off, such as
 * other islands' coins, bushes and people, and anything lost in the haze.
 */
const HAZE = 150, sizes = new WeakMap(), sizeBox = new THREE.Box3(), eyeTo = new THREE.Vector3();
function farOff(render) {
  const hidden = [];
  for (const o of scene.children) {
    if (!o.visible || o.isLight) continue;
    let ball = sizes.get(o);
    if (!ball) {
      ball = sizeBox.setFromObject(o).getBoundingSphere(new THREE.Sphere());
      ball.center.sub(o.position); // so that it can move
      sizes.set(o, ball);
    }
    if (ball.radius > 40) continue; // the sky and the sea
    const gap = eyeTo.copy(o.position).add(ball.center).distanceTo(camera.position);
    if (o.far) o.far[0].geometry = o.far[gap > 70 ? 2 : 1];
    if (gap - ball.radius > HAZE || ball.radius < 6 && gap > 26 + ball.radius * 16) { o.visible = false; hidden.push(o); }
  }
  render();
  for (const o of hidden) o.visible = true;
}

/** Slow tablets drop to a cheaper picture instead of a jerky one. */
let thin = null; // how much grass to draw
let before = null; // the quality this device needed last time
try { before = sessionStorage.getItem('quality'); } catch (_) { /* private browsing */ }
const BEST = 3, SHARP = [1, 1, 1.5, 2], THICK = [.35, .6, 1, 1];
// One step better than last time, in case that was only a busy moment.
let quality = Math.min(BEST, +(before ?? BEST) + 1), slow = 0, seen = -90; // the first seconds are always busy
function tune(dt) {
  if (dt > .2 || !quality) return; // hidden or just back
  if (++seen < 0) return;
  slow += dt;
  if (seen < 90) return;
  if (slow / seen > 1 / 26) {
    quality--;
    if (!quality) sun.castShadow = false;
    try { sessionStorage.setItem('quality', quality); } catch (_) { /* private browsing */ }
    resize();
  }
  slow = seen = 0;
}

function resize() {
  if (!innerWidth || !innerHeight) return; // folded away
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
  renderer.setPixelRatio(Math.min(devicePixelRatio, SHARP[quality]));
  renderer.setSize(innerWidth, innerHeight);
  arcade?.fit();
}
addEventListener('resize', resize);

/** Draws only while the world can be seen, to save battery and graphics memory. */
let drawing = false;
const draw = () => { drawing = true; renderer.setAnimationLoop(awake ? posing ? pose3d : frame : null); };

const GHOST = new THREE.MeshBasicMaterial({ color: 0x6f5fb8, depthFunc: THREE.GreaterDepth, depthWrite: false, fog: false });
/** Dresses the hero, the sky and the trail. Only what changed is rebuilt. */
async function dress(look) {
  trail = TRAILS[look.trail] ?? null;
  if (look.sky !== dress.sky) sky(dress.sky = look.sky);
  const key = JSON.stringify([cfg.hero, look.skin, look.outfit, look.wears, look.face, look.voice, look.joy]);
  if (key === dress.key) return;
  dress.key = key;
  const a = await Actor.make(cfg.hero, { ...look, accessory: look.wears });
  if (key !== dress.key) return; // something else was tried on meanwhile
  const old = hero;
  hero = a;
  // Behind a tree, the hero still shows as a plain shape.
  const body = hero.root.children.find((o) => o.isSkinnedMesh);
  const ghost = new THREE.SkinnedMesh(body.geometry, GHOST);
  ghost.bind(body.skeleton, body.bindMatrix);
  ghost.renderOrder = 1; body.renderOrder = 2;
  hero.root.add(ghost);
  hero.ghost = ghost;
  if (old) {
    for (const k of ['pose', 'act', 'cheer', 'age']) hero[k] = old[k];
    hero.root.position.copy(old.root.position);
    scene.remove(old.root);
    old.root.traverse((o) => { if (o.isSkinnedMesh) { o.geometry.dispose(); o.skeleton.dispose(); } });
  }
  scene.add(hero.root);
}

// ---- moves and the shop ----------------------------------------------------

const moves = () => cfg.shop.items.filter((i) => i.kind === 'emotes' && i.mine);
const perform = (a, name) => { if (name === 'wave' || name === 'cheer') a[name] = 1.6; else a.act = { name, at: 0 }; };
/** The hero does a move, and whoever is close answers with one. */
function act(id) {
  const name = id.slice(6);
  $('tray').hidden = true;
  if (!shopping() && (paused || !ground)) return;
  halt();
  hero.cheer = hero.wave = 0; hero.act = null;
  perform(hero, name);
  sfx(name === 'cheer' ? 'unlock' : 'popup');
  if (shopping()) return;
  setTimeout(() => {
    for (const n of npcs) if (Math.hypot(n.at.x - pos.x, n.at.z - pos.z) < 8) perform(n.a, name === 'nap' ? 'wave' : name);
  }, 450);
}
$('moves').onclick = () => {
  const open = $('tray').hidden && !paused;
  $('tray').hidden = !open;
  $('moves').setAttribute('aria-expanded', open);
  $('moves').blur();
  if (open) $('tray').replaceChildren(...moves().map((m) => button(`${m.emoji} ${m.name}`, () => act(m.id))));
};

function shop(d) {
  const mine = cfg.shop;
  cfg.shop = d;
  purse(d.purse);
  if (d.show && !panelOpen() && !battle) {
    halt(); keys.clear();
    paused = closable = true;
    $('tray').hidden = true;
    const clear = [0, .7, -.7, 1.4, -1.4, 2.1, -2.1, 3.1].map((o) => yaw + o).find((y) => blocker(pos, y, 0) > 9) ?? yaw;
    foe = talking = { mid: pos.clone(), yaw: clear, at: pos, shop: true };
    turned = 0;
    openShop(d, { send, sfx, pose, done: close, move: act, look: async (pick) => {
      if (pick) turned = pick.kind === 'back' ? 2.5 : 0;
      await dress(lookOf(cfg.shop, pick, cfg.skin));
      if (pick?.kind === 'voices') hero.say(HELLO);
      if (pick?.kind === 'cheers') hero.cheer = 2;
    }, paid: () => { hush(); $('panel').classList.remove('on'); closable = true; } });
  } else if (shopping() && !talking?.book) {
    shopNews(d);
    if (d.bought) { hero.cheer = 2; sfx('levelup'); burst(pos.x, 2.6, pos.z, [0xffd23f, 0xff6b9d, 0x4dabff, 0xffffff], 60, 9); }
    dress(lookOf(d, null, cfg.skin));
  } else if (JSON.stringify(mine.items.map((i) => i.on)) !== JSON.stringify(d.items.map((i) => i.on))) dress(lookOf(d, null, cfg.skin));
}

// ---- the hero maker --------------------------------------------------------

const HELLO = "Hello! Let's go exploring!";
let posing = false;
/** The hero on a patch of grass, to turn with a finger. Flutter owns the choices and sends each one. */
async function strike(d) {
  Object.assign(cfg, { hero: d.hero, sound: d.sound, reduceMotion: d.reduceMotion });
  if (!posing) {
    started = posing = true;
    document.body.classList.add('posing');
    sky(dress.sky = '');
    clouds.position.set(-22, 5, 12);
    for (const o of [guide, dots, marker, light, ring]) o.visible = false;
    const patch = add(new THREE.CylinderGeometry(3.4, 3, .5, 48), clay(0x7ed957, { roughness: .85 }), 0, -.25, 0);
    patch.castShadow = false;
    add(new THREE.CylinderGeometry(3, 1.5, 1.6, 48), clay(0x9a5b34, { roughness: .9 }), 0, -1.25, 0);
    sun.position.set(-5, 11, 9);
    sun.target.position.set(0, 0, 0);
    Object.assign(sun.shadow.camera, { left: -4, right: 4, top: 5, bottom: -3 });
    sun.shadow.camera.updateProjectionMatrix();
  }
  await dress({ ...d, sky: '' });
  if (!drawing) {
    resize();
    pose3d();
    draw();
    send('posed');
  }
  if (d.act === 'voice') hero.say(HELLO);
  else if (d.act) { hero.cheer = 1.8; burst(0, 2.6, 0, [0xffd23f, 0xff6b9d, 0x4dabff, 0xffffff], 26, 6); }
}
function pose3d(now) {
  timer.update(now);
  const dt = Math.min(timer.getDelta(), .05);
  renderer.shadowMap.needsUpdate = true;
  hero.root.rotation.y = turned + .25;
  hero.ghost.visible = false;
  hero.animate(dt, 0, false);
  stepBits(dt);
  // The whole hero fits, hat and all, however wide or narrow the space is.
  const far = 4.5 * Math.max(1, .78 / camera.aspect);
  camera.position.set(0, 1.6 + far * .1, far);
  camera.lookAt(0, 1.42, 0);
  renderer.render(scene, camera);
}

// ---- the opening -----------------------------------------------------------

let titled = false, waking = 0; // waking: seconds until the hero is up
/** The hero naps where the child stopped, until Play. */
function title() {
  titled = true;
  pitch = .24;
  document.body.classList.add('titled');
  const g = nextGoal({ zones: cfg.zones, at: Math.max(0, cfg.zones.findIndex((z) => z.id === cfg.at)), stars: cfg.stars, letters: cfg.quest ? cfg.quest.found.length + 1 : 0, focus: cfg.focus });
  $('intro').textContent = cfg.title === 'new' ? `A storm has mixed up the islands. Wake up, ${cfg.name}!` : `Welcome back, ${cfg.name}!${g ? ` Next: ${g.text}.` : ''}`;
  $('grown').onclick = () => send('grownups');
  $('swap').onclick = () => send('players');
  $('play').onclick = () => {
    $('play').onclick = null;
    document.body.classList.remove('titled');
    titled = false;
    hero.act = { name: 'stretch', at: 0 };
    sfx('popup');
    waking = cfg.reduceMotion ? .01 : 1.7;
  };
}
/** The slow look around during the opening, then the swing back to the usual view. */
function opening(t, dt) {
  if (titled) {
    if (!hero.act || hero.act.at > 3) hero.act = { name: 'nap', at: .6 };
    yaw = cfg.reduceMotion ? 0 : Math.sin(t * .22) * .45;
  } else if (waking > 0) {
    const k = cfg.reduceMotion ? 1 : 1 - Math.exp(-dt * 3);
    yaw -= yaw * k;
    pitch += (PITCHED - pitch) * k;
    if ((waking -= dt) <= 0) { begun(); next(); }
  }
}
function begun() {
  paused = false;
  focus();
  if (early() && !localStore(LESSON)) learn(0);
}

// ---- how to play -----------------------------------------------------------

const LESSON = 'flutter.world3d_lesson'; // kept with the child's own save
const localStore = (key) => { try { return localStorage.getItem(key); } catch (_) { return null; } };
let lesson = -1, since = null; // the step being taught, and where things were when it began
const guideName = () => goal?.text.match(/^Talk to (.+)/)?.[1];
const STEPS = [
  { touch: 'Slide the white circle to walk.', mouse: 'Press the arrow keys to walk, or click the ground.', done: () => Math.hypot(pos.x - since.x, pos.z - since.z) > 3 },
  { touch: 'Press Jump!', mouse: 'Press the space bar to jump.', done: () => !ground },
  { touch: 'Drag the sky to look around.', mouse: 'Hold the mouse button and drag to look around.', done: () => Math.abs(yaw - since.yaw) + Math.abs(pitch - since.pitch) > .4 },
  { touch: () => `Follow the white dots${guideName() ? ` to ${guideName()}` : ''}, or press Go.`, done: () => !goal || Math.hypot(goal.at.x - pos.x, goal.at.z - pos.z) < 3.4 },
];
/** Teaches step [k] by having the child do it. Past the last step, the lesson is over. */
function learn(k) {
  const s = STEPS[k];
  lesson = s ? k : -1;
  if (s) document.body.dataset.lesson = k; else delete document.body.dataset.lesson;
  $('hint').hidden = !s;
  if (!s) { try { localStorage.setItem(LESSON, 'true'); } catch (_) { /* private browsing */ } return; }
  since = { x: pos.x, z: pos.z, yaw, pitch, at: 0, said: '' };
}
function teach(dt) {
  if (lesson < 0) return;
  const off = atHome || !!place, busy = paused || panelOpen();
  if (off || quest) { learn(STEPS.length); return; } // they have found their own way
  $('hint').hidden = busy;
  if (busy) return;
  const s = STEPS[lesson], put = document.body.classList.contains('touch') || !s.mouse ? s.touch : s.mouse, text = typeof put === 'string' ? put : put();
  since.at += dt;
  if (text !== since.said) {
    since.said = text;
    $('hinttext').textContent = text;
    $('hintstep').textContent = `Step ${lesson + 1} of ${STEPS.length}`;
    if (cfg.read && window.speechSynthesis) speak(text);
  }
  if (since.at < .6 || !s.done()) return;
  sfx('correct');
  burst(pos.x, pos.y + 2.4, pos.z, [0xffd23f, 0xffffff, 0x4dabff], 24, 6);
  learn(lesson + 1);
}
$('hintskip').onclick = () => { $('hintskip').blur(); learn(STEPS.length); };

/** Applies what a parent can change, at the start and after a visit to their page. */
function settle(d) {
  Object.assign(cfg, d);
  const on = document.body.classList;
  on.toggle('still', !!cfg.reduceMotion); on.toggle('large', !!cfg.large); on.toggle('spaced', !!cfg.spaced);
  clocked.at = 0;
  showTrip();
}
async function start(data) {
  if (started) return;
  started = true;
  cfg = data;
  cfg.pals ??= { points: {}, today: [] };
  settle(cfg);
  showStars();
  corner();
  purse(cfg.shop.purse);
  $('walk').style.backgroundImage = `url(../assets/assets/images/heroes/${cfg.hero}.webp)`;
  try { localStorage.setItem('flutter.world3d_hero', JSON.stringify(cfg.hero)); } catch (_) { /* private browsing */ } // who walks on the loading screen
  const first = cfg.zones[0].id, total = cfg.zones.length + 2;
  let loaded = 0;
  const tick = (p) => p.then((v) => { $('fill').style.width = `${Math.round(++loaded / total * 100)}%`; send('loading', { part: loaded / total }); return v; });
  await tick(document.fonts.load('600 20px Fredoka').catch(() => {}));
  islands = cfg.zones.map((_, i) => centre(i));
  const mine = lookOf(cfg.shop, null, cfg.skin);
  air = airAt(cfg.now ? new Date(cfg.now) : new Date());
  sky(dress.sky = mine.sky);
  await Promise.all([tick(dress(mine)), ...cfg.zones.map((_, i) => tick(buildIsland(i)))]);
  for (let i = 0; i < cfg.zones.length - 1; i++) bridge(i);
  buildHome();
  gates();
  const grass = plants(cfg.zones);
  thin = grass.thin;
  scene.add(...[grass, props(cfg.zones), edges(cfg.zones)].flatMap((g) => [...g.children])); // on their own, so each island's can be left out
  alive = life(scene, cfg.zones.length);
  alive(0);
  beyond = horizon(scene, cfg.zones.length);
  beyond(3, centre(0).x);
  if (cfg.title) title();
  const at = Math.max(0, cfg.zones.findIndex((z) => z.id === (cfg.at || first) && z.unlocked));
  pos.set(centre(at).x + 1.3, 0, centre(at).z + 5);
  resize();
  follow(1);
  await renderer.compileAsync(scene, camera);
  draw();
  $('load').classList.add('off');
  if (titled) $('play').focus({ preventScroll: true }); else begun();
  send('playing');
  cfg.zones.forEach((_, i) => addPeople(i)); // after first paint: nice to have
  if (cfg.quest) begin(cfg.quest);
  if (cfg.visitor && !cfg.visitor.done) news ??= { title: 'A visitor is here!', says: `${cfg.visitor.name} came from ${cfg.visitor.place}.` };
  land(at).catch(() => {});
  next();
}

addEventListener('message', (e) => {
  if (e.origin !== location.origin || e.source !== parent) return;
  const d = e.data;
  if (d?.bb === 'init') start(d).catch((err) => send('failed', { why: String(err) }));
  if (d?.bb === 'pose') strike(d).catch((err) => send('failed', { why: String(err) }));
  if (d?.bb === 'awake') { awake = d.on; if (drawing) draw(); }
  if (d?.bb === 'settings') settle(d);
  if (d?.bb === 'trip') tripped(d);
  if (d?.bb === 'pal') closer(d);
  if (d?.bb === 'question') question(d.q);
  if (d?.bb === 'offline') open('The questions are stuck', 'Check the internet, then try again.', [['Try again', (b) => { b.disabled = true; send(d.type, d.data); }, 'go'], ...(battle || running() ? [] : [['Keep exploring', close]])]);
  if (d?.bb === 'me') book(d);
  if (d?.bb === 'game') openGame(d);
  if (d?.bb === 'played') results(d);
  if (d?.bb === 'friend') grown(d);
  if (d?.bb === 'powers') gained(d);
  if (d?.bb === 'quest') questReply(d.quest);
  if (d?.bb === 'reward') { prize = d; next(); }
  if (d?.bb === 'progress') { progress = d; next(); }
  if (d?.bb === 'fight') fight(d);
  if (d?.bb === 'shop' && d.items) shop(d);
  if (d?.bb === 'purse') {
    purse(d.purse);
    if (d.level || d.unlocks?.length) news = d.level ? d : { ...d, title: 'New for you!' };
    if (d.coins === 0 && cfg.coins) news = { title: 'All coins found!', says: 'More will be here tomorrow.' };
    if ('coins' in d && !(cfg.coins = d.coins)) for (const c of coins.splice(0)) { spinners.splice(spinners.indexOf(c), 1); scene.remove(c); }
    next();
  }
  if (d?.bb === 'bossQuestion') bossQuestion(d.q);
  if (d?.bb === 'bossAgain') secondGo?.(d.hint);
});
send('ready');
// Window for browser checks; a hidden tab looks slow, so it can hold quality.
window.world = { sky: skyPath, use: useThing, brief, offer, move: (name) => { hero.act = { name, at: 0 }; }, place: () => place, visitPlace: visit, leave, talkHost, meet, placeTo, ski, rideUp, at: (x, y, z) => { pos.set(x, y, z); vel.set(0, 0, 0); look.copy(pos); }, rest: (s) => { clocked.s = s; clocked.at = 0; }, z: (i) => cfg.zones[i], game: () => arcade, info: () => renderer.info.memory, begins, springs, clock: () => timer.getElapsed(), scene, chat, talk, npc: (k) => npcs[k] ?? npcs.find((n) => n.name === k),  quiz: (q) => { asking = null; const b = blocks[0] ?? finds[0]; b.done = false; ask(b); question(q); }, hero: () => hero, goTo, close, view: (y, p, z, names = true) => { yaw = y; pitch = p; zoom = z; scene.traverse((o) => { if (o.isSprite) o.material.opacity = +names; }); }, unlock: (i) => unlock(i), test: () => { quest.take(quest.letters[0]); next(); }, letters: () => quest?.letters.map((b) => [b.m.position.x, b.m.position.z]), visit: (i) => pos.set(centre(i).x + 1.3, 0, centre(i).z + 5), best: () => { quality = BEST; sun.castShadow = true; resize(); },  state: () => ({ x: pos.x, y: pos.y, z: pos.z, here, paused, awake, frames: renderer.info.render.frame, action: action?.text, npcs: npcs.map((n) => n.text), yaw, pitch, zoom, quality, path: path.length, calls: renderer.info.render.calls, tris: renderer.info.render.triangles }) };
