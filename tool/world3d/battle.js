// A boss battle on the island: where the two stand, the camera, what flies
// between them and the health bars. Flutter keeps every rule and score.
import * as THREE from 'three';
import { centreOf, standFor } from './layout.js';
import { FRIENDS } from './friends.js';

const FLIGHT = .55; // seconds in the air
const $ = (id) => document.getElementById(id);
const shape = new THREE.Shape();
for (let k = 0; k < 10; k++) {
  const a = k * Math.PI / 5 + Math.PI / 2, r = k % 2 ? .28 : .62;
  shape[k ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r);
}
const starGeo = new THREE.ExtrudeGeometry(shape, { depth: .16, bevelSize: .06, bevelThickness: .06, bevelSegments: 2 }).center();
const starMat = new THREE.MeshStandardMaterial({ color: 0xffd23f, emissive: 0xffa800, emissiveIntensity: .7, roughness: .3 });
const inkGeo = new THREE.IcosahedronGeometry(.45, 3);
const inkMat = new THREE.MeshStandardMaterial({ color: 0x5a3aa8, roughness: .2 });

const bubbleGeo = new THREE.SphereGeometry(2, 32, 20);
const bubbleMat = new THREE.MeshStandardMaterial({ color: 0x9fe0ff, transparent: true, opacity: .38, roughness: .08, metalness: .1, depthWrite: false });

export class Battle {
  /** [spot] is { x, y, z, yaw } for a battle that is not on an island. */
  constructor(index, id, npc, scene, still, spot) {
    const [cx, , cz] = spot ? [0, 0, 0] : centreOf(index), at = spot ?? standFor(id, FRIENDS[id]?.length ?? 0);
    Object.assign(this, { index, id, npc, scene, still, yaw: at.yaw, flying: [], hurt: { hero: 0, boss: 0 } });
    this.stand = new THREE.Vector3(cx + at.x, at.y ?? 0, cz + at.z);
    this.home = npc.at.clone();
    this.mid = this.stand.clone().add(this.home).multiplyScalar(.5);
    this.bubble = new THREE.Mesh(bubbleGeo, bubbleMat);
    this.bubble.position.copy(this.home).setY(this.home.y + 1.5);
    this.bubble.scale.setScalar(.001);
    scene.add(this.bubble);
    document.body.classList.add('fighting');
  }

  /** Health as hearts and stars, with the numbers read aloud. */
  show(d, heroName, bossName) {
    const row = (name, now, max, sign, what) => {
      const card = document.createElement('div'), pips = document.createElement('span');
      card.className = 'card';
      card.setAttribute('role', 'img');
      card.setAttribute('aria-label', `${name}: ${now} of ${max} ${what}`);
      pips.className = what;
      pips.append(...Array.from({ length: max }, (_, k) => Object.assign(document.createElement('i'), { textContent: sign, className: k < now ? '' : 'gone' })));
      card.append(name, pips);
      return card;
    };
    this.shield = !!d.bubble;
    $('fight').replaceChildren(row(heroName, d.hearts, d.maxHearts, '\u2665', 'hearts'), row(bossName, d.health, d.maxHealth, '\u2605', 'stars'));
  }

  /** Sends [count] stars at the boss, or one ink blob at the hero. */
  strike(who, count, landed) {
    const [from, to] = who === 'boss' ? [this.stand, this.home] : [this.home, this.stand];
    for (let k = 0; k < count; k++) {
      const m = who === 'boss' ? new THREE.Mesh(starGeo, starMat) : new THREE.Mesh(inkGeo, inkMat);
      m.visible = false;
      this.scene.add(m);
      this.flying.push({ m, from, to, who, t: -k * .16, landed: k === count - 1 ? landed : null });
    }
  }

  animate(dt, hero, pos) {
    const round = this.bubble.scale.x + ((this.shield ? 1 : .001) - this.bubble.scale.x) * (this.still ? 1 : 1 - Math.exp(-dt * 9));
    this.bubble.scale.setScalar(round); this.bubble.visible = round > .02;
    pos.lerp(this.stand, this.still ? 1 : 1 - Math.exp(-dt * 7));
    this.flying = this.flying.filter((f) => {
      f.t += dt / FLIGHT;
      if (f.t < 1) {
        f.m.visible = f.t > 0;
        f.m.position.lerpVectors(f.from, f.to, Math.max(0, f.t)).setY(this.home.y + 1.5 + Math.sin(Math.max(0, f.t) * Math.PI) * 1.6);
        f.m.rotation.z -= dt * 14;
        return true;
      }
      this.scene.remove(f.m);
      this.hurt[f.who] = 1;
      f.landed?.();
      return false;
    });
    for (const [who, a, dir] of [['hero', hero.root, -1], ['boss', this.npc.a.root, 1]]) {
      const h = this.hurt[who] = Math.max(0, this.hurt[who] - dt * 2.2), push = this.still ? 0 : Math.sin(h * Math.PI) * .9 * dir;
      const at = who === 'hero' ? this.stand : this.home;
      if (who === 'boss' || h) a.position.set(at.x + Math.cos(this.yaw) * push, at.y + Math.sin(h * Math.PI) * .5, at.z - Math.sin(this.yaw) * push);
      a.scale.y = 1 - (this.still ? 0 : Math.sin(h * Math.PI) * .22);
    }
  }

  /** Radians to face the other fighter. */
  get facing() { return Math.atan2(this.home.x - this.stand.x, this.home.z - this.stand.z); }

  end(hero) {
    this.flying.forEach((f) => this.scene.remove(f.m));
    hero.root.scale.y = this.npc.a.root.scale.y = 1;
    this.npc.a.root.position.copy(this.home);
    this.scene.remove(this.bubble);
    document.body.classList.remove('fighting');
  }
}
