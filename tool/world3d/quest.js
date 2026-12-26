// The lost letters of a quest, one at a time and in order, and the strip that shows which are found.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { lettersOf } from './layout.js';
import { beam } from './scenery.js';

const FLY = .8; // seconds from the grass to the hero's hands
const $ = (id) => document.getElementById(id);
const cube = new RoundedBoxGeometry(1.35, 1.35, 1.35, 3, .22);

function face(letter, colour) {
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const g = c.getContext('2d');
  g.fillStyle = '#fff'; g.fillRect(0, 0, 128, 128);
  g.strokeStyle = colour; g.lineWidth = 14; g.strokeRect(10, 10, 108, 108);
  g.fillStyle = '#2b1c50'; g.font = '600 86px Fredoka, sans-serif';
  g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(letter, 64, 70);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

/** The letter tiles, found ones filled in. */
export function tiles(word, found) {
  const row = document.createElement('span');
  row.className = 'tiles';
  row.setAttribute('aria-hidden', 'true');
  row.append(...[...word].map((l, k) => {
    const on = found.includes(k);
    return Object.assign(document.createElement('b'), { textContent: on ? l : '', className: on ? 'on' : '' });
  }));
  return row;
}

export class Quest {
  constructor({ zone, skill, word, found, trail }, index, [cx, , cz], colour, scene) {
    Object.assign(this, { zone, skill, word, trail, index, colour, scene, found: [...found], flying: [], letters: [] });
    this.spots = lettersOf(zone).map(([x, z]) => [cx + x, cz + z]);
    this.bring();
    this.show();
  }

  /** Puts out the next letter, so there is only ever one place to go. */
  bring() {
    const { word, colour, scene, index } = this, k = [...word].findIndex((_, i) => !this.found.includes(i));
    this.letters = [];
    if (k < 0) return;
    const [x, z] = this.spots[k];
    const m = new THREE.Mesh(cube, new THREE.MeshStandardMaterial({ map: face(word[k], colour), roughness: .45, emissive: colour, emissiveIntensity: .12 }));
    m.position.set(x, 1.5, z);
    m.castShadow = true;
    const light = beam(0xffd23f);
    light.position.set(x, 0, z);
    light.scale.set(.7, 2, .7);
    scene.add(m, light);
    this.letters = [{ m, light, k, letter: word[k], id: `letter-${k}`, zone: index, done: false }];
  }

  show() {
    const n = this.found.length, total = this.word.length;
    const text = document.createElement('span');
    text.textContent = this.skill;
    $('quest').replaceChildren(text, tiles(this.word, this.found));
    $('quest').setAttribute('aria-label', `Quest: ${this.skill}. ${n} of ${total} letters found.`);
    document.body.classList.add('questing');
  }

  take(b) {
    b.done = true;
    b.life = FLY;
    this.scene.remove(b.light);
    this.flying.push(b);
    this.found.push(b.k);
    this.bring();
    this.show();
  }

  /** Letters turn to the camera so they can be read, and bob a little. */
  animate(dt, t, yaw, hero, still) {
    for (const { m, k } of this.letters) {
      m.rotation.y = yaw + (still ? 0 : Math.sin(t * 1.3 + k) * .35);
      if (!still) m.position.y = 1.5 + Math.sin(t * 2 + k) * .18;
    }
    this.flying = this.flying.filter((b) => {
      b.life -= dt;
      if (still || b.life <= 0) { this.drop(b); return false; }
      b.m.position.lerp(hero.clone().setY(hero.y + 3.4), 1 - Math.exp(-dt * 7));
      b.m.rotation.y += dt * 12;
      b.m.scale.setScalar(Math.min(1, b.life / FLY * 1.6));
      return true;
    });
  }

  drop(b) {
    this.scene.remove(b.m, b.light);
    b.m.material.map.dispose();
    b.m.material.dispose();
  }

  end() {
    [...this.letters, ...this.flying].forEach((b) => this.drop(b));
    this.letters = []; this.flying = [];
    document.body.classList.remove('questing');
  }
}
