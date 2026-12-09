"use client";

import { useState } from "react";
import { AGENTS, COMMUNITIES, agencyName, agentName, buildingName, communityName } from "./data";
import {
  bathsLabel,
  bedsLabel,
  confirmedRelative,
  formatNumber,
  homesLabel,
  listedLabel,
} from "./format";
import { usePf } from "./pf-context";
import { BANNER, FACES, galleryFor } from "./photos";
import type { Community, Listing } from "./types";

const WEEK = 24 * 7;

const CHIP_ORDER: Community[] = ["jvc", "business-bay", "downtown", "marina"];

function Price({ amount }: { amount: number }) {
  const { lang, t } = usePf();
  const n = formatNumber(amount);
  if (lang === "ar") {
    return (
      <span className="pf-price-row">
        <bdi dir="ltr">{n}</bdi> {t.yearly}
      </span>
    );
  }
  return (
    <span className="pf-price-row">
      {t.aed} <bdi dir="ltr">{n}</bdi> {t.yearly}
    </span>
  );
}

export default function SearchView() {
  const pf = usePf();
  const { t, lang, listings, community, query, verifiedOnly, confirmedWeek, superOnly, sort } = pf;
  const ar = lang === "ar";

  const base = listings.filter((listing) => {
    if (listing.status !== "active") return false;
    const agent = AGENTS[listing.agentId];
    if (verifiedOnly && !listing.verified) return false;
    if (superOnly && !agent.superAgent) return false;
    if (confirmedWeek && listing.confirmedHoursAgo > WEEK) return false;
    return matchesQuery(listing, query);
  });

  const inCommunity = base.filter((listing) => community === "all" || listing.community === community);
  const spotlight = inCommunity.filter((listing) => listing.placement === "spotlight").sort(bySort(sort));
  const organic = inCommunity.filter((listing) => listing.placement === "organic").sort(bySort(sort));
  const title = community === "all" ? (ar ? "شقق للإيجار في دبي" : "Apartments & Flats for rent in Dubai") : t.rentIn(communityName(community, lang));
  const countText = homesLabel(inCommunity.length, lang);
  const sampleSize = listings.length;

  return (
    <div>
      <div className="pf-hero">
        <img className="pf-hero-photo" src={BANNER} alt="" />
        <div className="pf-searchcard">
          <h1 id="pf-title" className="pf-search-title" tabIndex={-1}>
            {title}
            <span className="pf-search-count" aria-live="polite">
              {countText}
            </span>
          </h1>
          <p className="pf-sample">{t.sampleNote(sampleSize)}</p>
          <div className="pf-searchbox">
            <span className="pf-loc-chip">
              {ar ? "دبي" : "Dubai"}
              <button type="button" aria-label={t.clearSearch} onClick={() => pf.setQuery("")}>
                ×
              </button>
            </span>
            <label className="pf-sr" htmlFor="pf-q">
              {t.searchLabel}
            </label>
            <input id="pf-q" value={query} placeholder={t.searchPlaceholder} onChange={(event) => pf.setQuery(event.target.value)} />
            <span className="pf-search-ico" aria-hidden="true">
              <SearchIcon />
            </span>
          </div>
          <div className="pf-pillrow">
            <div className="pf-pill-cluster">
              <button type="button" className="pf-pill pf-pill-static" disabled title={t.notInConcept}>{ar ? "إيجار" : "Rent"} ▾</button>
              <button type="button" className="pf-pill pf-pill-static" disabled title={t.notInConcept}>{ar ? "شقة" : "Apartment"} ▾</button>
              <button type="button" className="pf-pill pf-pill-static" disabled title={t.notInConcept}>{ar ? "غرف وحمامات" : "Beds & Baths"} ▾</button>
              <button type="button" className="pf-pill pf-pill-static" disabled title={t.notInConcept}>{ar ? "السعر" : "Price"} ▾</button>
              <button type="button" className="pf-pill" aria-pressed={verifiedOnly} onClick={() => pf.setVerifiedOnly(!verifiedOnly)}>
                {t.verifiedOnly}
              </button>
              <button type="button" className="pf-pill" aria-pressed={confirmedWeek} onClick={() => pf.setConfirmedWeek(!confirmedWeek)}>
                {t.confirmedWeek}
              </button>
              <button type="button" className="pf-pill" aria-pressed={superOnly} onClick={() => pf.setSuperOnly(!superOnly)}>
                {t.superAgent}
              </button>
            </div>
            <div className="pf-pill-tools">
              <div className="pf-seg pf-seg-sort" role="group" aria-label={t.sortLabel}>
                <button type="button" aria-pressed={sort === "confirmed"} onClick={() => pf.setSort("confirmed")}>
                  {t.sortConfirmed}
                </button>
                <button type="button" aria-pressed={sort === "price"} onClick={() => pf.setSort("price")}>
                  {t.sortPrice}
                </button>
              </div>
              <button type="button" className="pf-map" disabled title={t.notInConcept}>
                {ar ? "الخريطة" : "Map"}
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="pf-areas" role="group" aria-label={t.allAreas}>
        {CHIP_ORDER.map((id) => {
          const row = COMMUNITIES.find((item) => item.id === id)!;
          return (
            <button key={id} type="button" className="pf-area" aria-pressed={community === id} onClick={() => pf.setCommunity(community === id ? "all" : id)}>
              {ar ? row.ar : row.en}
              <bdi dir="ltr">{formatNumber(base.filter((listing) => listing.community === id).length)}</bdi>
            </button>
          );
        })}
      </div>

      {inCommunity.length === 0 ? (
        <div className="pf-empty">
          <h2 className="pf-h2">{t.emptyTitle}</h2>
          <p className="pf-help">{t.emptyBody}</p>
          <button type="button" className="pf-btn pf-btn-primary" onClick={pf.clearFilters}>
            {t.clearFilters}
          </button>
        </div>
      ) : (
        <>
          {spotlight.length > 0 && (
            <section className="pf-section pf-section-paid" aria-label={t.paidTitle}>
              <h2 className="pf-kicker">{t.paidTitle}</h2>
              <p className="pf-help">{t.paidHelp}</p>
              <ul className="pf-list">
                {spotlight.map((listing) => (
                  <li key={listing.id}>
                    <Card listing={listing} />
                  </li>
                ))}
              </ul>
            </section>
          )}
          <section className="pf-section" aria-label={sort === "price" ? t.organicPriceTitle : t.organicTitle}>
            <h2 className="pf-kicker">{sort === "price" ? t.organicPriceTitle : t.organicTitle}</h2>
            <p className="pf-help">{sort === "price" ? t.organicPriceHelp : t.organicHelp}</p>
            {organic.length === 0 ? (
              <p className="pf-help">{t.noOrganic}</p>
            ) : (
              <ul className="pf-list">
                {organic.map((listing) => (
                  <li key={listing.id}>
                    <Card listing={listing} />
                  </li>
                ))}
              </ul>
            )}
          </section>
        </>
      )}
    </div>
  );
}

