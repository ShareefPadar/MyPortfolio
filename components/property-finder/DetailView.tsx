"use client";

import { useEffect, useState } from "react";
import { AGENTS, agencyName, agentName, buildingName, communityName } from "./data";
import {
  areaLabel,
  bathsLabel,
  bedsLabel,
  chequesLabel,
  confirmedDate,
  confirmedRelative,
  formatIsoDate,
  formatNumber,
  languagesLabel,
  listedAgo,
  listedDate,
  ratingLabel,
  replyLabel,
  shortAgo,
} from "./format";
import { ListingArt } from "./illustrations";
import { usePf } from "./pf-context";
import { Tracker } from "./Sheets";
import type { Scene } from "./types";

const SCENES: Scene[] = ["living", "bed", "skyline"];

export default function DetailView() {
  const pf = usePf();
  const { t, lang, listings, activeId, sheet } = pf;
  const listing = listings.find((item) => item.id === activeId);
  const [photo, setPhoto] = useState(0);

  useEffect(() => {
    setPhoto(0);
  }, [activeId]);

  if (!listing) {
    return (
      <div>
        <button type="button" className="pf-back" onClick={pf.backToSearch}>
          <span className="pf-dir" aria-hidden="true">
            ←
          </span>
          {t.backToSearch}
        </button>
        <h1 id="pf-title" className="pf-h1" tabIndex={-1}>
          {t.emptyTitle}
        </h1>
      </div>
    );
  }

  const agent = AGENTS[listing.agentId];
  const building = buildingName(listing, lang);
  const scenes = [0, 1, 2].map((step) => SCENES[(listing.tone + step) % 3]);
  const confirmed = confirmedRelative(listing.confirmedHoursAgo, lang);
  const trustOpen = sheet?.kind === "trust" && sheet.id === listing.id ? sheet.badge : null;
  const inactive = listing.status !== "active";

  return (
    <div>
      <button type="button" className="pf-back" onClick={pf.backToSearch}>
        <span className="pf-dir" aria-hidden="true">
          ←
        </span>
        {t.backToSearch}
      </button>
      <div className="pf-detail">
        <div className="pf-gallery">
          <div className="pf-gallery-frame">
            <ListingArt scene={scenes[photo]} tone={listing.tone} fit="meet" />
            <span className="pf-illus-tag">{t.illustration}</span>
          </div>
          <div className="pf-gallery-nav">
            <button type="button" className="pf-icon-btn" onClick={() => setPhoto((n) => (n + 2) % 3)} aria-label={t.photoPrev}>
              <span className="pf-dir" aria-hidden="true">
                ‹
              </span>
            </button>
            <span>
              {lang === "ar" ? (
                <>
                  صورة <bdi dir="ltr">{photo + 1}</bdi> من <bdi dir="ltr">3</bdi>
                </>
              ) : (
                <>
                  Photo {photo + 1} of 3
                </>
              )}
            </span>
            <button type="button" className="pf-icon-btn" onClick={() => setPhoto((n) => (n + 1) % 3)} aria-label={t.photoNext}>
              <span className="pf-dir" aria-hidden="true">
                ›
              </span>
            </button>
          </div>
        </div>

        <div className="pf-detail-main">
          <h1 id="pf-title" className="pf-h1" tabIndex={-1}>
            {building}
          </h1>
          <p className="pf-place">
            {communityName(listing.community, lang)} · <bdi dir="ltr">{listing.ref}</bdi>
          </p>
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
          {listing.priceDrop ? <p className="pf-drop">{t.priceDrop(listing.priceDrop)}</p> : null}
          {inactive && <p className="pf-banner">{listing.status === "rented" ? t.removedBanner : t.pausedBanner}</p>}

          <section className="pf-panel">
            <div className="pf-split">
              <h2 className="pf-panel-title">{t.trustAndLicence}</h2>
              {!inactive && (
                <button type="button" className="pf-link" onClick={() => pf.openReport(listing.id)}>
                  {t.report}
                </button>
              )}
            </div>
            <div className="pf-badges">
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
              {listing.placement === "spotlight" && <span className="pf-badge pf-badge-paid">{t.badgePaid}</span>}
            </div>
            <dl className="pf-meta">
              <div>
                <dt>{t.listedWord}</dt>
                <dd>
                  <bdi dir="ltr">{listedDate(listing.listedDaysAgo, lang)}</bdi>
                  <span className="pf-muted"> · {listedAgo(listing.listedDaysAgo, lang)}</span>
                </dd>
              </div>
              <div>
                <dt>{t.confirmedWord}</dt>
                <dd>
                  <bdi dir="ltr">{confirmedDate(listing.confirmedHoursAgo, lang)}</bdi>
                  <span className="pf-muted"> · {shortAgo(listing.confirmedHoursAgo, lang)}</span>
                </dd>
              </div>
            </dl>
            {confirmed.tone === "warn" && <p className="pf-date-warn">{confirmed.text}</p>}
            <h3 className="pf-panel-title">{t.licenceTitle}</h3>
            <dl className="pf-licence">
              <div className="pf-licence-row">
                <dt>{t.brokerLicence}</dt>
                <dd>
                  <bdi dir="ltr">{agent.brokerLicence}</bdi>
                </dd>
              </div>
              <div className="pf-licence-row">
                <dt>{t.agentLicence}</dt>
                <dd>
                  <bdi dir="ltr">{agent.agentLicence}</bdi>
                </dd>
              </div>
              <div className="pf-licence-row">
                <dt>{t.permit}</dt>
                <dd>
                  <bdi dir="ltr">{listing.permit}</bdi>
                </dd>
              </div>
            </dl>
          </section>

          {listing.report?.bySession && (
            <section className="pf-panel">
              <h2 className="pf-panel-title">{t.reportStatus}</h2>
              <Tracker stage={listing.report.stage} />
            </section>
          )}

          {listing.contact && (
            <p className="pf-outcome">
              {t.yourCheck}: {t.answers[listing.contact]}
            </p>
          )}

          <section className="pf-panel">
            <h2 className="pf-panel-title">{t.propertyDetails}</h2>
            <dl className="pf-specs-grid">
              <div className="pf-spec-item">
                <dt>{t.propertyType}</dt>
                <dd>{t.apartment}</dd>
              </div>
              <div className="pf-spec-item">
                <dt>{t.bedrooms}</dt>
                <dd>{bedsLabel(listing.beds, lang)}</dd>
              </div>
              <div className="pf-spec-item">
                <dt>{t.bathrooms}</dt>
                <dd>{bathsLabel(listing.baths, lang)}</dd>
              </div>
              <div className="pf-spec-item">
                <dt>{t.area}</dt>
                <dd>
                  <bdi dir="ltr">{areaLabel(listing.sqft, lang)}</bdi>
                </dd>
              </div>
              <div className="pf-spec-item">
                <dt>{t.furnishing}</dt>
                <dd>{listing.furnished ? t.furnished : t.unfurnished}</dd>
              </div>
              <div className="pf-spec-item">
                <dt>{t.cheques}</dt>
                <dd>{chequesLabel(listing.cheques, lang)}</dd>
              </div>
              <div className="pf-spec-item">
                <dt>{t.availableFrom}</dt>
                <dd>
                  <bdi dir="ltr">{formatIsoDate(listing.availableFrom, lang)}</bdi>
                </dd>
              </div>
              <div className="pf-spec-item">
                <dt>{t.parking}</dt>
                <dd>{listing.parking ? t.parkingYes : t.parkingNo}</dd>
              </div>
            </dl>
            <button type="button" className="pf-btn pf-btn-ghost" onClick={() => pf.openFloor(listing.id)}>
              {t.floorPlan}
            </button>
          </section>
        </div>

        <aside className="pf-aside">
          <section className="pf-panel pf-agent">
            <div className="pf-agent-head">
              <span className="pf-avatar" style={{ background: agent.color }} aria-hidden="true">
                {agent.initials}
              </span>
              <div>
                <p className="pf-agent-name">{agentName(listing.agentId, lang)}</p>
                <p className="pf-muted">{agencyName(listing.agentId, lang)}</p>
              </div>
            </div>
            {agent.superAgent && (
              <button type="button" className="pf-badge pf-badge-super" onClick={() => pf.openTrust(listing.id, "super")}>
                {t.badgeSuper}
              </button>
            )}
            <p className="pf-muted">{ratingLabel(agent.rating, agent.reviews, lang)}</p>
            <p className="pf-muted">
              {t.languages}: {languagesLabel(lang)}
            </p>
            <p className="pf-muted">{replyLabel(agent.replyMin, lang)}</p>
            <div className="pf-aside-actions">
              <button type="button" className="pf-btn pf-btn-ghost pf-btn-block" onClick={() => pf.openEnquire(listing.id, "call")}>
                {t.call}
              </button>
              <button type="button" className="pf-btn pf-btn-wa pf-btn-block" onClick={() => pf.openEnquire(listing.id, "whatsapp")}>
                {t.enquireWa}
              </button>
            </div>
          </section>
        </aside>
      </div>

      <div className="pf-mobile-actions">
        <button type="button" className="pf-btn pf-btn-ghost pf-btn-block" onClick={() => pf.openEnquire(listing.id, "call")}>
          {t.call}
        </button>
        <button type="button" className="pf-btn pf-btn-wa pf-btn-block" onClick={() => pf.openEnquire(listing.id, "whatsapp")}>
          {t.enquireWa}
        </button>
      </div>
    </div>
  );
}
