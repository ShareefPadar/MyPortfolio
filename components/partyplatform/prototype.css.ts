export const prototypeCss = `
.pp, .pp * { box-sizing: border-box; }
.pp {
  /* Layout follows the prototype's own width, not the screen's: embedded in a case study it is ~650px
     wide on a 1440px screen, and screen-width breakpoints gave it the desktop header and grid. */
  container: pp / inline-size;
  --ink: #15161a;
  --muted: #4e5058;
  --faint: #8b8c96;
  --line: #e2e2ea;
  --mist: #ececf2;
  --bg: #f7f7f9;
  --violet: #7c5cff;
  --tint: #ede8ff;
  --coral: #ff5a5f;
  --teal: #2dd4bf;
  --card: #fff;
  --shell: 1120px;
  color: var(--ink);
  background:
    radial-gradient(880px 360px at 6% -80px, rgba(124, 92, 255, .18), transparent 62%),
    radial-gradient(640px 300px at 100% -60px, rgba(255, 90, 95, .12), transparent 58%),
    var(--bg);
  font-family: var(--font-pp-sans), Inter, "Segoe UI", sans-serif;
  font-size: 15px;
  line-height: 1.45;
  min-height: 100dvh;
  color-scheme: light;
}
:where(.pp) button, :where(.pp) input, :where(.pp) select, :where(.pp) textarea { font: inherit; color: inherit; }
.pp button { cursor: pointer; }
.pp button:disabled { cursor: not-allowed; }
.pp h1, .pp h2, .pp h3, .pp p { margin: 0; }
.pp h1, .pp h2, .pp-word, .pp-price, .pp-side-price {
  font-family: var(--font-pp-display), Montserrat, "Segoe UI", sans-serif;
}
.pp :focus-visible { outline: 2px solid var(--violet); outline-offset: 2px; }
.pp-sr {
  position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px;
  overflow: hidden; clip: rect(0,0,0,0); white-space: nowrap; border: 0;
}

.pp-top { position: sticky; top: 0; z-index: 40; background: #fff; }
.pp-disclaimer {
  margin: 0; padding: 5px 16px; text-align: center;
  background: #fafafa; color: #6b7280; font-size: 12px; line-height: 1.35;
  border-bottom: 1px solid var(--line);
}
.pp-header { background: #fff; border-bottom: 1px solid var(--line); }
.pp-header-inner {
  width: min(1180px, 100%); margin: 0 auto; padding: 0 20px; min-height: 68px;
  display: flex; align-items: center; gap: 18px;
}
.pp-brand {
  display: inline-flex; align-items: center; gap: 8px;
  border: 0; background: none; padding: 0; min-height: 44px;
}
.pp-word { font-weight: 800; font-size: 18px; letter-spacing: -0.04em; color: var(--ink); }
.pp-nav { display: flex; align-items: center; gap: 4px; }
.pp-nav > button, .pp-text-btn {
  border: 0; background: none; min-height: 44px; padding: 0 10px;
  font-size: 14.5px; font-weight: 500; color: var(--ink);
}
.pp-nav > button.on { color: var(--violet); box-shadow: inset 0 -2px 0 var(--violet); font-weight: 650; }
.pp-header-end { display: flex; align-items: center; gap: 10px; }
.pp-role { margin-left: auto; }
.pp-seg {
  display: inline-flex; border: 1px solid var(--line); border-radius: 999px; overflow: hidden; background: #fff;
}
.pp-seg button {
  border: 0; background: #fff; min-height: 36px; padding: 0 12px; font-size: 13px; font-weight: 650; color: #444;
}
.pp-seg button[aria-pressed="true"] { background: var(--tint); color: var(--violet); }
.pp-icon {
  width: 40px; height: 40px; border-radius: 999px; border: 1px solid var(--line);
  background: #fff; display: inline-grid; place-items: center; position: relative; color: var(--ink);
}
.pp-icon .pp-badge {
  position: absolute; top: -2px; right: -2px; min-width: 16px; height: 16px; padding: 0 4px;
  border-radius: 99px; background: var(--coral); color: #fff; font-size: 10px; font-weight: 700;
  display: grid; place-items: center;
}
.pp-create {
  height: 40px; padding: 0 16px; border: 0; border-radius: 999px;
  background: var(--violet); color: #fff; font-weight: 650; font-size: 14px;
}
.pp-create:hover { background: #6b4cf0; }
.pp-burger { display: none; }
.pp-mobile-panel {
  display: none; border-top: 1px solid var(--line); background: #fff; padding: 8px 16px 14px;
}
.pp-mobile-panel button {
  display: block; width: 100%; text-align: left; border: 0; background: none;
  min-height: 44px; font-size: 15px; font-weight: 600;
}
.pp-pop {
  position: absolute; top: calc(100% + 6px); left: 0; z-index: 20;
  background: #fff; border: 1px solid var(--line); border-radius: 14px;
  box-shadow: 0 12px 32px rgba(21, 22, 26, .12); padding: 6px; min-width: 180px;
}
.pp-pop button {
  display: block; width: 100%; text-align: left; border: 0; background: none;
  min-height: 40px; padding: 0 12px; border-radius: 8px; font-weight: 600;
}
.pp-pop button:hover, .pp-pop button[aria-pressed="true"] { background: var(--tint); }
.pp-nav-item { position: relative; }

.pp-wrap { width: min(var(--shell), calc(100% - 40px)); margin: 0 auto; padding: 28px 0 64px; }
.pp-hero { display: grid; grid-template-columns: minmax(0, 1fr) 320px; gap: 28px; align-items: start; }
.pp-kicker { font-size: 13px; color: var(--muted); margin-bottom: 8px; }
.pp-h1 { font-size: 44px; line-height: 1.05; font-weight: 800; letter-spacing: -0.035em; }
.pp-lede { margin-top: 12px; color: var(--muted); max-width: 46ch; font-size: 16px; }
.pp-count { margin-top: 16px; font-size: 20px; font-weight: 750; letter-spacing: -0.02em; }
.pp-concierge {
  background: #fff; border: 1px solid #eee; border-radius: 20px;
  box-shadow: 0 10px 30px rgba(21, 22, 26, .06); padding: 20px;
}
.pp-concierge h2 { font-size: 20px; font-weight: 800; letter-spacing: -0.02em; display: flex; gap: 8px; align-items: center; }
.pp-concierge p { margin-top: 8px; color: var(--muted); font-size: 14.5px; }
.pp-gradient {
  margin-top: 14px; width: 100%; min-height: 48px; border: 0; border-radius: 999px; color: #fff; font-weight: 700;
  background: linear-gradient(90deg, #ff5a5f, #7c5cff);
  display: inline-flex; align-items: center; justify-content: center; gap: 8px;
}
.pp-gradient:hover { filter: brightness(1.05); }
.pp-fine { margin-top: 8px; color: var(--faint); font-size: 12.5px; }

.pp-search {
  margin-top: 22px; display: flex; align-items: center; gap: 8px;
  background: #fff; border: 1px solid var(--line); border-radius: 999px; min-height: 52px; padding: 4px 4px 4px 16px;
  box-shadow: 0 1px 2px rgba(21,22,26,.04);
}
.pp-search input { flex: 1; border: 0; min-width: 0; height: 42px; background: transparent; }
.pp-search input:focus { outline: none; }
.pp-search:focus-within { border-color: var(--violet); box-shadow: 0 0 0 2px var(--violet); }
.pp-search button {
  height: 42px; padding: 0 18px; border: 0; border-radius: 999px; background: var(--violet); color: #fff; font-weight: 700;
}
.pp-tabs { display: flex; gap: 8px; margin-top: 18px; }
.pp-tabs button {
  min-height: 40px; padding: 0 4px; margin-right: 14px; border: 0; background: none;
  font-size: 16px; font-weight: 650; color: var(--muted);
}
.pp-tabs button[aria-pressed="true"] { color: var(--ink); box-shadow: inset 0 -2px 0 var(--violet); }

.pp-filters { display: flex; flex-wrap: wrap; gap: 10px 16px; align-items: end; margin-top: 16px; }
.pp-field { display: flex; flex-direction: column; gap: 6px; min-width: 0; }
.pp-field span, .pp-label {
  font-size: 11px; font-weight: 700; letter-spacing: .06em; text-transform: uppercase; color: var(--muted);
}
.pp-field input, .pp-field select, .pp-input, .pp-select {
  height: 44px; border-radius: 12px; border: 1px solid var(--line); background: #fff; padding: 0 12px; min-width: 0;
}
.pp-pills { display: flex; flex-wrap: wrap; gap: 8px; }
.pp-pill, .pp-chip {
  min-height: 40px; padding: 0 12px; border-radius: 999px; border: 1px solid var(--line);
  background: #fff; font-size: 13.5px; font-weight: 600; color: var(--ink);
}
.pp-pill[aria-pressed="true"] { border-color: var(--violet); background: var(--tint); color: var(--violet); }
.pp-tools { margin-left: auto; display: flex; align-items: end; gap: 8px; }
.pp-note { margin-top: 12px; color: var(--muted); font-size: 14px; }
.pp-note strong { color: var(--ink); font-weight: 700; }
.pp-chips { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 12px; }
.pp-chip { display: inline-flex; align-items: center; gap: 6px; background: var(--tint); border-color: transparent; color: var(--violet); }
.pp-chip button { border: 0; background: none; color: inherit; font-weight: 800; min-width: 24px; min-height: 24px; }

.pp-slot { margin-top: 26px; }
.pp-slot h2 { font-size: 13px; font-weight: 800; letter-spacing: .08em; text-transform: uppercase; }
.pp-help { color: var(--muted); font-size: 13.5px; margin: 4px 0 12px; }
/* auto-fill, not a fixed 3: embedded in a case study the prototype is ~650px wide while the viewport is not, and 3 columns squeezed the package names to 13px */
.pp-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); gap: 16px; margin-top: 18px; align-items: start; }
.pp-card {
  background: #fff; border: 1px solid var(--line); border-radius: 16px; overflow: hidden;
  box-shadow: 0 8px 24px rgba(21, 22, 26, .04);
}
.pp-card-wide { display: grid; grid-template-columns: 300px minmax(0, 1fr); }
.pp-media { position: relative; height: 200px; background: var(--mist); }
.pp-card-wide .pp-media { height: auto; min-height: 240px; align-self: stretch; }
.pp-shot { position: absolute; inset: 0; border: 0; padding: 0; background: none; display: block; }
.pp-media img, .pp-gallery img, .pp-shot img { width: 100%; height: 100%; object-fit: cover; display: block; }
.pp-flag {
  position: absolute; top: 12px; left: 12px; height: 26px; padding: 0 10px; border-radius: 999px;
  background: #15161a; color: #fff; font-size: 12px; font-weight: 700; display: inline-flex; align-items: center;
}
.pp-heart {
  position: absolute; top: 10px; right: 10px; width: 44px; height: 44px; border-radius: 999px;
  border: 0; background: #fff; color: #333; box-shadow: 0 2px 8px rgba(0,0,0,.12);
  display: grid; place-items: center;
}
.pp-heart[aria-pressed="true"] { color: var(--coral); }
.pp-body { padding: 14px 14px 12px; display: flex; flex-direction: column; gap: 6px; }
.pp-biz {
  border: 0; background: none; padding: 0; text-align: left; font-weight: 800; font-size: 18px;
  letter-spacing: -0.02em; min-height: 32px;
}
.pp-meta { color: var(--muted); font-size: 13.5px; }
.pp-reply { color: var(--teal-ink, #0e7568); font-size: 13px; font-weight: 650; }
.pp-pkg {
  display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 2px 12px;
  padding: 10px 0; border-top: 1px solid var(--mist); align-items: center;
}
.pp-pkg-name { font-weight: 650; font-size: 14px; }
.pp-pkg-cap { color: var(--muted); font-size: 12.5px; }
.pp-pkg-price { font-weight: 800; font-size: 14px; text-align: right; }
.pp-pkg-end { display: flex; flex-direction: column; align-items: flex-end; }
.pp-link {
  justify-self: end; border: 0; background: none; color: var(--violet); font-weight: 700;
  min-height: 44px; padding: 0 2px;
}
.pp-empty {
  margin-top: 22px; background: #fff; border: 1px solid var(--line); border-radius: 16px; padding: 28px;
}
.pp-empty h2 { font-size: 24px; font-weight: 800; letter-spacing: -0.02em; }
.pp-empty p { margin-top: 8px; color: var(--muted); max-width: 48ch; }
.pp-empty-actions { display: flex; flex-wrap: wrap; gap: 10px; margin-top: 16px; }

.pp-btn, .pp-btn-line {
  min-height: 44px; padding: 0 16px; border-radius: 999px; font-weight: 700; font-size: 14.5px;
}
.pp-btn { border: 0; background: var(--violet); color: #fff; }
.pp-btn:hover { background: #6b4cf0; }
.pp-btn:disabled { background: #ddd8f5; color: #fff; }
.pp-btn-line { border: 1.5px solid #d6cffb; color: #4c3cc4; background: #fff; }
.pp-btn-line:hover { border-color: var(--violet); }
.pp-concierge .pp-btn-line { margin-top: 14px; width: 100%; display: inline-flex; align-items: center; justify-content: center; gap: 8px; }
.pp-btn-ghost { border: 0; background: none; color: var(--violet); font-weight: 700; min-height: 44px; padding: 0; }

.pp-crumbs { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; color: var(--muted); font-size: 13.5px; margin-bottom: 10px; }
.pp-crumbs button { border: 0; background: none; color: var(--muted); padding: 0; min-height: 32px; }
.pp-crumbs button:hover { color: var(--violet); }
.pp-by { margin-top: 6px; color: var(--muted); }
.pp-by button { border: 0; background: none; padding: 0; font-weight: 700; color: var(--ink); }
.pp-google { margin-top: 8px; font-size: 14px; }
.pp-stars { color: #e0a106; letter-spacing: 1px; }
.pp-fresh { margin-top: 10px; font-size: 14px; }
.pp-offer {
  display: inline-block; margin-top: 8px; background: var(--tint); color: #3d2e99;
  border-radius: 999px; padding: 4px 10px; font-weight: 700; font-size: 13px;
}
.pp-strip { display: flex; flex-wrap: wrap; gap: 8px; margin: 16px 0; padding: 0; list-style: none; }
.pp-strip li {
  background: #fff; border: 1px solid var(--line); border-radius: 12px; padding: 8px 12px;
  font-weight: 700; font-size: 14px;
}
.pp-layout { display: grid; grid-template-columns: minmax(0, 1.4fr) minmax(280px, .8fr); gap: 20px; align-items: start; }
.pp-gallery { background: #111; border-radius: 16px; overflow: hidden; height: 320px; }
.pp-thumbs { display: flex; gap: 8px; margin-top: 8px; }
.pp-thumbs button { width: 72px; height: 56px; padding: 0; border-radius: 8px; border: 2px solid transparent; overflow: hidden; background: none; }
.pp-thumbs button[aria-pressed="true"] { border-color: var(--violet); }
.pp-thumbs img { width: 100%; height: 100%; object-fit: cover; display: block; }
.pp-sheet, .pp-side, .pp-panel {
  background: #fff; border: 1px solid var(--line); border-radius: 16px; padding: 16px;
}
.pp-sheet { margin-top: 16px; }
.pp-sheet h2, .pp-side h2 { font-size: 16px; font-weight: 800; }
.pp-dl { margin: 12px 0 0; }
.pp-dl div { display: grid; grid-template-columns: 140px minmax(0, 1fr); gap: 8px; padding: 10px 0; border-top: 1px solid var(--mist); }
.pp-dl dt { color: var(--muted); font-size: 13.5px; }
.pp-dl dd { margin: 0; }
.pp-list { margin: 8px 0 0; padding-left: 18px; }
.pp-list li { margin: 4px 0; }
.pp-side { position: sticky; top: 92px; display: flex; flex-direction: column; gap: 10px; }
.pp-side-price { font-size: 28px; font-weight: 800; letter-spacing: -0.03em; line-height: 1.1; }
.pp-check { display: flex; gap: 8px; }
.pp-check .pp-date { flex: 1; min-width: 0; }
.pp-date { position: relative; width: 100%; }
.pp-date input { width: 100%; padding-right: 40px; }
.pp-date-btn {
  position: absolute; right: 6px; top: 50%; transform: translateY(-50%);
  width: 32px; height: 32px; border: 0; background: none; color: var(--muted);
  display: grid; place-items: center;
}
.pp-cal {
  position: absolute; top: calc(100% + 6px); left: 0; z-index: 30; width: 268px;
  background: #fff; border: 1px solid var(--line); border-radius: 14px;
  box-shadow: 0 12px 32px rgba(21, 22, 26, .12); padding: 10px;
}
.pp-cal-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
.pp-cal-head button { width: 32px; height: 32px; border: 0; background: var(--mist); border-radius: 8px; font-size: 18px; }
.pp-cal-grid { display: grid; grid-template-columns: repeat(7, 1fr); gap: 2px; margin-top: 8px; }
.pp-cal-dow { text-align: center; font-size: 11px; color: var(--faint); padding: 4px 0; }
.pp-cal-grid button {
  height: 32px; border: 0; background: none; border-radius: 8px; font-size: 13px;
}
.pp-cal-grid button[aria-pressed="true"] { background: var(--violet); color: #fff; }
.pp-cal-grid button:disabled { color: var(--faint); }
.pp-check .pp-date input { height: 44px; border-radius: 12px; border: 1px solid var(--line); padding: 0 40px 0 12px; }
.pp-ok { background: #e7f8f4; color: #0e7568; border-radius: 10px; padding: 8px 10px; font-weight: 650; font-size: 14px; }
.pp-warn { background: #fff1f1; color: #9f1239; border-radius: 10px; padding: 8px 10px; font-weight: 650; font-size: 14px; }
.pp-map { margin-top: 12px; border-radius: 12px; overflow: hidden; border: 1px solid var(--line); }
.pp-map svg { display: block; width: 100%; height: 180px; }
.pp-map figcaption { padding: 8px 10px; font-size: 13.5px; color: var(--muted); }
.pp-review { padding: 12px 0; border-top: 1px solid var(--mist); }
.pp-review header { display: flex; justify-content: space-between; gap: 8px; font-size: 13.5px; }
.pp-review p { margin-top: 4px; }
.pp-sticky { display: none; }

.pp-quote { width: min(760px, 100%); margin: 0 auto; }
.pp-steps { display: flex; gap: 0; list-style: none; padding: 0; margin: 8px 0 18px; }
.pp-steps li { flex: 1; display: flex; align-items: center; gap: 8px; color: var(--faint); font-size: 13.5px; font-weight: 650; min-width: 0; }
.pp-steps li span {
  width: 28px; height: 28px; border-radius: 99px; display: grid; place-items: center; flex: none;
  border: 1px solid var(--line); background: #fff; font-size: 13px;
}
.pp-steps li.on { color: var(--ink); }
.pp-steps li.on span, .pp-steps li.done span { background: var(--violet); color: #fff; border-color: var(--violet); }
.pp-steps li::after { content: ""; height: 1px; background: var(--line); flex: 1; margin-right: 8px; }
.pp-steps li:last-child::after { display: none; }
.pp-eyebrow { color: var(--violet); font-size: 12px; font-weight: 800; letter-spacing: .08em; text-transform: uppercase; }
.pp-quote h1 { font-size: 36px; font-weight: 800; letter-spacing: -0.03em; margin: 6px 0; }
.pp-going {
  display: flex; gap: 12px; align-items: center; background: #fff; border: 1px solid var(--line);
  border-radius: 16px; padding: 10px; margin: 16px 0;
}
.pp-going img { width: 72px; height: 72px; object-fit: cover; border-radius: 10px; }
.pp-going p { color: var(--muted); font-size: 13px; }
.pp-form-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; margin-top: 16px; }
.pp-lock, .pp-soft {
  margin-top: 14px; background: var(--tint); border-radius: 12px; padding: 12px 14px; font-size: 14.5px;
}
.pp-actions { display: flex; flex-wrap: wrap; gap: 10px; align-items: center; margin-top: 18px; }
.pp-actions .pp-btn, .pp-actions .pp-gradient { min-width: 180px; }
.pp-vendor-row {
  display: grid; grid-template-columns: 64px minmax(0, 1fr) auto; gap: 12px; align-items: center;
  background: #fff; border: 1px solid var(--line); border-radius: 14px; padding: 10px; margin-top: 10px;
}
.pp-vendor-row img { width: 64px; height: 64px; object-fit: cover; border-radius: 8px; }
.pp-split { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-top: 16px; }
.pp-checkline { display: flex; gap: 10px; align-items: flex-start; margin-top: 12px; font-size: 14.5px; }
.pp-checkline input { width: 18px; height: 18px; margin-top: 2px; flex: none; }

.pp-request {
  display: flex; justify-content: space-between; gap: 12px; align-items: center;
  width: 100%; text-align: left; background: #fff; border: 1px solid var(--line); border-radius: 14px;
  padding: 14px 16px; margin-top: 10px; min-height: 64px;
}
.pp-request strong { display: block; font-size: 16px; }
.pp-tag {
  display: inline-block; margin-left: 8px; background: var(--mist); border-radius: 999px;
  padding: 1px 8px; font-size: 12px; font-weight: 700; color: var(--muted);
}
.pp-track { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 8px; margin-top: 8px; }
.pp-tstep { font-size: 12.5px; color: var(--faint); }
.pp-tstep b { display: block; font-weight: 750; color: var(--muted); }
.pp-tstep i {
  display: block; width: 100%; height: 4px; border-radius: 99px; background: var(--mist); margin-bottom: 6px; font-style: normal;
}
.pp-tstep.done i, .pp-tstep.now i { background: var(--violet); }
.pp-tstep.now b { color: var(--ink); }
.pp-tstep.bad i { background: var(--coral); }
.pp-tstep.bad b { color: #9f1239; }
.pp-compare { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-top: 12px; }
.pp-qcard h3 { font-size: 18px; font-weight: 800; }
.pp-nudge {
  margin: 16px 0; background: #fff6f6; border: 1px solid #ffd5d6; border-radius: 14px; padding: 14px;
}
.pp-rows { margin-top: 8px; }
.pp-rows div { display: grid; grid-template-columns: 120px minmax(0, 1fr); gap: 8px; padding: 7px 0; border-top: 1px solid var(--mist); font-size: 14px; }
.pp-rows dt { color: var(--muted); }
.pp-rows dd { margin: 0; }

.pp-vendor { display: grid; grid-template-columns: 300px minmax(0, 1fr); gap: 18px; align-items: start; }
.pp-vlist button.pp-request { margin-top: 8px; }
.pp-template { margin-top: 12px; }
.pp-vendor-bar { display: flex; flex-wrap: wrap; align-items: flex-end; gap: 12px 18px; margin: 12px 0 6px; }
.pp-own { display: grid; gap: 18px; margin-top: 12px; }
.pp-own .pp-card { margin: 0; }
.pp-plans { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-top: 8px; }
.pp-plan h3 { font-size: 18px; font-weight: 800; }
.pp-plan[data-current] { border-color: var(--violet); box-shadow: 0 0 0 1px var(--violet) inset; }
.pp-price-edit { display: flex; align-items: center; gap: 8px; }
.pp-price-edit input { width: 140px; height: 48px; border-radius: 12px; border: 1px solid var(--line); padding: 0 12px; font-size: 20px; font-weight: 800; }

.pp-footer { background: #121318; color: #d5d5dc; padding: 36px 0 20px; margin-top: 20px; }
.pp-footer-inner { width: min(var(--shell), calc(100% - 40px)); margin: 0 auto; display: grid; grid-template-columns: 1.4fr 1fr 1fr; gap: 24px; }
.pp-footer h2 { color: var(--teal); font-size: 12px; letter-spacing: .08em; text-transform: uppercase; font-family: var(--font-pp-sans), Inter, sans-serif; font-weight: 750; }
.pp-footer button { display: block; border: 0; background: none; color: #d5d5dc; padding: 6px 0; min-height: 32px; text-align: left; }
.pp-footer .pp-word { color: #fff; }
.pp-footer p { color: #a9a9b2; font-size: 14px; margin-top: 8px; max-width: 36ch; }
.pp-footer .pp-legal { width: min(var(--shell), calc(100% - 40px)); max-width: none; margin: 18px auto 0; padding-top: 12px; border-top: 1px solid #2a2a30; color: #8d8d96; font-size: 12.5px; }

.pp-dialog-back {
  position: fixed; inset: 0; background: rgba(17, 17, 20, .46); z-index: 60;
  display: grid; place-items: center; padding: 20px;
}
.pp-dialog {
  width: min(440px, 100%); background: #fff; border-radius: 18px; padding: 20px;
  box-shadow: 0 20px 50px rgba(0,0,0,.2);
}
.pp-dialog h2 { font-size: 20px; font-weight: 800; }
.pp-dialog p { margin-top: 8px; color: var(--muted); }
.pp-toast {
  position: fixed; bottom: 16px; left: 50%; transform: translateX(-50%); z-index: 70;
  background: #15161a; color: #fff; border-radius: 999px; padding: 10px 16px; font-size: 14px;
  max-width: min(520px, calc(100% - 24px));
}

@container pp (max-width: 980px) {
  .pp-grid { grid-template-columns: 1fr 1fr; }
  .pp-hero { grid-template-columns: 1fr; }
  .pp-layout, .pp-vendor, .pp-plans, .pp-split, .pp-compare, .pp-footer-inner { grid-template-columns: 1fr; }
  .pp-side { position: static; }
  .pp-card-wide { grid-template-columns: 1fr; }
  .pp-card-wide .pp-media { height: 200px; min-height: 0; }
}
@container pp (max-width: 860px) {
  .pp-nav, .pp-create { display: none; }
  .pp-burger { display: inline-grid; }
  .pp-header-inner { flex-wrap: wrap; padding: 8px 12px 10px; gap: 8px; }
  .pp-header-end { margin-left: auto; }
  .pp-role { order: 5; flex: 1 0 100%; margin-left: 0; display: flex; }
  .pp-role button { flex: 1; }
  .pp-mobile-panel.open { display: block; }
  .pp-h1 { font-size: 32px; }
  .pp-quote h1 { font-size: 28px; }
  .pp-wrap { width: min(100% - 28px, var(--shell)); }
  .pp-form-grid { grid-template-columns: 1fr; }
  .pp-tools { margin-left: 0; width: 100%; }
  .pp-dl div, .pp-rows div { grid-template-columns: 1fr; gap: 2px; }
  .pp-track { grid-template-columns: 1fr 1fr; }
  .pp-steps { gap: 4px; }
  .pp-steps li { font-size: 12px; }
  .pp-sticky {
    display: flex; position: sticky; bottom: 0; z-index: 25; gap: 8px;
    background: #fff; border-top: 1px solid var(--line); padding: 10px 14px;
    margin: 16px -14px -64px;
  }
  .pp-sticky .pp-btn, .pp-sticky .pp-btn-line { flex: 1; }
}
.pp-filter-toggle { display: none; }
@container pp (max-width: 640px) {
  .pp-grid { grid-template-columns: 1fr; }
  .pp-filter-toggle {
    display: inline-flex; align-items: center; gap: 8px; margin-top: 14px; min-height: 44px; padding: 0 16px;
    border: 1px solid var(--line); border-radius: 999px; background: #fff; font-weight: 700; font-size: 14px;
  }
  .pp-filter-toggle .pp-filter-n { background: var(--violet); color: #fff; border-radius: 99px; font-size: 12px; min-width: 20px; height: 20px; display: inline-grid; place-items: center; padding: 0 6px; }
  .pp-filters:not(.open) { display: none; }
  .pp-vendor-row { grid-template-columns: 56px minmax(0, 1fr); }
  .pp-vendor-row .pp-btn-ghost { grid-column: 2; justify-self: start; }
}
`;
