export const prototypeCss = `
.pf, .pf * { box-sizing: border-box; }
.pf {
  /* Layout follows the prototype's own width, not the screen's: embedded in a case study it is ~650px
     wide on a 1440px screen, and screen-width breakpoints gave it the desktop header and grid. */
  container: pf / inline-size;
  --ink: #111827;
  --muted: #6b7280;
  --line: #e5e7eb;
  --bg: #f8f9fa;
  --accent: #2b5c8a;
  --accent-soft: #eef4fa;
  --navy: #1f2937;
  --indigo: #4f46c5;
  --super: #5b4ae6;
  --card: #ffffff;
  --shell: 1120px;
  font-family: var(--font-pf-latin), var(--font-pf-arabic), "Segoe UI", Tahoma, sans-serif;
  font-size: 14px;
  line-height: 1.4;
  color: var(--ink);
  background: var(--bg);
  min-height: 100dvh;
  color-scheme: light;
}
.pf[dir="rtl"] { font-family: var(--font-pf-arabic), var(--font-pf-latin), "Segoe UI", Tahoma, sans-serif; }
.pf button, .pf input, .pf textarea { font: inherit; color: inherit; }
.pf button { cursor: pointer; }
.pf button:disabled { opacity: .45; cursor: not-allowed; }
.pf button.pf-btn-primary, .pf button.pf-btn-wa, .pf button.pf-map, .pf button.pf-photo-pill, .pf button.pf-floor-tag { color: #fff; }
.pf :focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }
.pf h1, .pf h2, .pf h3, .pf p { margin: 0; }
.pf-sr { position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0,0,0,0); white-space: nowrap; border: 0; }
.pf-dir { display: inline-block; }
.pf[dir="rtl"] .pf-dir { transform: scaleX(-1); }

.pf-top { position: sticky; top: 0; z-index: 40; background: #fff; }
.pf-disclaimer {
  margin: 0; padding: 4px 16px; text-align: center;
  background: #fafafa; color: #6b7280; font-size: 12px; line-height: 1.3;
  border-bottom: 1px solid var(--line);
}
.pf-header { background: #fff; border-bottom: 1px solid var(--line); }
.pf-header-inner {
  width: min(var(--shell), 100%); margin: 0 auto; padding: 0 16px; height: 60px;
  display: flex; align-items: center; justify-content: space-between; gap: 12px;
}
.pf-header-start, .pf-header-end { display: flex; align-items: center; gap: 16px; min-width: 0; }
.pf-wordmark {
  border: 0; background: none; padding: 0; color: var(--ink);
  font-size: 16px; font-weight: 700; letter-spacing: -0.01em; white-space: nowrap;
  display: inline-flex; align-items: center; gap: 6px;
}
.pf-wordmark::before { content: ""; width: 10px; height: 10px; border-radius: 3px; background: var(--accent); }
.pf-nav { display: flex; align-items: center; gap: 14px; }
.pf-nav button { border: 0; background: none; padding: 8px 0; font-size: 14px; color: #222; }
.pf-nav button.on { color: var(--accent); box-shadow: inset 0 -2px 0 var(--accent); font-weight: 600; }
.pf-nav-quiet button { color: #444; font-size: 13.5px; }
.pf .pf-nav button:disabled { color: #9ca3af; opacity: 1; cursor: default; }
.pf-nav-note { font-size: 11px; color: var(--muted); white-space: nowrap; }
.pf button.pf-map:disabled { opacity: .5; }
.pf-sample { margin-top: 4px; color: var(--muted); font-size: 12.5px; }
.pf-later { margin-top: 12px; border: 1px dashed #cbd5e1; border-radius: 10px; padding: 10px 12px; display: flex; flex-direction: column; gap: 8px; align-items: flex-start; }
.pf-notif { margin-top: 12px; background: #fff; border: 1px solid var(--line); border-radius: 12px; padding: 10px 12px; box-shadow: 0 4px 14px rgba(17,24,39,.08); }
.pf-notif-time { font-size: 11.5px; font-weight: 700; color: var(--accent); text-transform: uppercase; letter-spacing: .04em; }
.pf-seg { display: inline-flex; border: 1px solid var(--line); border-radius: 8px; overflow: hidden; background: #fff; }
.pf-seg button { border: 0; background: #fff; min-height: 30px; padding: 0 8px; font-size: 12.5px; font-weight: 600; color: #444; }
.pf-seg button[aria-pressed="true"] { background: #f3f4f6; color: #111; }

.pf-stage { width: min(var(--shell), 100%); margin: 0 auto; padding: 0 16px 40px; }
.pf-stage-detail { padding-bottom: 88px; }

.pf-hero { position: relative; margin: 16px 0 0; min-height: 188px; border-radius: 12px; overflow: hidden; }
.pf-hero-photo { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
.pf-searchcard {
  position: relative; z-index: 1; margin: 20px 0 16px;
  background: #fff; border-radius: 16px; box-shadow: 0 8px 28px rgba(17, 24, 39, .12);
  padding: 20px 20px 16px;
}
.pf-search-title { font-size: 22px; line-height: 1.25; font-weight: 700; letter-spacing: -0.02em; }
.pf-search-count { display: inline-block; margin-inline-start: 8px; color: var(--muted); font-size: 14px; font-weight: 500; }
.pf-searchbox {
  margin-top: 12px; display: flex; align-items: center; gap: 8px;
  border: 1px solid #d1d5db; border-radius: 999px; min-height: 44px; padding: 4px 12px;
}
.pf-searchbox input { flex: 1; border: 0; min-width: 0; height: 36px; background: transparent; }
.pf-searchbox input:focus { outline: none; }
.pf-searchbox:focus-within { border-color: var(--accent); box-shadow: 0 0 0 2px var(--accent); }
.pf-loc-chip {
  display: inline-flex; align-items: center; gap: 4px; background: #f3f4f6;
  border-radius: 999px; padding: 2px 4px 2px 10px; font-size: 13px; font-weight: 600;
}
.pf-loc-chip button { border: 0; background: none; width: 22px; height: 22px; border-radius: 99px; }
.pf-search-ico { color: #9ca3af; display: grid; }
.pf-pillrow { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px; margin-top: 12px; }
.pf-pill-cluster, .pf-pill-tools { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }
.pf-pill-cluster { flex: 1 1 520px; }
.pf-pill-tools { flex: 0 0 auto; flex-wrap: nowrap; margin-inline-start: auto; }
.pf-pill, .pf-pillrow .pf-pill {
  height: 36px; min-height: 36px; padding: 0 12px; border-radius: 9999px; border: 1px solid var(--line);
  background: #fff; font-size: 13px; font-weight: 500; color: var(--ink); display: inline-flex; align-items: center;
}
button.pf-pill[aria-pressed="true"] { border-color: var(--accent); color: var(--accent); background: var(--accent-soft); }
.pf-pill-static { display: inline-flex; align-items: center; }
.pf .pf-pill-static:disabled { color: #9ca3af; border-color: #e5e7eb; background: #fafafa; opacity: 1; cursor: default; }
.pf-seg-sort { height: 36px; border-radius: 8px; }
.pf-seg-sort button { height: 36px; min-height: 36px; padding: 0 10px; font-size: 12.5px; }
.pf-map {
  height: 36px; min-height: 36px; padding: 0 16px; border: 0; border-radius: 8px;
  background: var(--navy); color: #fff; font-weight: 700; font-size: 13px;
}
.pf-areas { display: flex; flex-wrap: wrap; gap: 8px; padding: 12px 0 16px; }
.pf-area {
  border: 1px solid var(--line); background: #fff; color: #374151; font-size: 13px; white-space: nowrap;
  display: inline-flex; align-items: center; gap: 6px; height: 36px; padding: 0 12px; border-radius: 9999px;
}
.pf-area[aria-pressed="true"] { color: var(--accent); font-weight: 700; }

.pf-section { margin-bottom: 18px; }
.pf-section-paid { background: transparent; border: 0; border-radius: 0; padding: 0; }
.pf-kicker { font-size: 13px; font-weight: 700; color: #374151; }
.pf-help { color: var(--muted); font-size: 12.5px; margin: 2px 0 10px; }
.pf-list { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 12px; }
.pf-h2 { font-size: 18px; font-weight: 700; }
.pf-empty { padding: 24px 0; }

.pf-card {
  display: flex; flex-direction: column; background: #fff; border: 1px solid var(--line);
  border-radius: 12px; overflow: hidden; box-shadow: 0 1px 2px rgba(0,0,0,.04);
}
.pf-media-wrap { position: relative; background: #eee; min-height: 190px; }
.pf-media { display: block; width: 100%; height: 190px; padding: 0; border: 0; background: #ddd; }
.pf-media img, .pf-mosaic img { width: 100%; height: 100%; object-fit: cover; display: block; }
.pf-photo-badges, .pf-mosaic-badges {
  position: absolute; top: 10px; inset-inline-start: 10px; display: flex; flex-direction: column; align-items: flex-start; gap: 6px;
}
.pf-photo-pill, .pf button.pf-photo-pill {
  border: 0; border-radius: 9999px; background: rgba(17,24,39,.72); color: #fff;
  font-size: 11px; font-weight: 700; height: 24px; min-height: 24px; padding: 0 8px;
  display: inline-flex; align-items: center; gap: 4px; line-height: 1;
  backdrop-filter: blur(6px);
}
.pf-heart { position: absolute; top: 8px; inset-inline-end: 8px; width: 28px; height: 28px; border-radius: 99px; border: 0; background: rgba(255,255,255,.92); color: #333; font-size: 16px; }
.pf-heart[aria-pressed="true"] { color: var(--accent); }
.pf-floor-tag, .pf button.pf-floor-tag {
  position: absolute; bottom: 10px; inset-inline-end: 10px;
  height: 26px; min-height: 26px; padding: 0 8px; border: 0; border-radius: 9999px;
  background: rgba(17,24,39,.72); color: #fff; font-size: 11px; font-weight: 700;
  display: inline-flex; align-items: center; gap: 4px; backdrop-filter: blur(6px);
}
.pf-dots { position: absolute; left: 0; right: 0; bottom: 8px; display: flex; justify-content: center; gap: 4px; }
.pf-dots button { position: relative; width: 6px; height: 6px; border-radius: 99px; border: 0; background: rgba(255,255,255,.7); padding: 0; }
.pf-dots button::after { content: ""; position: absolute; inset: -9px -5px; }
.pf-dots button.on { background: #fff; }

.pf-body { display: flex; flex-direction: column; gap: 8px; padding: 12px 16px 12px; min-width: 0; flex: 1; }
.pf-card-top { display: flex; align-items: center; justify-content: space-between; gap: 8px; min-height: 18px; color: var(--muted); font-size: 12px; line-height: 1; }
.pf-card-top-end { display: inline-flex; align-items: center; gap: 8px; margin-inline-start: auto; }
.pf-agency { font-weight: 700; color: #374151; font-size: 11px; letter-spacing: .02em; }
.pf-premium { color: #6b7280; font-size: 12px; }
.pf-open { display: flex; flex-direction: column; align-items: flex-start; gap: 8px; width: 100%; border: 0; background: none; padding: 0; text-align: start; }
.pf-price, .pf-price-row { font-size: 20px; line-height: 1.2; font-weight: 800; letter-spacing: -0.02em; color: #111; }
.pf-facts { color: #4b5563; font-size: 12.5px; }
.pf-statusline { display: flex; flex-wrap: wrap; gap: 6px; align-items: center; }
.pf-drop { color: #2563eb; font-size: 12.5px; font-weight: 600; }
.pf-date-ok, .pf-date-warn { display: inline-flex; align-items: center; width: fit-content; border-radius: 9999px; padding: 2px 8px; font-size: 12px; font-weight: 700; line-height: 1.3; }
.pf-date-ok { color: #0f766e; background: #ecfdf5; }
.pf-date-warn { color: #9a3412; background: #fff7ed; }
.pf-specs { display: flex; flex-wrap: wrap; gap: 6px; align-items: center; color: #4b5563; font-size: 12.5px; }
.pf-dotsep { width: 3px; height: 3px; border-radius: 99px; background: #d1d5db; }
.pf-place { color: var(--muted); font-size: 12.5px; }
.pf-card-foot { display: flex; align-items: center; justify-content: space-between; gap: 8px; margin-top: auto; padding-top: 8px; }
.pf-agent-line { display: flex; align-items: center; gap: 8px; min-width: 0; }
.pf-face { width: 32px; height: 32px; border-radius: 99px; object-fit: cover; }
.pf-face.lg { width: 48px; height: 48px; }
.pf-super {
  display: block; border: 0; background: none; color: var(--super); font-size: 10px; font-weight: 800;
  letter-spacing: .04em; padding: 0; min-height: 0;
}
.pf-agent-name { font-size: 13px; font-weight: 600; }
.pf-card-actions, .pf-aside-actions, .pf-row-actions, .pf-mobile-actions { display: flex; gap: 8px; align-items: center; }
.pf-btn { height: 38px; min-height: 38px; padding: 0 14px; border-radius: 8px; border: 1px solid transparent; font-size: 13.5px; font-weight: 600; display: inline-flex; align-items: center; justify-content: center; gap: 6px; }
.pf-btn-primary { background: #111; color: #fff; }
.pf-btn-call, .pf-btn-ghost { background: #fff; border-color: #d9dbe7; color: #3730a3; }
.pf-btn-wa { background: var(--accent); color: #fff; }
.pf-btn-block { width: 100%; }
.pf-link { background: none; border: 0; color: #111; font-weight: 600; text-decoration: underline; text-underline-offset: 3px; min-height: 36px; }

.pf-crumbrow { display: flex; justify-content: space-between; gap: 12px; align-items: center; min-height: 40px; padding: 8px 0; }
.pf-back { border: 0; background: none; color: #4b5563; font-size: 13px; display: inline-flex; gap: 6px; align-items: center; padding: 0; }
.pf-crumb-actions { display: flex; gap: 14px; color: #4b5563; font-size: 13px; }
.pf-crumb-actions button { border: 0; background: none; color: inherit; font-weight: 600; }
.pf-mosaic {
  display: grid; grid-template-columns: 1.45fr 1fr; grid-template-rows: 148px 148px; gap: 8px;
  position: relative; margin-bottom: 14px;
}
.pf-mosaic-main { grid-row: 1 / span 2; border: 0; padding: 0; background: #ddd; border-radius: 12px; overflow: hidden; }
.pf-mosaic > button { border: 0; padding: 0; background: #ddd; border-radius: 12px; overflow: hidden; }
.pf-mosaic-count {
  position: absolute; bottom: 10px; inset-inline-end: 10px;
  background: rgba(17,17,17,.72); color: #fff; border-radius: 6px; font-size: 12px; padding: 2px 6px;
}
.pf-detail { display: flex; flex-direction: column; gap: 24px; }
.pf-detail-main, .pf-aside { display: flex; flex-direction: column; gap: 12px; }
.pf-quick { display: flex; flex-wrap: wrap; gap: 8px; margin: 8px 0 4px; }
.pf-quick span {
  border: 1px solid var(--line); background: #fff; border-radius: 999px;
  padding: 6px 10px; font-size: 12.5px; color: #374151;
}
.pf-panel { background: #fff; border: 1px solid var(--line); border-radius: 12px; padding: 14px; }
.pf-split { display: flex; justify-content: space-between; align-items: center; gap: 8px; }
.pf-panel-title { font-size: 13px; font-weight: 700; color: #6b7280; margin-bottom: 8px; }
.pf-badges { display: flex; flex-wrap: wrap; gap: 6px; }
.pf-badge { border: 0; border-radius: 999px; min-height: 26px; padding: 0 10px; font-size: 12px; font-weight: 700; background: #f3f4f6; }
.pf-badge-verified { background: #fff; border: 1px solid var(--line); }
.pf-badge-super { background: #eef0ff; color: var(--super); }
.pf-badge-paid { background: #111; color: #fff; }
.pf-meta, .pf-licence, .pf-specs-grid { margin: 8px 0 0; }
.pf-meta { display: grid; gap: 8px; }
.pf-meta div, .pf-spec-item { display: flex; flex-direction: column; gap: 2px; }
.pf-meta dt, .pf-spec-item dt, .pf-licence dt { color: var(--muted); font-size: 12px; }
.pf-meta dd, .pf-spec-item dd, .pf-licence dd { margin: 0; font-weight: 700; font-size: 14px; }
.pf-specs-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
.pf-licence-row { display: flex; justify-content: space-between; align-items: baseline; gap: 16px; padding: 10px 0; border-top: 1px solid var(--line); }
.pf-licence dd { text-align: end; font-variant-numeric: tabular-nums; letter-spacing: .01em; white-space: nowrap; }
.pf-agent-head { display: flex; gap: 10px; align-items: center; }
.pf-banner, .pf-warnbox {
  background: #fff7ed; color: #9a3412; border: 1px solid #fed7aa; border-radius: 10px; padding: 10px 12px; font-size: 13px;
}
.pf-outcome { background: #ecfdf5; color: #065f46; border-radius: 10px; padding: 10px 12px; display: flex; flex-direction: column; gap: 6px; }
.pf-aside-actions { display: none; }
.pf-mobile-actions {
  position: fixed; z-index: 25; inset-inline: 0; bottom: 0; display: flex; gap: 8px;
  padding: 10px 12px calc(10px + env(safe-area-inset-bottom));
  background: #fff; border-top: 1px solid var(--line);
}

.pf-overlay {
  position: fixed; z-index: 30; inset-inline: 0; bottom: 0; top: var(--pf-bar, 92px);
  background: rgba(17,24,39,.45); display: flex; align-items: flex-end; justify-content: center;
}
.pf-dialog {
  width: 100%; max-height: min(640px, calc(100dvh - var(--pf-bar, 92px) - 12px));
  background: #fff; border-radius: 16px 16px 0 0; display: flex; flex-direction: column;
  box-shadow: 0 16px 50px rgba(0,0,0,.2);
}
.pf-dialog-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; padding: 10px 12px 10px 16px; border-bottom: 1px solid var(--line); }
.pf-dialog-head h2 { font-size: 16px; font-weight: 700; }
.pf-dialog-body { overflow: auto; padding: 16px; }
.pf-icon-btn { width: 36px; height: 36px; border-radius: 99px; border: 1px solid var(--line); background: #fff; font-size: 18px; }
.pf-anchor { background: var(--navy); color: #fff; border-radius: 10px; padding: 12px 14px; margin: 8px 0 12px; }
.pf-anchor-price { font-weight: 800; font-size: 15px; }
.pf-anchor-place { color: #e5e7eb; font-size: 13px; margin-top: 2px; }
.pf-field { border: 0; margin: 0 0 12px; padding: 0; }
.pf-field legend, .pf-field-label { font-weight: 700; font-size: 13px; margin-bottom: 6px; display: block; }
.pf-pills, .pf-check-actions { display: flex; flex-wrap: wrap; gap: 8px; }
.pf-field .pf-pill, .pf-check-btn {
  min-height: 36px; border-radius: 8px; border: 1px solid var(--line); background: #fff; padding: 6px 10px; font-weight: 600;
}
.pf-check-btn { width: 100%; text-align: start; }
.pf-field .pf-pill[aria-pressed="true"], .pf-check-btn[aria-pressed="true"], .pf-check-btn[aria-checked="true"] {
  border-color: var(--accent); color: var(--accent); background: var(--accent-soft);
}
.pf-preview { white-space: pre-wrap; background: #f9fafb; border: 1px solid var(--line); border-radius: 10px; padding: 10px 12px; font: inherit; font-size: 13.5px; margin: 0 0 8px; }
.pf-textarea { width: 100%; border: 1px solid var(--line); border-radius: 8px; padding: 8px 10px; margin: 4px 0 10px; }
.pf-hint { color: var(--muted); font-size: 12.5px; }
.pf-h3 { font-size: 13.5px; font-weight: 700; margin: 10px 0 6px; }
.pf-muted { color: var(--muted); font-size: 13px; }
.pf-tracker { list-style: none; margin: 8px 0 0; padding: 0; }
.pf-step { display: grid; grid-template-columns: 16px 1fr; gap: 8px; }
.pf-rail { display: flex; flex-direction: column; align-items: center; }
.pf-dot { width: 10px; height: 10px; border-radius: 99px; border: 2px solid #d1d5db; margin-top: 3px; background: #fff; }
.pf-dot-done { background: #059669; border-color: #059669; }
.pf-dot-now { border-color: #059669; }
.pf-line { width: 2px; flex: 1; min-height: 14px; background: var(--line); }
.pf-step-label { padding-bottom: 8px; font-size: 13.5px; }
.pf-step-now, .pf-step-done { font-weight: 700; }
.pf-check-list { margin: 0; padding-inline-start: 18px; display: flex; flex-direction: column; gap: 4px; }
.pf-not { margin-top: 8px; background: #fff7ed; border-radius: 8px; padding: 8px 10px; }
.pf-floor-svg { width: 100%; height: auto; background: #f9fafb; border-radius: 8px; }
.pf-toast {
  position: fixed; z-index: 45; left: 50%; bottom: 16px; transform: translateX(-50%);
  width: min(420px, calc(100% - 24px)); background: #111; color: #fff; border-radius: 10px;
  padding: 10px 12px; text-align: center; font-weight: 600;
}
.pf-agent-card { background: #fff; border: 1px solid var(--line); border-radius: 12px; padding: 14px; display: flex; flex-direction: column; align-items: flex-start; gap: 6px; }
.pf-queue-stats { font-weight: 700; margin: 8px 0 12px; }
.pf-status-fresh { background: #ecfdf5; color: #047857; }
.pf-status-due { background: #fff7ed; color: #9a3412; }
.pf-status-flag { background: #fef2f2; color: #b91c1c; }
.pf-status-closed { background: #f3f4f6; color: #4b5563; }

@container pf (min-width: 760px) {
  .pf-card { flex-direction: row; min-height: 196px; }
  .pf-media-wrap { width: 280px; flex: none; }
  .pf-media { width: 280px; height: 100%; min-height: 196px; }
  .pf-overlay { align-items: center; padding: 16px; }
  .pf-dialog { width: min(480px, 100%); max-height: min(620px, calc(100dvh - 48px)); border-radius: 16px; }
  .pf-dialog-body { padding: 24px; }
}
@container pf (min-width: 980px) {
  .pf-detail { display: grid; grid-template-columns: minmax(0,1fr) 300px; grid-template-areas: "mosaic mosaic" "main aside"; align-items: start; }
  .pf-mosaic { grid-area: mosaic; grid-template-rows: 168px 168px; }
  .pf-detail-main { grid-area: main; }
  .pf-aside { grid-area: aside; position: sticky; top: calc(var(--pf-bar, 92px) + 12px); }
  .pf-aside-actions { display: flex; flex-direction: column; }
  .pf-mobile-actions { display: none; }
  .pf-stage-detail { padding-bottom: 32px; }
  .pf-specs-grid { grid-template-columns: 1fr 1fr 1fr; }
}
@container pf (max-width: 759px) {
  .pf-searchcard { padding: 16px 16px 12px; }
  .pf-pill-cluster { flex-wrap: nowrap; overflow-x: auto; scrollbar-width: none; margin-inline: -16px; padding-inline: 16px; flex-basis: 100%; }
  .pf-pill-cluster::-webkit-scrollbar { display: none; }
  .pf-pill-cluster .pf-pill { flex: none; white-space: nowrap; }
  .pf-pill-cluster .pf-pill-static { order: 1; }
  .pf-pill-tools { width: 100%; justify-content: space-between; margin-inline-start: 0; }
  .pf-areas { flex-wrap: nowrap; overflow-x: auto; scrollbar-width: none; }
  .pf-areas::-webkit-scrollbar { display: none; }
}
@container pf (max-width: 860px) {
  .pf-nav-quiet, .pf-nav-note, .pf-header .pf-nav:not(.pf-nav-quiet) button:nth-child(3) { display: none; }
  .pf-header-inner { height: auto; flex-wrap: wrap; row-gap: 8px; padding: 8px 12px 10px; }
  .pf-header-start, .pf-header-end { width: 100%; justify-content: space-between; }
}
`;
