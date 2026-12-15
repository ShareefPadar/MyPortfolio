// Exact captures of Mizan's screens, taken by driving the real pages in Chrome: open View, pick Dark,
// pick Arabic, turn on Show the craft. Writes public/caps/*.png (2x) and public/caps/meta.json (positions
// in CSS px, for the pointer). Needs `npm run sync` first.
import { chromium } from 'playwright-core';
import { createServer } from 'node:http';
import { readFile, mkdir, writeFile } from 'node:fs/promises';
import { extname, join, resolve } from 'node:path';

const ROOT = resolve('public', 'mizan');
const OUT = resolve('public', 'caps');
const TYPES = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.png': 'image/png', '.json': 'application/json' };
const server = createServer(async (req, res) => {
  const path = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  try { const body = await readFile(join(ROOT, path.endsWith('/') ? path + 'index.html' : path)); res.writeHead(200, { 'content-type': TYPES[extname(path)] || 'application/octet-stream' }); res.end(body); }
  catch { res.writeHead(404); res.end(); }
}).listen(0);
const BASE = `http://localhost:${server.address().port}/examples/`;
await mkdir(OUT, { recursive: true });

const meta = { viewport: { width: 1440, height: 810 } };
const b = await chromium.launch({ executablePath: process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome' });
async function page(path) {
  const ctx = await b.newContext({ viewport: meta.viewport, deviceScaleFactor: 2, reducedMotion: 'reduce' });
  await ctx.addInitScript(() => { if (!sessionStorage.getItem('init')) { localStorage.setItem('mizan-lang', 'en'); localStorage.setItem('mizan-mode', 'light'); localStorage.setItem('mizan-guides', 'off'); localStorage.setItem('mizan-theme', 'coral'); sessionStorage.setItem('init', '1'); } });
  const pg = await ctx.newPage();
  await pg.goto(BASE + path); await pg.evaluate(() => document.fonts.ready); await pg.waitForTimeout(700);
  await pg.mouse.move(1430, 800);
  return pg;
}
const rect = (pg, sel) => pg.locator(sel).first().evaluate((e) => { const r = e.getBoundingClientRect(); return { x: r.x, y: r.y, w: r.width, h: r.height }; });
const shot = async (pg, name) => { await pg.waitForTimeout(350); await pg.screenshot({ path: join(OUT, `${name}.png`) }); };
const away = (pg) => pg.mouse.click(700, 72); // a click on empty page closes menus without leaving a focus ring

// Home: the whole screen, and the same screen without its sections, so they can come in one by one
let pg = await page('partner-home.html');
await shot(pg, 'home');
const secs = { title: '.m-page-header > :first-child', kn: 'section[aria-labelledby="kn-title"]', chart: 'main .m-card:has(.m-card-desc)', action: 'section[aria-labelledby="action-title"]' };
meta.homeSecs = {};
for (const [k, s] of Object.entries(secs)) meta.homeSecs[k] = await rect(pg, s);
meta.createOffer = await rect(pg, '.m-page-actions .m-btn');
await pg.addStyleTag({ content: Object.values(secs).join(',') + '{visibility:hidden !important}' });
await shot(pg, 'home-base');
await pg.close();

// Home: View menu, Appearance to Dark, Language to Arabic
pg = await page('partner-home.html');
const view = '[aria-controls="pop-view"]';
meta.view = await rect(pg, view);
await pg.hover(view); await shot(pg, 'home-view-hover');
await pg.click(view); await shot(pg, 'home-view');
const modeTrig = '#pop-view .site-mode';
meta.modeTrig = await rect(pg, modeTrig);
await pg.hover(modeTrig); await shot(pg, 'home-view-mode-hover');
await pg.click(modeTrig); await shot(pg, 'home-view-mode-open');
const darkOpt = '[role="option"]:has-text("Dark")';
meta.darkOpt = await rect(pg, darkOpt);
await pg.hover(darkOpt); await shot(pg, 'home-view-mode-dark-hover');
await pg.click(darkOpt); await shot(pg, 'home-dark-view');
const arBtn = '#pop-view [data-lang="ar"]';
meta.arBtn = await rect(pg, arBtn);
await pg.hover(arBtn); await shot(pg, 'home-dark-view-ar-hover');
await pg.click(arBtn); await pg.waitForTimeout(300); await pg.mouse.move(1430, 800); await shot(pg, 'home-ar-dark-view');
meta.viewAr = await rect(pg, view);
await away(pg); await pg.mouse.move(1430, 800); await shot(pg, 'home-ar-dark');
meta.knAr = await rect(pg, secs.kn);
await pg.close();

// Add product: View menu, Show the craft on
pg = await page('add-product.html');
await shot(pg, 'add');
meta.addView = await rect(pg, view);
await pg.hover(view); await shot(pg, 'add-view-hover');
await pg.click(view); await pg.mouse.move(1430, 800); await shot(pg, 'add-view');
const craft = '#pop-view .site-craft';
meta.craft = await rect(pg, craft);
await pg.hover(craft); await shot(pg, 'add-view-craft-hover');
await pg.click(craft); await shot(pg, 'add-view-craft-on');
await away(pg); await pg.mouse.move(1430, 800); await shot(pg, 'add-craft');
await pg.close();

// One screen, every setting: the same partner home with each of Mizan's switches flipped in turn,
// one on top of the other (set from the URL, as Mizan's own View menu would store them)
const FLEX = {
  'flex-graphite': 'theme=graphite&mode=light&lang=en',
  'flex-dark': 'theme=coral&mode=dark&lang=en',
  'flex-dark-ar': 'theme=coral&mode=dark&lang=ar',
  'flex-dark-ar-compact': 'theme=coral&mode=dark&lang=ar&density=compact',
  'flex-dark-ar-compact-stress': 'theme=coral&mode=dark&lang=ar&density=compact&stress=on',
};
for (const [name, q] of Object.entries(FLEX)) {
  pg = await page(`partner-home.html?${q}`);
  if (q.includes('stress')) await pg.waitForTimeout(2500); // stress mode shows a slow load first
  await shot(pg, name);
  await pg.close();
}

await writeFile(join(OUT, 'meta.json'), JSON.stringify(meta, null, 1));
await b.close(); server.close();
console.log('Captured to', OUT);
