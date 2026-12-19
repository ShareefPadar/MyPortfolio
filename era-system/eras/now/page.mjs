/**
 * ERA · now — home, Liquid Glass over a sky.
 * A large title straight on the sky (no portrait in this era: Shareef's call), each project a glass card with its screenshot inside,
 * Settings-style grouped panels (glass too) for the NDA note and the live products. The controls are in layout.mjs.
 * No easter-egg game here: Now is the one era without one (Shareef's call).
 */
import { shell, esc } from './layout.mjs';
import { filmJS } from '../_shared/client.mjs';
export const meta = { id: 'now', title: 'Now · Liquid Glass' };

export default function render(args) {
  const { content: c, assetBase = '' } = args;
  const p = c.person;

  const work = c.selectedWork.items.map(w => `
      <a class="work" href="${esc(w.href)}">
        <div class="shotwell"><img src="${assetBase}${esc(w.image)}" alt="" loading="lazy"></div>
        <p class="kicker">${esc(w.domain)} · ${esc(w.status)}</p>
        <h3>${esc(w.title)}</h3>
        <p class="meta">${esc(w.meta)}</p>
        <p class="sum">${esc(w.summary)}</p>
        <span class="sr">${esc(c.ui.readCaseStudy)}</span>
      </a>`).join('');

  const live = c.live.items.map(l => `
      <article class="row">
        <p class="kicker">${esc(l.tag)} · ${esc(l.status)}</p>
        <h3>${esc(l.title)}</h3>
        <p class="meta">${esc(l.meta)}</p>
        <p>${esc(l.summary)}</p>
        <div class="links">${l.caseStudy ? `<a href="${esc(l.caseStudy)}">${esc(c.ui.caseStudy)}</a>` : ''}${l.launch ? `<a href="${esc(l.launch)}" target="_blank" rel="noopener">${esc(l.launchLabel || c.ui.launchApp)}</a>` : ''}</div>
      </article>`).join('');
  const liveSection = c.live.items.length ? `<section data-guide-id="live" aria-labelledby="live-h">
    <h2 class="title2" id="live-h">${esc(c.live.heading)}</h2>
    <div class="group">${live}
    </div>
  </section>` : '';

  const B = c.playbook;
  const W = c.writing;
  const book = `<section id="playbook" aria-labelledby="book-h">
    <h2 class="title2" id="book-h">${esc(B.label)}</h2>
    <div class="group book">
      <div class="coverwell"><img src="${assetBase}${esc(B.cover)}" alt="${esc(B.coverAlt)}" loading="lazy"></div>
      <div>
        <h3>${esc(B.title)}</h3>
        <p class="meta">${esc(B.meta)}</p>
        <p class="sum">${esc(B.text)}</p>
        <div class="actions">
          <a class="btn prominent small" href="${esc(B.read.href)}">${esc(B.read.label)}</a>
          <a class="btn bordered small" href="${esc(B.download.href)}" download>${esc(B.download.label)}</a>
        </div>
        <p class="meta also"><a href="${esc(W.href)}">${esc(W.label)}</a></p>
      </div>
    </div>
  </section>`;

  const M = c.system;
  const system = `<section id="mizan" aria-labelledby="mizan-h">
    <h2 class="title2" id="mizan-h">${esc(M.label)}</h2>
    <div class="group book sys">
      <div class="coverwell film" data-film><video muted loop playsinline preload="none" width="1920" height="1080" poster="${assetBase}${esc(M.image)}" aria-label="${esc(M.video.label)}"><source data-src="${assetBase}${esc(M.video.webm)}" type="video/webm"><source data-src="${assetBase}${esc(M.video.mp4)}" type="video/mp4"></video><button type="button" class="btn prominent small film-play" data-play hidden>${esc(M.video.play)}</button><button type="button" class="btn bordered small film-sound" data-sound hidden><span data-sound-on>${esc(M.video.soundOn)}</span><span data-sound-off hidden>${esc(M.video.soundOff)}</span></button></div>
      <div>
        <h3>${esc(M.title)}</h3>
        <p class="meta">${esc(M.meta)}</p>
        <p class="sum">${esc(M.text)}</p>
        <div class="actions">
          <a class="btn prominent small" href="${esc(M.read.href)}">${esc(M.read.label)}</a>
          <a class="btn bordered small" href="${esc(M.open.href)}" target="_blank" rel="noopener">${esc(M.open.label)}</a>
        </div>
      </div>
    </div>
  </section>`;

  const main = `  <section class="hero" data-guide-id="hero" aria-labelledby="hero-title">
    <div>
      <h1 class="large" id="hero-title">${esc(p.statement.before)} ${esc(p.statement.accent)}</h1>
      <p class="lead">${esc(p.lead)}</p>
      <p class="credit"><a href="${esc(B.credit.href)}">${esc(B.credit.label)}</a></p>
      <div class="actions">
        <a class="btn prominent" href="${esc(c.ctas.primary.href)}">${esc(c.ctas.primary.label)}</a>
        <a class="btn bordered" href="${esc(c.ctas.resume.href)}">${esc(c.ctas.resume.label)}</a>
      </div>
      <p class="byline">${esc(p.eyebrow)}</p>
    </div>
  </section>

  <section id="work" data-guide-id="work" aria-labelledby="work-h">
    <h2 class="title2" id="work-h">${esc(c.selectedWork.heading)}</h2>
    <div class="works">${work}
    </div>
  </section>

  ${book}

  ${system}

  <section class="group note" data-guide-id="nda" aria-labelledby="nda-h">
    <h2 id="nda-h">${esc(c.nda.label)}</h2>
    <p>${esc(c.nda.text)}</p>
    <a href="${esc(c.nda.link.href)}">${esc(c.nda.link.label)}</a>
  </section>

  ${liveSection}`;

  return shell({ ...args, title: `${p.name}, Senior Product Designer & Design Engineer`, current: '/', main, pageScript: filmJS, guideOpening: c.guide.sections.hero });
}
