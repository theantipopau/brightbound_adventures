// Renders the logo and app icon from the game's own models. Open art.html
// (see README.md) and call window.art('logo' | 'icon' | 'cast', width, height).
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { Font } from 'three/addons/loaders/FontLoader.js';
import { TextGeometry } from 'three/addons/geometries/TextGeometry.js';
import letters from './logo_font.json'; // the logo's glyphs, taken from Fredoka SemiBold

const PLUM = 0x2b1c50, SUN = 0xffb800, PINK = 0xff3d7f;
const clay = (color, extra) => new THREE.MeshStandardMaterial({ color, roughness: .42, ...extra });
const gltf = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);

async function hero(name, wears, { wave = 0, outfit } = {}) {
  const g = (await gltf.loadAsync(`art_models/${name}.glb`)).scene, root = new THREE.Group();
  g.rotation.y = -Math.PI / 4;
  root.add(g);
  if (wears) g.getObjectByName('head').add((await gltf.loadAsync(`art_models/${wears}.glb`)).scene.getObjectByName('headMesh'));
  if (outfit) g.traverse((m) => { if (m.material?.name === 'outfit') m.material.color.set(outfit); });
  const front = new THREE.Vector3(Math.SQRT1_2, 0, Math.SQRT1_2);
  if (wave) g.getObjectByName(wave > 0 ? 'armR' : 'armL').quaternion.setFromAxisAngle(front, wave);
  return root;
}

/** One line of chunky letters that hop up and down, on a plum backing. */
function word(font, text, size, colours, gap = .05) {
  const row = new THREE.Group();
  let x = 0;
  [...text].forEach((ch, i) => {
    const make = (bevel, depth, z, mat) => {
      const m = new THREE.Mesh(new TextGeometry(ch, { font, size, depth, curveSegments: 14, bevelEnabled: true, bevelSize: bevel, bevelThickness: bevel, bevelSegments: 6 }), mat);
      m.position.z = z;
      return m;
    };
    const letter = new THREE.Group();
    letter.add(make(size * .05, size * .16, 0, clay(colours[i % colours.length])),
      make(size * .15, size * .08, -size * .34, new THREE.MeshBasicMaterial({ color: PLUM })));
    letter.position.set(x, Math.sin(i * 2.1) * size * .035, 0);
    letter.rotation.z = Math.sin(i * 1.7 + .6) * .05;
    x += font.data.glyphs[ch].ha * size / font.data.resolution + size * gap;
    row.add(letter);
  });
  row.children.forEach((l) => { l.position.x -= x / 2; });
  return row;
}

window.art = async (what, w, h) => {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
  renderer.setSize(w, h);
  document.body.replaceChildren(renderer.domElement);
  const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(20, w / h, 1, 100);
  scene.environment = new THREE.PMREMGenerator(renderer).fromScene(new RoomEnvironment(), .04).texture;
  scene.environmentIntensity = .3;
  const sun = new THREE.DirectionalLight(0xfff0d0, 2.1);
  sun.position.set(-4, 7, 9);
  scene.add(sun, new THREE.HemisphereLight(0xdff1ff, 0xb59a86, 1.5));
  if (what === 'icon') {
    const bear = await hero('bear', 'explorer_hat');
    bear.rotation.y = -.18;
    scene.add(bear);
    const box = new THREE.Box3().setFromObject(bear), top = box.max.y;
    camera.position.set(0, top * .74, 5.9);
    camera.lookAt(0, top * .7, 0);
  } else if (what === 'cast') {
    const cast = [['quokka', 'headphones', 0xffb800], ['cat', null, 0xff3d7f], ['turtle', 'explorer_hat', 0x4dabff], ['dragon', 'wizard_hat', 0x7b3fe4], ['koala', 'bow', 0xff3d7f], ['tiger', 'crown', 0xe03131], ['platypus', 'glasses', 0x2f9e44], ['penguin', 'pirate_hat', 0x4dabff], ['panda', 'star', 0x7b3fe4]];
    for (const [i, [name, wears, outfit]] of cast.entries()) {
      const a = await hero(name, wears, { outfit, wave: i % 4 === 1 ? 2.2 : i % 4 === 3 ? -2.2 : 0 });
      a.position.x = (i - 4) * 1.75; a.rotation.y = (4 - i) * .07;
      scene.add(a);
    }
    camera.position.set(0, 1.5, 24.5);
    camera.lookAt(0, 1.18, 0);
  } else {
    const font = new Font(letters);
    const a = word(font, 'Bright', 2, [SUN]), b = word(font, 'Bound', 2, [PINK]), c = word(font, 'Adventures', .8, [0xffffff], .1);
    a.position.set(-.35, 1.1, .1); b.position.set(.35, -.72, 0); c.position.set(.2, -1.72, .5);
    scene.add(a, b, c);
    const bear = await hero('bear', 'explorer_hat', { wave: 2, outfit: 0xff3d7f }), fox = await hero('fox', null, { wave: -2, outfit: 0x4dabff });
    bear.position.set(-1.7, 1.75, -.9); bear.rotation.y = .16; bear.scale.setScalar(1.35);
    fox.position.set(1.05, 1.7, -.9); fox.rotation.y = -.16; fox.scale.setScalar(1.35);
    scene.add(bear, fox);
    camera.position.set(0, 1.45, 24);
    camera.lookAt(0, 1.45, 0);
  }
  renderer.render(scene, camera);
  return renderer.domElement.toDataURL('image/png');
};
