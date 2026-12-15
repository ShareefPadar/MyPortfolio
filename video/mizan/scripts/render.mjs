// Renders the video once at high quality with Remotion, then encodes the files the site serves:
// MP4 (H.264) and WebM (VP9), each under about 5 MB, and a poster (beat 3, the partner home).
import { execFileSync } from 'node:child_process';
import { mkdirSync, statSync } from 'node:fs';
import { resolve } from 'node:path';

const CHROME = process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const OUT = resolve('..', '..', 'public', 'assets', 'work');
const master = resolve('out', 'mizan-master.mp4');
const POSTER_FRAME = 480; // beat 3, every section in
mkdirSync('out', { recursive: true });
const run = (cmd, args) => execFileSync(cmd, args, { stdio: 'inherit' });

if (!process.argv.includes('--encode-only')) {
  run('npx', ['remotion', 'render', 'src/index.ts', 'Mizan', master, '--codec=h264', '--crf=12', `--browser-executable=${CHROME}`]);
}
run('npx', ['remotion', 'still', 'src/index.ts', 'Mizan', resolve('out', 'poster.png'), `--frame=${POSTER_FRAME}`, `--browser-executable=${CHROME}`]);

const mp4 = resolve(OUT, 'mizan-video.mp4');
const webm = resolve(OUT, 'mizan-video.webm');
const poster = resolve(OUT, 'mizan-video-poster.jpg');
// Remotion's master is full range (yuvj420p, "pc"); Safari and iOS want TV range, tagged BT.709
const TV = ['-vf', 'scale=in_range=pc:out_range=tv,format=yuv420p', '-color_range', 'tv', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709'];
run('ffmpeg', ['-y', '-loglevel', 'error', '-i', master, '-an', ...TV, '-c:v', 'libx264', '-preset', 'veryslow', '-crf', process.env.CRF_MP4 || '20', '-tune', 'stillimage', '-movflags', '+faststart', mp4]);
run('ffmpeg', ['-y', '-loglevel', 'error', '-i', master, '-an', ...TV, '-c:v', 'libvpx-vp9', '-b:v', '0', '-crf', process.env.CRF_WEBM || '31', '-row-mt', '1', '-deadline', 'good', '-cpu-used', '2', webm]);
run('ffmpeg', ['-y', '-loglevel', 'error', '-i', resolve('out', 'poster.png'), '-q:v', '3', poster]);
for (const f of [mp4, webm, poster]) console.log(`${(statSync(f).size / 1e6).toFixed(2)} MB  ${f}`);
