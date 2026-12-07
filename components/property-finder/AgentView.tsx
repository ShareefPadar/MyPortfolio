"use client";

import { buildingName, communityName } from "./data";
import { confirmedRelative, dayCountPhrase, formatNumber } from "./format";
import { usePf } from "./pf-context";
import type { Listing } from "./types";

const WEEK = 24 * 7;

export default function AgentView() {
  const pf = usePf();
  const { t, lang, listings } = pf;
  const mine = listings.filter((listing) => listing.owner === "lina").slice().sort(byQueue);
  const active = mine.filter((listing) => listing.status === "active");
  const flagged = active.filter(isFlagged);
  const due = active.filter((listing) => !isFlagged(listing) && listing.confirmedHoursAgo >= WEEK);
  const fresh = active.filter((listing) => !isFlagged(listing) && listing.confirmedHoursAgo < WEEK);
  const removed = mine.filter((listing) => listing.status !== "active").length;

  return (
    <div>
      <h1 id="pf-title" className="pf-h1" tabIndex={-1}>
        {t.agentTitle}
      </h1>
      <p className="pf-sub">{t.agentWho}</p>
      <p className="pf-help">{t.agentLede}</p>
      <p className="pf-queue-stats" aria-live="polite">
        {t.statLine(due.length, flagged.length, fresh.length, removed)}
      </p>
      <ul className="pf-list">
        {mine.map((listing) => (
          <li key={listing.id}>
            <AgentCard listing={listing} />
          </li>
        ))}
      </ul>
    </div>
  );
}

function AgentCard({ listing }: { listing: Listing }) {
  const pf = usePf();
  const { t, lang } = pf;
  const flagged = isFlagged(listing);
  const days = Math.floor(listing.confirmedHoursAgo / 24);
  const due = listing.status === "active" && !flagged && listing.confirmedHoursAgo >= WEEK;
  const confirmed = confirmedRelative(listing.confirmedHoursAgo, lang);
  const phrase = dayCountPhrase(days, lang);
  const warning =
    listing.status === "active" && days >= 14
      ? listing.placement === "spotlight"
        ? t.warningSpotlight(phrase)
        : t.warningPlain(phrase)
      : null;

  let status = t.statusFresh;
  let statusClass = "pf-status-fresh";
  if (listing.status === "rented") {
    status = t.statusRented;
    statusClass = "pf-status-closed";
  } else if (listing.status === "paused") {
    status = t.statusPaused;
    statusClass = "pf-status-closed";
  } else if (flagged) {
    status = t.statusFlag;
    statusClass = "pf-status-flag";
  } else if (due) {
    status = t.statusDue;
    statusClass = "pf-status-due";
  }

  return (
    <article className="pf-agent-card">
      <div className="pf-badges">
        <span className={`pf-badge ${statusClass}`}>{status}</span>
        {listing.placement === "spotlight" && <span className="pf-badge pf-badge-paid">{t.badgePaid}</span>}
      </div>
      <h2 className="pf-h2">{buildingName(listing, lang)}</h2>
      <p className="pf-price">
        {lang === "ar" ? (
          <>
            <bdi dir="ltr">{formatNumber(listing.price)}</bdi> {t.yearly}
          </>
        ) : (
          <>
            {t.aed} <bdi dir="ltr">{formatNumber(listing.price)}</bdi> {t.yearly}
          </>
        )}
      </p>
      <p className="pf-place">
        {communityName(listing.community, lang)} · <bdi dir="ltr">{listing.ref}</bdi>
      </p>
      <p className={confirmed.tone === "warn" ? "pf-date-warn" : "pf-date-ok"}>{confirmed.text}</p>
      {warning && <p className="pf-warnbox">{warning}</p>}
      {flagged && listing.report && (
        <p className="pf-help">
          {t.seekerSaid}: {t.reasons[listing.report.reason]}
          {listing.report.note ? ` — ${listing.report.note}` : ""}
        </p>
      )}
      {listing.status === "active" ? (
        <div className="pf-row-actions">
          <button type="button" className="pf-btn pf-btn-primary" onClick={() => pf.stillAvailable(listing.id)}>
            {t.still}
          </button>
          <button type="button" className="pf-btn pf-btn-ghost" onClick={() => pf.markRented(listing.id)}>
            {t.markRented}
          </button>
          {flagged && (
            <button type="button" className="pf-btn pf-btn-ghost" onClick={() => pf.openFlag(listing.id)}>
              {t.respond}
            </button>
          )}
        </div>
      ) : (
        <div className="pf-row-actions">
          <button type="button" className="pf-btn pf-btn-ghost" onClick={() => pf.undoListing(listing.id)}>
            {t.undo}
          </button>
        </div>
      )}
      <button type="button" className="pf-link" onClick={() => pf.viewAsSeeker(listing.id)}>
        {t.viewSeeker}
      </button>
    </article>
  );
}

function isFlagged(listing: Listing): boolean {
  return Boolean(listing.report && listing.report.stage !== "agent_confirmed");
}

function byQueue(a: Listing, b: Listing): number {
  const rank = (listing: Listing) => {
    if (listing.status !== "active") return 3;
    if (isFlagged(listing)) return 0;
    if (listing.confirmedHoursAgo >= WEEK) return 1;
    return 2;
  };
  return rank(a) - rank(b) || a.confirmedHoursAgo - b.confirmedHoursAgo;
}
