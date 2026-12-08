"use client";

import { useState } from "react";
import { AGENTS, buildingName, communityName } from "./data";
import { enquiryMessage } from "./copy";
import { formatNumber, listedDate } from "./format";
import { FloorPlan } from "./illustrations";
import { usePf } from "./pf-context";
import type { Budget, ContactAnswer, Listing, Reason, ReportStage, Timing } from "./types";

export function Tracker({ stage }: { stage: ReportStage }) {
  const { t } = usePf();
  const steps: { label: string; state: "done" | "now" | "todo" }[] =
    stage === "agent_confirmed"
      ? [
          { label: t.trackReceived, state: "done" },
          { label: t.trackNotified, state: "done" },
          { label: t.trackConfirmed, state: "done" },
        ]
      : stage === "paused"
        ? [
            { label: t.trackReceived, state: "done" },
            { label: t.trackNotified, state: "done" },
            { label: t.trackPausedDone, state: "now" },
          ]
        : [
            { label: t.trackReceived, state: "done" },
            { label: t.trackNotified, state: "now" },
            { label: t.trackPausedIf, state: "todo" },
          ];

  return (
    <ol className="pf-tracker">
      {steps.map((step, index) => (
        <li key={step.label} className="pf-step">
          <span className="pf-rail" aria-hidden="true">
            <span className={`pf-dot pf-dot-${step.state}`} />
            {index < steps.length - 1 && <span className="pf-line" />}
          </span>
          <span className={`pf-step-label pf-step-${step.state}`}>{step.label}</span>
        </li>
      ))}
    </ol>
  );
}

