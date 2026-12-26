// The way in to each place to visit. The world needs only this until a child
// goes there, so the rest of a place can wait.
export const DOORS = {
  reef: { title: 'The reef', scene: 'Reef', swims: true, zone: 'story-springs', colour: '#126a9c', gate: [1.3, 0], from: [0, -1.5], stand: [1.3, 3], near: 5, go: 'Dive to the reef' },
  outback: { title: 'The red centre', scene: 'Outback', zone: 'science-explorers', colour: '#b5502b', gate: [-9.5, -13.6], from: [-8, -10.5], near: 3.6, go: 'Fly to the red centre' },
  snow: { title: 'The high country', scene: 'Snow', zone: 'puzzle-peaks', colour: '#2b69a3', gate: [-9.5, -13.6], from: [-8, -10.5], near: 3.6, go: 'Fly to the high country' },
  rainforest: { title: 'The rainforest', scene: 'Rainforest', zone: 'creative-corner', colour: '#1f7a4d', gate: [-9.5, -13.6], from: [-8, -10.5], near: 3.6, go: 'Fly to the rainforest' },
};
