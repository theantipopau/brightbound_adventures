// Opens the real world in headless Chrome and fails if any island costs too
// much to draw or too much to download. Run: node tool/world3d/budget.mjs
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import http from 'node:http';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { gzipSync } from 'node:zlib';
import { FRIENDS } from './friends.js';
import { IDS } from './layout.js';

// Most in one frame, with and without the shadows that are drawn every second frame.
const LIMIT = { calls: 160, triangles: 215_000, shadowCalls: 225, shadowTriangles: 300_000, codeKb: 300, modelKb: 130 };
const PORT = 9771, web = fileURLToPath(new URL('../../web', import.meta.url));
const wrong = [], check = (what, value, most) => { if (value > most) wrong.push(`${what}: ${value}, at most ${most}`); };

const zipped = (f) => gzipSync(fs.readFileSync(`${web}/world3d/${f}`)).length / 1024; // more.js waits until a game or a place is opened
check('world.js and chunk.js, KB to download', Math.round(zipped('world.js') + zipped('chunk.js')), LIMIT.codeKb);
check('more.js, KB to download', Math.round(zipped('more.js')), 64);
for (const f of fs.readdirSync(`${web}/world3d/models`)) check(`${f}, KB`, Math.round(fs.statSync(`${web}/world3d/models/${f}`).size / 1024), LIMIT.modelKb);

const type = { '.html': 'text/html', '.js': 'text/javascript' };
const server = http.createServer((q, r) => {
  const f = path.join(web, decodeURIComponent(new URL(q.url, 'http://x').pathname));
  if (!f.startsWith(web) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) return r.writeHead(404).end();
  r.writeHead(200, { 'content-type': type[path.extname(f)] ?? 'application/octet-stream' });
  fs.createReadStream(f).pipe(r);
}).listen(0, '127.0.0.1');
await new Promise((ok) => server.on('listening', ok));

const chrome = [process.env.CHROME, '/usr/bin/google-chrome', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  'C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'].find((f) => f && fs.existsSync(f));
if (!chrome) throw new Error('No Chrome found. Set CHROME to its path.');
const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'budget-'));
const browser = spawn(chrome, ['--headless=new', `--remote-debugging-port=${PORT}`, `--user-data-dir=${dir}`, '--no-first-run', '--no-sandbox',
  '--enable-unsafe-swiftshader', '--window-size=640,480', 'about:blank'], { stdio: 'ignore' });
