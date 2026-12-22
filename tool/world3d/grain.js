// Surface texture without image files: one small tile of soft noise, laid on
// from three sides, so nothing needs UVs and nothing is downloaded.
import * as THREE from 'three';

const N = 128;
function tile() {
  const data = new Uint8Array(N * N * 4), seeds = [1, 2, 3, 4].map((s) => (x, y) => { const v = Math.sin(x * 127.1 + y * 311.7 + s * 74.7) * 43758.5453; return v - Math.floor(v); });
  const soft = (rnd, x, y, cells) => {
    const u = x / N * cells, v = y / N * cells, i = Math.floor(u), j = Math.floor(v), s = (t) => t * t * (3 - 2 * t), a = s(u - i), b = s(v - j);
    const p = (dx, dy) => rnd((i + dx) % cells, (j + dy) % cells);
    return (p(0, 0) * (1 - a) + p(1, 0) * a) * (1 - b) + (p(0, 1) * (1 - a) + p(1, 1) * a) * b;
  };
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    const k = (y * N + x) * 4;
    data[k] = 255 * (soft(seeds[0], x, y, 4) * .55 + soft(seeds[0], x, y, 8) * .3 + soft(seeds[0], x, y, 16) * .15); // clouds
    data[k + 1] = 255 * (soft(seeds[1], x, y, 32) * .5 + soft(seeds[1], x, y, 64) * .5); // specks
    data[k + 2] = 255 * (soft(seeds[2], x, y, 64) * .4 + seeds[2](x, y >> 2) * .6); // short strands
    data[k + 3] = 255;
  }
  const t = new THREE.DataTexture(data, N, N);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter;
  t.generateMipmaps = true; t.needsUpdate = true;
  return t;
}
const noise = { value: tile() };

// Each sets `shade`, which multiplies the colour.
const LOOK = {
  // Strands and a soft light edge, like a felt toy.
  fur: `float strand = triplanar(vGrain * 2.6).b; shade = .86 + strand * .28;
    float edge = pow(1. - abs(dot(normalize(vNormal), normalize(vViewPosition))), 2.5); shade += edge * .35;`,
  // Mottled lawn on top, bands of rock down the sides.
  land: `vec3 cloud = triplanar(vGrain * .11).rgb; vec3 speck = triplanar(vGrain * .62).rgb; float flat_ = smoothstep(.55, .85, vUpward);
    float lawn = .84 + cloud.r * .24 + speck.g * .1;
    float layer = sin(vGrain.y * 9. + cloud.r * 9.) * .5 + .5;
    float rock = .74 + layer * .16 + speck.r * .3;
    shade = vGrain.y > -.12 ? mix(.9 + speck.r * .2, lawn, flat_) : rock;`,
  // Wood, leaves and stone: broad patches with a little grit.
  prop: 'vec3 patch_ = triplanar(vGrain * .34).rgb; shade = .8 + patch_.r * .28 + patch_.g * .12;',
};
/** Gives a plain material some texture. */
export function grain(material, look) {
  material.customProgramCacheKey = () => `grain-${look}`;
  material.onBeforeCompile = (s) => {
    s.uniforms.grainTile = noise;
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vGrain; varying vec3 vFacing; varying float vUpward;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvGrain = position; vFacing = normal; vUpward = normal.y;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
      varying vec3 vGrain; varying vec3 vFacing; varying float vUpward; uniform sampler2D grainTile;
      vec4 triplanar(vec3 p) {
        vec3 w = pow(abs(normalize(vFacing)), vec3(4.)); w /= w.x + w.y + w.z;
        return texture2D(grainTile, p.zy) * w.x + texture2D(grainTile, p.xz) * w.y + texture2D(grainTile, p.xy) * w.z;
      }`).replace('#include <color_fragment>', `#include <color_fragment>
      { float shade = 1.; ${LOOK[look]} diffuseColor.rgb *= shade; }`);
  };
  return material;
}
