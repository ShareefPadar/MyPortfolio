"use client";

import { useState } from "react";
import { CLOCK_DATE } from "./data";
import {
  currentOffers,
  expiredOffers,
  formatDay,
  packageOf,
  packagePrice,
  vendorOf,
} from "./logic";
import { usePp } from "./pp-context";

const PINS: Record<string, [number, number]> = {
  "Dubai Marina": [78, 118],
  Jumeirah: [118, 96],
  JBR: [64, 132],
  "Palm Jumeirah": [96, 72],
  "Business Bay": [156, 108],
  "Al Quoz": [150, 142],
  "Dubai Desert": [236, 148],
  "Abu Dhabi Corniche": [36, 158],
  "Al Barsha": [128, 150],
};

export default function ListingView() {
  const pp = usePp();
  const packageId = pp.view.name === "listing" ? pp.view.packageId : "";
  const pkg = packageId ? packageOf(packageId) : null;
  const [photo, setPhoto] = useState(0);
  const [date, setDate] = useState(pp.filters.date ?? "");
  const [checked, setChecked] = useState<string | null>(null);

  if (!pkg || pp.view.name !== "listing") return null;
  const vendor = vendorOf(pkg.vendorId);
  const live = currentOffers(pkg.offers);
  const old = expiredOffers(pkg.offers);
  const pin = PINS[pkg.area] ?? [160, 100];
  const saved = pp.saved.includes(vendor.id);

  return (
    <article>
      <nav className="pp-crumbs" aria-label="Breadcrumb">
        <button type="button" onClick={pp.goHome}>Explore</button>
        <span>/</span>
        <button type="button" onClick={() => pp.patchFilters({ category: pkg.category })}>
          {pkg.category === "venues" ? "Venues" : "Yachts"}
        </button>
        <span>/</span>
        <span>{vendor.name}</span>
      </nav>
      <h1 className="pp-h1" style={{ fontSize: 34 }}>
        {pkg.name}
      </h1>
      <p className="pp-by">
        by <button type="button">{vendor.name}</button>
        {" · "}
        {vendor.area}
      </p>
      <p className="pp-google">
        {vendor.googleRating != null ? (
          <>
            Google rating for the business: {vendor.googleRating} from {vendor.googleCount} reviews. This is not a review of this package.
          </>
        ) : (
          "No Google rating for this business yet."
        )}
      </p>
      {live.map((offer) => (
        <p key={offer.id} className="pp-offer">
          {offer.text}. Ends {formatDay(offer.ends)}.
        </p>
      ))}
      {old.length > 0 && (
        <p className="pp-fresh">
          Checked against {formatDay(CLOCK_DATE)}. {old.map((offer) => `${offer.text} ended on ${formatDay(offer.ends)}`).join(" ")}{" "}
          It is not shown as a current offer.
        </p>
      )}

      <ul className="pp-strip">
        <li>{packagePrice(pkg)}</li>
        <li>
          {pkg.capacityMin}–{pkg.capacityMax} guests
        </li>
        <li>{pkg.area}</li>
        <li>Usually replies in {vendor.replyHours} hour{vendor.replyHours === 1 ? "" : "s"}</li>
      </ul>

      <div className="pp-layout">
        <div>
          <div className="pp-gallery">
            <img src={pkg.photos[photo] ?? pkg.photos[0]} alt={`${pkg.name} at ${vendor.name}`} />
          </div>
          {pkg.photos.length > 1 && (
            <div className="pp-thumbs">
              {pkg.photos.map((src, index) => (
                <button key={src} type="button" aria-label={`Photo ${index + 1}`} aria-pressed={photo === index} onClick={() => setPhoto(index)}>
                  <img src={src} alt="" />
                </button>
              ))}
            </div>
          )}

          <section className="pp-sheet">
            <h2>What is included</h2>
            <ul className="pp-list">
              {pkg.included.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <dl className="pp-dl">
              <div>
                <dt>Capacity</dt>
                <dd>
                  {pkg.capacityMin} to {pkg.capacityMax} guests
                </dd>
              </div>
              <div>
                <dt>Deposit</dt>
                <dd>{pkg.deposit}</dd>
              </div>
              <div>
                <dt>Cancellation</dt>
                <dd>{pkg.cancellation}</dd>
              </div>
              <div>
                <dt>Verified</dt>
                <dd>
                  {vendor.verified ? (
                    <>
                      Verified means a UAE trade licence was checked for {vendor.name}, and recent Google reviews were read. It is not a
                      review of this package. Checked on {formatDay(vendor.verifiedOn ?? CLOCK_DATE)}.
                    </>
                  ) : (
                    "Not verified. A trade licence has not been checked for this business."
                  )}
                </dd>
              </div>
            </dl>
            <figure className="pp-map">
              <svg viewBox="0 0 320 180" role="img" aria-label={`Area map, ${pkg.area}`}>
                <rect width="320" height="180" fill="#e4eef6" />
                <path
                  d="M0 48 C 50 90, 90 30, 150 78 C 190 108, 210 50, 270 96 C 300 118, 320 90, 320 90 L 320 180 L 0 180 Z"
                  fill="#e7f0df"
                />
                <path
                  d="M0 48 C 50 90, 90 30, 150 78 C 190 108, 210 50, 270 96 C 300 118, 320 90, 320 90"
                  fill="none"
                  stroke="#7c5cff"
                  strokeWidth="2"
                />
                <circle cx={pin[0]} cy={pin[1]} r="7" fill="#ff5a5f" />
                <circle cx={pin[0]} cy={pin[1]} r="14" fill="none" stroke="#ff5a5f" strokeWidth="2" />
              </svg>
              <figcaption>
                {pkg.area}, {pkg.emirate}. The street address is shared after you accept a quote.
              </figcaption>
            </figure>
          </section>

          <section className="pp-sheet">
            <h2>Reviews of this package</h2>
            <p className="pp-fine">These are about {pkg.name}. They are not the Google reviews of the business.</p>
            {pkg.reviews.length === 0 && <p className="pp-note">No reviews of this package yet.</p>}
            {pkg.reviews.map((review) => (
              <article key={review.id} className="pp-review">
                <header>
                  <strong>
                    {review.name} · {review.occasion}
                  </strong>
                  <span>
                    {review.stars} star{review.stars === 1 ? "" : "s"} · {formatDay(review.date)}
                  </span>
                </header>
                <p>{review.text}</p>
              </article>
            ))}
          </section>
        </div>

        <aside className="pp-side">
          <p className="pp-side-price">{packagePrice(pkg)}</p>
          <p>
            {pkg.capacityMin}–{pkg.capacityMax} guests · {pkg.area}
          </p>
          <p className="pp-reply">
            Usually replies in {vendor.replyHours} hour{vendor.replyHours === 1 ? "" : "s"}.
          </p>
          <button type="button" className="pp-btn" onClick={() => pp.openQuote(pkg.id)}>
            Request a quote
          </button>
          <button type="button" className="pp-btn-line" onClick={() => pp.toggleSaved(vendor.id)}>
            {saved ? "Saved" : "Add to favourites"}
          </button>
          <div>
            <p className="pp-label">Is this date free?</p>
            <div className="pp-check">
              <input type="date" value={date} onChange={(event) => { setDate(event.target.value); setChecked(null); }} />
              <button type="button" className="pp-btn" onClick={() => setChecked(date || "none")}>
                Check
              </button>
            </div>
            {checked === "none" && <p className="pp-warn">Choose a date first.</p>}
            {checked && checked !== "none" && pkg.booked.includes(checked) && (
              <p className="pp-warn">Marked booked on {formatDay(checked)}. Pick another date, or send the request and let them confirm.</p>
            )}
            {checked && checked !== "none" && !pkg.booked.includes(checked) && (
              <p className="pp-ok">Free on {formatDay(checked)}. The vendor still confirms when you send a request.</p>
            )}
          </div>
          <p className="pp-fine">Your number stays private until you accept a quote.</p>
          <button type="button" className="pp-btn-ghost" onClick={() => pp.setDialog("concierge")}>
            Ask the concierge on WhatsApp
          </button>
        </aside>
      </div>

      <div className="pp-sticky">
        <button type="button" className="pp-btn" onClick={() => pp.openQuote(pkg.id)}>
          Request a quote
        </button>
        <button type="button" className="pp-btn-line" onClick={() => pp.setDialog("concierge")}>
          WhatsApp
        </button>
      </div>
    </article>
  );
}
