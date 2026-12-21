/**
 * ERA · now — shared shell for every Now page: Liquid Glass over a sky.
 * Three layers: the sky; the content, on glass panels the sky shows through; the controls, on a stronger glass, floating over both.
 * 1995 → Now translations:
 *   sprite nav buttons   → an iOS 26 tab bar floating at the bottom (Home · Work · About); it shrinks to the current tab
 *                          while you scroll down and comes back when you scroll up
 *   Résumé button        → a glass capsule, top right; the era switcher is the glass capsule top left, opening a glass popover
 *   Clippy               → a collaborator's cursor, as in a shared Figma file: it glides to what it's talking about and
 *                          says it in cursor chat; on phones it parks as a glass capsule
 *   pixel cursor         → the system cursor
 *   Copy → Copied        → the button fills with the lime tint and says Copied
 *   footer               → a glass panel like the rest of the content
 *   Dino Runner          → nothing: Now is the one era with no game (Shareef's call)
 *   page background      → a sky behind everything (sky.mjs): night or morning by the visitor's clock
 * Light by day, dark by night: the colours follow the sky. System font (SF Pro on Apple devices).
 * Pages supply <main> content (inside .page) and any page-only script.
 */
import { guideJS, eraSwitchJS, shakeJS, eraRailJS, arriveHeadJS, heroResumeJS } from '../_shared/client.mjs';
import { eraItems } from '../_shared/eras.mjs';
import { headMeta } from '../_shared/head.mjs';
import { skyHeadJS, skyMarkup, skyScript } from './sky.mjs';
export const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// SF Symbols-style filled glyphs for the tab bar and the notification
const TAB = {
  '/': '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 3.2 3 10.3v9.4c0 .7.6 1.3 1.3 1.3H9v-6h6v6h4.7c.7 0 1.3-.6 1.3-1.3v-9.4z"/></svg>',
  '/work': '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="4" y="4" width="7" height="7" rx="1.6"/><rect x="13" y="4" width="7" height="7" rx="1.6"/><rect x="4" y="13" width="7" height="7" rx="1.6"/><rect x="13" y="13" width="7" height="7" rx="1.6"/></svg>',
  '/about': '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 20.5c0-4 3.6-6.5 8-6.5s8 2.5 8 6.5z"/></svg>',
};
// iOS back button: a chevron and the previous page's name
export const BACK = '<svg viewBox="0 0 12 20" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9.5 2.5 2.5 10l7 7.5"/></svg>';

