"use client";

import { useState } from "react";
import { HeartIcon, WhatsAppIcon } from "./bits";
import DateField from "./DateField";
import { BUDGETS } from "./data";
import { areasFor, categoryLabel, collect, countLine, formatDay, packagePrice, spendMatchesBand } from "./logic";
import { usePp } from "./pp-context";
import type { Group } from "./types";

export default function BrowseView() {
  const pp = usePp();
  const [query, setQuery] = useState("");
  const [showFilters, setShowFilters] = useState(false);
  const { filters } = pp;
  const result = collect(filters, pp.saved);
  const band = spendMatchesBand(filters.spendMin, filters.spendMax);
  const active =
    filters.guests != null ||
    filters.spendMin != null ||
    filters.spendMax != null ||
    filters.area != null ||
    filters.date != null ||
    filters.occasion != null ||
    filters.keyword != null ||
    filters.savedOnly;

  return (
    <div>
      <div className="pp-hero">
        <div>
          <p className="pp-kicker">UAE</p>
          <h1 className="pp-h1">{categoryLabel(filters.category)}</h1>
          <p className="pp-lede">Compare venues by guests, budget and reply time. Each business shows its packages with a price.</p>
          <p className="pp-count" aria-live="polite">
            Showing {countLine(filters.category, result.businesses, result.packages)}
          </p>
        </div>
        <aside className="pp-concierge">
          <h2>
            <WhatsAppIcon /> Need help choosing?
          </h2>
          <p>Tell the WhatsApp concierge what you need. They match you with vendors.</p>
          <button type="button" className="pp-btn-line" onClick={() => pp.setDialog("concierge")}>
            <WhatsAppIcon /> Let us choose for you
          </button>
          <p className="pp-fine">Free to use. In this concept, nothing is sent.</p>
        </aside>
      </div>

      <form
        className="pp-search"
        onSubmit={(event) => {
          event.preventDefault();
          pp.applySearch(query);
          setQuery("");
        }}
      >
        <label className="pp-sr" htmlFor="pp-q">
          Search vendors
        </label>
        <input
          id="pp-q"
          value={query}
          placeholder='Try "venue for 200 guests"'
          onChange={(event) => setQuery(event.target.value)}
        />
        <button type="submit">Search</button>
      </form>

      <div className="pp-tabs" role="group" aria-label="Category">
        <button type="button" aria-pressed={filters.category === "venues"} onClick={() => pp.patchFilters({ category: "venues" })}>
          Venues
        </button>
        <button type="button" aria-pressed={filters.category === "yachts"} onClick={() => pp.patchFilters({ category: "yachts" })}>
          Yachts
        </button>
      </div>

      <button type="button" className="pp-filter-toggle" aria-expanded={showFilters} aria-controls="pp-filters" onClick={() => setShowFilters(!showFilters)}>
        {showFilters ? "Hide filters" : "Filters"}
        {active && !showFilters ? <span className="pp-filter-n">On</span> : null}
      </button>
      <div id="pp-filters" className={`pp-filters ${showFilters ? "open" : ""}`}>
        <label className="pp-field">
          <span>Guests</span>
          <input
            type="number"
            min={1}
            inputMode="numeric"
            placeholder="Any"
            value={filters.guests ?? ""}
            onChange={(event) => {
              const value = event.target.value;
              pp.patchFilters({ guests: value === "" ? null : Math.max(1, Number(value) || 1) });
            }}
          />
        </label>
        <div className="pp-field">
          <span>Quick guests</span>
          <div className="pp-pills">
            {[50, 100, 200].map((guests) => (
              <button
                key={guests}
                type="button"
                className="pp-pill"
                aria-pressed={filters.guests === guests}
                onClick={() => pp.patchFilters({ guests: filters.guests === guests ? null : guests })}
              >
                {guests}
              </button>
            ))}
          </div>
        </div>
        <div className="pp-field">
          <span>Budget</span>
          <div className="pp-pills">
            {BUDGETS.map((item) => (
              <button key={item.id} type="button" className="pp-pill" aria-pressed={band === item.id} onClick={() => pp.setBudget(item.id)}>
                {item.label}
              </button>
            ))}
          </div>
        </div>
        <label className="pp-field">
          <span>Area</span>
          <select value={filters.area ?? ""} onChange={(event) => pp.patchFilters({ area: event.target.value || null })}>
            <option value="">Any area</option>
            {areasFor(filters.category).map((area) => (
              <option key={area} value={area}>
                {area}
              </option>
            ))}
          </select>
        </label>
        <label className="pp-field">
          <span>Date</span>
          <DateField value={filters.date ?? ""} onChange={(iso) => pp.patchFilters({ date: iso || null })} />
        </label>
        <label className="pp-field pp-tools">
          <span>Sort</span>
          <select value={filters.sort} onChange={(event) => pp.patchFilters({ sort: event.target.value as typeof filters.sort })}>
            <option value="price">Price</option>
            <option value="rating">Google rating</option>
            <option value="reply">Reply time</option>
          </select>
        </label>
      </div>

      {pp.searchNote && (
        <p className="pp-note">
          {pp.searchNote.read && <strong>{pp.searchNote.read} </strong>}
          {pp.searchNote.ignored && <span>Ignored: {pp.searchNote.ignored}.</span>}
        </p>
      )}

      {active && (
        <div className="pp-chips">
          {filters.guests != null && <Chip label={`${filters.guests} guests`} onClear={() => pp.patchFilters({ guests: null })} />}
          {(filters.spendMin != null || filters.spendMax != null) && (
            <Chip
              label={band ? BUDGETS.find((item) => item.id === band)?.label ?? "Budget" : `Under AED ${filters.spendMax ?? ""}`}
              onClear={() => pp.patchFilters({ spendMin: null, spendMax: null })}
            />
          )}
          {filters.area && <Chip label={filters.area} onClear={() => pp.patchFilters({ area: null })} />}
          {filters.date && <Chip label={formatDay(filters.date)} onClear={() => pp.patchFilters({ date: null })} />}
          {filters.occasion && <Chip label={filters.occasion} onClear={() => pp.patchFilters({ occasion: null })} />}
          {filters.keyword && <Chip label={filters.keyword} onClear={() => pp.patchFilters({ keyword: null })} />}
          {filters.savedOnly && <Chip label="Saved" onClear={() => pp.patchFilters({ savedOnly: false })} />}
          <button type="button" className="pp-btn-ghost" onClick={pp.clearFilters}>
            Clear filters
          </button>
        </div>
      )}

      {result.hiddenOnRequest > 0 && (
        <p className="pp-note">
          {result.hiddenOnRequest === 1
            ? "1 package with price on request is hidden while a budget is set."
            : `${result.hiddenOnRequest} packages with price on request are hidden while a budget is set.`}
        </p>
      )}

      {result.businesses === 0 ? (
        <div className="pp-empty" role="status">
          <h2>No vendors match</h2>
          <p>
            {filters.keyword
              ? `Nothing in this list matches “${filters.keyword}”.`
              : "Nothing in this list fits. Clear the filters, or tell the concierge what you need."}
          </p>
          <div className="pp-empty-actions">
            <button type="button" className="pp-btn" onClick={pp.clearFilters}>
              Clear filters
            </button>
            <button type="button" className="pp-btn-line" onClick={() => pp.setDialog("concierge")}>
              Ask the concierge
            </button>
          </div>
        </div>
      ) : (
        <>
          {result.sponsored && (
            <section className="pp-slot" aria-label="Sponsored">
              <h2>Sponsored</h2>
              <p className="pp-help">Paid placement. This business is not repeated in the list below.</p>
              <Card group={result.sponsored} wide />
            </section>
          )}
          <section aria-label="Results">
            <div className="pp-grid">
              {result.organic.map((group) => (
                <Card key={group.vendor.id} group={group} />
              ))}
            </div>
          </section>
        </>
      )}
    </div>
  );
}

