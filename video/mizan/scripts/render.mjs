// Makes the film the site serves. Composes the sound (scripts/fusion-audio.mjs), renders the picture with Remotion in
// sections (a long render can hang in Chrome, so a section that does is tried again), then encodes MP4 (H.264 + AAC) and
// WebM (VP9 + Opus), each under about 5 MB, and a poster. Pass --encode-only to skip the Remotion render.
import { execFileSync, spawnSync } from 'node:child_process';
import { mkdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

const CHROME = process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const OUT = resolve('..', '..', 'public', 'assets', 'work');
const COMP = 'Fusion', FRAMES = 2128, SECTION = 380;
const POSTER_FRAME = 436; // the button with its measurements, "Built on a 4px grid"
const master = resolve('out', 'mizan-fusion-master.mp4'), parts = resolve('out', 'parts'), wav = resolve('public', 'audio', 'mizan-fusion.wav');
mkdirSync('out', { recursive: true });
const run = (cmd, args) => execFileSync(cmd, args, { stdio: 'inherit' });

run('node', ['scripts/fusion-audio.mjs']);
if (!process.argv.includes('--encode-only')) {
  rmSync(parts, { recursive: true, force: true }); mkdirSync(parts, { recursive: true });
  const files = [];
  for (let a = 0; a < FRAMES; a += SECTION) {
    const file = resolve(parts, `${String(a).padStart(5, '0')}.mp4`), z = Math.min(a + SECTION, FRAMES) - 1;
    const args = ['remotion', 'render', 'src/fusion/index.tsx', COMP, file, `--frames=${a}-${z}`, '--muted', '--codec=h264', '--crf=14', '--timeout=30000', '--concurrency=4', `--browser-executable=${CHROME}`];
    for (let t = 1; spawnSync('npx', args, { stdio: 'inherit' }).status !== 0; t++) if (t === 4) throw new Error(`frames ${a}-${z} failed four times`);
    files.push(`file '${file}'`);
  }
  writeFileSync(resolve(parts, 'list.txt'), files.join('\n'));
  run('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', resolve(parts, 'list.txt'), '-c', 'copy', master]);
}

// Loudness: measure, then bring it to -16 LUFS (what streaming players play at), peaks under -1.5 dBTP
const probe = spawnSync('ffmpeg', ['-hide_banner', '-i', wav, '-af', 'loudnorm=I=-16:TP=-1.5:LRA=11:print_format=json', '-f', 'null', '-'], { encoding: 'utf8' }).stderr;
const m = JSON.parse(probe.slice(probe.lastIndexOf('{'), probe.lastIndexOf('}') + 1));
const LOUD = `loudnorm=I=-16:TP=-1.5:LRA=11:measured_I=${m.input_i}:measured_TP=${m.input_tp}:measured_LRA=${m.input_lra}:measured_thresh=${m.input_thresh}:offset=${m.target_offset}:linear=true`;

const mp4 = resolve(OUT, 'mizan-video.mp4');
const webm = resolve(OUT, 'mizan-video.webm');
const poster = resolve(OUT, 'mizan-video-poster.jpg');
const IN = ['-i', master, '-i', wav, '-map', '0:v', '-map', '1:a', '-af', LOUD, '-t', String(FRAMES / 60)];
// Remotion's master is full range in the BT.601 matrix. Safari and iOS want TV range BT.709, so convert the matrix
// as well as tagging it: tagging alone turns the coral orange and the greys green.
const TV = ['-vf', 'scale=in_range=pc:out_range=tv:in_color_matrix=bt601:out_color_matrix=bt709,format=yuv420p', '-color_range', 'tv', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709'];
run('ffmpeg', ['-y', '-loglevel', 'error', ...IN, ...TV, '-c:v', 'libx264', '-preset', 'veryslow', '-crf', process.env.CRF_MP4 || '20', '-c:a', 'aac', '-b:a', '160k', '-ar', '48000', '-movflags', '+faststart', mp4]);
run('ffmpeg', ['-y', '-loglevel', 'error', ...IN, ...TV, '-c:v', 'libvpx-vp9', '-b:v', '0', '-crf', process.env.CRF_WEBM || '37', '-row-mt', '1', '-deadline', 'good', '-cpu-used', '2', '-c:a', 'libopus', '-b:a', '128k', webm]);
run('npx', ['remotion', 'still', 'src/fusion/index.tsx', COMP, poster, `--frame=${POSTER_FRAME}`, '--image-format=jpeg', '--jpeg-quality=88', `--browser-executable=${CHROME}`]);
for (const f of [mp4, webm, poster]) console.log(`${(statSync(f).size / 1e6).toFixed(2)} MB  ${f}`);
