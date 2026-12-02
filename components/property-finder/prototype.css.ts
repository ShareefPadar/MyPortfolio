/* Scoped under .pf. Injected by the prototype so it cannot leak into the portfolio. */

export const prototypeCss = `
.pf, .pf * { box-sizing: border-box; }
.pf {
  --ink: #1a1a1a;
  --ink-2: #3a3a3a;
  --muted: #6b6b6b;
  --line: #ececec;
  --line-strong: #e2e2e6;
  --bg: #f6f7f9;
  --card: #ffffff;
  --green: #1a1a1a;
  --green-ink: #0f6b4c;
  --green-soft: #e7f6ef;
  --warn: #8a4b12;
  --warn-bg: #fff4e8;
  --warn-line: #f3d7b8;
  --navy: #3d3a8f;
  --navy-soft: #eeeefe;
  --paid: #1c1c1c;
  --paid-bg: #f6f6f8;
  --coral: #e23b3b;
  --shadow: 0 1px 2px rgba(20, 20, 20, 0.04), 0 8px 24px rgba(20, 20, 20, 0.06);
  font-family: var(--font-pf-latin), var(--font-pf-arabic), "Segoe UI", Tahoma, sans-serif;
  font-size: 16px;
  line-height: 1.45;
  letter-spacing: 0;
  text-transform: none;
  image-rendering: auto;
  color: var(--ink);
  background: var(--bg);
  min-height: 100dvh;
  color-scheme: light;
}
.pf[dir="rtl"] {
  font-family: var(--font-pf-arabic), var(--font-pf-latin), "Segoe UI", Tahoma, sans-serif;
}
.pf button, .pf input, .pf textarea { font: inherit; color: inherit; }
.pf button.pf-btn-primary, .pf button.pf-btn-wa { color: #fff; }
.pf button.pf-btn-call, .pf button.pf-btn-ghost, .pf button.pf-btn-text { color: var(--ink); }
.pf button { cursor: pointer; }
.pf button:disabled { cursor: not-allowed; opacity: 0.45; }
.pf :focus-visible { outline: 2px solid var(--ink); outline-offset: 2px; }
.pf h1, .pf h2, .pf h3, .pf p { margin: 0; }
.pf-sr {
  position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px;
  overflow: hidden; clip: rect(0, 0, 0, 0); white-space: nowrap; border: 0;
}
.pf-dir { display: inline-block; }
.pf[dir="rtl"] .pf-dir { transform: scaleX(-1); }

.pf-bar {
  position: sticky; top: 0; z-index: 40;
  display: flex; flex-wrap: wrap; align-items: center; gap: 8px 16px;
  padding: 8px 16px;
  background: #1c2421; color: #f3f0e8;
}
.pf-disclaimer { flex: 1 1 240px; font-size: 13px; line-height: 1.4; }
.pf-controls { display: flex; flex-wrap: wrap; gap: 8px; margin-inline-start: auto; }
.pf-seg {
  display: inline-flex; align-items: center; gap: 2px;
  padding: 2px; border-radius: 999px; background: rgba(255,255,255,0.08);
}
.pf-bar .pf-seg button {
  min-height: 44px; padding: 0 12px; border: 0; border-radius: 999px;
  background: transparent; color: inherit; font-size: 13.5px; font-weight: 600;
}
.pf-bar .pf-seg button[aria-pressed="true"] { background: #f3f0e8; color: #1c2421; }
.pf-stage .pf-seg { background: #fff; border: 1px solid var(--line-strong); }
.pf-stage .pf-seg button {
  min-height: 44px; padding: 0 12px; border: 0; border-radius: 999px;
  background: transparent; color: var(--ink-2); font-size: 13.5px; font-weight: 600;
}
.pf-stage .pf-seg button[aria-pressed="true"] { background: var(--ink); color: #fff; }

.pf-stage { width: min(1120px, 100%); margin: 0 auto; padding: 8px 16px 48px; }
.pf-stage-detail { padding-bottom: 96px; }
.pf-product { display: flex; align-items: center; padding: 14px 0 8px; }
.pf-brand {
  display: inline-flex; align-items: center; gap: 10px;
  padding: 0; border: 0; background: none; min-height: 44px;
}
.pf-brand-name { font-size: 16px; font-weight: 600; letter-spacing: -0.02em; }
.pf-mark { display: block; flex: none; }

.pf-h1 { font-size: 28px; line-height: 1.2; letter-spacing: -0.03em; font-weight: 600; margin-top: 8px; }
.pf-h2 { font-size: 18px; line-height: 1.3; font-weight: 600; }
.pf-h3 { font-size: 14px; font-weight: 700; margin: 14px 0 8px; }
.pf-sub { color: var(--muted); margin-top: 4px; font-size: 14.5px; }
.pf-help { color: var(--ink-2); font-size: 14px; line-height: 1.5; margin: 4px 0 12px; }
.pf-muted { color: var(--muted); font-size: 13.5px; }
.pf-hint { color: var(--muted); font-size: 13px; margin-top: 8px; }
.pf-live { display: inline; }

.pf-search-wrap { position: relative; margin: 16px 0 12px; }
.pf-search-ico {
  position: absolute; inset-inline-start: 14px; top: 50%; transform: translateY(-50%);
  color: var(--muted); display: grid;
}
.pf-search {
  width: 100%; min-height: 48px; border-radius: 999px;
  border: 1px solid var(--line-strong); background: #fff;
  padding-inline-start: 42px; padding-inline-end: 48px;
}
.pf-search-clear {
  position: absolute; inset-inline-end: 6px; top: 50%; transform: translateY(-50%);
  width: 44px; height: 44px; border: 0; border-radius: 999px;
  background: var(--bg); color: var(--ink); font-size: 20px; line-height: 1;
}
.pf-chips, .pf-filters { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; }
.pf-chips { margin-bottom: 10px; }
.pf-filters { margin-bottom: 18px; }
.pf-filters .pf-seg { margin-inline-start: auto; }
.pf-chip {
  display: inline-flex; align-items: center; gap: 8px;
  min-height: 44px; padding: 0 12px; border-radius: 999px;
  border: 1px solid var(--line-strong); background: #fff;
  color: var(--ink); font-size: 14px; font-weight: 600; white-space: nowrap;
}
.pf-chip[aria-pressed="true"] { background: var(--ink); border-color: var(--ink); color: #fff; }
.pf-chip-count { font-weight: 500; opacity: 0.8; }

.pf-section { margin-bottom: 22px; }
.pf-section-paid {
  background: var(--paid-bg); border: 1px solid var(--line);
  border-radius: 16px; padding: 12px;
}
.pf-kicker { display: flex; align-items: center; gap: 8px; font-size: 15px; font-weight: 700; }
.pf-paid-dot, .pf-fresh-dot { width: 8px; height: 8px; border-radius: 99px; flex: none; }
.pf-paid-dot { background: var(--warn); }
.pf-fresh-dot { background: var(--green); }
.pf-list { list-style: none; padding: 0; margin: 0; display: flex; flex-direction: column; gap: 12px; }
.pf-empty { padding: 28px 8px; }
.pf-card, .pf-agent-card, .pf-panel {
  background: var(--card); border: 1px solid var(--line); border-radius: 16px; box-shadow: var(--shadow);
}
.pf-card { display: flex; flex-direction: column; overflow: hidden; }
.pf-media-wrap { position: relative; flex: none; background: #e8e6e1; }
.pf-media {
  display: block; width: 100%; padding: 0; border: 0; background: #e8e6e1; min-height: 188px;
}
.pf-media svg, .pf-gallery-frame svg { width: 100%; height: 188px; display: block; }
.pf-photo-badges {
  position: absolute; z-index: 1; top: 10px; inset-inline-start: 10px;
  display: flex; flex-direction: column; align-items: flex-start; gap: 6px;
}
.pf-body { display: flex; flex-direction: column; gap: 6px; padding: 14px 16px 12px; min-width: 0; flex: 1; }
.pf-topline { display: flex; justify-content: flex-end; }
.pf-open {
  display: flex; flex-direction: column; align-items: flex-start; gap: 6px;
  width: 100%; padding: 0; border: 0; background: none; text-align: start; border-radius: 10px;
}
.pf-badges { display: flex; flex-wrap: wrap; gap: 6px; }
.pf-badge {
  display: inline-flex; align-items: center; min-height: 28px; padding: 0 10px;
  border-radius: 999px; border: 0; font-size: 12.5px; font-weight: 700;
}
button.pf-badge { cursor: pointer; }
.pf-badge-verified { background: #fff; color: var(--ink); box-shadow: 0 1px 2px rgba(0,0,0,.12); }
.pf-badge-super { background: var(--navy-soft); color: var(--navy); }
.pf-badge-paid { background: var(--paid); color: #fff; }
.pf-badge-premium { background: #1c1c1c; color: #fff; border-radius: 6px; }
.pf-status-fresh { background: var(--green-soft); color: var(--green-ink); }
.pf-status-due { background: var(--warn-bg); color: var(--warn); }
.pf-status-flag { background: #f8eaea; color: #8e2f2f; }
.pf-status-closed { background: #eceae4; color: var(--ink-2); }
.pf-price { font-size: 26px; line-height: 1.15; font-weight: 700; letter-spacing: -0.03em; color: var(--ink); }
.pf-drop { color: #1d4fbf; font-size: 13px; font-weight: 600; }
.pf-specs, .pf-place, .pf-agent-line, .pf-dates {
  display: flex; flex-wrap: wrap; gap: 6px; color: var(--ink-2); font-size: 14px;
}
.pf-agent-line, .pf-place { color: var(--muted); font-size: 13.5px; align-items: center; }
.pf-dates { flex-direction: row; justify-content: space-between; align-items: flex-start; width: 100%; }
.pf-date-stack { display: flex; flex-direction: column; align-items: flex-start; gap: 4px; }
.pf-listed { color: var(--muted); font-size: 13px; }
.pf-date-ok { color: var(--green-ink); font-weight: 600; font-size: 13.5px; }
.pf-date-warn {
  display: inline-flex; align-items: center; min-height: 28px; padding: 2px 8px;
  border-radius: 999px; background: var(--warn-bg); color: var(--warn);
  border: 1px solid var(--warn-line); font-weight: 700; font-size: 13px;
}
.pf-card-actions, .pf-row-actions, .pf-aside-actions, .pf-mobile-actions {
  display: flex; flex-wrap: wrap; gap: 8px;
}
.pf-btn {
  min-height: 44px; padding: 0 14px; border-radius: 999px; border: 1px solid transparent;
  font-size: 14.5px; font-weight: 600;
}
.pf-btn-primary { background: var(--ink); color: #fff; }
.pf-btn-primary:hover { background: #000; }
.pf-btn-ghost, .pf-btn-call { background: #fff; border-color: #dedee6; color: var(--ink); }
.pf-btn-call { min-width: 92px; }
.pf-btn-text {
  background: none; border-color: transparent; color: var(--ink-2);
  padding-inline: 0; text-decoration: underline; text-underline-offset: 3px;
}
.pf-btn-wa { background: var(--coral); color: #fff; }
.pf-btn-wa:hover { background: #c72f2f; }
.pf-btn-block { width: 100%; }
.pf-link {
  background: none; border: 0; padding: 0; min-height: 44px;
  color: var(--ink); font-weight: 700; font-size: 14px;
  text-decoration: underline; text-underline-offset: 3px;
}
.pf-icon-btn {
  width: 44px; height: 44px; border-radius: 999px; border: 1px solid var(--line-strong);
  background: #fff; font-size: 22px; line-height: 1;
}

.pf-back {
  display: inline-flex; align-items: center; gap: 6px;
  min-height: 44px; padding: 0; border: 0; background: none;
  color: var(--ink); font-weight: 600;
}
.pf-detail { display: flex; flex-direction: column; gap: 16px; }
.pf-gallery-frame { position: relative; border-radius: 16px; overflow: hidden; background: #eceae6; border: 1px solid var(--line); }
.pf-gallery-frame svg { width: 100%; height: 240px; }
.pf-illus-tag {
  position: absolute; inset-inline-start: 10px; bottom: 10px;
  background: rgba(23, 33, 28, 0.78); color: #fff;
  border-radius: 999px; padding: 4px 10px; font-size: 12px; font-weight: 600;
}
.pf-gallery-nav { display: flex; align-items: center; justify-content: space-between; gap: 8px; margin-top: 8px; }
.pf-panel { padding: 16px; }
.pf-panel + .pf-panel, .pf-detail-main .pf-panel { margin-top: 0; }
.pf-detail-main, .pf-aside { display: flex; flex-direction: column; gap: 12px; }
.pf-split { display: flex; align-items: center; justify-content: space-between; gap: 12px; }
.pf-panel-title { font-size: 13px; font-weight: 700; color: var(--muted); margin-bottom: 8px; }
.pf-meta, .pf-licence, .pf-specs-grid { margin: 0; }
.pf-meta { display: grid; gap: 10px; margin: 12px 0; }
.pf-meta div, .pf-spec-item { display: flex; flex-direction: column; gap: 2px; }
.pf-meta dt, .pf-spec-item dt, .pf-licence dt { color: var(--muted); font-size: 12.5px; font-weight: 600; }
.pf-meta dd, .pf-spec-item dd, .pf-licence dd { margin: 0; font-weight: 600; }
.pf-specs-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 12px 16px; margin-bottom: 14px; }
.pf-licence { display: flex; flex-direction: column; }
.pf-licence-row {
  display: flex; flex-direction: column; gap: 2px;
  padding: 8px 0; border-top: 1px solid var(--line);
}
.pf-agent-head { display: flex; gap: 12px; align-items: center; margin-bottom: 8px; }
.pf-avatar {
  width: 44px; height: 44px; border-radius: 999px; display: grid; place-items: center;
  color: #fff; font-weight: 700; flex: none;
}
.pf-agent-name { font-weight: 700; }
.pf-banner, .pf-warnbox {
  background: var(--warn-bg); color: var(--warn); border: 1px solid var(--warn-line);
  border-radius: 12px; padding: 12px 14px; font-weight: 600; font-size: 14px; line-height: 1.45;
}
.pf-outcome {
  background: var(--green-soft); color: var(--green-ink);
  border-radius: 12px; padding: 12px 14px; display: flex; flex-direction: column; gap: 8px;
}
.pf-mobile-actions {
  position: fixed; z-index: 25; inset-inline: 0; bottom: 0;
  padding: 10px 16px calc(10px + env(safe-area-inset-bottom));
  background: rgba(255, 255, 255, 0.96); border-top: 1px solid var(--line);
  backdrop-filter: blur(8px);
}
.pf-aside-actions { display: none; }

.pf-overlay {
  position: fixed; z-index: 30; inset-inline: 0; bottom: 0; top: var(--pf-bar, 52px);
  background: rgba(23, 33, 28, 0.46);
  display: flex; align-items: flex-end; justify-content: center;
}
.pf-dialog {
  width: 100%; max-height: calc(100dvh - var(--pf-bar, 52px) - 8px);
  background: #fff; border-radius: 18px 18px 0 0;
  display: flex; flex-direction: column; box-shadow: var(--shadow);
}
.pf-dialog-head {
  display: flex; align-items: center; justify-content: space-between; gap: 12px;
  padding: 8px 8px 8px 16px; border-bottom: 1px solid var(--line);
}
.pf-dialog-head h2 { font-size: 17px; line-height: 1.3; font-weight: 700; }
.pf-dialog-body { overflow: auto; padding: 16px 16px 24px; }
.pf-anchor { background: #1c2421; color: #f3f0e8; border-radius: 14px; padding: 14px; margin: 8px 0 14px; }
.pf-anchor-price { font-size: 16px; font-weight: 700; }
.pf-anchor-place { margin-top: 4px; color: #d9d3c8; font-size: 14px; }
.pf-field { border: 0; padding: 0; margin: 0 0 14px; }
.pf-field legend, .pf-field-label { font-weight: 700; font-size: 14px; margin-bottom: 8px; display: block; }
.pf-pills, .pf-check-actions { display: flex; flex-wrap: wrap; gap: 8px; }
.pf-pill, .pf-check-btn {
  min-height: 44px; padding: 8px 12px; border-radius: 999px;
  border: 1px solid var(--line-strong); background: #fff; font-weight: 600; font-size: 14px;
}
.pf-check-btn { width: 100%; border-radius: 12px; text-align: start; }
.pf-pill[aria-pressed="true"], .pf-check-btn[aria-pressed="true"], .pf-check-btn[aria-checked="true"] {
  background: var(--green-soft); border-color: var(--green); color: var(--green-ink);
}
.pf-preview {
  white-space: pre-wrap; background: #f7f4ee; border-radius: 12px;
  padding: 12px 14px; font-family: inherit; font-size: 14.5px; line-height: 1.5; margin: 0 0 8px;
}
.pf-textarea {
  width: 100%; border: 1px solid var(--line-strong); border-radius: 12px;
  padding: 10px 12px; margin: 6px 0 12px; resize: vertical; background: #fff;
}
.pf-tracker { list-style: none; margin: 8px 0 0; padding: 0; display: flex; flex-direction: column; }
.pf-step { display: grid; grid-template-columns: 16px 1fr; gap: 10px; }
.pf-rail { display: flex; flex-direction: column; align-items: center; }
.pf-dot { width: 12px; height: 12px; border-radius: 99px; border: 2px solid #c8c0b4; background: #fff; margin-top: 3px; }
.pf-dot-done { background: var(--green); border-color: var(--green); }
.pf-dot-now { border-color: var(--green); box-shadow: 0 0 0 3px var(--green-soft); }
.pf-line { width: 2px; flex: 1; min-height: 18px; background: var(--line); }
.pf-step-label { padding-bottom: 12px; font-size: 14.5px; }
.pf-step-todo { color: var(--muted); }
.pf-step-now, .pf-step-done { font-weight: 600; }
.pf-check-list { margin: 0; padding-inline-start: 18px; display: flex; flex-direction: column; gap: 6px; }
.pf-check-list li { font-size: 14.5px; line-height: 1.45; }
.pf-not { margin-top: 12px; background: var(--warn-bg); border-radius: 12px; padding: 12px 14px; }
.pf-floor-svg { width: 100%; height: auto; background: #f7f4ee; border-radius: 12px; }
.pf-check { margin-top: 16px; }
.pf-toast {
  position: fixed; z-index: 45; left: 50%; bottom: 20px; transform: translateX(-50%);
  width: min(440px, calc(100% - 32px));
  background: #1c2421; color: #f3f0e8; border-radius: 14px;
  padding: 12px 14px; font-size: 14.5px; font-weight: 600; text-align: center;
}
.pf-agent-card { padding: 16px; display: flex; flex-direction: column; align-items: flex-start; gap: 8px; }
.pf-queue-stats { font-weight: 600; margin-bottom: 14px; }

@media (min-width: 760px) {
  .pf-card { flex-direction: row; align-items: stretch; }
  .pf-media-wrap { width: 286px; align-self: stretch; }
  .pf-media, .pf-media svg { width: 286px; height: 210px; min-height: 210px; }
  .pf-overlay { align-items: center; padding: 24px; }
  .pf-dialog {
    width: min(520px, 100%);
    max-height: min(720px, calc(100dvh - var(--pf-bar, 52px) - 48px));
    border-radius: 18px;
  }
  .pf-licence-row { flex-direction: row; justify-content: space-between; align-items: baseline; gap: 16px; }
}
@media (min-width: 900px) {
  .pf-h1 { font-size: 34px; }
  .pf-gallery-frame svg { height: 300px; }
  .pf-detail {
    display: grid;
    grid-template-columns: minmax(0, 1fr) 320px;
    grid-template-areas: "gallery gallery" "main aside";
    align-items: start;
  }
  .pf-gallery { grid-area: gallery; }
  .pf-detail-main { grid-area: main; }
  .pf-aside { grid-area: aside; position: sticky; top: calc(var(--pf-bar, 52px) + 12px); }
  .pf-aside-actions { display: flex; }
  .pf-mobile-actions { display: none; }
  .pf-stage-detail { padding-bottom: 48px; }
  .pf-specs-grid { grid-template-columns: 1fr 1fr 1fr; }
}
@media (max-width: 700px) {
  .pf-filters .pf-seg { margin-inline-start: 0; }
}
`;