export default function Sheets() {
  const pf = usePf();
  const { sheet, listings, t, lang, sheetStep } = pf;
  if (!sheet) return null;
  const listing = listings.find((item) => item.id === sheet.id);
  if (!listing) return null;

  let title = t.close;
  if (sheet.kind === "trust") title = sheet.badge === "verified" ? t.trustVerifiedTitle : t.trustSuperTitle;
  if (sheet.kind === "enquire") title = sheet.channel === "whatsapp" ? t.enquireTitleWa : t.enquireTitleCall;
  if (sheet.kind === "report") title = sheetStep === "done" ? t.reportReceived : t.reportTitle;
  if (sheet.kind === "flag") title = t.flagTitle;
  if (sheet.kind === "floor") title = t.floorPlan;

  return (
    <div className="pf-overlay" onMouseDown={pf.closeSheet}>
      <div
        className="pf-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="pf-dialog-title"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <header className="pf-dialog-head">
          <h2 id="pf-dialog-title" tabIndex={-1}>
            {title}
          </h2>
          <button type="button" className="pf-icon-btn" onClick={pf.closeSheet} aria-label={t.close}>
            ×
          </button>
        </header>
        <div className="pf-dialog-body">
          {sheet.kind === "trust" && <TrustBody listing={listing} badge={sheet.badge} />}
          {sheet.kind === "enquire" && <EnquireBody key={listing.id} listing={listing} channel={sheet.channel} />}
          {sheet.kind === "report" && <ReportBody listing={listing} />}
          {sheet.kind === "flag" && <FlagBody listing={listing} />}
          {sheet.kind === "floor" && (
            <>
              <FloorPlan labels={t.rooms} />
              <p className="pf-help">{t.floorCaption}</p>
              <p className="pf-muted">
                {buildingName(listing, lang)} · <bdi dir="ltr">{listing.ref}</bdi>
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

function TrustBody({ listing, badge }: { listing: Listing; badge: "verified" | "super" }) {
  const { t, lang } = usePf();
  const agent = AGENTS[listing.agentId];
  const when =
    badge === "verified"
      ? t.checkedOn(listedDate(listing.verifiedDaysAgo, lang))
      : t.reviewedOn(listedDate(agent.reviewedDaysAgo, lang));
  const checks = badge === "verified" ? t.verifiedChecks : t.superChecks;
  const gaps = badge === "verified" ? t.verifiedNot : t.superNot;

  return (
    <>
      <p className="pf-kicker">{when}</p>
      <h3 className="pf-h3">{t.whatChecked}</h3>
      <ul className="pf-check-list">
        {checks.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      <div className="pf-not">
        <h3 className="pf-h3">{t.whatNot}</h3>
        <ul className="pf-check-list">
          {gaps.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
    </>
  );
}

function Anchor({ listing }: { listing: Listing }) {
  const { t, lang } = usePf();
  const price = formatNumber(listing.price);
  return (
    <div className="pf-anchor">
      <p className="pf-anchor-price">
        {lang === "ar" ? (
          <>
            <bdi dir="ltr">{price}</bdi> {t.perYear} · {t.refWord} <bdi dir="ltr">{listing.ref}</bdi>
          </>
        ) : (
          <>
            {t.aed} <bdi dir="ltr">{price}</bdi> {t.perYear} · {t.refWord} <bdi dir="ltr">{listing.ref}</bdi>
          </>
        )}
      </p>
      <p className="pf-anchor-place">
        {buildingName(listing, lang)} · {communityName(listing.community, lang)}
      </p>
    </div>
  );
}

function EnquireBody({ listing, channel }: { listing: Listing; channel: "whatsapp" | "call" }) {
  const pf = usePf();
  const { t, lang, sheetStep, timing, budget } = pf;
  const price = formatNumber(listing.price);
  const saved = listing.enquiry;
  const [nextDay, setNextDay] = useState(listing.contact != null);
  const message =
    sheetStep === "sent" && saved
      ? enquiryMessage({
          lang,
          ref: listing.ref,
          building: buildingName(listing, lang),
          price,
          timing: saved.timing ? t.timings[saved.timing] : null,
          budget: saved.budget ? t.budgets[saved.budget] : null,
        })
      : "";

  return (
    <>
      <p className="pf-help">{t.enquireLede}</p>
      <Anchor listing={listing} />
      {sheetStep === "form" ? (
        <>
          <fieldset className="pf-field">
            <legend>
              {t.moveIn} <span className="pf-muted">({t.optional})</span>
            </legend>
            <div className="pf-pills">
              {(Object.keys(t.timings) as Timing[]).map((key) => (
                <button
                  key={key}
                  type="button"
                  className="pf-pill"
                  aria-pressed={timing === key}
                  onClick={() => pf.setTiming(timing === key ? null : key)}
                >
                  {t.timings[key]}
                </button>
              ))}
            </div>
          </fieldset>
          <fieldset className="pf-field">
            <legend>
              {t.budget} <span className="pf-muted">({t.optional})</span>
            </legend>
            <div className="pf-pills">
              {(Object.keys(t.budgets) as Budget[]).map((key) => (
                <button
                  key={key}
                  type="button"
                  className="pf-pill"
                  aria-pressed={budget === key}
                  onClick={() => pf.setBudget(budget === key ? null : key)}
                >
                  {t.budgets[key]}
                </button>
              ))}
            </div>
          </fieldset>
          <button
            type="button"
            className={`pf-btn pf-btn-block ${channel === "whatsapp" ? "pf-btn-wa" : "pf-btn-primary"}`}
            onClick={pf.lockEnquiry}
          >
            {channel === "whatsapp" ? t.lockWa : t.lockCall}
          </button>
        </>
      ) : (
        <>
          <p className="pf-help">{channel === "whatsapp" ? t.liveNoteWa : t.liveNoteCall}</p>
          <h3 className="pf-h3">{t.messageTitle}</h3>
          <pre className="pf-preview">{message}</pre>
          <button type="button" className="pf-link" onClick={() => pf.setSheetStep("form")}>
            {t.editDetails}
          </button>
          {!nextDay ? (
            <div className="pf-later">
              <p className="pf-hint">{t.laterLede}</p>
              <button type="button" className="pf-btn pf-btn-ghost" onClick={() => setNextDay(true)}>
                {t.laterSkip}
              </button>
            </div>
          ) : (
          <div className="pf-check pf-notif" role="status">
            <p className="pf-notif-time">{t.laterStamp}</p>
            <h3 className="pf-h3">
              {lang === "ar" ? (
                <>
                  هل أكّد الوسيط أن الوحدة <bdi dir="ltr">{listing.ref}</bdi> متاحة بسعر <bdi dir="ltr">{price}</bdi> درهم؟
                </>
              ) : (
                <>
                  Did the agent confirm Unit <bdi dir="ltr">{listing.ref}</bdi> is available at AED <bdi dir="ltr">{price}</bdi>?
                </>
              )}
            </h3>
            <div className="pf-check-actions">
              {(Object.keys(t.answers) as ContactAnswer[]).map((key) => (
                <button
                  key={key}
                  type="button"
                  className="pf-check-btn"
                  aria-pressed={listing.contact === key}
                  onClick={() => pf.answerContact(key)}
                >
                  {t.answers[key]}
                </button>
              ))}
            </div>
            {listing.contact && (
              <div className="pf-outcome">
                <p>{t.checkThanks}</p>
                {(listing.contact === "gone" || listing.contact === "higher") && (
                  <>
                    <p>{t.checkReportHint}</p>
                    <button
                      type="button"
                      className="pf-btn pf-btn-ghost"
                      onClick={() => pf.openReport(listing.id, listing.contact === "higher" ? "price" : "gone")}
                    >
                      {t.checkReport}
                    </button>
                  </>
                )}
              </div>
            )}
          </div>
          )}
        </>
      )}
    </>
  );
}

function ReportBody({ listing }: { listing: Listing }) {
  const pf = usePf();
  const { t, sheetStep, reportReason, reportNote } = pf;

  if (sheetStep === "done" && listing.report?.bySession) {
    return (
      <>
        <p className="pf-help">{t.reportBody}</p>
        <Tracker stage={listing.report.stage} />
      </>
    );
  }

  return (
    <>
      <p className="pf-help">{t.reportLede}</p>
      <div className="pf-check-actions" role="radiogroup" aria-label={t.reportTitle}>
        {(Object.keys(t.reasons) as Reason[]).map((key) => (
          <button
            key={key}
            type="button"
            className="pf-check-btn"
            role="radio"
            aria-checked={reportReason === key}
            onClick={() => pf.setReportReason(key)}
          >
            {t.reasons[key]}
          </button>
        ))}
      </div>
      <label className="pf-field-label" htmlFor="pf-note">
        {t.noteLabel}
      </label>
      <textarea
        id="pf-note"
        className="pf-textarea"
        maxLength={140}
        rows={2}
        value={reportNote}
        placeholder={t.notePlaceholder}
        onChange={(event) => pf.setReportNote(event.target.value)}
      />
      <button type="button" className="pf-btn pf-btn-primary pf-btn-block" disabled={!reportReason} onClick={pf.submitReport}>
        {t.submitReport}
      </button>
      {!reportReason && <p className="pf-hint">{t.chooseReason}</p>}
    </>
  );
}

function FlagBody({ listing }: { listing: Listing }) {
  const pf = usePf();
  const { t } = pf;
  const reason = listing.report ? t.reasons[listing.report.reason] : t.statusFlag;
  return (
    <>
      <p className="pf-help">{t.flagLede(reason)}</p>
      {listing.report?.note ? <pre className="pf-preview">{listing.report.note}</pre> : null}
      <div className="pf-check-actions">
        <button type="button" className="pf-check-btn" onClick={() => pf.respondFlag(listing.id, "confirm")}>
          {t.flagConfirm}
        </button>
        <button type="button" className="pf-check-btn" onClick={() => pf.respondFlag(listing.id, "pause")}>
          {t.flagPause}
        </button>
        <button type="button" className="pf-check-btn" onClick={() => pf.respondFlag(listing.id, "gone")}>
          {t.flagGone}
        </button>
      </div>
      <p className="pf-hint">{t.flagFoot}</p>
    </>
  );
}
