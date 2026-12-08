"use client";

import { useState } from "react";
import { PAYOUT } from "./data";
import { useDp } from "./dp-context";
import { aed, dailyKeep, dayDate, days, fmt, payoutModel } from "./logic";
import type { PayoutStatus, Preset } from "./types";

const PRESET_LIST: { id: Preset; title: string; sub: string }[] = [
  { id: "day0", title: "Day 0", sub: "Just live" },
  { id: "day20", title: "Day 20", sub: "First payout pending" },
  { id: "day46", title: "Day 46", sub: "First payout landed" },
  { id: "delayed", title: "Delayed", sub: "Document missing" },
];

const STATUS: Record<PayoutStatus, string> = {
  landed: "Landed",
  released: "Released",
  on_hold: "On hold",
  scheduled: "Scheduled",
  building: "Building",
};

const MAX_DAY = 90;

export default function PayoutsView() {
  const dp = useDp();
  const { sim, estimate } = dp;
  const [earlyOpen, setEarlyOpen] = useState(false);
  const daily = dailyKeep(estimate);
  const model = payoutModel(sim.day, daily, sim.delayed, sim.fix);
  const first = model.rows[0];
  const hasHold = model.rows.some((row) => row.status === "on_hold");
  const docMissing = sim.delayed && sim.fix !== "accepted";
  const lastLanded = [...model.rows].reverse().find((row) => row.status === "landed" || row.status === "released");
  const next = model.next;
  const prevLand = lastLanded ? lastLanded.landDay : 0;
  const progress = next ? Math.min(1, Math.max(0, (sim.day - prevLand) / (next.landDay - prevLand))) : 1;
  const signupCount = Object.values(dp.done).filter(Boolean).length;

  let headline: string;
  let sub: string;
  if (hasHold) {
    headline = "Your first payout is on hold";
    sub = `It was due on ${dayDate(first.landDay)}. A document is missing. Fix it below and we release it.`;
  } else if (!model.firstLanded && sim.day === 0) {
    headline = "You're live. Your first payout is 45 days away";
    sub = `It lands on ${dayDate(PAYOUT.firstDay)} and covers orders up to ${dayDate(PAYOUT.firstCoversTo - 1)}. Then every 2 weeks.`;
  } else if (!model.firstLanded) {
    const left = PAYOUT.firstDay - sim.day;
    headline = `First payout in ${days(left)}`;
    sub = `It lands on ${dayDate(PAYOUT.firstDay)} and covers orders up to ${dayDate(PAYOUT.firstCoversTo - 1)}. Nothing is wrong: this is the normal wait.`;
  } else {
    headline =
      lastLanded?.status === "released"
        ? "Your held payout is released"
        : lastLanded?.index === 0
          ? `Your first payout landed on ${dayDate(prevLand)}`
          : `Your last payout landed on ${dayDate(prevLand)}`;
    sub = next
      ? `Next one on ${dayDate(next.landDay)}, in ${days(next.landDay - sim.day)}. After that, every 2 weeks.`
      : "Payouts continue every 2 weeks.";
  }

  return (
    <div className="dp-payouts">
      <div className="dp-intro dp-intro-tight dp-partner-head">
        <div>
          <p className="dp-kicker">Partner home · Payouts</p>
          <h1 className="dp-h1 dp-h1-sm">{dp.storeName}</h1>
          <p className="dp-meta">
            Sample go-live date: {dayDate(0)} · Today in the simulator: <strong>Day {sim.day}</strong>, {dayDate(sim.day)}
          </p>
        </div>
        {signupCount < 4 && (
          <button type="button" className="dp-chip-link" onClick={() => dp.setTab("signup")}>
            Signup {signupCount} of 4 done · Continue
          </button>
        )}
      </div>

      <section className="dp-card dp-sim" aria-labelledby="dp-sim-title">
        <div className="dp-sim-head">
          <h2 id="dp-sim-title" className="dp-small-title">
            Day simulator
          </h2>
          <span className="dp-sim-tag">Sample data</span>
        </div>
        <div className="dp-presets" role="group" aria-label="Simulator presets">
          {PRESET_LIST.map((preset) => (
            <button
              key={preset.id}
              type="button"
              className={`dp-preset ${preset.id === "delayed" ? "warn" : ""}`}
              aria-pressed={sim.preset === preset.id}
              onClick={() => dp.applyPreset(preset.id)}
            >
              <strong>{preset.title}</strong>
              <span>{preset.sub}</span>
            </button>
          ))}
        </div>
        <div className="dp-day-slider">
          <label htmlFor="dp-day">Or pick any day</label>
          <input
            id="dp-day"
            type="range"
            min={0}
            max={MAX_DAY}
            value={sim.day}
            aria-valuetext={`Day ${sim.day}, ${dayDate(sim.day)}`}
            onChange={(event) => dp.setDay(Number(event.target.value))}
          />
          <span className="dp-day-out">Day {sim.day}</span>
        </div>
        {sim.delayed && (
          <p className="dp-help">
            Missing document scenario is on.{" "}
            <button type="button" className="dp-link" onClick={() => dp.applyPreset("day46")}>
              Turn it off
            </button>
          </p>
        )}
      </section>

      <section className={`dp-card dp-status ${hasHold ? "is-hold" : ""}`} aria-live="polite">
        <div className="dp-status-text">
          <h2 className="dp-h2">{headline}</h2>
          <p>{sub}</p>
        </div>
        {next && !hasHold && (
          <div className="dp-countdown" aria-label={`${days(next.landDay - sim.day)} until the next payout`}>
            <span className="dp-countdown-num">{next.landDay - sim.day}</span>
            <span className="dp-meta">{next.landDay - sim.day === 1 ? "day to go" : "days to go"}</span>
            <span className="dp-count-bar" aria-hidden="true">
              <span style={{ width: `${progress * 100}%` }} />
            </span>
          </div>
        )}
      </section>

      {docMissing && (
        <section className="dp-card dp-fix" aria-labelledby="dp-fix-title">
          <h2 id="dp-fix-title" className="dp-h2">
            {hasHold ? "What's holding it up" : "Fix this before day 45 to avoid a hold"}
          </h2>
          <p>
            <strong>Tax certificate missing.</strong> You told us you're VAT registered, so we need the certificate before we can pay
            out. This keeps your invoices correct.
          </p>
          <ol className="dp-fix-steps">
            <li className={sim.fix !== "missing" ? "done" : ""}>Upload the tax certificate PDF that shows your tax registration number.</li>
            <li>We check it. In this concept, within 1 working day.</li>
            <li>Once it's accepted, the held amount goes out with no extra step from you.</li>
          </ol>
          <div className="dp-actions">
            {sim.fix === "missing" ? (
              <button type="button" className="dp-btn dp-btn-primary" onClick={dp.fixUpload}>
                Upload tax certificate (sample file)
              </button>
            ) : (
              <>
                <span className="dp-pill pill-in_review">In review</span>
                <span className="dp-sim-inline">
                  <span className="dp-sim-tag">Simulate</span>
                  <button type="button" className="dp-btn dp-btn-quiet dp-btn-sm" onClick={dp.fixAccept}>
                    Accept the certificate
                  </button>
                </span>
              </>
            )}
          </div>
        </section>
      )}

      <div className="dp-stats">
        <div className="dp-stat">
          <span className="dp-meta">Earned so far</span>
          <strong>{aed(model.earned)}</strong>
          <span className="dp-help">After commission and fees, since go-live</span>
        </div>
        <div className="dp-stat">
          <span className="dp-meta">Paid to your bank</span>
          <strong>{aed(model.paid)}</strong>
          <span className="dp-help">{model.paid > 0 ? "Already in your account" : "Nothing yet. That's expected before day 45."}</span>
        </div>
        <div className={`dp-stat ${model.held > 0 ? "warn" : ""}`}>
          <span className="dp-meta">Pending</span>
          <strong>{aed(model.pending)}</strong>
          <span className="dp-help">{model.held > 0 ? `${aed(model.held)} of it is on hold` : "Earned, not paid out yet"}</span>
        </div>
      </div>

      <section className="dp-card" aria-labelledby="dp-list-title">
        <h2 id="dp-list-title" className="dp-h2">
          Payouts and when they land
        </h2>
        <ul className="dp-payout-list">
          {model.rows.map((row) => (
            <li key={row.index} className={`row-${row.status}`}>
              <div className="dp-payout-when">
                <strong>{dayDate(row.landDay)}</strong>
                <span className="dp-meta">Day {row.landDay}</span>
              </div>
              <div className="dp-payout-what">
                <span>
                  {row.index === 0 ? "First payout" : `Payout ${row.index + 1}`} · orders from {dayDate(row.fromDay)} to {dayDate(row.toDay - 1)}
                </span>
                {row.status === "building" && (
                  <span className="dp-meta">Still growing until {dayDate(row.toDay - 1)}. Amount so far.</span>
                )}
                {row.status === "on_hold" && <span className="dp-meta dp-warn-text">Held until the tax certificate is accepted.</span>}
                {row.status === "released" && <span className="dp-meta">Released after your fix. Sample: lands within 2 working days.</span>}
              </div>
              <div className="dp-payout-amount">
                <strong>{aed(row.amount)}</strong>
                <span className={`dp-pill pill-${row.status}`}>{STATUS[row.status]}</span>
              </div>
            </li>
          ))}
        </ul>

        <div className="dp-track" aria-hidden="true">
          <span className="dp-track-fill" style={{ width: `${(sim.day / MAX_DAY) * 100}%` }} />
          {[45, 59, 73, 87].map((d) => (
            <span key={d} className={`dp-track-mark ${d <= sim.day ? "past" : ""}`} style={{ insetInlineStart: `${(d / MAX_DAY) * 100}%` }}>
              <span>Day {d}</span>
            </span>
          ))}
          <span className="dp-track-today" style={{ insetInlineStart: `${(sim.day / MAX_DAY) * 100}%` }} />
        </div>
        <p className="dp-help dp-track-note">
          Sample amounts from your estimate: {fmt(estimate.ordersPerWeek)} orders a week at {aed(estimate.aov)}, using the middle of
          the range, about {aed(daily)} a day.
        </p>
      </section>

      <div className="dp-two">
        <section className="dp-card" aria-labelledby="dp-delay-title">
          <h2 id="dp-delay-title" className="dp-h2">
            What can delay a payout
          </h2>
          <ul className="dp-delays">
            <li>
              <strong>A missing or expired document.</strong>
              <span>We tell you which one and hold only until it's fixed.</span>
              <button type="button" className="dp-link" onClick={() => dp.applyPreset("delayed")}>
                See this case
              </button>
            </li>
            <li>
              <strong>Bank details that don't match.</strong>
              <span>The account name must match your trade licence.</span>
              <button type="button" className="dp-link" onClick={() => dp.goToStep(4)}>
                Check bank details
              </button>
            </li>
            <li>
              <strong>A public holiday.</strong>
              <span>The payout moves to the next working day. We show the new date here.</span>
            </li>
            <li>
              <strong>Refunds for orders that went wrong.</strong>
              <span>They come off the next payout, listed line by line.</span>
            </li>
          </ul>
          <p className="dp-help">These are examples for this concept, not a platform's actual rules.</p>
        </section>

        <section className="dp-card dp-early" aria-labelledby="dp-early-title">
          <span className="dp-flag">Concept: only if the platform offers it</span>
          <h2 id="dp-early-title" className="dp-h2">
            Paid sooner
          </h2>
          <p>If a platform offered early payouts, this is where the option would sit, with its cost shown before you choose it.</p>
          <button type="button" className="dp-btn dp-btn-quiet dp-btn-sm" aria-expanded={earlyOpen} onClick={() => setEarlyOpen(!earlyOpen)}>
            {earlyOpen ? "Hide the idea" : "How it could work"}
          </button>
          {earlyOpen && (
            <ul className="dp-early-list">
              <li>Shown only to partners who can actually use it.</li>
              <li>The fee is in AED, next to the amount, before you confirm.</li>
              <li>Saying no changes nothing about your normal payouts.</li>
              <li>Nothing here is a real product. There is no button to request money.</li>
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}
