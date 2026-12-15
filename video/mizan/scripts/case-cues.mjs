// Writes out/case-cues.json: each case film's length and the frames its sound effects land on, read from
// src/cases/films.ts (and the Almosafer film's own timings), so scripts/case_audio.py follows the picture.
import { transform } from 'esbuild';
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
const src = readFileSync('src/cases/films.ts', 'utf8');
const { code } = await transform(src, { loader: 'ts', format: 'esm' });
const { FILMS } = await import('data:text/javascript;base64,' + Buffer.from(code).toString('base64'));
const out = {};
for (const film of FILMS) {
  const ev = []; let at = 0;
  for (const s of film.scenes) {
    ev.push({ f: at, k: s.type === 'end' ? 'end' : s.type === 'title' ? 'title' : 'scene' });
    if (s.type === 'shot') {
      for (const m of s.marks ?? []) ev.push({ f: at + m.at, k: m.dashed ? 'soft' : 'mark', n: m.n ? +m.n : 0 });
      if (s.wipe) ev.push({ f: at + s.wipe.at, k: 'wipe' });
      if (s.push) ev.push({ f: at + s.push.at, k: 'push' });
      if (s.then) ev.push({ f: at + s.then.at, k: 'soft' });
    }
    at += s.len;
  }
  out[film.id] = { length: at + 14, events: ev };
}
// the Almosafer film (src/cases/Almosafer.tsx) has its own timings
out.Almosafer = { length: 420, events: [
  { f: 0, k: 'title' }, { f: 36, k: 'mark', n: 1 }, { f: 50, k: 'mark', n: 2 }, { f: 64, k: 'mark', n: 3 }, { f: 100, k: 'wipe' },
  { f: 120, k: 'mark', n: 1 }, { f: 130, k: 'mark', n: 2 }, { f: 176, k: 'scene' }, { f: 198, k: 'push' }, { f: 206, k: 'mark', n: 1 },
  { f: 212, k: 'mark', n: 2 }, { f: 252, k: 'wipe' }, { f: 270, k: 'mark', n: 1 }, { f: 280, k: 'soft' }, { f: 316, k: 'end' } ] };
mkdirSync('out', { recursive: true });
writeFileSync('out/case-cues.json', JSON.stringify(out, null, 1));
console.log(Object.entries(out).map(([k, v]) => `${k} ${(v.length / 30).toFixed(1)}s ${v.events.length} cues`).join('\n'));