function Card({ listing }: { listing: Listing }) {
  const pf = usePf();
  const { t, lang, sheet } = pf;
  const ar = lang === "ar";
  const agent = AGENTS[listing.agentId];
  const confirmed = confirmedRelative(listing.confirmedHoursAgo, lang);
  const building = buildingName(listing, lang);
  const photos = galleryFor(listing.ref);
  const [frame, setFrame] = useState(0);
  const [saved, setSaved] = useState(false);
  const trustOpen = sheet?.kind === "trust" && sheet.id === listing.id ? sheet.badge : null;
  const facts = [
    listing.furnished ? (ar ? "مفروش بالكامل" : "Fully Furnished") : ar ? "غير مفروش" : "Unfurnished",
    listing.parking ? (ar ? "مع موقف" : "w/ Parking") : null,
    ar ? "دفع مرن" : "Flexible payment",
  ].filter(Boolean);

  return (
    <article className="pf-card">
      <div className="pf-media-wrap">
        <button type="button" className="pf-media" onClick={() => pf.openListing(listing.id)} aria-label={t.openListing(building, listing.ref)}>
          <img src={photos[frame]} alt="" />
        </button>
        <div className="pf-photo-badges">
          {listing.verified && (
            <button type="button" className="pf-photo-pill" aria-pressed={trustOpen === "verified"} onClick={() => pf.openTrust(listing.id, "verified")}>
              <CheckIcon />
              {t.badgeVerified}
            </button>
          )}
          {listing.placement === "spotlight" && <span className="pf-photo-pill dark">{t.badgePaid}</span>}
        </div>
        <button type="button" className="pf-heart" aria-label={ar ? "حفظ" : "Save"} aria-pressed={saved} onClick={() => setSaved(!saved)}>
          {saved ? "♥" : "♡"}
        </button>
        <button type="button" className="pf-floor-tag" onClick={() => pf.openFloor(listing.id)}>
          <PlanIcon />
          {t.floorPlan}
        </button>
        <div className="pf-dots">
          {photos.map((_, index) => (
            <button
              key={index}
              type="button"
              className={index === frame ? "on" : ""}
              aria-label={ar ? `الصورة ${index + 1} من ${photos.length}` : `Photo ${index + 1} of ${photos.length}`}
              aria-pressed={index === frame}
              onClick={() => setFrame(index)}
            />
          ))}
        </div>
      </div>
      <div className="pf-body">
        <div className="pf-card-top">
          <span className="pf-listed">{listedLabel(listing.listedDaysAgo, lang)}</span>
          <span className="pf-card-top-end">
            <span className="pf-agency">{agencyName(listing.agentId, lang)}</span>
            {listing.premium ? <span className="pf-premium">{t.badgePremium}</span> : null}
          </span>
        </div>
        <button type="button" className="pf-open" onClick={() => pf.openListing(listing.id)}>
          <p className="pf-price">
            <Price amount={listing.price} />
          </p>
          <p className="pf-facts">{facts.join(ar ? " | " : " | ")}</p>
          <p className="pf-statusline">
            {listing.priceDrop ? <span className="pf-drop">{t.priceDrop(listing.priceDrop)}</span> : null}
            <span className={confirmed.tone === "warn" ? "pf-date-warn" : "pf-date-ok"}>{confirmed.text}</span>
          </p>
          <p className="pf-specs">
            <span>{bedsLabel(listing.beds, lang)}</span>
            <span className="pf-dotsep" aria-hidden="true" />
            <span>{bathsLabel(listing.baths, lang)}</span>
            <span className="pf-dotsep" aria-hidden="true" />
            <span>
              {ar ? "المساحة" : "Area"}: <bdi dir="ltr">{formatNumber(listing.sqft)} {ar ? "قدم²" : "ft²"}</bdi>
            </span>
            <span className="pf-dotsep" aria-hidden="true" />
            <span>{t.apartment}</span>
          </p>
          <p className="pf-place">
            {building}, {communityName(listing.community, lang)} · <bdi dir="ltr">{listing.ref}</bdi>
          </p>
        </button>
        <div className="pf-card-foot">
          <div className="pf-agent-line">
            <img className="pf-face" src={FACES[listing.agentId]} alt="" />
            <div>
              {agent.superAgent && (
                <button type="button" className="pf-super" aria-pressed={trustOpen === "super"} onClick={() => pf.openTrust(listing.id, "super")}>
                  {t.badgeSuper}
                </button>
              )}
              <span className="pf-agent-name">{agentName(listing.agentId, lang)}</span>
            </div>
          </div>
          <div className="pf-card-actions">
            <button type="button" className="pf-btn pf-btn-call" onClick={() => pf.openEnquire(listing.id, "call")}>
              {t.call}
            </button>
            <button type="button" className="pf-btn pf-btn-wa" onClick={() => pf.openEnquire(listing.id, "whatsapp")}>
              {t.whatsapp}
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}

function bySort(sort: "confirmed" | "price") {
  return (a: Listing, b: Listing) => {
    if (sort === "price") return a.price - b.price || a.ref.localeCompare(b.ref);
    return a.confirmedHoursAgo - b.confirmedHoursAgo || a.ref.localeCompare(b.ref);
  };
}

function matchesQuery(listing: Listing, query: string): boolean {
  const q = query.trim().toLowerCase();
  if (!q) return true;
  const agent = AGENTS[listing.agentId];
  const community = COMMUNITIES.find((row) => row.id === listing.community);
  return [listing.ref, listing.buildingEn, listing.buildingAr, listing.permit, agent.nameEn, agent.nameAr, agent.agencyEn, agent.agencyAr, community?.en, community?.ar]
    .join("\n")
    .toLowerCase()
    .includes(q);
}

function CheckIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
      <path d="M2.2 6.2 4.7 8.7 9.8 3.4" fill="none" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function PlanIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
      <rect x="1.5" y="1.5" width="9" height="9" rx="1" fill="none" stroke="#fff" strokeWidth="1.2" />
      <path d="M1.5 5h9M5 1.5v9" stroke="#fff" strokeWidth="1.2" />
    </svg>
  );
}

function SearchIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 18 18" fill="none" aria-hidden="true">
      <circle cx="8" cy="8" r="5.25" stroke="currentColor" strokeWidth="1.6" />
      <path d="M12 12.5L15.5 16" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}
