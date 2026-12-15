// Makes the case-study films the site serves. Writes the cue list (scripts/case-cues.mjs), composes each
// film's music and effects (scripts/case_audio.py), renders the picture with Remotion, then encodes MP4
// (H.264 + AAC), WebM (VP9 + Opus) and a poster into public/assets/work/<slug>-film.*.
// Usage: node scripts/render-cases.mjs [Film ...]   (--encode-only skips the Remotion render)
import { execFileSync, spawnSync } from 'node:child_process';
import { mkdirSync, statSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const CHROME = process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const OUT = resolve('..', '..', 'public', 'assets', 'work');
// composition id → the study's slug
const SLUG = { Almosafer: 'almosafer-audit', Wio: 'wio', Sanad: 'sanad', PropertyFinder: 'property-finder', PartyPlatform: 'partyplatform', RoutePass: 'google-maps-route-pass', Freelax: 'freelax' };
const run = (cmd, args) => execFileSync(cmd, args, { stdio: 'inherit' });
const only = process.argv.slice(2).filter((a) => !a.startsWith('--'));
const films = only.length ? only : Object.keys(SLUG);
mkdirSync('out', { recursive: true });

run('node', ['scripts/case-cues.mjs']);
run('python3', ['scripts/case_audio.py', ...films]);
const CUES = JSON.parse(readFileSync('out/case-cues.json', 'utf8'));

for (const id of films) {
  const slug = SLUG[id], master = resolve('out', `${id}-master.mp4`), wav = resolve('public', 'audio', `${id}.wav`);
  if (!process.argv.includes('--encode-only'))
    run('npx', ['remotion', 'render', 'src/index.ts', id, master, '--codec=h264', '--crf=12', `--browser-executable=${CHROME}`]);
  // poster: the first screen, once its marks are on
  const ev = CUES[id].events, first = ev.find((e) => e.k === 'scene' || e.k === 'mark');
  const marks = ev.filter((e) => e.f >= first.f && e.f < first.f + 110 && e.k === 'mark');
  const posterFrame = (marks.length ? marks[marks.length - 1].f : first.f) + 24;
  run('npx', ['remotion', 'still', 'src/index.ts', id, resolve('out', `${id}-poster.png`), `--frame=${posterFrame}`, `--browser-executable=${CHROME}`]);

  // quieter than the Mizan film: a bed under reading, -18 LUFS, peaks under -2 dBTP
  const probe = spawnSync('ffmpeg', ['-hide_banner', '-i', wav, '-af', 'loudnorm=I=-18:TP=-2:LRA=11:print_format=json', '-f', 'null', '-'], { encoding: 'utf8' }).stderr;
  const m = JSON.parse(probe.slice(probe.lastIndexOf('{'), probe.lastIndexOf('}') + 1));
  const LOUD = `loudnorm=I=-18:TP=-2:LRA=11:measured_I=${m.input_i}:measured_TP=${m.input_tp}:measured_LRA=${m.input_lra}:measured_thresh=${m.input_thresh}:offset=${m.target_offset}:linear=true`;
  const IN = ['-i', master, '-i', wav, '-map', '0:v', '-map', '1:a', '-af', LOUD, '-shortest'];
  const TV = ['-vf', 'scale=in_range=pc:out_range=tv,format=yuv420p', '-color_range', 'tv', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709'];
  const mp4 = resolve(OUT, `${slug}-film.mp4`), webm = resolve(OUT, `${slug}-film.webm`), poster = resolve(OUT, `${slug}-film-poster.jpg`);
  run('ffmpeg', ['-y', '-loglevel', 'error', ...IN, ...TV, '-c:v', 'libx264', '-preset', 'veryslow', '-crf', '23', '-c:a', 'aac', '-b:a', '96k', '-ar', '48000', '-movflags', '+faststart', mp4]);
  run('ffmpeg', ['-y', '-loglevel', 'error', ...IN, ...TV, '-c:v', 'libvpx-vp9', '-b:v', '0', '-crf', '35', '-row-mt', '1', '-deadline', 'good', '-cpu-used', '2', '-c:a', 'libopus', '-b:a', '96k', webm]);
  run('ffmpeg', ['-y', '-loglevel', 'error', '-i', resolve('out', `${id}-poster.png`), '-q:v', '3', poster]);
  for (const f of [mp4, webm, poster]) console.log(`${(statSync(f).size / 1e6).toFixed(2)} MB  ${f}`);
}
