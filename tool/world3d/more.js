// What waits until a child asks for it: the mini games, the places to visit, the
// book, and what the things at home do.
import * as reef from './depths.js';
import * as outback from './outback.js';
import * as rainforest from './rainforest.js';
import * as snow from './snow.js';

export const PLACES = { reef, outback, snow, rainforest };
export { USES } from './homeplay.js';
export { openBook } from './book.js';
export { Game } from './games.js';
export { Reef } from './reef.js';
export { Outback } from './outback3d.js';
export { Snow } from './snow3d.js';
export { Rainforest } from './rainforest3d.js';
