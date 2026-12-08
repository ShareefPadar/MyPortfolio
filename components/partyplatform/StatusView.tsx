"use client";

import { CLOCK_DATE } from "./data";
import { budgetById, displayStage, formatDay, formatWhen, needsNudge, packageOf, priceLabel, replyDeadline, vendorOf } from "./logic";
import { usePp } from "./pp-context";
import type { RequestItem, RequestRec, Stage } from "./types";

const STEPS: Stage[] = ["sent", "seen", "quoted", "expired"];
const LABEL: Record<Stage, string> = {
  sent: "Sent",
  seen: "Seen by vendor",
  quoted: "Quote received",
  expired: "Expires",
};

export default function StatusView() {
  const pp = usePp();
  const requestId = pp.view.name === "status" ? pp.view.requestId : "";
  const request = pp.requests.find((item) => item.id === requestId);
  if (!request) return null;
  const quotes = request.items.filter((item) => item.quote);
  const late = request.items.filter((item) => needsNudge(request, item));

  return (
    <div>
      <button type="button" className="pp-btn-ghost" onClick={() => pp.setView({ name: "requests" })}>
        ← All requests
      </button>
      <h1 className="pp-h1" style={{ fontSize: 34, marginTop: 8 }}>
        {request.guests} guests · {request.emirate}
        {request.sample && <span className="pp-tag">Sample</span>}
      </h1>
      <p className="pp-lede">
        {formatDay(request.date)} · {budgetById(request.budget).label}. The date and the emirate are locked.
      </p>
      <p className="pp-note">Your number on this request stays hidden until you accept a quote.</p>

      {late.length > 0 && (
        <div className="pp-nudge">
          {late.map((item) => {
            const vendor = vendorOf(item.vendorId);
            return (
              <div key={item.vendorId}>
                <p>
                  <strong>{vendor.name}</strong> has not replied. They usually reply in {vendor.replyHours} hour
                  {vendor.replyHours === 1 ? "" : "s"}. That window ended {formatWhen(replyDeadline(request, vendor))}.
                </p>
                <button type="button" className="pp-btn" onClick={() => pp.nudge(request.id, item.vendorId)}>
                  Ask the concierge to nudge them
                </button>
              </div>
            );
          })}
        </div>
      )}

      <section className="pp-slot">
        <h2>Compare quotes</h2>
        {quotes.length === 0 ? (
          <p className="pp-help">Quotes show here, side by side, when a vendor replies.</p>
        ) : (
          <div className="pp-compare">
            {quotes.map((item) => (
              <QuoteCard key={item.vendorId} request={request} item={item} />
            ))}
          </div>
        )}
      </section>

      <section className="pp-slot">
        <h2>Tracker</h2>
        {request.items.map((item) => (
          <Tracker key={item.vendorId} request={request} item={item} />
        ))}
      </section>
    </div>
  );
}

function Tracker({ request, item }: { request: RequestRec; item: RequestItem }) {
  const vendor = vendorOf(item.vendorId);
  const pkg = packageOf(item.packageId);
  const stage = displayStage(item);
  const index = STEPS.indexOf(stage);
  const deadline = replyDeadline(request, vendor);
  return (
    <article className="pp-panel" style={{ marginTop: 10 }}>
      <strong>{vendor.name}</strong>
      <p className="pp-meta">
        {pkg.name} · Usually replies in {vendor.replyHours} hour{vendor.replyHours === 1 ? "" : "s"}.
        {item.nudge && " Nudge asked."}
      </p>
      <div className="pp-track" aria-label={`${vendor.name} status`}>
        {STEPS.map((key, step) => {
          const cls = step < index ? "done" : step === index ? (key === "expired" ? "bad" : "now") : "";
          let caption = "";
          if (key === "expired") {
            caption = item.quote ? formatDay(item.quote.validUntil) : `Window ${formatWhen(deadline)}`;
          }
          return (
            <div key={key} className={`pp-tstep ${cls}`}>
              <i />
              <b>{LABEL[key]}</b>
              {caption && <span>{caption}</span>}
            </div>
          );
        })}
      </div>
    </article>
  );
}

function QuoteCard({ request, item }: { request: RequestRec; item: RequestItem }) {
  const pp = usePp();
  const vendor = vendorOf(item.vendorId);
  const quote = item.quote;
  if (!quote) return null;
  const expired = quote.validUntil < CLOCK_DATE;
  const accepted = request.acceptedVendorId === vendor.id;
  return (
    <article className="pp-panel pp-qcard">
      <h3>{vendor.name}</h3>
      <p className="pp-side-price" style={{ fontSize: 22 }}>
        {priceLabel(quote.price, quote.unit)}
      </p>
      <p className={expired ? "pp-warn" : "pp-ok"}>{expired ? `This quote expired on ${formatDay(quote.validUntil)}.` : `Expires ${formatDay(quote.validUntil)}.`}</p>
      <dl className="pp-rows">
        <div>
          <dt>Included</dt>
          <dd>{quote.included.join(", ")}</dd>
        </div>
        <div>
          <dt>Capacity</dt>
          <dd>
            {quote.capacityMin}–{quote.capacityMax} guests
          </dd>
        </div>
        <div>
          <dt>Deposit</dt>
          <dd>{quote.deposit}</dd>
        </div>
        <div>
          <dt>Cancellation</dt>
          <dd>{quote.cancellation}</dd>
        </div>
      </dl>
      {accepted ? (
        <p className="pp-ok" style={{ marginTop: 10 }}>
          You accepted. {vendor.name}: {vendor.phone}. Sample number, not a real business.
        </p>
      ) : (
        <button type="button" className="pp-btn" style={{ marginTop: 12 }} disabled={expired} onClick={() => pp.acceptQuote(request.id, vendor.id)}>
          {expired ? "Quote expired" : "Accept quote"}
        </button>
      )}
    </article>
  );
}