const sleep = (ms) => new Promise((ok) => setTimeout(ok, ms));
try {
  let tab;
  for (let i = 0; i < 80 && !tab; i++) {
    await sleep(250);
    tab = await fetch(`http://127.0.0.1:${PORT}/json`).then((r) => r.json()).then((l) => l.find((t) => t.type === 'page')).catch(() => null);
  }
  const ws = new WebSocket(tab.webSocketDebuggerUrl), waiting = new Map();
  await new Promise((ok) => { ws.onopen = ok; });
  ws.onmessage = (e) => { const m = JSON.parse(e.data); waiting.get(m.id)?.(m.result); };
  const cmd = (method, params) => new Promise((ok) => { waiting.set(waiting.size + 1, ok); ws.send(JSON.stringify({ id: waiting.size, method, params })); });
  const js = async (expression) => (await cmd('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true })).result.value;
  const until = async (what) => { for (let i = 0; i < 240; i++) { if (await js(what)) return; await sleep(250); } throw new Error(`Waited too long for ${what}`); };

  // Everything open, the most there can be on screen.
  const who = (model) => ({ name: 'Somebody', title: '', says: '', quests: true, model, wears: 'glasses' });
  const init = { bb: 'init', hero: 'bear', coins: 40, stars: 30, at: IDS[0], done: [], quest: null, sound: false, reduceMotion: false,
    shop: { items: [{ id: 'o', name: 'Red', says: '', emoji: '', kind: 'outfits', price: 0, color: '#e8506a', mine: true, on: true }], kinds: [], purse: 400, year: 3 },
    zones: IDS.map((id) => ({ id, name: id, color: '#2d7d32', unlocked: true, required: 0, mastered: 1, total: 6, crystal: 3, guardian: who('owl'), boss: { ...who('dragon'), beaten: true } })) };
  await cmd('Page.navigate', { url: `http://127.0.0.1:${server.address().port}/world3d/index.html` });
  await until('!!window.world');
  await js(`postMessage(${JSON.stringify(init)}, location.origin)`);
  await until(`document.getElementById('load').classList.contains('off')`);
  const people = 2 * IDS.length + Object.values(FRIENDS).flat(1).length;
  await until(`world.state().npcs.length >= ${people}`);
  const measure = async (id, yaws, place) => {
    const most = { calls: 0, triangles: 0, shadowCalls: 0, shadowTriangles: 0 };
    for (const yaw of yaws) {
      await js(`${place}; world.view(${yaw}, .36, 1.3)`);
      const from = await js('world.state().frames');
      await until(`world.state().frames > ${from + 25}`); // the camera has settled
      const frames = await js(`(async () => { const out = []; for (let i = 0; i < 6; i++) { const s = world.state(); out.push([s.calls, s.tris]); while (world.state().frames === s.frames) await new Promise(requestAnimationFrame); } return out; })()`);
      const calls = frames.map((f) => f[0]), tris = frames.map((f) => f[1]);
      most.calls = Math.max(most.calls, Math.min(...calls)); most.shadowCalls = Math.max(most.shadowCalls, ...calls);
      most.triangles = Math.max(most.triangles, Math.min(...tris)); most.shadowTriangles = Math.max(most.shadowTriangles, ...tris);
    }
    console.log(id.padEnd(18), JSON.stringify(most));
    for (const k of Object.keys(most)) check(`${id} ${k}`, most[k], LIMIT[k]);
  };
  for (const [i, id] of IDS.entries()) {
    await js(`world.close(); world.visit(${i})`);
    await measure(id, [0, 1.57, -1.57], 'world.best()'); // straight on, then along the chain of islands each way
  }
  await js(`world.close(); world.visitPlace('reef')`);
  await until('!!world.place() && !world.state().paused');
  for (const [name, at] of [['garden', [-14, 3, 2]], ['meadow', [14, 3, 4]], ['wreck', [2, -8, -34]]]) await measure(`reef ${name}`, [0, 1.57, -1.57], `world.at(${at})`);
  await js('world.leave()');
  await until('!world.place() && !world.state().paused');
  await js(`world.visitPlace('outback')`);
  await until('!!world.place() && !world.state().paused');
  await js('for (const k of [1, 0]) { world.place().hunt(k); for (const c of world.place().finds) c.win(); }'); // flowers, rain and crystals together
  for (const [name, at] of [['plain', [-20, 3, 3]], ['cave', [22, 3, -8]], ['hill', [2, 6, -40]]]) await measure(`outback ${name}`, [0, 1.57, -1.57], `world.at(${at})`);
  await js('world.leave()');
  await until('!world.place() && !world.state().paused');
  await js(`world.visitPlace('snow')`);
  await until('!!world.place() && !world.state().paused');
  await js('for (const k of [1, 0]) { world.place().hunt(k); for (const c of world.place().finds) c.win(); }');
  for (const [name, at] of [['woods', [20, 3, 3]], ['lake', [-20, 3, -2]], ['run', [0, 20, -66]]]) await measure(`snow ${name}`, [0, 1.57, 3.14, -1.57], `world.at(${at})`);
  await js('world.leave()');
  await until('!world.place() && !world.state().paused');
  await js(`world.visitPlace('rainforest')`);
  await until('!!world.place() && !world.state().paused');
  await js('for (const k of [1, 0]) { world.place().hunt(k); for (const c of world.place().finds) c.win(); }');
  for (const [name, at] of [['floor', [19, 3, 3]], ['pool', [-19, 3, -8]], ['logs', [0, 3, -46]]]) await measure(`forest ${name}`, [0, 1.57, 3.14, -1.57], `world.at(${at})`);
  ws.close();
} finally {
  browser.kill();
  server.close();
}
if (wrong.length) { console.error(`Over budget:\n  ${wrong.join('\n  ')}`); process.exit(1); }
console.log('inside the budget');
process.exit(0);
