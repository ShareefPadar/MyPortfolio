"use client";

import { Card } from "./BrowseView";
import { PACKAGES } from "./data";
import { categoryLabel, formatDay, leadFit, organicRank, planOf, vendorOf } from "./logic";
import { usePp } from "./pp-context";
import type { SortKey } from "./types";

const SORTS: { key: SortKey; label: string }[] = [
  { key: "rating", label: "Google rating (default)" },
  { key: "price", label: "Price, low to high" },
  { key: "reply", label: "Reply time" },
];

/**
 * The vendor's own listing: how it looks to a host, which plan it is on,
 * what the plan buys, where it ranks, and whether its leads fit.
 */
export default function VendorListing() {
  const pp = usePp();
  const vendor = vendorOf(pp.vendorId);
  const packages = PACKAGES.filter((pkg) => pkg.vendorId === vendor.id);
  const plan = planOf(vendor);
  const category = categoryLabel(vendor.category).toLowerCase();

  const leads = pp.requests.flatMap((request) =>
    request.items.filter((item) => item.vendorId === vendor.id).map((item) => ({ request, item, fit: leadFit(request, item) })),
  );
  const fitBoth = leads.filter(({ fit }) => fit.guests && fit.budget === true).length;
  const noPrice = leads.filter(({ fit }) => fit.budget === null).length;

  return (
    <div className="pp-own">
      <section>
        <p className="pp-eyebrow">How hosts see you</p>
        <p className="pp-help" style={{ marginTop: 4 }}>
          This is the card on the {category} page. Open it to see your listing as a host does.
        </p>
        <div style={{ marginTop: 10 }}>
          <Card group={{ vendor, packages }} wide />
        </div>
        <dl className="pp-rows" style={{ marginTop: 12 }}>
          <div>
            <dt>Verified</dt>
            <dd>
              {vendor.verified && vendor.verifiedOn
                ? `Yes. Licence checked ${formatDay(vendor.verifiedOn)}. Free on every plan.`
                : "Not yet. Send your trade licence and the check is free on every plan."}
            </dd>
          </div>
          <div>
            <dt>Prices</dt>
            <dd>
              {packages.filter((pkg) => pkg.price != null).length} of {packages.length} packages show a price with a unit.
            </dd>
          </div>
        </dl>
      </section>

      <section>
        <p className="pp-eyebrow">Your plan</p>
        <div className="pp-plans">
          <article className="pp-panel pp-plan" data-current={plan === "free" || undefined}>
            <h3>Free {plan === "free" && <span className="pp-tag">Your plan</span>}</h3>
            <ul className="pp-list">
              <li>Listed on the {category} page, ranked by the same rule as everyone</li>
              <li>Quote requests from hosts</li>
              <li>Verified badge once your licence is checked</li>
              <li>Edit your own prices, packages and offers</li>
            </ul>
          </article>
          <article className="pp-panel pp-plan" data-current={plan === "premium" || undefined}>
            <h3>Premium {plan === "premium" && <span className="pp-tag">Your plan</span>}</h3>
            <ul className="pp-list">
              <li>Everything in Free</li>
              <li>The Sponsored slot above the {category} list, labelled Sponsored</li>
              <li>A monthly read of lead fit and reply time against similar businesses</li>
            </ul>
            <p className="pp-fine" style={{ marginTop: 8 }}>
              Premium does not change your place in the list, and it does not buy the Verified badge.
            </p>
          </article>
        </div>
      </section>

      <section className="pp-panel">
        <p className="pp-eyebrow">Where you rank</p>
        {plan === "premium" ? (
          <p style={{ marginTop: 6 }}>
            You hold the Sponsored slot. Hosts see it above the list with a Sponsored label, and you are not repeated below it.
            Without the slot, you would sit here:
          </p>
        ) : (
          <p style={{ marginTop: 6 }}>
            The Sponsored slot sits above the list and is labelled. Below it, the host’s sort decides. Your place with no filters on:
          </p>
        )}
        <dl className="pp-rows">
          {SORTS.map(({ key, label }) => {
            const rank = organicRank(vendor.id, key);
            return (
              <div key={key}>
                <dt>{label}</dt>
                <dd>
                  {rank.position} of {rank.of}
                </dd>
              </div>
            );
          })}
        </dl>
        <p className="pp-fine" style={{ marginTop: 8 }}>
          Filters for date, guests, area and budget can hide you from a search. That is a host saying you do not fit.
        </p>
      </section>

      <section className="pp-panel">
        <p className="pp-eyebrow">Lead fit</p>
        {leads.length === 0 ? (
          <p style={{ marginTop: 6 }}>No requests yet. Send one from the Seeker view and it is counted here.</p>
        ) : (
          <>
            <p style={{ marginTop: 6 }}>
              {fitBoth} of {leads.length} {leads.length === 1 ? "request fits" : "requests fit"} your capacity and price.
              {noPrice > 0 &&
                ` ${noPrice} went to a package with no public price, so the budget could not be checked. A price on the listing makes this count possible.`}
            </p>
            <dl className="pp-rows">
              {leads.map(({ request, item, fit }) => (
                <div key={request.id}>
                  <dt>
                    {request.guests} guests · {formatDay(request.date)}
                  </dt>
                  <dd>
                    {fit.guests ? "Fits capacity" : "Outside capacity"}
                    {" · "}
                    {fit.budget === null ? "Price on request" : fit.budget ? "Fits budget" : "Outside budget"}
                    {" · "}
                    {item.quote ? "Quoted" : item.stage === "seen" ? "Seen" : "New"}
                  </dd>
                </div>
              ))}
            </dl>
          </>
        )}
      </section>
    </div>
  );
}
