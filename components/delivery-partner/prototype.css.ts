export const prototypeCss = `
.dp, .dp * { box-sizing: border-box; }
.dp {
  --ink: #1b1c1e;
  --muted: #55585e;
  --faint: #868a90;
  --line: #e3e1db;
  --soft: #efeee9;
  --bg: #f6f5f1;
  --card: #ffffff;
  --accent: #24282d;
  --keep: #2f6b58;
  --keep-soft: #e5efea;
  --warn: #6b5628;
  --warn-soft: #f7f0e1;
  --bad: #a8321f;
  --bad-soft: #f8e9e6;
  --shell: 1120px;
  font-family: var(--font-dp-latin), var(--font-dp-arabic), "Segoe UI", Tahoma, sans-serif;
  font-size: 15px;
  line-height: 1.45;
  color: var(--ink);
  background: var(--bg);
  min-height: 100dvh;
  color-scheme: light;
  overflow-x: clip;
}
.dp[dir="rtl"] { font-family: var(--font-dp-arabic), var(--font-dp-latin), "Segoe UI", Tahoma, sans-serif; }
:where(.dp) :is(button, input, select) { font: inherit; color: inherit; }
.dp button { cursor: pointer; }
:where(.dp) :is(h1, h2, h3, p, ul, ol, dl, dd) { margin: 0; }
:where(.dp) :is(ul, ol) { padding: 0; list-style: none; }
.dp :focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }
.dp-sr { position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0,0,0,0); white-space: nowrap; border: 0; }
.dp-shell { width: min(var(--shell), calc(100% - 32px)); margin: 0 auto; }

/* Top bar */
.dp-top { position: sticky; top: 0; z-index: 40; background: #fff; }
.dp-banner {
  padding: 5px 12px; text-align: center; background: #fafaf8; color: #64676d;
  font-size: 12px; line-height: 1.35; border-bottom: 1px solid var(--line);
}
.dp-header { border-bottom: 1px solid var(--line); background: #fff; }
.dp-header-inner {
  width: min(var(--shell), calc(100% - 32px)); margin: 0 auto; min-height: 62px;
  display: flex; align-items: center; gap: 20px;
}
.dp-brand { border: 0; background: none; padding: 0; min-height: 44px; display: inline-flex; align-items: center; }
.dp-word { display: inline-flex; align-items: center; gap: 8px; font-weight: 700; font-size: 16px; letter-spacing: -0.01em; white-space: nowrap; }
.dp-mark { display: inline-grid; place-items: center; color: var(--keep); }
.dp-tabs { display: flex; gap: 4px; flex: 1; }
.dp-tabs button {
  border: 0; background: none; min-height: 44px; padding: 0 12px; font-size: 14px; font-weight: 500; color: var(--muted);
  border-radius: 8px; display: inline-flex; align-items: center; justify-content: center; gap: 6px; white-space: nowrap;
}
.dp-tabs button:hover { background: var(--soft); color: var(--ink); }
.dp-tabs button.on { color: var(--ink); font-weight: 650; box-shadow: inset 0 -2px 0 var(--ink); border-radius: 0; }
.dp-tab-count { font-size: 11px; font-weight: 600; background: var(--soft); color: var(--muted); border-radius: 99px; padding: 1px 6px; }
.dp-seg { display: inline-flex; border: 1px solid var(--line); border-radius: 999px; overflow: hidden; background: #fff; flex: none; }
.dp-seg button { border: 0; background: #fff; min-height: 36px; padding: 0 14px; font-size: 13px; font-weight: 600; color: var(--muted); }
.dp-seg button + button { border-inline-start: 1px solid var(--line); }
.dp-seg button[aria-pressed="true"] { background: var(--accent); color: #fff; }
.dp-seg-wide { display: flex; width: 100%; }
.dp-seg-wide button { flex: 1; }

.dp-en-only {
  margin-top: 14px; padding: 10px 14px; border-radius: 10px; background: var(--warn-soft); color: var(--warn);
  display: flex; gap: 12px; align-items: center; justify-content: space-between; flex-wrap: wrap; font-size: 14px;
}
.dp-en-only .dp-link { color: var(--warn); }

.dp-stage { padding: 24px 0 64px; }
.dp-footer { border-top: 1px solid var(--line); padding: 18px 0 28px; color: var(--faint); font-size: 12.5px; }

/* Type */
.dp-kicker { font-size: 13px; color: var(--muted); font-weight: 600; margin-bottom: 6px; }
.dp-h1 { font-size: 40px; line-height: 1.08; letter-spacing: -0.03em; font-weight: 700; max-width: 22ch; }
.dp-h1-sm { font-size: 28px; max-width: none; }
.dp[dir="rtl"] .dp-h1 { letter-spacing: 0; line-height: 1.3; }
.dp-h2 { font-size: 18px; line-height: 1.3; font-weight: 650; letter-spacing: -0.01em; }
.dp-lede { margin-top: 10px; color: var(--muted); font-size: 16px; max-width: 60ch; }
.dp-small-title { font-size: 13px; font-weight: 650; color: var(--muted); margin-bottom: 8px; }
.dp-meta { color: var(--muted); font-size: 13px; }
.dp-help { color: var(--muted); font-size: 13px; margin-top: 6px; }
.dp-intro { margin-bottom: 22px; }
.dp-intro-tight { margin-bottom: 18px; }

/* Buttons */
.dp-btn {
  display: inline-flex; align-items: center; justify-content: center; gap: 8px;
  min-height: 44px; padding: 0 18px; border-radius: 10px; font-weight: 600; font-size: 14.5px;
  border: 1px solid var(--line); background: #fff; color: var(--ink); text-align: center;
}
.dp-btn:hover { border-color: #cfccc4; }
.dp .dp-btn-primary { background: var(--accent); border-color: var(--accent); color: #fff; }
.dp .dp-btn-primary:hover { background: #0f1113; }
.dp-btn-quiet { background: #fff; }
.dp-btn-sm { min-height: 36px; padding: 0 12px; font-size: 13.5px; border-radius: 8px; }
.dp-btn-lg { min-height: 52px; padding: 0 28px; font-size: 16px; }
.dp-link { border: 0; background: none; padding: 0; min-height: 32px; color: var(--ink); font-weight: 600; text-decoration: underline; text-underline-offset: 3px; font-size: inherit; }
.dp-actions { display: flex; flex-wrap: wrap; gap: 10px; align-items: center; margin-top: 18px; }
.dp-chip-link { border: 1px solid var(--line); background: #fff; border-radius: 999px; min-height: 40px; padding: 0 14px; font-size: 13.5px; font-weight: 600; }

/* Cards */
.dp-card { background: var(--card); border: 1px solid var(--line); border-radius: 16px; padding: 22px; min-width: 0; }
.dp-flag {
  display: inline-block; font-size: 12px; font-weight: 650; color: var(--warn); background: var(--warn-soft);
  border-radius: 6px; padding: 3px 8px; margin-bottom: 12px;
}
.dp-sim-tag {
  font-size: 11px; font-weight: 700; letter-spacing: .04em; text-transform: uppercase;
  color: var(--muted); background: var(--soft); border: 1px dashed #cdcac2; border-radius: 6px; padding: 2px 7px;
}

/* Fields */
.dp-field { display: flex; flex-direction: column; gap: 6px; margin-bottom: 18px; min-width: 0; }
.dp-field > label, .dp-fieldset legend { font-weight: 600; font-size: 14px; }
.dp-fieldset { border: 0; padding: 0; margin-inline: 0; }
.dp-fieldset legend { padding: 0; margin-bottom: 8px; }
.dp input[type="text"], .dp input[type="tel"], .dp select {
  width: 100%; min-height: 46px; border: 1px solid #d6d3cb; border-radius: 10px; background: #fff; padding: 0 12px; font-size: 15px;
}
.dp select { appearance: auto; }
.dp input:focus, .dp select:focus { outline: 2px solid var(--accent); outline-offset: 0; border-color: var(--accent); }
.dp-field.has-error input, .dp-field.has-error select { border-color: var(--bad); }
.dp-error { color: var(--bad); font-size: 13px; font-weight: 500; }
.dp-field .dp-help { margin-top: 0; }
.dp-note-tight { margin: -8px 0 18px; }
.dp-chips { display: flex; flex-wrap: wrap; gap: 8px; }
.dp-chip { border: 1px solid #d6d3cb; background: #fff; border-radius: 999px; min-height: 38px; padding: 0 14px; font-size: 14px; font-weight: 500; }
.dp-chip[aria-pressed="true"] { background: var(--accent); border-color: var(--accent); color: #fff; }
.dp-numrange { display: flex; flex-direction: column; gap: 8px; }
.dp-numbox { display: flex; align-items: center; border: 1px solid #d6d3cb; border-radius: 10px; background: #fff; overflow: hidden; }
.dp-numbox:focus-within { outline: 2px solid var(--accent); border-color: var(--accent); }
.dp .dp-numbox input { border: 0; min-height: 46px; outline: none; font-weight: 600; font-variant-numeric: tabular-nums; }
.dp[dir="rtl"] .dp-numbox input { text-align: end; }
.dp-affix { padding: 0 12px; color: var(--muted); font-size: 14px; white-space: nowrap; }
.dp input[type="range"] { width: 100%; accent-color: var(--accent); height: 24px; margin: 0; }

/* Estimate */
.dp-hint {
  display: flex; align-items: center; gap: 12px; flex-wrap: wrap;
  border: 1px dashed #c9c5bb; background: #fff; border-radius: 12px; padding: 10px 14px; margin-bottom: 24px; font-size: 14px;
}
.dp-hint p { flex: 1; min-width: 200px; }
.dp-hint-dot { width: 8px; height: 8px; border-radius: 50%; background: var(--keep); flex: none; }
.dp-est-grid { display: grid; grid-template-columns: minmax(0, 1fr); gap: 18px; }
.dp-inputs .dp-h2 { margin-bottom: 16px; }
.dp-result { display: flex; flex-direction: column; align-items: flex-start; }
.dp-result-label { font-size: 15px; font-weight: 600; color: var(--muted); }
.dp-big { font-size: 40px; font-weight: 700; letter-spacing: -0.03em; line-height: 1.1; margin-top: 6px; color: var(--keep); font-variant-numeric: tabular-nums; }
.dp[dir="rtl"] .dp-big { letter-spacing: 0; }
.dp-big-about { font-size: 18px; font-weight: 600; color: var(--muted); letter-spacing: 0; }
.dp-bar-wrap { width: 100%; margin-top: 20px; }
.dp-bar { display: flex; height: 18px; border-radius: 6px; overflow: hidden; background: var(--soft); width: 100%; }
.dp-bar span { display: block; min-width: 2px; }
.dp-seg-keep { background: var(--keep); }
.dp-seg-commission { background: #3a3f46; }
.dp-seg-payment { background: #80868e; }
.dp-seg-marketing { background: #a9a28f; }
.dp-seg-vat { background: #c8cbd0; }
.dp-legend { display: grid; grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); gap: 6px 14px; margin-top: 10px; font-size: 13px; }
.dp-legend li { display: flex; align-items: center; gap: 6px; }
.dp-legend bdi { margin-inline-start: auto; white-space: nowrap; font-variant-numeric: tabular-nums; font-weight: 600; }
.dp-swatch { width: 10px; height: 10px; border-radius: 3px; flex: none; }
.dp-weekly { margin-top: 18px; font-weight: 600; }
.dp-assume { width: 100%; margin-top: 20px; padding-top: 16px; border-top: 1px solid var(--line); }
.dp-assume dl { display: grid; gap: 8px; }
.dp-assume dl div { display: flex; justify-content: space-between; gap: 12px; font-size: 14px; }
.dp-assume dt { color: var(--muted); }
.dp-assume dd { font-weight: 600; text-align: end; font-variant-numeric: tabular-nums; }
.dp-timeline-card { margin-top: 18px; display: grid; gap: 18px; }
.dp-payout-line { margin-top: 8px; font-size: 17px; font-weight: 600; }
.dp-timeline { display: flex; align-items: flex-start; gap: 0; }
.dp-timeline li { display: flex; flex-direction: column; align-items: flex-start; gap: 4px; font-size: 13.5px; flex: none; max-width: 120px; }
.dp-timeline li.dp-tl-gap { flex: 3; max-width: none; padding-top: 6px; margin: 0 8px; }
.dp-timeline li.dp-tl-short { flex: 1; }
.dp-tl-line { display: block; height: 2px; width: 100%; background: repeating-linear-gradient(90deg, #bdb9af 0 6px, transparent 6px 10px); }
.dp-tl-dot { width: 14px; height: 14px; border-radius: 50%; border: 2px solid var(--accent); background: #fff; }
.dp-tl-dot-strong { background: var(--keep); border-color: var(--keep); }
.dp-cta { margin-top: 22px; display: flex; flex-direction: column; align-items: flex-start; gap: 4px; }

/* Onboarding */
.dp-onboard-grid { display: grid; grid-template-columns: minmax(0, 1fr); gap: 18px; align-items: start; }
.dp-progress ol { display: grid; gap: 6px; }
.dp-progress-item {
  width: 100%; display: flex; gap: 12px; align-items: flex-start; text-align: start; border: 1px solid var(--line);
  background: #fff; border-radius: 12px; padding: 12px;
}
.dp-progress-item.current { border-color: var(--accent); box-shadow: 0 0 0 1px var(--accent); }
.dp-progress-item.locked { background: #faf9f6; color: var(--faint); }
.dp-progress-num {
  width: 26px; height: 26px; flex: none; border-radius: 50%; display: grid; place-items: center;
  font-size: 13px; font-weight: 700; background: var(--soft); color: var(--muted);
}
.dp-progress-item.current .dp-progress-num { background: var(--accent); color: #fff; }
.dp-progress-item.done .dp-progress-num { background: var(--keep); color: #fff; }
.dp-progress-text { display: flex; flex-direction: column; gap: 2px; font-size: 13px; min-width: 0; }
.dp-progress-text strong { font-size: 14.5px; color: var(--ink); }
.dp-progress-item.locked .dp-progress-text strong { color: var(--faint); }
.dp-progress-text > span:not(.dp-progress-state) { color: var(--muted); }
.dp-progress-state { font-size: 11.5px; font-weight: 650; text-transform: uppercase; letter-spacing: .04em; color: var(--faint); margin-top: 2px; }
.dp-progress-item.done .dp-progress-state { color: var(--keep); }
.dp-step-head { margin-bottom: 18px; }
.dp-form-grid { display: grid; grid-template-columns: minmax(0, 1fr); gap: 0 18px; }
.dp-drop {
  border: 2px dashed #cfcbc1; border-radius: 14px; padding: 28px 18px; text-align: center; background: #fbfaf7;
  display: flex; flex-direction: column; align-items: center; gap: 8px; margin-bottom: 12px;
}
.dp-drop .dp-btn { margin-top: 8px; }
.dp-menu-grid { display: grid; grid-template-columns: minmax(0, 1fr); gap: 22px; }
.dp-menu-edit { display: grid; gap: 8px; }
.dp-menu-edit li {
  display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 8px 10px; align-items: center;
  border: 1px solid var(--line); border-radius: 12px; padding: 10px 12px;
}
.dp-menu-edit li.is-hidden { background: #faf9f6; }
.dp-menu-edit li.is-hidden strong { color: var(--faint); text-decoration: line-through; }
.dp-menu-name { grid-column: 1 / -1; display: flex; flex-direction: column; min-width: 0; }
.dp-price-input { display: flex; align-items: center; border: 1px solid #d6d3cb; border-radius: 8px; overflow: hidden; width: 128px; background: #fff; }
.dp .dp-price-input input { border: 0; min-height: 36px; padding: 0 8px; width: 100%; font-weight: 600; }
.dp-price-input .dp-affix { padding: 0 8px; font-size: 13px; }
.dp-price-input:focus-within { outline: 2px solid var(--accent); }
.dp .dp-price-input input:focus { outline: none; }
.dp-preview-col { display: flex; flex-direction: column; gap: 10px; align-items: flex-start; min-width: 0; }
.dp-preview-col .dp-store { width: 100%; }

.dp-vat { margin-bottom: 14px; }
.dp-vat .dp-seg { align-self: flex-start; }
.dp-docs { display: grid; gap: 12px; }
.dp-doc { border: 1px solid var(--line); border-radius: 14px; padding: 16px; }
.dp-doc.st-rejected { border-color: #e3b5ab; }
.dp-doc.st-accepted { border-color: #b9d3c7; }
.dp-doc.not-needed { background: #faf9f6; }
.dp-doc-head { display: flex; justify-content: space-between; align-items: flex-start; gap: 10px; flex-wrap: wrap; }
.dp-doc-head h3 { font-size: 16px; font-weight: 650; }
.dp-doc-info { display: grid; gap: 10px; margin-top: 10px; font-size: 14px; }
.dp-doc-info dt { font-size: 12px; font-weight: 700; text-transform: uppercase; letter-spacing: .04em; color: var(--faint); }
.dp-doc-info dd { color: var(--ink); }
.dp-file { margin-top: 10px; font-family: ui-monospace, Menlo, monospace; font-size: 12.5px; }
.dp-doc-actions { display: flex; flex-wrap: wrap; gap: 8px 12px; align-items: center; margin-top: 12px; }
.dp-sim-inline { display: inline-flex; flex-wrap: wrap; gap: 6px; align-items: center; }
.dp-reject { margin-top: 12px; padding: 12px; border-radius: 10px; background: var(--bad-soft); color: var(--bad); display: grid; gap: 4px; font-size: 14px; }
.dp-reject span { color: #5d2219; }
.dp-pill { display: inline-flex; align-items: center; font-size: 12px; font-weight: 650; border-radius: 999px; padding: 3px 10px; white-space: nowrap; background: var(--soft); color: var(--muted); }
.pill-uploaded, .pill-in_review, .pill-scheduled, .pill-building { background: #ebedf0; color: #3a3f46; }
.pill-accepted, .pill-landed, .pill-released { background: var(--keep-soft); color: var(--keep); }
.pill-rejected { background: var(--bad-soft); color: var(--bad); }
.pill-on_hold { background: var(--warn-soft); color: var(--warn); }
.dp-simbar {
  display: flex; flex-wrap: wrap; gap: 8px; align-items: center; margin-top: 16px; padding: 12px;
  border: 1px dashed #cdcac2; border-radius: 12px; background: #fbfaf7;
}
.dp-finish { display: flex; flex-direction: column; align-items: flex-start; gap: 10px; }
.dp-finish-icon { width: 40px; height: 40px; border-radius: 50%; background: var(--keep); color: #fff; display: grid; place-items: center; }
.dp-finish-icon svg { width: 20px; height: 20px; }

/* Store preview */
.dp-store { border: 1px solid var(--line); border-radius: 16px; overflow: hidden; background: #fff; }
.dp-store-cover { height: 96px; background: linear-gradient(135deg, #d9d5ca, #c3cbc5); position: relative; }
.dp-store.compact .dp-store-cover { height: 72px; }
.dp-store-logo {
  position: absolute; inset-inline-start: 16px; bottom: -22px; width: 52px; height: 52px; border-radius: 14px;
  background: var(--accent); color: #fff; display: grid; place-items: center; font-weight: 700; border: 3px solid #fff;
}
.dp-store-head { padding: 30px 16px 12px; border-bottom: 1px solid var(--line); }
.dp-store-head h3 { font-size: 19px; font-weight: 700; }
.dp-store-pills { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 8px; }
.dp-store-pills span { font-size: 12px; background: var(--soft); border-radius: 999px; padding: 3px 9px; color: var(--muted); }
.dp-store-menu li { display: flex; gap: 12px; justify-content: space-between; padding: 12px 16px; border-bottom: 1px solid var(--soft); }
.dp-store-menu li:last-child { border-bottom: 0; }
.dp-store-empty { padding: 16px; }
.dp-dish-text { display: flex; flex-direction: column; gap: 2px; min-width: 0; font-size: 14px; }
.dp-price { font-weight: 650; margin-top: 2px; font-variant-numeric: tabular-nums; }
.dp-dish-side { display: flex; flex-direction: column; align-items: center; gap: 6px; flex: none; }
.dp-dish-img { width: 64px; height: 64px; border-radius: 10px; display: block; }
.dp-store.compact .dp-dish-img { width: 48px; height: 48px; }
.dp-add { border: 1px solid var(--line); background: #fff; border-radius: 999px; min-height: 32px; padding: 0 14px; font-size: 13px; font-weight: 650; }
.dp-stepper { display: inline-flex; align-items: center; gap: 8px; border: 1px solid var(--line); border-radius: 999px; padding: 0 4px; font-weight: 650; font-size: 13px; }
.dp-stepper button { border: 0; background: none; width: 28px; height: 32px; font-size: 16px; }

/* Customer view */
.dp-phone { display: flex; justify-content: center; }
.dp-phone-screen {
  width: min(390px, 100%); border: 8px solid #2a2d31; border-radius: 34px; overflow: hidden; background: #fff; position: relative;
  padding-bottom: 76px;
}
.dp-phone-screen .dp-store { border: 0; border-radius: 0; }
.dp .dp-basket {
  position: absolute; inset-inline: 12px; bottom: 12px; min-height: 52px; border: 0; border-radius: 12px;
  background: var(--accent); color: #fff; display: flex; justify-content: space-between; align-items: center; padding: 0 16px; font-weight: 600;
}

/* Payouts */
.dp-partner-head { display: flex; justify-content: space-between; align-items: flex-end; gap: 12px; flex-wrap: wrap; }
.dp-sim { margin-bottom: 16px; }
.dp-sim-head { display: flex; justify-content: space-between; align-items: center; gap: 10px; margin-bottom: 4px; }
.dp-sim-head .dp-small-title { margin: 0; }
.dp-presets { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; margin-top: 10px; }
.dp-preset {
  border: 1px solid var(--line); background: #fff; border-radius: 12px; padding: 10px 12px; min-height: 56px;
  display: flex; flex-direction: column; align-items: flex-start; text-align: start; gap: 2px;
}
.dp-preset span { font-size: 12.5px; color: var(--muted); }
.dp-preset[aria-pressed="true"] { background: var(--accent); border-color: var(--accent); color: #fff; }
.dp-preset[aria-pressed="true"] span { color: #d6d8db; }
.dp-preset.warn[aria-pressed="true"] { background: var(--warn); border-color: var(--warn); }
.dp-day-slider { display: grid; grid-template-columns: auto minmax(0, 1fr) auto; gap: 12px; align-items: center; margin-top: 14px; font-size: 13.5px; }
.dp-day-slider label { color: var(--muted); font-weight: 600; }
.dp-day-out { font-weight: 700; font-variant-numeric: tabular-nums; min-width: 56px; text-align: end; }
.dp-status { display: flex; gap: 18px; justify-content: space-between; align-items: center; flex-wrap: wrap; margin-bottom: 16px; border-inline-start: 4px solid var(--keep); }
.dp-status.is-hold { border-inline-start-color: var(--warn); background: #fffdf8; }
.dp-status-text { flex: 1; min-width: 220px; }
.dp-status-text p { margin-top: 6px; color: var(--muted); }
.dp-status .dp-h2 { font-size: 22px; }
.dp-countdown { display: grid; grid-template-columns: auto 1fr; align-items: baseline; gap: 2px 8px; min-width: 160px; }
.dp-countdown-num { font-size: 40px; font-weight: 700; line-height: 1; font-variant-numeric: tabular-nums; }
.dp-count-bar { grid-column: 1 / -1; height: 6px; border-radius: 3px; background: var(--soft); overflow: hidden; margin-top: 8px; display: block; }
.dp-count-bar span { display: block; height: 100%; background: var(--keep); }
.dp-fix { margin-bottom: 16px; border-color: #e6d4ad; background: #fffdf8; }
.dp-fix > p { margin-top: 8px; }
.dp .dp-fix-steps { list-style: decimal; padding-inline-start: 20px; margin-top: 12px; display: grid; gap: 6px; font-size: 14px; }
.dp-fix-steps li.done { color: var(--keep); text-decoration: line-through; }
.dp-stats { display: grid; grid-template-columns: minmax(0, 1fr); gap: 12px; margin-bottom: 16px; }
.dp-stat { background: #fff; border: 1px solid var(--line); border-radius: 14px; padding: 16px; display: flex; flex-direction: column; gap: 2px; }
.dp-stat strong { font-size: 26px; font-weight: 700; letter-spacing: -0.02em; font-variant-numeric: tabular-nums; }
.dp-stat .dp-help { margin-top: 2px; }
.dp-stat.warn { border-color: #e6d4ad; background: #fffdf8; }
.dp-payout-list { margin-top: 12px; display: grid; }
.dp-payout-list li {
  display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 6px 12px; padding: 14px 0; border-top: 1px solid var(--line);
}
.dp-payout-when { display: flex; gap: 8px; align-items: baseline; }
.dp-payout-what { grid-column: 1 / -1; grid-row: 2; display: flex; flex-direction: column; gap: 2px; font-size: 14px; }
.dp-payout-amount { display: flex; flex-direction: column; align-items: flex-end; gap: 4px; grid-row: 1; grid-column: 2; }
.dp-payout-amount strong { font-variant-numeric: tabular-nums; font-size: 16px; }
.dp-warn-text { color: var(--warn); font-weight: 600; }
.dp-track { position: relative; height: 8px; border-radius: 4px; background: var(--soft); margin: 30px 8px 30px; }
.dp-track-fill { position: absolute; inset-block: 0; inset-inline-start: 0; background: #c9d9d1; border-radius: 4px; }
.dp-track-mark { position: absolute; top: -4px; width: 2px; height: 16px; background: #9aa0a6; }
.dp-track-mark.past { background: var(--keep); }
.dp-track-mark span { position: absolute; top: 20px; transform: translateX(-50%); font-size: 11px; color: var(--muted); white-space: nowrap; }
.dp-track-today { position: absolute; top: -7px; width: 22px; height: 22px; margin-inline-start: -11px; border-radius: 50%; background: var(--accent); border: 3px solid #fff; box-shadow: 0 1px 4px rgba(0,0,0,.25); }
.dp-track-note { margin-top: 4px; }
.dp-two { display: grid; grid-template-columns: minmax(0, 1fr); gap: 16px; margin-top: 16px; }
.dp-delays { display: grid; gap: 12px; margin-top: 12px; }
.dp-delays li { display: flex; flex-direction: column; align-items: flex-start; gap: 2px; font-size: 14px; }
.dp-delays span { color: var(--muted); }
.dp-early { border-style: dashed; background: #fbfaf7; }
.dp-early > p { margin: 8px 0 12px; color: var(--muted); }
.dp .dp-early-list { list-style: disc; padding-inline-start: 20px; margin-top: 12px; display: grid; gap: 6px; font-size: 14px; color: var(--muted); }

/* Toast */
.dp-toast {
  position: fixed; bottom: 18px; left: 50%; transform: translateX(-50%); z-index: 60; width: max-content; max-width: calc(100% - 32px);
  background: var(--accent); color: #fff; border-radius: 12px; padding: 10px 8px 10px 16px; font-size: 14px;
  display: flex; align-items: center; gap: 10px; box-shadow: 0 10px 30px rgba(0,0,0,.2);
}
.dp-toast button { border: 0; background: none; color: #fff; width: 32px; height: 32px; font-size: 18px; flex: none; }

@media (min-width: 640px) {
  .dp-presets { grid-template-columns: repeat(4, minmax(0, 1fr)); }
  .dp-stats { grid-template-columns: repeat(3, minmax(0, 1fr)); }
  .dp-form-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .dp-form-grid.dp-form-one { grid-template-columns: minmax(0, 1fr); max-width: 460px; }
  .dp-doc-info { grid-template-columns: 1fr 1fr; gap: 16px; }
  .dp-menu-edit li { grid-template-columns: minmax(0, 1fr) auto auto; }
  .dp-menu-name { grid-column: auto; }
  .dp-payout-list li { grid-template-columns: 150px minmax(0, 1fr) auto; align-items: center; }
  .dp-payout-when { flex-direction: column; gap: 0; }
  .dp-payout-what { grid-column: 2; grid-row: 1; }
  .dp-payout-amount { grid-column: 3; }
}
@media (min-width: 900px) {
  .dp-est-grid { grid-template-columns: minmax(0, 1fr) minmax(0, 1.1fr); gap: 22px; align-items: start; }
  .dp-result { position: sticky; top: 130px; }
  .dp-timeline-card { grid-template-columns: minmax(0, 1fr) minmax(0, 1.2fr); align-items: center; }
  .dp-onboard-grid { grid-template-columns: 280px minmax(0, 1fr); gap: 22px; }
  .dp-progress { position: sticky; top: 130px; }
  .dp-menu-grid { grid-template-columns: minmax(0, 1fr) 320px; }
  .dp-two { grid-template-columns: minmax(0, 1.4fr) minmax(0, 1fr); align-items: start; }
}
@media (max-width: 759px) {
  .dp-header-inner { flex-wrap: wrap; gap: 4px 12px; padding: 6px 0 0; min-height: 0; justify-content: space-between; }
  .dp-tabs { order: 3; width: 100%; flex: none; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 0; }
  .dp-tabs button { padding: 0 4px; font-size: 13px; gap: 4px; }
  .dp-tab-count { display: none; }
  .dp-seg button { min-height: 34px; padding: 0 10px; }
  .dp-h1 { font-size: 30px; }
  .dp-h1-sm { font-size: 24px; }
  .dp-big { font-size: 32px; }
  .dp-card { padding: 16px; border-radius: 14px; }
  .dp-stage { padding-top: 16px; }
  .dp-progress ol { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .dp-progress-item { padding: 10px; gap: 8px; }
  .dp-progress-text > span:not(.dp-progress-state) { font-size: 12px; }
  .dp-day-slider { grid-template-columns: minmax(0, 1fr) auto; }
  .dp-day-slider label { grid-column: 1 / -1; }
  .dp-timeline li { max-width: 92px; font-size: 12.5px; }
  .dp-timeline li.dp-tl-gap { margin: 0 4px; }
  .dp-track-mark span { font-size: 10px; }
  .dp-status .dp-h2 { font-size: 19px; }
}
`;
