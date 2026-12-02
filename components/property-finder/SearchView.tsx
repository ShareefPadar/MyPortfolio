"use client";

import { AGENTS, COMMUNITIES, agencyName, agentName, buildingName, communityName } from "./data";
import {
  areaLabel,
  bathsLabel,
  bedsLabel,
  confirmedRelative,
  formatNumber,
  homesLabel,
  listedLabel,
} from "./format";
import { ListingArt } from "./illustrations";
import { usePf } from "./pf-context";
import type { Community, Listing } from "./types";

const WEEK = 24 * 7;

function Price({ amount }: { amount: number }) {
  const { lang, t } = usePf();
  const n = formatNumber(amount);
  if (lang === "ar") {
    return (
      <span>
        <bdi dir="ltr">{n}</bdi> {t.yearly}
      </span>
    );
  }
  return (
    <span>
      {t.aed} <bdi dir="ltr">{n}</bdi> {t.yearly}
    </span>
  );
}

export default function SearchView() {
  const pf = usePf();
  const { t, lang, listings, community, query, verifiedOnly, confirmedWeek, superOnly, sort } = pf;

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
  const title = community === "all" ? t.rentDubai : t.rentIn(communityName(community, lang));

  const countFor = (id: Community | "all") =>
    base.filter((listing) => id === "all" || listing.community === id).length;

  return (
    <div>
      <h1 id="pf-title" className="pf-h1" tabIndex={-1}>
        {title}
      </h1>
      <p className="pf-sub">
        <span className="pf-live" aria-live="polite">
          {homesLabel(inCommunity.length, lang)}
        </span>
      </p>

      <div className="pf-search-wrap">
        <span className="pf-search-ico" aria-hidden="true">
          <SearchIcon />
        </span>
        <label className="pf-sr" htmlFor="pf-q">
          {t.searchLabel}
        </label>
        <input
          id="pf-q"
          className="pf-search"
          value={query}
          placeholder={t.searchPlaceholder}
          onChange={(event) => pf.setQuery(event.target.value)}
        />
        {query && (
          <button type="button" className="pf-search-clear" onClick={() => pf.setQuery("")} aria-label={t.clearSearch}>
            ×
          </button>
        )}
      </div>

      <div className="pf-chips" role="group" aria-label={t.allAreas}>
        <button type="button" className="pf-chip" aria-pressed={community === "all"} onClick={() => pf.setCommunity("all")}>
          {t.allAreas}
          <span className="pf-chip-count">
            <bdi dir="ltr">{countFor("all")}</bdi>
          </span>
        </button>
        {COMMUNITIES.map((row) => (
          <button
            key={row.id}
            type="button"
            className="pf-chip"
            aria-pressed={community === row.id}
            onClick={() => pf.setCommunity(row.id)}
          >
            {lang === "ar" ? row.shortAr : row.shortEn}
            <span className="pf-chip-count">
              <bdi dir="ltr">{countFor(row.id)}</bdi>
            </span>
          </button>
        ))}
      </div>

      <div className="pf-filters">
        <button type="button" className="pf-chip" aria-pressed={verifiedOnly} onClick={() => pf.setVerifiedOnly(!verifiedOnly)}>
          {t.verifiedOnly}
        </button>
        <button type="button" className="pf-chip" aria-pressed={confirmedWeek} onClick={() => pf.setConfirmedWeek(!confirmedWeek)}>
          {t.confirmedWeek}
        </button>
        <button type="button" className="pf-chip" aria-pressed={superOnly} onClick={() => pf.setSuperOnly(!superOnly)}>
          {t.superAgent}
        </button>
        <div className="pf-seg" role="group" aria-label={t.sortLabel}>
          <button type="button" aria-pressed={sort === "confirmed"} onClick={() => pf.setSort("confirmed")}>
            {t.sortConfirmed}
          </button>
          <button type="button" aria-pressed={sort === "price"} onClick={() => pf.setSort("price")}>
            {t.sortPrice}
          </button>
        </div>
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
              <h2 className="pf-kicker">
                <span className="pf-paid-dot" aria-hidden="true" />
                {t.paidTitle}
              </h2>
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
            <h2 className="pf-kicker">
              <span className="pf-fresh-dot" aria-hidden="true" />
              {sort === "price" ? t.organicPriceTitle : t.organicTitle}
            </h2>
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

const SCENES = ["living", "bed", "skyline"] as const;

function Card({ listing }: { listing: Listing }) {
  const pf = usePf();
  const { t, lang, sheet } = pf;
  const agent = AGENTS[listing.agentId];
  const confirmed = confirmedRelative(listing.confirmedHoursAgo, lang);
  const building = buildingName(listing, lang);
  const trustOpen = sheet?.kind === "trust" && sheet.id === listing.id ? sheet.badge : null;

  return (
    <article className="pf-card">
      <div className="pf-media-wrap">
        <button type="button" className="pf-media" onClick={() => pf.openListing(listing.id)} aria-label={t.openListing(building, listing.ref)}>
          <ListingArt scene={SCENES[listing.tone % 3]} tone={listing.tone} fit="meet" />
        </button>
        <div className="pf-photo-badges">
          {listing.placement === "spotlight" && <span className="pf-badge pf-badge-paid">{t.badgePaid}</span>}
          {listing.verified && (
            <button
              type="button"
              className="pf-badge pf-badge-verified"
              aria-pressed={trustOpen === "verified"}
              onClick={() => pf.openTrust(listing.id, "verified")}
            >
              {t.badgeVerified}
            </button>
          )}
        </div>
      </div>
      <div className="pf-body">
        <button type="button" className="pf-open" onClick={() => pf.openListing(listing.id)}>
          <p className="pf-dates">
            <span className="pf-date-stack">
              <span className="pf-listed">{listedLabel(listing.listedDaysAgo, lang)}</span>
              <span className={confirmed.tone === "warn" ? "pf-date-warn" : "pf-date-ok"}>{confirmed.text}</span>
            </span>
            {listing.premium ? <span className="pf-badge pf-badge-premium">{t.badgePremium}</span> : null}
          </p>
          <p className="pf-price">
            <Price amount={listing.price} />
          </p>
          {listing.priceDrop ? <p className="pf-drop">{t.priceDrop(listing.priceDrop)}</p> : null}
          <p className="pf-specs">
            <span>{bedsLabel(listing.beds, lang)}</span>
            <span aria-hidden="true">·</span>
            <span>{bathsLabel(listing.baths, lang)}</span>
            <span aria-hidden="true">·</span>
            <span>
              <bdi dir="ltr">{areaLabel(listing.sqft, lang)}</bdi>
            </span>
            <span aria-hidden="true">·</span>
            <span>{listing.furnished ? t.furnished : t.unfurnished}</span>
          </p>
          <p className="pf-place">
            {building} · {communityName(listing.community, lang)} · <bdi dir="ltr">{listing.ref}</bdi>
          </p>
        </button>
        <div className="pf-agent-line">
          <span>
            {agentName(listing.agentId, lang)} · {agencyName(listing.agentId, lang)}
          </span>
          {agent.superAgent && (
            <button
              type="button"
              className="pf-badge pf-badge-super"
              aria-pressed={trustOpen === "super"}
              onClick={() => pf.openTrust(listing.id, "super")}
            >
              {t.badgeSuper}
            </button>
          )}
        </div>
        <div className="pf-card-actions">
          <button type="button" className="pf-btn pf-btn-text" onClick={() => pf.openFloor(listing.id)}>
            {t.floorPlan}
          </button>
          <button type="button" className="pf-btn pf-btn-call" onClick={() => pf.openEnquire(listing.id, "call")}>
            {t.call}
          </button>
          <button type="button" className="pf-btn pf-btn-wa" onClick={() => pf.openEnquire(listing.id, "whatsapp")}>
            {t.whatsapp}
          </button>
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
  const hay = [
    listing.ref,
    listing.buildingEn,
    listing.buildingAr,
    listing.permit,
    agent.nameEn,
    agent.nameAr,
    agent.agencyEn,
    agent.agencyAr,
    community?.en,
    community?.ar,
    community?.shortEn,
    community?.shortAr,
  ]
    .join("\n")
    .toLowerCase();
  return hay.includes(q);
}

function SearchIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
      <circle cx="8" cy="8" r="5.25" stroke="currentColor" strokeWidth="1.6" />
      <path d="M12 12.5L15.5 16" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}