function Chip({ label, onClear }: { label: string; onClear: () => void }) {
  return (
    <span className="pp-chip">
      {label}
      <button type="button" aria-label={`Remove ${label}`} onClick={onClear}>
        ×
      </button>
    </span>
  );
}

export function Card({ group, wide = false }: { group: Group; wide?: boolean }) {
  const pp = usePp();
  const { vendor, packages } = group;
  const saved = pp.saved.includes(vendor.id);
  const openFirst = () => pp.openListing(packages[0].id);
  return (
    <article className={`pp-card ${wide ? "pp-card-wide" : ""}`}>
      <div className="pp-media">
        <button type="button" className="pp-shot" onClick={openFirst} aria-label={`Open ${vendor.name}`}>
          <img src={packages[0].photos[0]} alt="" />
        </button>
        {vendor.sponsored && <span className="pp-flag">Sponsored</span>}
        <button
          type="button"
          className="pp-heart"
          aria-pressed={saved}
          aria-label={saved ? `Remove ${vendor.name} from saved` : `Save ${vendor.name}`}
          onClick={() => pp.toggleSaved(vendor.id)}
        >
          <HeartIcon filled={saved} />
        </button>
      </div>
      <div className="pp-body">
        <button type="button" className="pp-biz" onClick={openFirst}>
          {vendor.name}
        </button>
        <p className="pp-meta">
          {vendor.area}
          {" · "}
          {vendor.googleRating != null ? `Google ${vendor.googleRating} (${vendor.googleCount})` : "No Google rating yet"}
          {" · "}
          {vendor.verified ? "Verified" : "Not verified"}
        </p>
        <p className="pp-reply">Usually replies in {vendor.replyHours} hour{vendor.replyHours === 1 ? "" : "s"}.</p>
        {packages.map((pkg) => (
          <div key={pkg.id} className="pp-pkg">
            <div>
              <div className="pp-pkg-name">{pkg.name}</div>
              <div className="pp-pkg-cap">
                {pkg.capacityMin}–{pkg.capacityMax} guests
              </div>
            </div>
            <div className="pp-pkg-end">
              <div className="pp-pkg-price">{packagePrice(pkg)}</div>
              <button type="button" className="pp-link" onClick={() => pp.openListing(pkg.id)}>
                View
              </button>
            </div>
          </div>
        ))}
      </div>
    </article>
  );
}
