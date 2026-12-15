// Copies a built Mizan site into public/mizan, so the video uses Mizan's real CSS, fonts and icons.
// Build Mizan first (in its repo: `python3 build.py`), then: MIZAN_DIR=/path/to/Mizan npm run sync
import { cpSync, existsSync, rmSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { homedir } from 'node:os';

const dir = resolve(process.env.MIZAN_DIR || join(homedir(), 'Documents', 'Mizan'));
const site = join(dir, 'site');
if (!existsSync(join(site, 'css', 'mizan.css'))) {
  console.error(`No built Mizan site at ${site}. Build it in the Mizan repo (python3 build.py), or set MIZAN_DIR.`);
  process.exit(1);
}
const out = resolve('public', 'mizan');
rmSync(out, { recursive: true, force: true });
cpSync(site, out, { recursive: true, filter: (p) => !/[\\/](sb|storyboard[^\\/]*\.html)$/.test(p) });
console.log(`Copied ${site} to ${out}`);
