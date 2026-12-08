"use client";

import { useEffect, useState } from "react";
import { AOV_RANGE, AREAS, CUISINES, ORDERS_RANGE, RATES } from "./data";
import { useDp } from "./dp-context";
import { aed, clamp, fmt, keepRange, pct } from "./logic";
import type { AreaId } from "./types";

function NumberRange({
  id,
  value,
  min,
  max,
  step,
  onChange,
  suffix,
  prefix,
  describedBy,
}: {
  id: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (next: number) => void;
  suffix?: string;
  prefix?: string;
  describedBy?: string;
}) {
  const [text, setText] = useState(String(value));
  useEffect(() => setText(String(value)), [value]);
  const commit = () => {
    const next = clamp(Math.round(Number(text)), min, max);
    setText(String(next));
    onChange(next);
  };
  return (
    <div className="dp-numrange">
      <div className="dp-numbox">
        {prefix && <span className="dp-affix">{prefix}</span>}
        <input
          id={id}
          type="text"
          inputMode="numeric"
          dir="ltr"
          value={text}
          aria-describedby={describedBy}
          onChange={(event) => {
            const raw = event.target.value.replace(/[^\d]/g, "");
            setText(raw);
            const n = Number(raw);
            if (raw && n >= min && n <= max) onChange(n);
          }}
          onBlur={commit}
          onKeyDown={(event) => {
            if (event.key === "Enter") commit();
          }}
        />
        {suffix && <span className="dp-affix">{suffix}</span>}
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        aria-hidden="true"
        tabIndex={-1}
        onChange={(event) => onChange(Number(event.target.value))}
      />
    </div>
  );
}