export function shell({ content: c, pageUrl = '/', study = null, assetBase = '', icons, css, title, current = '/', main, pageScript = '', guideOpening = null, compactFooter = false, quietSky = false }) {
  const ic = n => icons.line[n];
  const opening = guideOpening ?? '';
  const now = eraItems(c, pageUrl, 'now').find(e => e.current);
  return `<!DOCTYPE html>
<html lang="en" data-era="now"${current === '/' ? ' data-hero-res="in"' : ''}>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="color-scheme" content="light dark">
${headMeta({ content: c, pageUrl, study, assetBase })}
<script>document.documentElement.classList.add('js');try{if(localStorage.getItem('now-glass')==='tinted')document.documentElement.dataset.glass='tinted'}catch(e){}</script>
${arriveHeadJS}
${skyHeadJS}
<style>
${css}
</style>
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<div class="arrive" aria-hidden="true"></div>
${skyMarkup(quietSky)}

<svg width="0" height="0" style="position:absolute" aria-hidden="true">
  <filter id="lens" x="0" y="0" width="100%" height="100%">
    <feTurbulence type="fractalNoise" baseFrequency="0.008 0.02" numOctaves="1" seed="3" result="n"/>
    <feGaussianBlur in="n" stdDeviation="2" result="nb"/>
    <feDisplacementMap in="SourceGraphic" in2="nb" scale="18" xChannelSelector="R" yChannelSelector="G"/>
  </filter>
</svg>
<svg id="lenses" width="0" height="0" style="position:absolute" aria-hidden="true"></svg>

<div class="edge" aria-hidden="true"></div>
<div class="edge edge-b" aria-hidden="true"></div>
<button class="ttl glass" type="button" tabindex="-1" aria-hidden="true"></button>
<span class="neck" aria-hidden="true"></span>
<header class="topbar">
  <a class="cap glass" href="${esc(c.ctas.resume.href)}">${esc(c.ctas.resume.label)} ${ic('download')}</a>
</header>
  <div class="eraswitch" data-era-switch>
  <button class="cap glass" type="button" data-era-toggle aria-expanded="false" aria-controls="yearmenu"><span class="sr">${esc(c.eras.label)}: </span>${esc(now.year)} <span class="nm">${esc(now.name)}</span>${ic('chevron')}</button>
  <div class="yearmenu glass" id="yearmenu" data-era-menu hidden>
  <p class="yearmenu-h" aria-hidden="true">${esc(c.eras.label)}</p>
  <ul>
  ${eraItems(c, pageUrl, 'now').map(e => `<li><a data-era="${e.id}" href="${esc(e.href)}"${e.current ? ' aria-current="true"' : ''}><b>${esc(e.year)}</b><span class="nm">${esc(e.name)}</span>${e.current ? `<span class="chk" aria-hidden="true">${ic('check')}</span>` : ''}</a></li>`).join('\n        ')}
  </ul>
    <div class="glassmode" role="group" aria-label="${esc(c.ui.glass.label)}"><span class="yearmenu-h" aria-hidden="true">${esc(c.ui.glass.label)}</span><span class="gm-seg"><button type="button" data-glass-set="clear" aria-pressed="true">${esc(c.ui.glass.clear)}</button><button type="button" data-glass-set="tinted" aria-pressed="false">${esc(c.ui.glass.tinted)}</button></span></div>
    <div class="shake" data-shake hidden><p data-shake-hint>${esc(c.eras.shake.hint)}</p></div>
  </div>
  </div>
  <nav class="yearrail glass" aria-label="${esc(c.eras.label)}" data-era-rail>
    <ul>
      ${eraItems(c, pageUrl, 'now').map(e => `<li><a data-era="${e.id}" href="${esc(e.href)}"${e.current ? ' aria-current="true"' : ''}><b>${esc(e.year)}</b></a></li>`).join('\n      ')}
    </ul>
    <button class="gm-one" type="button" data-glass-toggle data-clear="${esc(c.ui.glass.clear)}" data-tinted="${esc(c.ui.glass.tinted)}" aria-label="${esc(c.ui.glass.label)}: ${esc(c.ui.glass.clear)}">${esc(c.ui.glass.clear)}</button>
  </nav>

<main id="main" class="page">
${main}

${compactFooter ? `  <footer class="footer compact">
    <p class="intro">${esc(c.footer.studyPrompt)}</p>
    <div class="mailrow"><a class="mail" href="mailto:${esc(c.footer.email)}">${esc(c.footer.email)}</a></div>
    <div class="credit"><span>${esc(c.footer.status)}</span><span>${esc(c.footer.credit)}</span><a href="#main">${esc(c.ui.backToTop)}</a></div>
  </footer>` : `  <footer class="footer" id="contact">
    <p class="where">${esc(c.footer.status)}</p>
    <h2>${esc(c.footer.heading)}</h2>
    <p class="intro">${esc(c.footer.intro)}</p>
    <div class="mailrow">
      <a class="mail" href="mailto:${esc(c.footer.email)}">${esc(c.footer.email)}</a>
      <button class="btn bordered small copy" type="button" data-copy="${esc(c.footer.email)}"><span class="label">${esc(c.ui.copyEmail)}</span></button>
    </div>
    <span class="sr" aria-live="polite" id="copied"></span>
    <div class="socials">${c.footer.socials.map(s => `<a href="${esc(s.href)}" target="_blank" rel="noopener">${esc(s.label)}</a>`).join('')}</div>
    <div class="credit"><span>${esc(c.footer.credit)}</span><a href="#main">${esc(c.ui.backToTop)}</a></div>
  </footer>`}
</main>

<nav class="tabbar glass" id="tabbar" aria-label="Main">
  ${c.nav.map(n => `<a class="tab" href="${esc(n.href)}"${n.href === current ? ' aria-current="page"' : ''}>${TAB[n.href] ?? ''}${esc(n.label)}</a>`).join('\n  ')}
</nav>

<aside class="collab" id="collab" aria-label="${esc(c.guide.name)}" data-state="${opening ? 'talk' : 'quiet'}">
  <div class="cur" id="cur">
    <svg class="arrow" viewBox="0 0 20 20" aria-hidden="true"><path d="M3 2.2 17.2 8.4l-6.6 2.1-2.1 6.7z"/></svg>
    <div class="tag">
      <button class="who" type="button" id="who">${esc(c.guide.name)}</button>
      <p class="said" id="said">${esc(opening)}</p>
      <button class="cclose" type="button" aria-label="${esc(c.ui.hideGuide)} ${esc(c.guide.name)}">${ic('close')}</button>
    </div>
  </div>
  <button class="cpill glass" type="button" id="cpill"><span class="av" aria-hidden="true">${esc(c.guide.name.slice(0, 1))}</span>${esc(c.guide.name)}</button>
</aside>

<script>
(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches, touch = matchMedia('(hover: none)').matches;
  const G = ${JSON.stringify(c.guide)};
  ${guideJS}
  ${skyScript}

  // ── page-only script ──
  ${pageScript}

  // ── era switcher ──
  ${eraSwitchJS}
  eraSwitch(document.querySelector('[data-era-switch]'));
  ${shakeJS}
  eraShake(document.querySelector('[data-era-menu]'));
  ${eraRailJS}
  eraRail(document.querySelector('[data-era-rail]'));

  // ── the tab bar shrinks to the current tab while you scroll down, comes back when you scroll up ──
  const bar = document.getElementById('tabbar'); let lastY = scrollY;
  addEventListener('scroll', () => { const y = scrollY; if (Math.abs(y - lastY) > 6) { const down = y > lastY && y > 120; bar.classList.toggle('min', down); document.documentElement.toggleAttribute('data-reading', down); lastY = y; } }, { passive: true });

  // ── copy → copied: the button fills with the tint ──
  const live = document.getElementById('copied');
  document.querySelectorAll('[data-copy]').forEach(b => b.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(b.dataset.copy); } catch { return; }
    b.classList.add('got'); b.querySelector('.label').textContent = ${JSON.stringify(c.ui.emailCopied)}; live.textContent = ${JSON.stringify(c.ui.copiedAnnouncement)};
    setTimeout(() => { b.classList.remove('got'); b.querySelector('.label').textContent = ${JSON.stringify(c.ui.copyEmail)}; live.textContent = ''; }, 2000);
  }));

  // ── scroll: panels, cards and section headings rise into place the first time you reach them (after gauravi.design).
  //    Only what starts below the fold is hidden, so nothing waits at first paint, and the classes come off again once
  //    the thing has arrived. Things that enter together follow each other by 70ms. Article paragraphs are never touched ──
  if (!reduce && 'IntersectionObserver' in window) {
    const arrive = new IntersectionObserver(seen => { let i = 0; for (const s of seen) { if (!s.isIntersecting) continue; const el = s.target; arrive.unobserve(el);
      el.style.transitionDelay = (i++ * 70) + 'ms'; el.classList.add('in');
      el.addEventListener('transitionend', function done(e) { if (e.target !== el || e.propertyName !== 'transform') return;
        el.removeEventListener('transitionend', done); el.classList.remove('rv', 'in'); el.style.transitionDelay = ''; }); } }, { rootMargin: '0px 0px -8% 0px' });
    for (const el of document.querySelectorAll('.title2, .work, .group, .pull, .footer, .stats, .soutcome, .sstatement, .sfig, .sgal, .sproto, .scallout, .sshort, .sending, .snext')) {
      if (el.parentElement.closest('.group, .footer')) continue;
      if (el.getBoundingClientRect().top > innerHeight) { el.classList.add('rv'); arrive.observe(el); }
    }
  }

  // ── the guide as a collaborator's cursor, like a teammate in the same Figma file:
  //    it glides to whatever it's talking about and says it in cursor chat; phones park it as a capsule ──
  const box = document.getElementById('collab'), cur = document.getElementById('cur'), said = document.getElementById('said');
  const parked = touch || innerWidth < 700; box.classList.toggle('parked', parked);
  let settle, base = [0, 0], lastAt = null, scrolled;
  const place = (x, y, slow) => {
    x = Math.max(scrollX + 8, Math.min(x, scrollX + innerWidth - 28));   // never past the edge, so the page never scrolls sideways
    if (!slow) base = [x, y];
    cur.classList.toggle('flip', x - scrollX + 300 > innerWidth);
    cur.style.transitionDuration = reduce ? '0s' : slow ? '2.4s' : '';
    cur.style.setProperty('--x', Math.round(x) + 'px'); cur.style.setProperty('--y', Math.round(y) + 'px');
  };
  const wander = () => [scrollX + innerWidth * (.56 + Math.random() * .18), scrollY + innerHeight * (.3 + Math.random() * .24)];
  const seen = r => r.bottom > 56 && r.top < innerHeight - 90;
  const EXTRA = { resume: () => document.documentElement.getAttribute('data-hero-res') === 'in' ? document.querySelector('main a[href$=".pdf"]') : document.querySelector('.topbar > a.cap'), contact: () => document.querySelector('.footer .mail') };
  function spot(at) {   // a point on the page (document coords) next to what the line is about, or null when it's off screen
    const sec = document.querySelector('[data-guide-id="' + at + '"]'), el = EXTRA[at]?.() ?? (sec && (sec.querySelector('h1, h2') || sec));
    if (!el) return null;
    const r = el.getBoundingClientRect();
    if (el.closest('.topbar')) return [scrollX + r.left + r.width * .4, scrollY + r.bottom - 8];
    if (seen(r)) { const rg = document.createRange(); rg.selectNodeContents(el); const rs = rg.getClientRects(), l = rs[rs.length - 1] || r;
      return [scrollX + Math.min(l.right + 10, innerWidth - 60), scrollY + l.top + l.height * .85]; }   // at the baseline: higher, its tag hung over the headline's last line
    if (sec) { const q = sec.getBoundingClientRect(); if (seen(q)) return [scrollX + q.left + q.width * .5, scrollY + Math.max(90, Math.min(q.top + 40, innerHeight * .45))]; }
    return null;
  }
  const ui = {
    say(text, at) {
      const extra = at && !(at in G.sections), p = parked ? null : at ? spot(at) : null;
      if (extra && !p) return 0;   // "right here" lines only make sense when it can point at the thing
      clearTimeout(settle);
      said.textContent = text; box.dataset.state = 'talk';
      lastAt = at; if (!parked) place(...(p ?? wander()));
      settle = setTimeout(() => { box.dataset.state = 'quiet'; }, 6500);
      return 6500;
    },
    hide() { clearTimeout(settle); box.dataset.state = 'away'; },
    show() { box.dataset.state = 'quiet'; if (!parked) place(...wander()); },
  };
  // arrival: glides in from the right edge to the headline
  if (!parked) {
    place(scrollX + innerWidth, scrollY + innerHeight * .62); cur.style.transitionDuration = '0s';
    setTimeout(() => place(...((box.dataset.state === 'talk' && spot('hero')) || wander())), reduce ? 0 : 450);
  }
  // when the page stops scrolling with the cursor left off screen mid-sentence, it follows you
  addEventListener('scroll', () => { clearTimeout(scrolled); scrolled = setTimeout(() => {
    if (parked || box.dataset.state !== 'talk') return; const y = base[1] - scrollY;
    if (y < 56 || y > innerHeight - 90) place(...((lastAt && spot(lastAt)) || wander()));
  }, 160); }, { passive: true });
  // while it's quiet it drifts a little, the way a hand on a mouse does
  setInterval(() => { if (!parked && !reduce && box.dataset.state === 'quiet') place(base[0] + (Math.random() - .5) * 32, base[1] + (Math.random() - .5) * 22, true); }, 2600);
  const brain = guideBrain(G, ui, { quiet: reduce || touch, said: ${JSON.stringify(opening)} });
  if (parked) box.dataset.state = box.dataset.state === 'talk' ? 'quiet' : box.dataset.state;   // phones: never open over the headline
  else if (box.dataset.state === 'talk') settle = setTimeout(() => { box.dataset.state = 'quiet'; }, 7000);
  document.getElementById('who').addEventListener('click', () => brain.poke());
  document.getElementById('cpill').addEventListener('click', () => box.dataset.state === 'away' ? brain.wake() : brain.poke());
  box.querySelector('.cclose').addEventListener('click', () => brain.dismiss());
})();
</script>
<script>
// Liquid Glass, the iOS 26 way: every control is a lens. Each gets its own displacement map, drawn to its exact shape,
// that bends the sky behind it at the curved rim (flat in the middle, steepest at the edge), with the colours splitting
// a little there, as real glass does. Only Chromium can put an SVG filter on backdrop-filter; Safari and Firefox keep
// the blur, the rim and the light below, which is still the glass, minus the bending.
(() => {
  const root = document.documentElement;
  const lensOK = !!window.chrome && !matchMedia('(prefers-reduced-transparency: reduce)').matches;
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches || matchMedia('(hover: none)').matches;
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;   // motion off; still = no light-follows-pointer either (touch)
  const NS = 'http://www.w3.org/2000/svg', box = document.getElementById('lenses');
  const glass = () => [...document.querySelectorAll('.glass, .tag, .btn.bordered, .seg .lens, .seg')];
  // the map: R and G push each pixel along the rim's inward normal; 128 means "leave it"
  function map(w, h, r, mag) {
    const c = document.createElement('canvas'); c.width = w; c.height = h;
    const g = c.getContext('2d'), img = g.createImageData(w, h), d = img.data;
    const bez = Math.min(r, 24);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const px = x + .5, py = y + .5, cx = Math.max(r, Math.min(w - r, px)), cy = Math.max(r, Math.min(h - r, py));
      const dx = px - cx, dy = py - cy, len = Math.hypot(dx, dy), edge = r - len;
      let vx = 0, vy = 0;
      if (len > 0 && edge < bez) { const t = 1 - Math.max(0, edge) / bez, m = t * t * t; vx = -dx / len * m; vy = -dy / len * m; }
      if (mag) { vx = Math.max(-1, Math.min(1, vx - (px - w / 2) / (w / 2) * mag)); vy = Math.max(-1, Math.min(1, vy - (py - h / 2) / (h / 2) * mag)); }   // the bead magnifies what it passes over
      const i = (y * w + x) * 4; d[i] = 128 + vx * 127; d[i + 1] = 128 + vy * 127; d[i + 2] = 128; d[i + 3] = 255;
    }
    g.putImageData(img, 0, 0); return c.toDataURL();
  }
  const el = (tag, at, kids = []) => { const e = document.createElementNS(NS, tag); for (const k in at) e.setAttribute(k, at[k]); kids.forEach(k => e.appendChild(k)); return e; };
  function lens(node, i) {
    const w = Math.round(node.offsetWidth), h = Math.round(node.offsetHeight);
    if (!w || !h || (node._lens === w + 'x' + h)) return;
    node._lens = w + 'x' + h;
    const bead = node.classList.contains('lens'), r = Math.min(parseFloat(getComputedStyle(node).borderTopLeftRadius) || 0, w / 2, h / 2), S = bead ? 26 : Math.min(44, r * 1.3 + 6), id = 'lg' + i;
    node._lg = id;
    const chan = (k, sc, keep) => [
      el('feDisplacementMap', { in: 'SourceGraphic', in2: 'm', scale: sc, 'data-s': sc, xChannelSelector: 'R', yChannelSelector: 'G', result: 'd' + k }),
      el('feColorMatrix', { in: 'd' + k, type: 'matrix', values: keep, result: 'c' + k })];
    const f = el('filter', { id, x: 0, y: 0, width: w, height: h, filterUnits: 'userSpaceOnUse', primitiveUnits: 'userSpaceOnUse', 'color-interpolation-filters': 'sRGB' }, [
      el('feImage', { href: map(w, h, r, bead ? .45 : 0), x: 0, y: 0, width: w, height: h, preserveAspectRatio: 'none', result: 'm' }),
      ...chan('r', S, '1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0'),
      ...chan('g', S * .97, '0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0'),
      ...chan('b', S * .94, '0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0'),
      el('feBlend', { in: 'cr', in2: 'cg', mode: 'screen', result: 'rg' }),
      el('feBlend', { in: 'rg', in2: 'cb', mode: 'screen' })]);
    document.getElementById(id)?.remove(); box.appendChild(f);
    if (bead) node.style.setProperty('--lg-f', 'url(#' + id + ')');   // the bead bends only while it moves (style.css)
    else node.style.backdropFilter = 'blur(var(--lg-blur)) url(#' + id + ') saturate(1.8) brightness(1.05)';
  }
  if (lensOK) {
    root.classList.add('lg-lens');
    const all = glass(), ro = new ResizeObserver(es => requestAnimationFrame(() => es.forEach(e => lens(e.target, all.indexOf(e.target)))));
    all.forEach((n, i) => { lens(n, i); ro.observe(n); });
  }
  // press: glass you touch swells and glows (style.css) and, where it bends, bends harder until you let go
  const SEL = '.glass, .btn.bordered', squeeze = (n, k) => n && n._lg && document.querySelectorAll('#' + n._lg + ' feDisplacementMap').forEach(d => d.setAttribute('scale', d.dataset.s * k));
  let held = null;
  addEventListener('pointerdown', e => { held = e.target.closest?.(SEL); squeeze(held, 1.6); }, { passive: true });
  ['pointerup', 'pointercancel', 'blur'].forEach(t => addEventListener(t, () => { squeeze(held, 1); held = null; }, { passive: true }));
  document.addEventListener('touchstart', () => {}, { passive: true });   // so :active fires on iPhone
  // the tab bar's selection is a glass droplet. Each tab is its own page, so it can't slide on the click without holding
  // the page back: it slides on arrival instead, from the tab you came from to this one, stretching as it goes
  const bar = document.getElementById('tabbar'), drop = bar && document.createElement('span');
  if (drop) {
    drop.className = 'drop'; drop.setAttribute('aria-hidden', 'true'); bar.prepend(drop);
    const tabs = [...bar.querySelectorAll('.tab')], cur = tabs.findIndex(t => t.hasAttribute('aria-current'));
    const at = t => { drop.style.width = t.offsetWidth + 'px'; drop.style.transform = 'translateX(' + (t.offsetLeft - 5) + 'px)'; };
    const from = +sessionStorage.getItem('now-tab'), prev = tabs[from];
    if (cur < 0) drop.hidden = true;
    else if (prev && from !== cur && !calm) {
      at(prev); drop.getBoundingClientRect(); drop.classList.add('go', 'stretch');
      requestAnimationFrame(() => { at(tabs[cur]); setTimeout(() => drop.classList.remove('stretch'), 260); });
    } else { at(tabs[cur]); requestAnimationFrame(() => drop.classList.add('go')); }
    sessionStorage.removeItem('now-tab');
    tabs.forEach((t, i) => t.addEventListener('click', () => { if (cur >= 0) sessionStorage.setItem('now-tab', cur); }));
    new ResizeObserver(() => cur >= 0 && at(tabs[cur])).observe(bar);   // follows the bar as it shrinks
  }
  // ── iOS 26 behaviours (Dec 2026) ──
  // 1. the year capsule melts into its menu and back: the glass stretches from the capsule's shape to the menu's,
  //    the years fade in once it's open. The shared switcher only flips menu.hidden, so Now animates around that flag
  const ymenu = document.getElementById('yearmenu'), ybtn = document.querySelector('[data-era-toggle]');
  if (ymenu && ybtn && !calm) {
    const H = Object.getOwnPropertyDescriptor(HTMLElement.prototype, 'hidden'); let shut = ymenu.hidden, anim;
    const from = () => { const c = ybtn.getBoundingClientRect(), m = ymenu.getBoundingClientRect();
      return 'translate(' + (c.left - m.left) + 'px,' + (c.top - m.top) + 'px) scale(' + c.width / m.width + ',' + c.height / m.height + ')'; };
    const kids = () => [...ymenu.children];
    Object.defineProperty(ymenu, 'hidden', { configurable: true, get: () => shut, set(v) {
      v = !!v; if (v === shut) return; shut = v; anim?.cancel();
      if (!v) { H.set.call(ymenu, false);
        anim = ymenu.animate([{ transform: from(), borderRadius: '999px' }, { transform: 'none', borderRadius: '22px' }], { duration: 460, easing: 'cubic-bezier(.3, 1.18, .45, 1)' });
        kids().forEach(k => k.animate([{ opacity: 0 }, { opacity: 0, offset: .3 }, { opacity: 1 }], { duration: 380, easing: 'ease-out' }));
        ybtn.animate([{ scale: 1 }, { scale: 1.08 }, { scale: 1 }], { duration: 380, easing: 'ease-out' });
      } else {
        kids().forEach(k => k.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 120, fill: 'forwards' }));
        anim = ymenu.animate([{ transform: 'none', borderRadius: '22px' }, { transform: from(), borderRadius: '999px', opacity: .4 }], { duration: 300, easing: 'cubic-bezier(.5, 0, .3, 1)' });
        anim.onfinish = () => { if (shut) { H.set.call(ymenu, true); kids().forEach(k => k.getAnimations().forEach(a => a.cancel())); } };
      }
    } });
  }
  // 2. a work card zooms into its case study (and back): cross-document view transitions. The card you tap and its
  //    title get the names the study's header and title carry (style.css), so the browser morphs one into the other
  const name = (card, on) => { const t = card?.querySelector('h3, .rt'); if (!card) return;
    card.style.viewTransitionName = on ? 'zoom-card' : ''; if (t) t.style.viewTransitionName = on ? 'zoom-title' : ''; };
  document.addEventListener('click', e => { const a = e.target.closest?.('a.work, a.row'); if (a && !e.metaKey && !e.ctrlKey) name(a, true); }, true);
  addEventListener('pageshow', () => document.querySelectorAll('a.work, a.row').forEach(a => name(a, false)));
  addEventListener('pagereveal', e => { try { if (!e.viewTransition) return; const f = navigation.activation?.from?.url; if (!f) return;
    const path = new URL(f).pathname, a = [...document.querySelectorAll('a.work, a.row')].find(x => new URL(x.href).pathname === path);
    if (a) { name(a, true); e.viewTransition.finished.finally(() => name(a, false)); } } catch (_) {} });
  // 3. the big title collapses into a glass title capsule at the top once it scrolls away (tap it: back to the top)
  const h1 = ${JSON.stringify(current)} === '/' ? null : document.querySelector('main h1'), ttl = document.querySelector('.ttl');
  if (h1 && ttl) { ttl.textContent = h1.textContent.trim();
    const up = () => ttl.classList.toggle('on', h1.getBoundingClientRect().bottom < 64);
    addEventListener('scroll', up, { passive: true }); up();
    ttl.addEventListener('click', () => scrollTo({ top: 0, behavior: calm ? 'auto' : 'smooth' })); }
  // 5. glass that merges, as iOS 26 toolbars do: on phones the title capsule buds out of the Résumé capsule beside it.
  //    While it grows and slides out, a neck of glass joins the two; when it settles the neck thins and snaps, like a
  //    drop splitting off. Only in motion: two controls at rest stay two shapes
  const neck = document.querySelector('.neck'), resCap = document.querySelector('.topbar > a.cap');
  if (neck && ttl && resCap && !calm) {
    let until = 0, loop = 0;
    const pull = () => { const A = resCap.getBoundingClientRect(), B = ttl.getBoundingClientRect(), g = B.left - A.right;
      const live = performance.now() < until, seen = A.width && getComputedStyle(resCap).visibility !== 'hidden' && +getComputedStyle(resCap).opacity > .5;
      const k = live && seen && innerWidth <= 700 && g < 44 ? Math.max(0, 1 - g / 44) : 0;
      neck.style.setProperty('--k', k.toFixed(3));
      if (k > 0) { neck.style.left = (A.right - 14) + 'px'; neck.style.width = (Math.max(0, g) + 28) + 'px'; neck.style.top = ((A.top + A.bottom) / 2) + 'px'; neck.style.height = A.height + 'px';
        neck.dataset.tone = ttl.dataset.tone || ''; }
      if (live) loop = requestAnimationFrame(pull); else loop = 0; };
    new MutationObserver(() => { until = performance.now() + 380; if (!loop) loop = requestAnimationFrame(pull); }).observe(ttl, { attributes: true, attributeFilter: ['class'] });
  }
  // 6. Clear or Tinted glass, the iOS 26.1 choice: tinted is denser and frostier. Remembered on this device
  const setGlass = m => { if (m === 'tinted') root.dataset.glass = 'tinted'; else delete root.dataset.glass;
    try { localStorage.setItem('now-glass', m); } catch (_) {}
    document.querySelectorAll('[data-glass-set]').forEach(b => b.setAttribute('aria-pressed', b.dataset.glassSet === m));
    document.querySelectorAll('[data-glass-toggle]').forEach(b => { const l = m === 'tinted' ? b.dataset.tinted : b.dataset.clear; b.textContent = l;
      b.setAttribute('aria-label', b.getAttribute('aria-label').split(':')[0] + ': ' + l); b.setAttribute('aria-pressed', m === 'tinted'); }); };
  setGlass(root.dataset.glass === 'tinted' ? 'tinted' : 'clear');
  document.querySelectorAll('[data-glass-set]').forEach(b => b.addEventListener('click', e => { e.stopPropagation(); setGlass(b.dataset.glassSet); }));
  document.querySelectorAll('[data-glass-toggle]').forEach(b => b.addEventListener('click', () => setGlass(root.dataset.glass === 'tinted' ? 'clear' : 'tinted')));
  // adaptive glass, as on iOS: a control reads what's under it and turns dark over dark content, light over light,
  // so its labels stay legible over a purple screenshot as much as over a pale sky. It looks at a few points across
  // the control: an image gives the colour of its pixels there, a panel or page its background colour, else the sky
  const ctl = () => [...document.querySelectorAll('.topbar .cap, .yearrail, .yearmenu, .tabbar, .cpill, .ttl, .eraswitch .cap')].filter(n => n.offsetWidth);
  const skip = n => n.closest('.glass, .edge, .collab, .arrive, .sky, #lenses, .topbar, .tabbar, .neck, .eraswitch');
  const px1 = document.createElement('canvas'); px1.width = px1.height = 1; const pg = px1.getContext('2d', { willReadFrequently: true });
  const lum = (r, g, b) => (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
  function under(x, y) {
    for (const e of document.elementsFromPoint(x, y)) {
      if (skip(e)) continue;
      if (e.tagName === 'IMG' && e.complete && e.naturalWidth) {
        const b = e.getBoundingClientRect(), sx = (x - b.left) / b.width * e.naturalWidth, sy = (y - b.top) / b.height * e.naturalHeight;
        try { pg.clearRect(0, 0, 1, 1); pg.drawImage(e, Math.max(0, sx - 8), Math.max(0, sy - 8), 16, 16, 0, 0, 1, 1); const d = pg.getImageData(0, 0, 1, 1).data; return lum(d[0], d[1], d[2]); } catch (_) { continue; }
      }
      const m = getComputedStyle(e).backgroundColor.match(/[0-9.]+/g);
      if (m && (m[3] === undefined || +m[3] >= .3)) return lum(+m[0], +m[1], +m[2]);
    }
    return root.dataset.sky === 'night' ? .08 : .9;
  }
  function tone() {
    for (const n of ctl()) {
      const b = n.getBoundingClientRect(), tall = b.height > b.width, pts = [];
      for (let k = 1; k <= 5; k++) pts.push(tall ? [b.left + b.width / 2, b.top + b.height * k / 6] : [b.left + b.width * k / 6, b.top + b.height / 2]);
      const L = pts.reduce((a, [x, y]) => a + under(x, y), 0) / pts.length, was = n.dataset.tone;
      const t = L < .4 ? 'dark' : L > .52 ? 'light' : (was || (L < .46 ? 'dark' : 'light'));
      if (t !== was) n.dataset.tone = t;
    }
  }
  let tq = 0; const toneSoon = () => { if (!tq) tq = requestAnimationFrame(() => { tq = 0; tone(); }); };
  let tend; addEventListener('scroll', () => { toneSoon(); clearTimeout(tend); tend = setTimeout(toneSoon, 420); }, { passive: true });   // and once it settles: the tab bar shrinks after you scroll
  document.getElementById('tabbar')?.addEventListener('transitionend', toneSoon); addEventListener('resize', toneSoon); addEventListener('load', toneSoon);
  document.addEventListener('load', e => { if (e.target.tagName === 'IMG') toneSoon(); }, true);
  new MutationObserver(toneSoon).observe(document.getElementById('yearmenu') || document.body, { attributes: true, attributeFilter: ['hidden'] });
  tone();
  addEventListener('click', () => setTimeout(toneSoon, 450));   // a filter or menu can move what's under a control without a scroll
  setInterval(() => { if (!document.hidden) toneSoon(); }, 1200);   // and so can lazy images, reveals and the shrinking tab bar
  // the light: the rim's bright edge turns toward the pointer, like a highlight sliding over glass as you tilt a phone
  if (!still) {
    const lit = () => [...document.querySelectorAll('.glass, .tag, .btn.bordered, .group, .footer, .stats, .soutcome, .scallout, .sshort, .sending, .snext, .spre, .mwin, .work')];
    let raf = 0, px = innerWidth / 2, py = 0;
    addEventListener('pointermove', e => { px = e.clientX; py = e.clientY; if (!raf) raf = requestAnimationFrame(() => { raf = 0;
      for (const n of lit()) { const b = n.getBoundingClientRect(); if (b.bottom < 0 || b.top > innerHeight) continue;
        const a = Math.atan2(py - (b.top + b.height / 2), px - (b.left + b.width / 2)) * 180 / Math.PI + 90;
        n.style.setProperty('--la', a.toFixed(1) + 'deg');
        n.style.setProperty('--lx', ((px - b.left) / b.width * 100).toFixed(1) + '%'); n.style.setProperty('--ly', ((py - b.top) / b.height * 100).toFixed(1) + '%'); } }); }, { passive: true });
  }
})();
</script>
${current === '/' ? heroResumeJS(c.ctas.resume.href) : ''}
</body>
</html>
`;
}
