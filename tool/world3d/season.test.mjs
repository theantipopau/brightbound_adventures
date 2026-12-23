// node tool/world3d/season.test.mjs: seasons are Australian and rain is not too common.
import assert from 'node:assert';
import { hourOf, seasonOf, weatherOf } from './season.js';
assert.deepEqual([0, 1, 2, 5, 6, 8, 10, 11].map((m) => seasonOf(new Date(2027, m, 15))), ['summer', 'summer', 'autumn', 'winter', 'winter', 'spring', 'spring', 'summer']);
assert.deepEqual([3, 6, 12, 18, 23].map((h) => hourOf(new Date(2027, 3, 5, h))), ['night', 'dawn', 'day', 'dusk', 'night']);
const count = {};
for (let d = 0; d < 365; d++) for (const h of [9, 16]) { const w = weatherOf(new Date(2027, 0, 1 + d, h)); count[w] = (count[w] ?? 0) + 1; }
assert.equal(Object.keys(count).length, 4);
assert.ok(count.rain > 60 && count.rain < 180 && count.fine > 300, JSON.stringify(count));
console.log('seasons ok');
