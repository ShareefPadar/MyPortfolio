// Renders chosen frames as PNGs from one bundle and one browser, then a contact sheet: node scripts/stills.mjs 30 120 ...
import { bundle } from '@remotion/bundler';
import { openBrowser, renderStill, selectComposition } from '@remotion/renderer';
import { resolve } from 'node:path';
import { mkdirSync } from 'node:fs';
const CHROME = process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const frames = process.argv.slice(2).map(Number);
const dir = resolve(process.env.OUT_DIR || 'out/stills'); mkdirSync(dir, { recursive: true });
const serveUrl = await bundle({ entryPoint: resolve(process.env.ENTRY || 'src/index.ts') });
const browser = await openBrowser('chrome', { browserExecutable: CHROME });
const composition = await selectComposition({ serveUrl, id: process.env.COMP || 'Mizan', puppeteerInstance: browser });
for (const f of frames) {
  await renderStill({ serveUrl, composition, frame: f, output: `${dir}/${String(f).padStart(4, '0')}.png`, puppeteerInstance: browser, scale: 0.5 });
  process.stdout.write(f + ' ');
}
await browser.close({ silent: true });
