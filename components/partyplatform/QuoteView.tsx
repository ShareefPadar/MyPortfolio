"use client";

import DateField from "./DateField";
import { BUDGETS, CLOCK_DATE, EMIRATES } from "./data";
import { budgetById, fitsGuests, formatDay, packageOf, packagePrice, phoneOk, similarPackages, vendorOf } from "./logic";
import { usePp } from "./pp-context";
import type { Draft } from "./types";

const STEPS = ["Event", "Products & Services", "Confirm"] as const;

export default function QuoteView() {
  const pp = usePp();
  const draft = pp.draft;
  if (!draft || pp.view.name !== "quote") return null;
  const step = pp.view.step;
  const origin = packageOf(draft.packageIds[0]);
  const vendor = vendorOf(origin.vendorId);
  const missing = missingFields(draft);
  const extra = similarPackages(draft);

  return (
    <div className="pp-quote">
      <button type="button" className="pp-btn-ghost" onClick={() => (step === 1 ? pp.openListing(origin.id) : pp.setView({ name: "quote", step: (step - 1) as 1 | 2 }))}>
        ← {step === 1 ? "Exit" : "Back"}
      </button>
      <ol className="pp-steps" aria-label="Quote steps">
        {STEPS.map((label, index) => {
          const n = index + 1;
          const cls = n === step ? "on" : n < step ? "done" : "";
          return (
            <li key={label} className={cls} aria-current={n === step ? "step" : undefined}>
              <span>{n < step ? "✓" : n}</span>
              {label}
            </li>
          );
        })}
      </ol>
      <p className="pp-eyebrow">Step {step} of 3</p>

      {step === 1 && (
        <>
          <h1>Tell us about your event</h1>
          <p className="pp-lede">Four facts. The rest can wait until a vendor replies.</p>
          <div className="pp-going">
            <img src={origin.photos[0]} alt="" />
            <div>
              <p>This request goes to</p>
              <strong>{vendor.name}</strong>
              <p>
                {origin.name} · {packagePrice(origin)}
              </p>
            </div>
          </div>
          <div className="pp-form-grid">
            <label className="pp-field">
              <span>Date</span>
              <DateField value={draft.date} min={CLOCK_DATE} onChange={(iso) => pp.patchDraft({ date: iso })} />
            </label>
            <label className="pp-field">
              <span>Guests</span>
              <input
                type="number"
                min={1}
                inputMode="numeric"
                value={draft.guests}
                onChange={(event) => pp.patchDraft({ guests: event.target.value })}
              />
            </label>
            <label className="pp-field">
              <span>Area</span>
              <select value={draft.emirate} onChange={(event) => pp.patchDraft({ emirate: event.target.value as Draft["emirate"] })}>
                <option value="">Choose an emirate</option>
                {EMIRATES.map((emirate) => (
                  <option key={emirate} value={emirate}>
                    {emirate}
                  </option>
                ))}
              </select>
            </label>
            <label className="pp-field">
              <span>Budget</span>
              <select value={draft.budget} onChange={(event) => pp.patchDraft({ budget: event.target.value as Draft["budget"] })}>
                <option value="">Choose a budget</option>
                {BUDGETS.map((band) => (
                  <option key={band.id} value={band.id}>
                    {band.label}
                  </option>
                ))}
              </select>
            </label>
          </div>
          <p className="pp-lock">After you send, the date and the emirate lock. You cannot change them on this request.</p>
          {draft.date && draft.date < CLOCK_DATE && <p className="pp-warn">That date is before {formatDay(CLOCK_DATE)}.</p>}
          {draft.date && origin.booked.includes(draft.date) && (
            <p className="pp-warn">
              {origin.name} is marked booked on {formatDay(draft.date)}. You can still send, and the vendor will confirm.
            </p>
          )}
          {missing.length > 0 && <p className="pp-note">Still needed: {missing.join(", ")}.</p>}
          <div className="pp-actions">
            <button
              type="button"
              className="pp-btn"
              disabled={missing.length > 0 || draft.date < CLOCK_DATE}
              onClick={() => pp.setView({ name: "quote", step: 2 })}
            >
              Continue
            </button>
          </div>
        </>
      )}

      {step === 2 && (
        <>
          <h1>Who should quote</h1>
          <p className="pp-lede">
            You can send this to 5 vendors. {draft.packageIds.length} selected. {vendor.name} is already included.
          </p>
          {draft.packageIds.map((id) => {
            const pkg = packageOf(id);
            const biz = vendorOf(pkg.vendorId);
            const guests = Number(draft.guests);
            const tight = Number.isFinite(guests) && !fitsGuests(pkg, guests);
            return (
              <div key={id} className="pp-vendor-row">
                <img src={pkg.photos[0]} alt="" />
                <div>
                  <strong>{biz.name}</strong>
                  <p>
                    {pkg.name} · {packagePrice(pkg)}
                  </p>
                  <p className="pp-reply">Usually replies in {biz.replyHours} hour{biz.replyHours === 1 ? "" : "s"}.</p>
                  {tight && <p className="pp-warn">This package does not list room for {draft.guests} guests.</p>}
                </div>
                <button
                  type="button"
                  className="pp-btn-ghost"
                  disabled={draft.packageIds.length < 2}
                  onClick={() => pp.removeDraftPackage(id)}
                >
                  Remove
                </button>
              </div>
            );
          })}
          <div className="pp-actions">
            <button type="button" className="pp-gradient" disabled={extra.length === 0} onClick={pp.addSimilar}>
              {extra.length === 0
                ? "No similar vendor fits these guests"
                : `Also send to ${Math.min(4, extra.length)} similar vendor${extra.length === 1 ? "" : "s"}`}
            </button>
            <button type="button" className="pp-btn" onClick={() => pp.setView({ name: "quote", step: 3 })}>
              Continue
            </button>
          </div>
        </>
      )}

      {step === 3 && (
        <>
          <h1>Ready to send?</h1>
          <p className="pp-lede">Check the brief. Each vendor has their own reply time.</p>
          <div className="pp-split">
            <section className="pp-panel">
              <h2>Event</h2>
              <p>{formatDay(draft.date)}</p>
              <p>{draft.guests} guests · {draft.emirate}</p>
              <p>{draft.budget ? budgetById(draft.budget).label : ""}</p>
              <button type="button" className="pp-btn-ghost" onClick={() => pp.setView({ name: "quote", step: 1 })}>
                Edit
              </button>
            </section>
            <section className="pp-panel">
              <h2>Products & Services · {draft.packageIds.length}</h2>
              {draft.packageIds.map((id) => {
                const pkg = packageOf(id);
                return (
                  <p key={id}>
                    {vendorOf(pkg.vendorId).name} · {pkg.name}
                  </p>
                );
              })}
              <button type="button" className="pp-btn-ghost" onClick={() => pp.setView({ name: "quote", step: 2 })}>
                Edit
              </button>
            </section>
          </div>
          <ul className="pp-list">
            {draft.packageIds.map((id) => {
              const biz = vendorOf(packageOf(id).vendorId);
              return (
                <li key={id}>
                  {biz.name} usually replies in {biz.replyHours} hour{biz.replyHours === 1 ? "" : "s"}.
                </li>
              );
            })}
          </ul>
          <p className="pp-lock">After you send, the date and the emirate lock. You cannot change them on this request.</p>
          <label className="pp-field" style={{ marginTop: 14 }}>
            <span>Phone number</span>
            <input
              type="tel"
              inputMode="tel"
              placeholder="+971 50 000 0000"
              value={draft.phone}
              onChange={(event) => pp.patchDraft({ phone: event.target.value })}
            />
          </label>
          <label className="pp-checkline">
            <input type="checkbox" checked={draft.consent} onChange={(event) => pp.patchDraft({ consent: event.target.checked })} />
            <span>I accept the terms, and vendors can reply on WhatsApp. My number stays private until I accept a quote.</span>
          </label>
          {(!phoneOk(draft.phone) || !draft.consent) && (
            <p className="pp-note">Add a UAE mobile number and accept the terms to send.</p>
          )}
          <div className="pp-actions">
            <button type="button" className="pp-btn" disabled={!phoneOk(draft.phone) || !draft.consent} onClick={pp.sendRequest}>
              Send request
            </button>
          </div>
        </>
      )}
    </div>
  );
}

function missingFields(draft: Draft): string[] {
  const missing: string[] = [];
  if (!draft.date) missing.push("a date");
  const guests = Number(draft.guests);
  if (!draft.guests || !Number.isFinite(guests) || guests < 1) missing.push("guests");
  if (!draft.emirate) missing.push("an emirate");
  if (!draft.budget) missing.push("a budget");
  return missing;
}
