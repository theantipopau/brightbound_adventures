// Which lines have been recorded, and how to find them in what somebody says.
import { SPOKEN } from './spoken.js';

/** The name of a recording: FNV-1a over the letters of the line. */
export function keyOf(line) {
  let h = 0x811c9dc5;
  for (let i = 0; i < line.length; i++) h = Math.imul(h ^ line.charCodeAt(i), 0x01000193) >>> 0;
  return h.toString(16).padStart(8, '0').slice(2);
}
const names = new Set(SPOKEN.match(/.{6}/g));
export const isRecorded = (line) => names.has(keyOf(line));

/** The recorded lines inside [text], longest first match, in the order they are said. */
export function recorded(text) {
  const found = [], quoted = text.match(/^[^".!?]+: "([\s\S]*)"$/); // The Muddler: "..."
  for (const part of (quoted?.[1] ?? text).split('\n\n')) {
    const bits = part.match(/[^.!?]+(?:[.!?]+["']*|$)\s*/g) ?? [];
    for (let i = 0; i < bits.length; i++) {
      for (let j = bits.length; j > i; j--) {
        const line = bits.slice(i, j).join('').trim();
        if (!isRecorded(line)) continue;
        found.push(line);
        i = j - 1;
        break;
      }
    }
  }
  return found;
}
