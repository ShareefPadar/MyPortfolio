"use client";

import { useEffect, useState } from "react";
import { VENDORS } from "./data";
import { aed, budgetById, displayStage, formatDay, packageOf, priceLabel } from "./logic";
import { usePp } from "./pp-context";
import VendorListing from "./VendorListing";

export default function VendorView() {
  const pp = usePp();
  const mine = pp.requests.filter((request) => request.items.some((item) => item.vendorId === pp.vendorId));
  const request = mine.find((item) => item.id === pp.openRequestId) ?? mine[0] ?? null;
  const item = request?.items.find((row) => row.vendorId === pp.vendorId) ?? null;
  const pkg = item ? packageOf(item.packageId) : null;
  const [price, setPrice] = useState(pkg?.quotePrice ?? 0);
  const [tab, setTab] = useState<"requests" | "listing">("requests");

  useEffect(() => {
    if (pkg) setPrice(pkg.quotePrice);
  }, [pkg]);

  useEffect(() => {
    if (request && item && item.stage === "sent" && !item.quote) pp.markSeen(request.id, pp.vendorId);
    // Mark seen once per open request. markSeen is stable enough for this prototype
    // and must not retrigger the effect.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [request?.id, pp.vendorId]);

  return (
    <div>
      <h1 className="pp-h1" style={{ fontSize: 34 }}>
        Vendor
      </h1>
      <p className="pp-lede">You are one business. A quote you send shows on the seeker’s request.</p>
      <div className="pp-vendor-bar">
      <label className="pp-field" style={{ maxWidth: 320 }}>
        <span>Business</span>
        <select value={pp.vendorId} onChange={(event) => pp.chooseVendor(event.target.value)}>
          {VENDORS.map((vendor) => (
            <option key={vendor.id} value={vendor.id}>
              {vendor.name}
            </option>
          ))}
        </select>
      </label>
      <div className="pp-seg" role="group" aria-label="Vendor section">
        <button type="button" aria-pressed={tab === "requests"} onClick={() => setTab("requests")}>
          Requests{mine.length > 0 ? ` (${mine.length})` : ""}
        </button>
        <button type="button" aria-pressed={tab === "listing"} onClick={() => setTab("listing")}>
          Your listing
        </button>
      </div>
      </div>

      {tab === "listing" ? (
        <VendorListing />
      ) : (
      <div className="pp-vendor">
        <aside>
          <h2 style={{ marginTop: 18 }}>Requests</h2>
          {mine.length === 0 && <p className="pp-note">No requests for this business yet. Send one from the seeker view and it shows up here.</p>}
          {mine.map((row) => {
            const rowItem = row.items.find((entry) => entry.vendorId === pp.vendorId);
            const stage = rowItem ? displayStage(rowItem) : "sent";
            return (
              <button
                key={row.id}
                type="button"
                className="pp-request"
                aria-pressed={request?.id === row.id}
                onClick={() => pp.setOpenRequestId(row.id)}
              >
                <span>
                  <strong>
                    {row.guests} guests · {row.emirate}
                    {row.sample && <span className="pp-tag">Sample</span>}
                  </strong>
                  <span className="pp-meta">
                    {formatDay(row.date)} · {stage === "quoted" ? "Quote sent" : stage === "expired" ? "Quote expired" : stage === "seen" ? "Seen" : "New"}
                  </span>
                </span>
              </button>
            );
          })}
        </aside>

        <section className="pp-panel">
          {!request || !item || !pkg ? (
            <p>Choose a request.</p>
          ) : (
            <>
              <p className="pp-eyebrow">Brief</p>
              <h2 style={{ fontSize: 26, marginTop: 4 }}>
                {pkg.name}
              </h2>
              <dl className="pp-rows">
                <div>
                  <dt>Date</dt>
                  <dd>{formatDay(request.date)} · locked</dd>
                </div>
                <div>
                  <dt>Guests</dt>
                  <dd>{request.guests}</dd>
                </div>
                <div>
                  <dt>Emirate</dt>
                  <dd>{request.emirate} · locked</dd>
                </div>
                <div>
                  <dt>Budget</dt>
                  <dd>{budgetById(request.budget).label}</dd>
                </div>
                <div>
                  <dt>Package</dt>
                  <dd>
                    {pkg.name} · {pkg.capacityMin}–{pkg.capacityMax} guests
                  </dd>
                </div>
              </dl>
              <p className="pp-fine">The seeker’s phone stays hidden unless they accept your quote.</p>
              {request.acceptedVendorId === pp.vendorId && (
                <p className="pp-ok" style={{ marginTop: 10 }}>
                  They accepted. Their number is {request.phone}. Sample number.
                </p>
              )}

              {item.quote ? (
                <div className="pp-template">
                  <h3>Quote sent</h3>
                  <p className="pp-side-price" style={{ fontSize: 24 }}>
                    {priceLabel(item.quote.price, item.quote.unit)}
                  </p>
                  <p className="pp-meta">Valid until {formatDay(item.quote.validUntil)}.</p>
                </div>
              ) : (
                <div className="pp-template">
                  <h3>One-tap quote</h3>
                  <p className="pp-help">The package rate is filled in. Send it as it is, or change the price first.</p>
                  <label className="pp-price-edit">
                    <span className="pp-sr">Price</span>
                    <input
                      inputMode="numeric"
                      aria-label="Price in AED"
                      value={price > 0 ? price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",") : ""}
                      onChange={(event) => {
                        const digits = event.target.value.replace(/\D/g, "");
                        setPrice(digits ? Number(digits) : 0);
                      }}
                    />
                    <strong>{pkg.quoteUnit === "person" ? "per person" : pkg.quoteUnit === "hour" ? "per hour" : "per event"}</strong>
                  </label>
                  <ul className="pp-list">
                    {pkg.included.map((line) => (
                      <li key={line}>{line}</li>
                    ))}
                  </ul>
                  <p className="pp-meta">{pkg.deposit}</p>
                  <p className="pp-meta">{pkg.cancellation}</p>
                  <button
                    type="button"
                    className="pp-btn"
                    style={{ marginTop: 12 }}
                    disabled={!Number.isFinite(price) || price <= 0}
                    onClick={() => pp.sendVendorQuote(request.id, pp.vendorId, price)}
                  >
                    Send this quote · {aed(price || 0)}
                  </button>
                </div>
              )}
            </>
          )}
        </section>
      </div>
      )}
    </div>
  );
}