export default function EstimateView() {
  const dp = useDp();
  const { t, lang, estimate } = dp;
  const range = keepRange(estimate);
  const low = Math.round(range.low);
  const high = Math.round(range.high);
  const worst = range.worst;
  const money = (n: number) => aed(n, lang);
  const segments = [
    { key: "keep", label: t.youKeep, value: worst.keep },
    { key: "commission", label: t.commission, value: worst.commission },
    { key: "payment", label: t.paymentFee, value: worst.payment },
    { key: "marketing", label: t.marketingShort, value: worst.marketing },
    { key: "vat", label: t.vat, value: worst.vat },
  ].filter((segment) => segment.value > 0.05);

  return (
    <div className="dp-estimate">
      <div className="dp-hint">
        <span className="dp-hint-dot" aria-hidden="true" />
        <p>{t.hint}</p>
        <button
          type="button"
          className="dp-link"
          onClick={() => {
            dp.applyPreset("day20");
            dp.setTab("payouts");
          }}
        >
          {t.jumpDay20}
        </button>
      </div>

      <div className="dp-intro">
        <p className="dp-kicker">{t.kicker}</p>
        <h1 className="dp-h1">{t.title}</h1>
        <p className="dp-lede">{t.lede}</p>
      </div>

      <div className="dp-est-grid">
        <section className="dp-card dp-inputs" aria-labelledby="dp-inputs-title">
          <h2 id="dp-inputs-title" className="dp-h2">
            {t.yourRestaurant}
          </h2>

          <div className="dp-field">
            <label htmlFor="dp-area">{t.area}</label>
            <select
              id="dp-area"
              value={estimate.area}
              onChange={(event) => dp.patchEstimate({ area: event.target.value as AreaId })}
            >
              {AREAS.map((area) => (
                <option key={area.id} value={area.id}>
                  {area[lang]}
                </option>
              ))}
            </select>
          </div>

          <fieldset className="dp-field dp-fieldset">
            <legend>{t.cuisine}</legend>
            <div className="dp-chips">
              {CUISINES.map((cuisine) => (
                <button
                  key={cuisine.id}
                  type="button"
                  className="dp-chip"
                  aria-pressed={estimate.cuisine === cuisine.id}
                  onClick={() => dp.patchEstimate({ cuisine: cuisine.id })}
                >
                  {cuisine[lang]}
                </button>
              ))}
            </div>
          </fieldset>
          <p className="dp-help dp-note-tight">{t.areaCuisineNote}</p>

          <div className="dp-field">
            <label htmlFor="dp-aov">{t.aov}</label>
            <NumberRange
              id="dp-aov"
              value={estimate.aov}
              min={AOV_RANGE.min}
              max={AOV_RANGE.max}
              step={AOV_RANGE.step}
              prefix={lang === "ar" ? undefined : "AED"}
              suffix={lang === "ar" ? "درهم" : undefined}
              describedBy="dp-aov-help"
              onChange={(aov) => dp.patchEstimate({ aov })}
            />
            <p className="dp-help" id="dp-aov-help">
              {t.aovHelp}
            </p>
          </div>

          <div className="dp-field">
            <label htmlFor="dp-orders">{t.orders}</label>
            <NumberRange
              id="dp-orders"
              value={estimate.ordersPerWeek}
              min={ORDERS_RANGE.min}
              max={ORDERS_RANGE.max}
              step={ORDERS_RANGE.step}
              suffix={t.perWeek}
              describedBy="dp-orders-help"
              onChange={(ordersPerWeek) => dp.patchEstimate({ ordersPerWeek })}
            />
            <p className="dp-help" id="dp-orders-help">
              {t.ordersHelp}
            </p>
          </div>

          <fieldset className="dp-field dp-fieldset">
            <legend>{t.marketing}</legend>
            <div className="dp-seg dp-seg-wide" role="group" aria-label={t.marketing}>
              {RATES.marketingOptions.map((option) => (
                <button
                  key={option}
                  type="button"
                  aria-pressed={estimate.marketing === option}
                  onClick={() => dp.patchEstimate({ marketing: option })}
                >
                  {option === 0 ? t.none : pct(option)}
                </button>
              ))}
            </div>
            <p className="dp-help">{t.marketingHelp}</p>
          </fieldset>

          <button type="button" className="dp-btn dp-btn-quiet" onClick={dp.resetEstimate}>
            {t.reset}
          </button>
        </section>

        <section className="dp-card dp-result" aria-labelledby="dp-result-title" aria-live="polite">
          <span className="dp-flag">{t.illustrative}</span>
          <h2 id="dp-result-title" className="dp-result-label">
            {t.resultLabel}
          </h2>
          <p className="dp-big">
            <span className="dp-big-about">{t.about}</span>{" "}
            <bdi>{money(low)}</bdi> {t.to} <bdi>{money(high)}</bdi>
          </p>
          <p className="dp-help">{t.rangeWhy}</p>

          <div className="dp-bar-wrap">
            <p className="dp-small-title">{t.whereGoes}</p>
            <div className="dp-bar" role="img" aria-label={segments.map((s) => `${s.label} ${fmt(s.value, 1)}`).join(", ")}>
              {segments.map((segment) => (
                <span key={segment.key} className={`dp-seg-${segment.key}`} style={{ flexBasis: `${segment.value}%` }} />
              ))}
            </div>
            <ul className="dp-legend">
              {segments.map((segment) => (
                <li key={segment.key}>
                  <span className={`dp-swatch dp-seg-${segment.key}`} aria-hidden="true" />
                  <span>{segment.label}</span>
                  <bdi>{aed(segment.value, lang, 1)}</bdi>
                </li>
              ))}
            </ul>
          </div>

          <p className="dp-weekly">
            {t.weekly(
              fmt(estimate.ordersPerWeek),
              money(estimate.aov),
              money(Math.round(range.weeklyLow / 10) * 10),
              money(Math.round(range.weeklyHigh / 10) * 10),
            )}
          </p>
          <p className="dp-help">{t.beforeCosts}</p>

          <div className="dp-assume">
            <h3 className="dp-small-title">{t.assumptions}</h3>
            <dl>
              <div>
                <dt>{t.aCommission}</dt>
                <dd>
                  <bdi>{pct(RATES.commissionLow)}</bdi> {t.to} <bdi>{pct(RATES.commissionHigh)}</bdi>
                </dd>
              </div>
              <div>
                <dt>{t.aPayment}</dt>
                <dd>{t.aPaymentValue(pct(RATES.paymentPct), aed(RATES.paymentFixed, lang, 2))}</dd>
              </div>
              <div>
                <dt>{t.aVat}</dt>
                <dd>{pct(RATES.vat)}</dd>
              </div>
              <div>
                <dt>{t.aMarketing}</dt>
                <dd>{estimate.marketing === 0 ? t.aMarketingZero : pct(estimate.marketing)}</dd>
              </div>
            </dl>
            <p className="dp-help">{t.aNotIncluded}</p>
            <p className="dp-help">{t.aSource}</p>
          </div>
        </section>
      </div>

      <section className="dp-card dp-timeline-card" aria-labelledby="dp-payout-title">
        <div className="dp-timeline-text">
          <h2 id="dp-payout-title" className="dp-h2">
            {t.payoutTitle}
          </h2>
          <p className="dp-payout-line">{t.payoutLine}</p>
          <p className="dp-help">{t.payoutPlan}</p>
        </div>
        <ol className="dp-timeline" aria-label={t.payoutTitle}>
          <li>
            <span className="dp-tl-dot" />
            <strong>{t.tlLive}</strong>
            <span className="dp-meta">{t.tlDay(0)}</span>
          </li>
          <li className="dp-tl-gap" aria-hidden="true">
            <span className="dp-tl-line" />
          </li>
          <li>
            <span className="dp-tl-dot dp-tl-dot-strong" />
            <strong>{t.tlFirst}</strong>
            <span className="dp-meta">{t.tlDay(45)}</span>
          </li>
          <li className="dp-tl-gap dp-tl-short" aria-hidden="true">
            <span className="dp-tl-line" />
          </li>
          <li>
            <span className="dp-tl-dot" />
            <strong>{t.tlEvery}</strong>
            <span className="dp-meta">{t.tlDay(59)}, {t.tlDay(73)}</span>
          </li>
        </ol>
      </section>

      <div className="dp-cta">
        <button type="button" className="dp-btn dp-btn-primary dp-btn-lg" onClick={dp.startSignup}>
          {t.start}
        </button>
        <p className="dp-help">{t.startHelp}</p>
      </div>
    </div>
  );
}
