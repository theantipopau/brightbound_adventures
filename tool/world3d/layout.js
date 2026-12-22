// Where things stand on each island. Run `npm test` after changing it.
export const S = 3; // island scale: Blender radius 2.4 becomes 7.2
export const RADIUS = 2.2 * S; // edge of the walkable top
export const BODY = .45; // hero's collision radius

export const centreOf = (i) => [i * 25, 0, i % 2 ? -8 : 0];
/** [x, z] from the island's centre; the arena's gate tower is in the way. */
export const guardianOf = (id) => (id === 'adventure-arena' ? [-2.3, 5.6] : [-3.1, 5.1]);
/** The golden step that opens a zone, beside the pool in Story Springs. */
export const padOf = (id) => (id === 'story-springs' ? [-5.2, 2.6] : [0, 5.3]);

// Solid scenery as [front, side, radius] in Blender island units (see islands.py).
export const SOLID = {
  'word-woods': [[0, 0, 1.05], [1.15, 1.2, .42], [1.2, -1.15, .22]],
  'number-nebula': [[-.4, .55, 1.0], [.35, -1.2, .5], [1.45, 1.03, .5]],
  'math-facts': [[-.45, -1.1, .4], [-.45, -.4, .4], [-.45, .4, .4], [-.45, 1.1, .4], [1.0, -1.15, .34], [1.35, -.35, .34], [1.05, .6, .34], [.95, 1.35, .34]],
  'story-springs': [[-.7, -.9, .9], [-.7, .9, .9], [.85, 0, 1.0], [.75, 1.65, .2]],
  'science-explorers': [[-.45, .75, 1.12], [.35, -1.05, .8]],
  'creative-corner': [[-.65, -.9, .4], [-.65, -.2, .4], [-.65, .5, .4], [-.1, 1.4, .5]],
  'puzzle-peaks': [[-.5, 0, 1.3], [-.2, -1.1, .8], [-.2, 1.1, .8], [.85, -.62, .4], [.85, 0, .4], [.85, .62, .4]],
  'adventure-arena': [[0, 0, .75], [1.2, -1.15, .42], [1.2, 1.15, .42],
    ...Array.from({ length: 14 }, (_, i) => (2 * i + 1) * Math.PI / 14).filter((a) => Math.cos(a) <= .72)
      .map((a) => [Math.cos(a) * 1.75, Math.sin(a) * 1.75, .17])],
};
