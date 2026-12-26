// Writes files.json into a finished web build: what sw.js needs to keep the
// game for playing without the internet. Run: node tool/offline_list.mjs build/web
import { createHash } from 'node:crypto';
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { gzipSync } from 'node:zlib';

const hash = (body) => createHash('sha256').update(body).digest('hex').slice(0, 24);
// Not needed to play: debug tables, renderers this build does not use, and licences.
const SKIP = /^(_headers|\.last_build_id|sw\.js|files\.json|flutter\.js|flutter_service_worker\.js|assets\/NOTICES|canvaskit\/(skwasm|wimp).*)$|\.(symbols|map|info\.json)$/;
export function list(root) {
  const files = {};
  for (const f of readdirSync(root, { recursive: true, withFileTypes: true }).filter((e) => e.isFile())) {
    const path = join(f.parentPath ?? f.path, f.name).slice(join(root).length + 1).replaceAll('\\', '/');
    if (SKIP.test(path)) continue;
    const body = readFileSync(join(root, path));
    files[path] = [hash(body), gzipSync(body).length];
  }
  const sorted = Object.fromEntries(Object.entries(files).sort(([a], [b]) => (a < b ? -1 : 1)));
  // One renderer is kept, not all of them.
  const size = Object.entries(sorted).filter(([p]) => !p.startsWith('canvaskit/')).reduce((n, [, [, s]]) => n + s, sorted['canvaskit/canvaskit.wasm']?.[1] ?? 0);
  return { id: hash(JSON.stringify(sorted)), mb: Math.ceil(size / 1e6), files: sorted };
}
if (process.argv[2]) {
  const out = list(process.argv[2]);
  writeFileSync(join(process.argv[2], 'files.json'), JSON.stringify(out));
  console.log(`${Object.keys(out.files).length} files, about ${out.mb} MB to keep`);
}
