/**
 * ERA · 2002 — home. Intro, Selected work panel, yellow info box, Designed & live panel;
 * sidebar: the portrait in a glossy frame with a reflection, then the contact widget (layout.mjs).
 * Portrait: the real photo as it is, in the glossy frame, with a gloss sweep on hover (portrait.mjs).
 * Easter egg: BUBBLE POP (game.mjs) between the page and the footer bar.
 * Flavour ("New!", the » chevrons, the gel app icons) is aria-hidden ornament only.
 */
import { shell, esc } from './layout.mjs';
import { portraitMarkup, portraitScript } from './portrait.mjs';
import { gameMarkup, gameScript } from './game.mjs';
import { gameJS, filmJS } from '../_shared/client.mjs';
export const meta = { id: '2002', title: '2002 — Glossy' };

export default function render(args) {
  const { content: c, icons, assetBase = '', portrait } = args;
  const ic = n => `<span class="ic" aria-hidden="true">${icons.line[n]}</span>`;
  const p = c.person;

  const work = c.selectedWork.items.map((w, i) => `
        <article class="item">
          <div class="thumb"><img src="${assetBase}${esc(w.image)}" alt="" loading="lazy">${i === 0 ? '<span class="starburst" aria-hidden="true">New!</span>' : ''}</div>
          <div>
            <span class="domain">${esc(w.domain)}</span>
            <p class="meta">${esc(w.status)}</p>
            <h3><a href="${esc(w.href)}">${esc(w.title)}</a></h3>
            <p class="meta">${esc(w.meta)}</p>
            <p class="summary">${esc(w.summary)}</p>
            <a class="more" href="${esc(w.href)}">${esc(c.ui.readCaseStudy)}</a>
          </div>
        </article>`).join('');

  const live = c.live.items.map(l => {
    return `
        <article class="item app">
          <div>
            <span class="domain">${esc(l.tag)}</span>
            <div class="status"><i class="orb" aria-hidden="true"></i>${esc(l.status)}</div>
            <h3>${esc(l.title)}</h3>
            <p class="meta">${esc(l.meta)}</p>
            <p class="summary">${esc(l.summary)}</p>
            <div class="links">
              ${l.caseStudy ? `<a class="more" href="${esc(l.caseStudy)}">${esc(c.ui.caseStudy)}</a>` : ''}
              ${l.launch ? `<a class="more" href="${esc(l.launch)}" target="_blank" rel="noopener">${esc(l.launchLabel || c.ui.launchApp)}</a>` : ''}
            </div>
          </div>
        </article>`; }).join('');
  const liveSection = c.live.items.length ? `<section class="panel b-live reveal" data-guide-id="live" aria-labelledby="l-h">
        <h2 class="panel-head" id="l-h">${esc(c.live.heading)}</h2>
        ${live}
      </section>` : '';

  const B = c.playbook;
  const W = c.writing;
  const book = `<section class="panel b-book reveal" id="playbook" aria-labelledby="b-h">
        <h2 class="panel-head" id="b-h">${esc(B.label)}</h2>
        <article class="item">
          <div class="cover"><img src="${assetBase}${esc(B.cover)}" alt="${esc(B.coverAlt)}" loading="lazy"></div>
          <div>
            <h3><a href="${esc(B.read.href)}">${esc(B.title)}</a></h3>
            <p class="meta">${esc(B.meta)}</p>
            <p class="summary">${esc(B.text)}</p>
            <div class="row">
              <a class="gel gel-blue" href="${esc(B.read.href)}">${esc(B.read.label)}</a>
              <a class="gel gel-silver" href="${esc(B.download.href)}" download>${esc(B.download.label)} ${ic('download')}</a>
            </div>
            <p class="meta also"><a href="${esc(W.href)}">${esc(W.label)}</a></p>
          </div>
        </article>
      </section>`;

  const M = c.system;
  const system = `<section class="panel b-book b-sys reveal" id="mizan" aria-labelledby="m-h">
        <h2 class="panel-head" id="m-h">${esc(M.label)}</h2>
        <article class="item">
          <div class="cover film" data-film><video muted loop playsinline preload="none" width="1920" height="1080" poster="${assetBase}${esc(M.image)}" aria-label="${esc(M.video.label)}"><source data-src="${assetBase}${esc(M.video.webm)}" type="video/webm"><source data-src="${assetBase}${esc(M.video.mp4)}" type="video/mp4"></video><button type="button" class="gel gel-blue film-play" data-play hidden>${ic('play')} ${esc(M.video.play)}</button><button type="button" class="gel gel-silver film-sound" data-sound hidden><span data-sound-on>${esc(M.video.soundOn)}</span><span data-sound-off hidden>${esc(M.video.soundOff)}</span></button></div>
          <div>
            <h3><a href="${esc(M.read.href)}">${esc(M.title)}</a></h3>
            <p class="meta">${esc(M.meta)}</p>
            <p class="summary">${esc(M.text)}</p>
            <div class="row">
              <a class="gel gel-blue" href="${esc(M.read.href)}">${esc(M.read.label)}</a>
              <a class="gel gel-silver" href="${esc(M.open.href)}" target="_blank" rel="noopener">${esc(M.open.label)} ${ic('external')}</a>
            </div>
          </div>
        </article>
      </section>`;

  const main = `    <main class="main" id="main">
      <section class="b-intro" data-guide-id="hero" aria-labelledby="hero-title">
        <h1 id="hero-title">${esc(p.statement.before)} ${esc(p.statement.accent)}</h1>
        <p class="lead">${esc(p.lead)}</p>
        <p class="credit"><a class="more" href="${esc(B.credit.href)}">${esc(B.credit.label)}</a></p>
        <div class="row">
          <a class="gel gel-blue" href="${esc(c.ctas.primary.href)}">${esc(c.ctas.primary.label)} ${ic('arrowD')}</a>
          <a class="gel gel-silver" href="${esc(c.ctas.resume.href)}">${esc(c.ctas.resume.label)} ${ic('download')}</a>
        </div>
        <p class="byline">${esc(p.eyebrow)}</p>
      </section>

      <section class="panel b-work reveal" id="work" data-guide-id="work" aria-labelledby="w-h">
        <h2 class="panel-head" id="w-h">${esc(c.selectedWork.heading)}</h2>
        ${work}
      </section>

      ${book}

      ${system}

      <div class="note b-nda reveal" data-guide-id="nda">
        <span class="note-i" aria-hidden="true">i</span>
        <p><strong>${esc(c.nda.label)}.</strong> ${esc(c.nda.text)}</p>
        <a class="more" href="${esc(c.nda.link.href)}">${esc(c.nda.link.label)}</a>
      </div>

      ${liveSection}
    </main>`;

  const side = `
      <div class="b-about">
        ${portraitMarkup(portrait)}
      </div>`;

  const pageScript = `
  ${portraitScript}
  ${gameJS}
  ${gameScript}
  ${filmJS}
`;
  return shell({ ...args, title: `${p.name}, Senior Product Designer & Design Engineer`, current: '/', main, side, beforeFooter: gameMarkup(c), pageScript, guideOpening: c.guide.sections.hero });
}
