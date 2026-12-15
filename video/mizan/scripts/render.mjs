// Makes the film the site serves. Composes the music and sound effects (scripts/audio.py), renders the
// picture once at high quality with Remotion, then encodes MP4 (H.264 + AAC) and WebM (VP9 + Opus), each
// under about 5 MB, and a poster. Pass --encode-only to skip the Remotion render.
import { execFileSync, spawnSync } from 'node:child_process';
import { mkdirSync, statSync } from 'node:fs';
import { resolve } from 'node:path';

const CHROME = process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const OUT = resolve('..', '..', 'public', 'assets', 'work');
const master = resolve('out', 'mizan-master.mp4');
const wav = resolve('public', 'audio', 'mizan.wav');
const POSTER_FRAME = 480; // the button multiplied into Mizan's components, with "One system."
mkdirSync('out', { recursive: true });
const run = (cmd, args) => execFileSync(cmd, args, { stdio: 'inherit' });

if (!process.argv.includes('--encode-only')) {
  run('python3', ['scripts/audio.py']);
  run('npx', ['remotion', 'render', 'src/index.ts', 'Mizan', master, '--codec=h264', '--crf=12', `--browser-executable=${CHROME}`]);
}
run('npx', ['remotion', 'still', 'src/index.ts', 'Mizan', resolve('out', 'poster.png'), `--frame=${POSTER_FRAME}`, `--browser-executable=${CHROME}`]);

// Loudness: measure, then bring it to -16 LUFS (what streaming players play at), peaks under -1.5 dBTP
const probe = spawnSync('ffmpeg', ['-hide_banner', '-i', wav, '-af', 'loudnorm=I=-16:TP=-1.5:LRA=11:print_format=json', '-f', 'null', '-'], { encoding: 'utf8' }).stderr;
const m = JSON.parse(probe.slice(probe.lastIndexOf('{'), probe.lastIndexOf('}') + 1));
const LOUD = `loudnorm=I=-16:TP=-1.5:LRA=11:measured_I=${m.input_i}:measured_TP=${m.input_tp}:measured_LRA=${m.input_lra}:measured_thresh=${m.input_thresh}:offset=${m.target_offset}:linear=true`;

const mp4 = resolve(OUT, 'mizan-video.mp4');
const webm = resolve(OUT, 'mizan-video.webm');
const poster = resolve(OUT, 'mizan-video-poster.jpg');
const IN = ['-i', master, '-i', wav, '-map', '0:v', '-map', '1:a', '-af', LOUD, '-shortest'];
// Remotion's master is full range (yuvj420p, "pc"); Safari and iOS want TV range, tagged BT.709
const TV = ['-vf', 'scale=in_range=pc:out_range=tv,format=yuv420p', '-color_range', 'tv', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709'];
run('ffmpeg', ['-y', '-loglevel', 'error', ...IN, ...TV, '-c:v', 'libx264', '-preset', 'veryslow', '-crf', process.env.CRF_MP4 || '22', '-c:a', 'aac', '-b:a', '128k', '-ar', '48000', '-movflags', '+faststart', mp4]);
run('ffmpeg', ['-y', '-loglevel', 'error', ...IN, ...TV, '-c:v', 'libvpx-vp9', '-b:v', '0', '-crf', process.env.CRF_WEBM || '33', '-row-mt', '1', '-deadline', 'good', '-cpu-used', '2', '-c:a', 'libopus', '-b:a', '112k', webm]);
run('ffmpeg', ['-y', '-loglevel', 'error', '-i', resolve('out', 'poster.png'), '-q:v', '3', poster]);
for (const f of [mp4, webm, poster]) console.log(`${(statSync(f).size / 1e6).toFixed(2)} MB  ${f}`);
