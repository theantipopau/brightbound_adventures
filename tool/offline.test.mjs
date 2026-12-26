// sw.js in a make-believe browser: new versions, no internet, and updates.
import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import vm from 'node:vm';
import { list } from './offline_list.mjs';

const root = mkdtempSync(join(tmpdir(), 'bb-')), put = (p, text) => writeFileSync(join(root, p), text);
mkdirSync(join(root, 'canvaskit', 'chromium'), { recursive: true });
put('index.html', 'page 1'); put('main.dart.js', 'code 1'); put('song.mp3', 'la'); put('later.js', 'later 1'); put('sw.js', 'x'); put('a.symbols', 'x'); put('.keep', '');
put('canvaskit/canvaskit.wasm', 'full'); put('canvaskit/chromium/canvaskit.wasm', 'small');

const shelves = new Map(), name = (r) => new URL(typeof r === 'string' ? r : r.url, 'https://game.test').href;
const caches = { open: async (n) => {
  if (!shelves.has(n)) shelves.set(n, new Map());
  const s = shelves.get(n);
  return { match: async (r) => s.get(name(r))?.clone(), put: async (r, v) => { s.set(name(r), v); }, delete: async (r) => s.delete(name(r)), keys: async () => [...s.keys()].map((url) => ({ url })) };
} };
let online = true, asked = [], listed = true, added = '';
const fetch = async (r) => {
  if (!online) throw new TypeError('offline');
  const path = new URL(name(r)).pathname.slice(1) || 'index.html'; asked.push(path);
  if (path === 'files.json') return listed ? Response.json(list(root)) : new Response('page');
  // Cloudflare adds its analytics script to pages on the way.
  if (path.endsWith('.html')) return new Response(`${readFileSync(join(root, path))}${added}`);
  try { return new Response(readFileSync(join(root, path))); } catch { return new Response('', { status: 404 }); }
};
/** A service worker that has just been woken: it remembers nothing but the caches. */
function wake() {
  const on = {}, ctx = { caches, fetch, crypto, Response, URL, console, setTimeout: (f, ms) => setTimeout(f, ms / 100).unref(), location: new URL('https://game.test/sw.js'), navigator: { onLine: true }, clients: {}, skipWaiting() {}, addEventListener: (t, f) => { on[t] = f; } };
  vm.runInNewContext(readFileSync(new URL('../web/sw.js', import.meta.url), 'utf8'), ctx);
  return {
    get: async (path, start) => { let answer; on.fetch({ request: { method: 'GET', url: `https://game.test/${path}`, mode: start ? 'navigate' : 'cors', destination: start ? 'document' : '' }, respondWith: (p) => { answer = p; } }); const r = await answer; return r.type === 'error' ? 'ERROR' : r.text(); },
    say: (data) => new Promise((yes) => { const parts = []; on.message({ data, ports: [{ postMessage: (m) => ('part' in m ? parts.push(m.part) : yes({ ...m, parts })) }], waitUntil() {} }); }),
  };
}
assert.deepEqual(Object.keys(list(root).files), ['canvaskit/canvaskit.wasm', 'canvaskit/chromium/canvaskit.wasm', 'index.html', 'later.js', 'main.dart.js', 'song.mp3']);

let sw = wake();
assert.equal(await sw.get('', true), 'page 1');
assert.equal(await sw.get('main.dart.js'), 'code 1');
asked = []; await sw.get('main.dart.js?again'); assert.deepEqual(asked, [], 'an unchanged file is not fetched twice');
assert.equal((await sw.say({ do: 'state' })).state.whole, false);

const kept = await sw.say({ do: 'keep', engine: ['canvaskit/chromium/canvaskit.wasm'] });
assert.equal(kept.state.whole, true); assert.equal(kept.parts.at(-1), 1);
assert(!asked.includes('canvaskit/canvaskit.wasm'), 'only the renderer in use');

online = false; sw = wake();
for (const [p, text] of [['', 'page 1'], ['main.dart.js', 'code 1'], ['song.mp3', 'la'], ['later.js', 'later 1'], ['canvaskit/chromium/canvaskit.wasm', 'small']]) assert.equal(await sw.get(p, !p), text);
assert((await sw.say({ do: 'keep' })).error, 'no download without the internet');
assert.equal((await sw.say({ do: 'state' })).state.whole, true, 'and the copy is still there');

// An update is used at once, and the internet goes before all of it is here.
put('index.html', 'page 2'); put('main.dart.js', 'code 2'); put('later.js', 'later 2'); online = true; asked = []; sw = wake();
assert.equal(await sw.get('', true), 'page 2'); assert.equal(await sw.get('main.dart.js'), 'code 2'); assert.equal(await sw.get('song.mp3'), 'la');
assert(!asked.includes('song.mp3'), 'only what changed');
online = false; await assert.rejects(sw.get('later.js'), 'never old code beside new');
sw = wake(); assert.equal(await sw.get('', true), 'page 1'); assert.equal(await sw.get('later.js'), 'later 1');
// Then it comes back and the kept copy catches up by itself.
online = true; sw = wake(); await sw.get('', true); await sw.say({ do: 'keep', engine: ['canvaskit/chromium/canvaskit.wasm'] }); await sw.say({ do: 'settle' });
online = false; sw = wake(); assert.equal(await sw.get('', true), 'page 2'); assert.equal(await sw.get('later.js'), 'later 2');
assert.equal([...shelves.get('bb-files').keys()].filter((k) => !/running|whole|wanted/.test(k)).length, 5, 'old files are gone');

// Updated while the game is open: new code is not mixed in.
await sw.say({ do: 'drop' }); shelves.clear(); online = true; sw = wake(); await sw.get('', true);
put('later.js', 'later 3'); assert.equal(await sw.get('later.js'), 'ERROR');
await sw.get('', true); assert.equal(await sw.get('later.js'), 'later 3');
// A page that Cloudflare added to is kept, and opens without the internet.
shelves.clear(); added = '<script>'; sw = wake();
assert.equal((await sw.say({ do: 'keep', engine: [] })).state?.whole, true); online = false; sw = wake();
assert.equal(await sw.get('', true), 'page 2<script>'); assert.equal(await sw.get('later.js'), 'later 3'); online = true;
// Deployed without a list: straight to the network, never stuck on the old version.
await sw.say({ do: 'keep', engine: [] }); listed = false; put('main.dart.js', 'code 4'); sw = wake();
await sw.get('', true); asked = []; await sw.get('main.dart.js').catch(() => {}); assert.deepEqual(asked, ['main.dart.js']);
console.log('offline ok');
