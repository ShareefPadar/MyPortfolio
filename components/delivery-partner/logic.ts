import { GO_LIVE_ISO, PAYOUT, RATES } from "./data";
import type { Estimate, FixStage, Interest, InterestErrors, Lang, PayoutRow, PayoutStatus } from "./types";

/* ---------- Numbers and dates (Western digits in both languages) ---------- */

export function fmt(n: number, digits = 0): string {
  return new Intl.NumberFormat("en-US", { minimumFractionDigits: digits, maximumFractionDigits: digits }).format(n);
}

export function aed(n: number, lang: Lang = "en", digits = 0): string {
  return lang === "ar" ? `${fmt(n, digits)} درهم` : `AED ${fmt(n, digits)}`;
}

export function pct(n: number): string {
  return `${Math.round(n * 1000) / 10}%`;
}

export function dayDate(day: number): string {
  const [y, m, d] = GO_LIVE_ISO.split("-").map(Number);
  const date = new Date(Date.UTC(y, m - 1, d + day));
  return new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" }).format(date);
}

export function days(n: number): string {
  return n === 1 ? "1 day" : `${n} days`;
}

/* ---------- Earnings estimate ---------- */

export type Breakdown = {
  commission: number;
  payment: number;
  marketing: number;
  vat: number;
  keep: number;
};

/** What happens to every AED 100 of orders at a given commission rate. */
export function breakdown(est: Estimate, commission: number): Breakdown {
  const commissionAmt = commission * 100;
  const ordersPer100 = 100 / Math.max(est.aov, 1);
  const payment = RATES.paymentPct * 100 + RATES.paymentFixed * ordersPer100;
  const marketing = est.marketing * 100;
  const vat = (commissionAmt + payment + marketing) * RATES.vat;
  const keep = 100 - commissionAmt - payment - marketing - vat;
  return { commission: commissionAmt, payment, marketing, vat, keep };
}

export type KeepRange = {
  low: number;
  high: number;
  mid: number;
  worst: Breakdown;
  best: Breakdown;
  weeklyGross: number;
  weeklyLow: number;
  weeklyHigh: number;
};

export function keepRange(est: Estimate): KeepRange {
  const worst = breakdown(est, RATES.commissionHigh);
  const best = breakdown(est, RATES.commissionLow);
  const weeklyGross = est.aov * est.ordersPerWeek;
  return {
    low: worst.keep,
    high: best.keep,
    mid: (worst.keep + best.keep) / 2,
    worst,
    best,
    weeklyGross,
    weeklyLow: (weeklyGross * worst.keep) / 100,
    weeklyHigh: (weeklyGross * best.keep) / 100,
  };
}

/** Sample daily take-home used by the payout simulator: midpoint of the range. */
export function dailyKeep(est: Estimate): number {
  const range = keepRange(est);
  return (range.weeklyGross * range.mid) / 100 / 7;
}

export function clamp(n: number, min: number, max: number): number {
  if (Number.isNaN(n)) return min;
  return Math.min(max, Math.max(min, n));
}

/* ---------- Signup validation ---------- */

export function normaliseMobile(raw: string): string {
  return raw.replace(/[\s()-]/g, "");
}

export function validateInterest(form: Interest): InterestErrors {
  const errors: InterestErrors = {};
  if (form.businessName.trim().length < 2) errors.businessName = "Add the name customers know you by.";
  if (!form.area) errors.area = "Pick the area you cook from.";
  if (!form.cuisine) errors.cuisine = "Pick the cuisine closest to your menu.";
  const mobile = normaliseMobile(form.mobile);
  if (!mobile) errors.mobile = "Add a mobile number so your account manager can reach you.";
  else if (!/^(?:\+971|00971|0)?5\d{8}$/.test(mobile))
    errors.mobile = "Use a UAE mobile number, like 050 123 4567.";
  return errors;
}

/* ---------- IBAN: AE format pattern only. Never sent anywhere. ---------- */

export function normaliseIban(raw: string): string {
  return raw.replace(/\s+/g, "").toUpperCase();
}

export function formatIban(raw: string): string {
  return normaliseIban(raw).replace(/(.{4})/g, "$1 ").trim();
}

export function ibanError(raw: string): string | null {
  const iban = normaliseIban(raw);
  if (!iban) return "Add your IBAN. It's on your bank app or a bank letter.";
  if (!iban.startsWith("AE")) return "A UAE IBAN starts with AE.";
  if (!/^AE\d*$/.test(iban)) return "After AE, use numbers only.";
  if (iban.length !== 23) return `A UAE IBAN has 23 characters. This one has ${iban.length}.`;
  return null;
}

/* ---------- Payout simulator ---------- */

export type PayoutModel = {
  earned: number;
  paid: number;
  pending: number;
  held: number;
  rows: PayoutRow[];
  next: PayoutRow | null;
  firstLanded: boolean;
};

/**
 * Sample model: payout k lands on day 45 + 14k. The first covers orders from
 * go-live to day 31, each later one covers the 14 days after the previous.
 * While a document is missing, payouts due on or before today are held.
 */
export function payoutModel(day: number, daily: number, delayed: boolean, fix: FixStage): PayoutModel {
  const rows: PayoutRow[] = [];
  const hold = delayed && fix !== "accepted";
  const released = delayed && fix === "accepted";
  let paid = 0;
  let held = 0;
  for (let k = 0; k < 12; k += 1) {
    const landDay = PAYOUT.firstDay + PAYOUT.everyDays * k;
    const fromDay = k === 0 ? 0 : PAYOUT.firstCoversTo + PAYOUT.everyDays * (k - 1);
    const toDay = PAYOUT.firstCoversTo + PAYOUT.everyDays * k;
    if (fromDay > day + PAYOUT.everyDays && rows.length >= 2) break;
    const accrued = daily * Math.max(0, Math.min(day, toDay) - fromDay);
    let status: PayoutStatus;
    if (day >= landDay) {
      if (hold) status = "on_hold";
      else status = released ? "released" : "landed";
    } else if (day >= toDay) status = "scheduled";
    else status = "building";
    if (status === "landed" || status === "released") paid += accrued;
    if (status === "on_hold") held += accrued;
    rows.push({ index: k, landDay, fromDay, toDay, amount: accrued, status });
  }
  const earned = daily * day;
  const next = rows.find((row) => row.status === "building" || row.status === "scheduled") ?? null;
  return {
    earned,
    paid,
    held,
    pending: earned - paid,
    rows: rows.filter((row) => row.fromDay <= day || row.index === 0 || row === next),
    next,
    firstLanded: rows[0]?.status === "landed" || rows[0]?.status === "released",
  };
}
