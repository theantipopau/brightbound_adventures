// Lets the game open without the internet. files.json, written after each
// build by tool/offline_list.mjs, names every file and what is in it.
//
// Online, each start asks for the newest list first, so nobody is left on an
// old version. Files are kept by what is in them, so only those that changed
// are fetched again. Without the internet, or when it is too slow to answer,
// the last whole copy is used. Only "Play without the internet" in the parent
// area promises a whole copy.
//
// To switch all of this off, deploy without files.json: every start then goes
// straight to the network.
'use strict';
const STORE = 'bb-files', FONTS = 'bb-fonts', FAST = 2500, SLOW = 15000;
const at = (name) => `/_kept/${name}`;
const open = () => caches.open(STORE);
const read = async (name) => (await (await open()).match(at(name)))?.json() ?? null;
const write = async (name, what) => (await open()).put(at(name), new Response(JSON.stringify(what)));
let running; // the list this page started with

addEventListener('install', () => skipWaiting());
addEventListener('activate', (e) => e.waitUntil(clients.claim()));

const NONE = { id: 'none', files: {} }; // the site is there, but has no list
/** The newest list, NONE, or null when nothing answers in [ms]. */
async function latest(ms) {
  if (navigator.onLine === false) return null;
  let r;
  try { r = await Promise.race([fetch('files.json', { cache: 'no-store' }), new Promise((_, no) => { setTimeout(no, ms); })]); } catch (_) { return null; }
  if (r.status >= 500) return null;
  // Pages answers a missing file with the start page, which is no list either.
  const text = await r.text().catch(() => null);
  if (text === null) return null;
  try { const list = JSON.parse(text); return list.files && list.id ? list : NONE; } catch (_) { return NONE; }
}
async function digest(body) {
  return [...new Uint8Array(await crypto.subtle.digest('SHA-256', body))].slice(0, 12).map((b) => b.toString(16).padStart(2, '0')).join('');
}

async function get(path, hash, id = running?.id) {
  const store = await open(), kept = await store.match(at(hash));
  if (kept) return kept;
  const r = await fetch(path, { cache: 'no-cache' });
  if (!r.ok) return r;
  // Built again without the redirect Pages answers with, which a page may not be given.
  const body = await r.arrayBuffer(), copy = () => new Response(body, { headers: { 'Content-Type': r.headers.get('Content-Type') ?? 'application/octet-stream' } });
  let same = await digest(body) === hash;
  if (!same && /\.(js|html)$/.test(path)) {
    // Either the game was updated while it was open, or Cloudflare put its
    // analytics script into the page on the way, which is fine to keep.
    // New code does not fit old code, so an update counts as a failed
    // download, and the game offers a fresh start.
    const next = await latest(FAST), updated = next && next.id !== id;
    if (updated && path.endsWith('.js')) return Response.error();
    same = !!next && !updated && path.endsWith('.html');
  }
  if (same) {
    try { await store.put(at(hash), copy()); } catch (_) { /* no room left: play on without keeping it */ }
  }
  return copy();
}

/** Which version this start of the game uses. */
async function choose() {
  const [whole, before] = await Promise.all([read('whole'), read('running')]);
  // Without a whole copy there is nothing to fall back on, so wait longer.
  const next = await latest(whole ? FAST : SLOW);
  running = next ?? whole ?? before;
  if (next && next !== NONE && next.id !== before?.id) await write('running', next);
}
async function serve(request, path) {
  if (request.mode === 'navigate' && request.destination === 'document') await choose();
  running ??= await read('running');
  const file = running?.files[path];
  return file ? get(path, file[0]) : fetch(request);
}
async function font(request) {
  const store = await caches.open(FONTS), kept = await store.match(request);
  if (kept) return kept;
  const r = await fetch(request);
  if (r.ok) await store.put(request, r.clone());
  return r;
}
addEventListener('fetch', (e) => {
  const { method, url } = e.request, u = new URL(url);
  if (method !== 'GET') return;
  if (u.hostname === 'fonts.gstatic.com') { e.respondWith(font(e.request).catch(() => Response.error())); return; }
  if (u.origin !== location.origin) return;
  let path = decodeURI(u.pathname.slice(1));
  if (!path || path.endsWith('/')) path += 'index.html';
  // Whatever goes wrong in here, the browser's own way is the way out.
  e.respondWith(serve(e.request, path).catch(() => fetch(e.request)));
});

/** Lets go of files that neither the whole copy nor this version uses. */
async function tidy() {
  const store = await open(), lists = await Promise.all([read('whole'), read('running')]);
  const used = new Set(['running', 'whole', 'wanted', ...lists.flatMap((l) => Object.values(l?.files ?? {}).map((f) => f[0]))].map(at));
  for (const r of await store.keys()) if (!used.has(new URL(r.url).pathname)) await store.delete(r);
}
/** Fetches all that is missing, then calls this copy whole. [tell] hears how far it is, from 0 to 1. */
async function keep(tell) {
  const list = await latest(SLOW), store = await open();
  if (!list || list === NONE) throw new Error('offline');
  const { engine = [] } = await read('wanted') ?? {}, have = new Set((await store.keys()).map((r) => new URL(r.url).pathname));
  // Each browser uses one of the renderers. The page says which; if it cannot, all are kept.
  const need = Object.entries(list.files).filter(([path, [hash]]) => !have.has(at(hash)) && (!path.startsWith('canvaskit/') || !engine.length || engine.includes(path)));
  const total = need.reduce((n, [, [, size]]) => n + size, 0);
  let done = 0;
  await Promise.all(Array.from({ length: 6 }, async () => {
    for (let next = need.pop(); next; next = need.pop()) {
      const [path, [hash, size]] = next;
      const r = await get(path, hash, list.id);
      if (!r.ok || !await store.match(at(hash))) { need.length = 0; throw new Error(path); }
      tell((done += size) / total);
    }
  }));
  await write('whole', list);
  await tidy();
}
let busy = null; // one download at a time
const DO = {
  async state() { return { whole: !!await read('whole'), mb: ((await read('running')) ?? await latest(FAST))?.mb ?? 0 }; },
  async keep({ engine, fonts = [] }, tell) {
    await write('wanted', { engine });
    await Promise.all(fonts.map((f) => font(new Request(f)).catch(() => {}))); // emoji and rare letters
    await (busy ??= keep(tell).finally(() => { busy = null; }));
    return DO.state();
  },
  async drop() { const store = await open(); for (const n of ['wanted', 'whole']) await store.delete(at(n)); await tidy(); return DO.state(); },
  /** After a start: bring the kept copy up to date, or only tidy up. */
  async settle() {
    const whole = await read('whole'), now = await read('running');
    if (await read('wanted') && whole?.id !== now?.id) await (busy ??= keep(() => {}).finally(() => { busy = null; })); else await tidy();
    return DO.state();
  },
};
addEventListener('message', (e) => {
  const [port] = e.ports, run = DO[e.data?.do];
  if (!port || !run) return;
  e.waitUntil(run(e.data, (part) => port.postMessage({ part })).then((state) => port.postMessage({ state }), (error) => port.postMessage({ error: String(error?.message ?? error) })));
});
