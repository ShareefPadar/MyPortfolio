import { BUDGETS, CLOCK_DATE, CLOCK_MS, EMIRATES, OCCASIONS, PACKAGES, VENDORS } from "./data";
import type {
  BudgetId,
  Category,
  Draft,
  Filters,
  Group,
  Occasion,
  Offer,
  Package,
  RequestItem,
  RequestRec,
  SortKey,
  Stage,
  Unit,
  Vendor,
} from "./types";

export const vendorById = new Map(VENDORS.map((vendor) => [vendor.id, vendor]));
export const packageById = new Map(PACKAGES.map((pkg) => [pkg.id, pkg]));

export function vendorOf(id: string): Vendor {
  const vendor = vendorById.get(id);
  if (!vendor) throw new Error(id);
  return vendor;
}

export function packageOf(id: string): Package {
  const pkg = packageById.get(id);
  if (!pkg) throw new Error(id);
  return pkg;
}

export function startingTotal(pkg: Package): number | null {
  if (pkg.price == null) return null;
  if (pkg.unit === "person") return pkg.price * pkg.capacityMin;
  if (pkg.unit === "hour") return pkg.price * (pkg.minHours ?? 2);
  return pkg.price;
}

export function aed(amount: number): string {
  const body = Math.round(amount)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  return `AED ${body}`;
}

export function priceLabel(price: number | null, unit: Unit): string {
  if (price == null) return "Price on request";
  const unitLabel = unit === "person" ? "per person" : unit === "hour" ? "per hour" : "per event";
  return `${aed(price)} ${unitLabel}`;
}

export function packagePrice(pkg: Package): string {
  return priceLabel(pkg.price, pkg.unit);
}

function pad2(n: number): string {
  return String(n).padStart(2, "0");
}

/** UAE day-first date: 06/02/2027. */
export function formatDay(iso: string): string {
  const [year, month, day] = iso.split("-");
  if (!year || !month || !day) return iso;
  return `${pad2(Number(day))}/${pad2(Number(month))}/${year}`;
}

/** UAE day-first date with a Dubai time: 06/12/2026, 9:00 pm. */
export function formatWhen(ms: number): string {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Dubai",
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  }).formatToParts(new Date(ms));
  const get = (type: string) => parts.find((part) => part.type === type)?.value ?? "";
  const minute = get("minute").padStart(2, "0");
  return `${get("day")}/${get("month")}/${get("year")}, ${get("hour")}:${minute} ${get("dayPeriod").toLowerCase()}`;
}

export function budgetById(id: BudgetId) {
  const band = BUDGETS.find((item) => item.id === id);
  if (!band) throw new Error(id);
  return band;
}

export function spendMatchesBand(min: number | null, max: number | null): BudgetId | null {
  const found = BUDGETS.find((band) => band.min === (min ?? 0) && band.max === max);
  if (found && min === found.min) return found.id;
  if (min == null && max === 5000) return "u5";
  return null;
}

export function currentOffers(offers: Offer[]): Offer[] {
  return offers.filter((offer) => offer.ends >= CLOCK_DATE);
}

export function expiredOffers(offers: Offer[]): Offer[] {
  return offers.filter((offer) => offer.ends < CLOCK_DATE);
}

export function fitsGuests(pkg: Package, guests: number): boolean {
  return guests >= pkg.capacityMin && guests <= pkg.capacityMax;
}

export function inSpend(total: number, min: number | null, max: number | null): boolean {
  if (min != null && total < min) return false;
  if (max != null && total >= max) return false;
  return true;
}

export function displayStage(item: RequestItem): Stage {
  if (item.quote && item.quote.validUntil < CLOCK_DATE) return "expired";
  if (item.quote) return "quoted";
  return item.stage === "seen" ? "seen" : "sent";
}

export function replyDeadline(request: RequestRec, vendor: Vendor): number {
  return request.sentAt + vendor.replyHours * 60 * 60 * 1000;
}

export function needsNudge(request: RequestRec, item: RequestItem): boolean {
  if (item.quote || item.nudge) return false;
  return CLOCK_MS > replyDeadline(request, vendorOf(item.vendorId));
}

const STOP = new Set([
  "a",
  "an",
  "the",
  "for",
  "in",
  "on",
  "at",
  "to",
  "of",
  "and",
  "with",
  "my",
  "me",
  "please",
  "asap",
  "near",
  "find",
  "show",
  "need",
  "want",
  "under",
  "guests",
  "guest",
  "people",
  "pax",
  "aed",
  "venue",
  "venues",
  "yacht",
  "yachts",
  "boat",
  "boats",
]);

export type ParsedSearch = {
  category: Category | null;
  guests: number | null;
  spendMin: number | null;
  spendMax: number | null;
  area: string | null;
  occasion: Occasion | null;
  keyword: string | null;
  read: string[];
  ignored: string | null;
};

export function parseQuery(raw: string): ParsedSearch {
  const original = raw.trim().replace(/\s+/g, " ");
  let rest = ` ${original.toLowerCase()} `;
  const read: string[] = [];
  let category: Category | null = null;
  let guests: number | null = null;
  let spendMin: number | null = null;
  let spendMax: number | null = null;
  let area: string | null = null;
  let occasion: Occasion | null = null;

  if (/\b(yachts?|boats?)\b/.test(rest)) {
    category = "yachts";
    read.push("yachts");
    rest = rest.replace(/\b(yachts?|boats?)\b/g, " ");
  } else if (/\bvenues?\b/.test(rest)) {
    category = "venues";
    read.push("venues");
    rest = rest.replace(/\bvenues?\b/g, " ");
  }

  const guestMatch = rest.match(/\b(\d{1,4})\s*(guests?|people|pax)\b/);
  if (guestMatch) {
    guests = Number(guestMatch[1]);
    read.push(`${guests} guests`);
    rest = rest.replace(guestMatch[0], " ");
  }

  const underMatch = rest.match(/\bunder\s*(?:aed\s*)?(\d{3,7})\b/);
  if (underMatch) {
    const max = Number(underMatch[1]);
    spendMax = max;
    spendMin = null;
    const band = BUDGETS.find((item) => item.max === max && item.min === 0);
    read.push(band ? band.label : `under ${aed(max)}`);
    rest = rest.replace(underMatch[0], " ");
  }

  const areas = [...new Set(PACKAGES.map((pkg) => pkg.area))].sort((a, b) => b.length - a.length);
  for (const name of areas) {
    if (rest.includes(` ${name.toLowerCase()} `)) {
      area = name;
      read.push(name);
      rest = rest.replace(name.toLowerCase(), " ");
      break;
    }
  }

  for (const name of OCCASIONS) {
    if (new RegExp(`\\b${name.toLowerCase()}\\b`).test(rest)) {
      occasion = name;
      read.push(name.toLowerCase());
      rest = rest.replace(new RegExp(`\\b${name.toLowerCase()}\\b`, "g"), " ");
      break;
    }
  }

  const leftovers = rest
    .split(/[^a-z0-9]+/)
    .map((word) => word.trim())
    .filter((word) => word && !STOP.has(word) && !/^\d+$/.test(word));

  const keyword = leftovers.length ? leftovers.join(" ") : null;
  let ignored: string | null = null;
  let usedKeyword: string | null = null;
  if (keyword) {
    const hit = textHit(keyword);
    if (hit) {
      usedKeyword = keyword;
      read.push(keyword);
    } else if (read.length === 0) {
      // The whole query missed. Keep it as a keyword so the list goes empty.
      usedKeyword = keyword;
    } else {
      ignored = leftovers.join(" ");
    }
  }

  return {
    category,
    guests,
    spendMin,
    spendMax,
    area,
    occasion,
    keyword: usedKeyword,
    read,
    ignored,
  };
}

function blob(pkg: Package): string {
  const vendor = vendorOf(pkg.vendorId);
  return [vendor.name, pkg.name, pkg.area, pkg.summary, pkg.occasions.join(" "), vendor.blurb]
    .join(" ")
    .toLowerCase();
}

function textHit(keyword: string): boolean {
  const words = keyword.toLowerCase().split(/\s+/);
  return PACKAGES.some((pkg) => words.every((word) => blob(pkg).includes(word)));
}

export function defaultFilters(): Filters {
  return {
    category: "venues",
    guests: null,
    spendMin: null,
    spendMax: null,
    area: null,
    date: null,
    occasion: null,
    keyword: null,
    sort: "rating",
    savedOnly: false,
  };
}

function matches(pkg: Package, filters: Filters, saved: string[]): boolean {
  if (pkg.category !== filters.category) return false;
  if (filters.savedOnly && !saved.includes(pkg.vendorId)) return false;
  if (filters.guests != null && !fitsGuests(pkg, filters.guests)) return false;
  if (filters.date && pkg.booked.includes(filters.date)) return false;
  if (filters.area && pkg.area !== filters.area) return false;
  if (filters.occasion && !pkg.occasions.includes(filters.occasion)) return false;
  if (filters.keyword) {
    const words = filters.keyword.toLowerCase().split(/\s+/);
    const hay = blob(pkg);
    if (!words.every((word) => hay.includes(word))) return false;
  }
  return true;
}

export function collect(filters: Filters, saved: string[]): {
  sponsored: Group | null;
  organic: Group[];
  businesses: number;
  packages: number;
  hiddenOnRequest: number;
} {
  const budgetOn = filters.spendMin != null || filters.spendMax != null;
  const prelim = PACKAGES.filter((pkg) => matches(pkg, filters, saved));
  const priced = prelim.filter((pkg) => {
    if (!budgetOn) return true;
    const total = startingTotal(pkg);
    if (total == null) return false;
    return inSpend(total, filters.spendMin, filters.spendMax);
  });
  const hiddenOnRequest = budgetOn ? prelim.filter((pkg) => startingTotal(pkg) == null).length : 0;

  const groups = new Map<string, Package[]>();
  for (const pkg of priced) {
    const list = groups.get(pkg.vendorId) ?? [];
    list.push(pkg);
    groups.set(pkg.vendorId, list);
  }

  const all: Group[] = [...groups.entries()].map(([id, packages]) => ({
    vendor: vendorOf(id),
    packages,
  }));

  const sponsored = all.find((group) => group.vendor.sponsored) ?? null;
  const organic = all.filter((group) => group !== sponsored).sort(sorter(filters.sort));

  const businesses = all.length;
  const packages = all.reduce((sum, group) => sum + group.packages.length, 0);
  return { sponsored, organic, businesses, packages, hiddenOnRequest };
}

function sorter(sort: SortKey) {
  return (a: Group, b: Group) => {
    if (sort === "rating") {
      const ar = a.vendor.googleRating ?? -1;
      const br = b.vendor.googleRating ?? -1;
      if (ar !== br) return br - ar;
    } else if (sort === "reply") {
      if (a.vendor.replyHours !== b.vendor.replyHours) return a.vendor.replyHours - b.vendor.replyHours;
    } else {
      const ap = minTotal(a);
      const bp = minTotal(b);
      if (ap == null && bp != null) return 1;
      if (bp == null && ap != null) return -1;
      if (ap != null && bp != null && ap !== bp) return ap - bp;
    }
    return a.vendor.name.localeCompare(b.vendor.name);
  };
}

function minTotal(group: Group): number | null {
  const totals = group.packages.map(startingTotal).filter((value): value is number => value != null);
  if (!totals.length) return null;
  return Math.min(...totals);
}

export function countLine(category: Category, businesses: number, packages: number): string {
  const biz = category === "venues" ? (businesses === 1 ? "venue" : "venues") : businesses === 1 ? "yacht" : "yachts";
  const packs = packages === 1 ? "package" : "packages";
  return `${businesses} ${biz}, ${packages} ${packs}`;
}

export function areasFor(category: Category): string[] {
  return [...new Set(PACKAGES.filter((pkg) => pkg.category === category).map((pkg) => pkg.area))];
}

export function similarPackages(draft: Draft): Package[] {
  const origin = packageOf(draft.packageIds[0]);
  const guests = Number(draft.guests);
  const selectedVendors = new Set(draft.packageIds.map((id) => packageOf(id).vendorId));
  const room = 5 - draft.packageIds.length;
  if (room <= 0 || !Number.isFinite(guests)) return [];

  const pool = PACKAGES.filter((pkg) => {
    if (pkg.category !== origin.category) return false;
    if (selectedVendors.has(pkg.vendorId)) return false;
    if (!fitsGuests(pkg, guests)) return false;
    return true;
  });

  const originOccasions = new Set(origin.occasions);
  const bestByVendor = new Map<string, Package>();
  const score = (pkg: Package) => {
    const span = Math.max(1, pkg.capacityMax - pkg.capacityMin);
    const pos = (guests - pkg.capacityMin) / span;
    const occasion = pkg.occasions.some((name) => originOccasions.has(name)) ? 10 : 0;
    return occasion + (3 - Math.abs(pos - 0.5));
  };
  for (const pkg of pool) {
    const current = bestByVendor.get(pkg.vendorId);
    if (!current || score(pkg) > score(current)) bestByVendor.set(pkg.vendorId, pkg);
  }
  const ranked = [...bestByVendor.values()];
  ranked.sort((a, b) => {
    const aEm = a.emirate === draft.emirate ? 0 : 1;
    const bEm = b.emirate === draft.emirate ? 0 : 1;
    if (aEm !== bEm) return aEm - bEm;
    const band = draft.budget ? budgetById(draft.budget) : null;
    const aFit = band && startingTotal(a) != null && inSpend(startingTotal(a) as number, band.min, band.max) ? 0 : 1;
    const bFit = band && startingTotal(b) != null && inSpend(startingTotal(b) as number, band.min, band.max) ? 0 : 1;
    if (aFit !== bFit) return aFit - bFit;
    return vendorOf(a.vendorId).replyHours - vendorOf(b.vendorId).replyHours;
  });

  return ranked.slice(0, Math.min(4, room));
}

export function plusDays(iso: string, days: number): string {
  const [year, month, day] = iso.split("-").map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));
  date.setUTCDate(date.getUTCDate() + days);
  return date.toISOString().slice(0, 10);
}

export function quoteValidUntil(): string {
  return plusDays(CLOCK_DATE, 7);
}

export function phoneOk(value: string): boolean {
  const compact = value.replace(/[\s-]/g, "");
  return /^\+9715\d{8}$/.test(compact) || /^05\d{8}$/.test(compact);
}

export function emirateOptions(): string[] {
  return EMIRATES;
}

export function categoryLabel(category: Category): string {
  return category === "venues" ? "Event venues" : "Yachts";
}

/** Concept plan. In this prototype a paid plan is exactly what puts a business in the Sponsored slot. */
export type Plan = "free" | "premium";

export function planOf(vendor: Vendor): Plan {
  return vendor.sponsored ? "premium" : "free";
}

/**
 * Where a business sits on its category page with no filters, for one sort.
 * The organic rank ignores the plan: a Sponsored business is ranked as if it paid nothing,
 * so the vendor can see what the slot adds.
 */
export function organicRank(vendorId: string, sort: SortKey): { position: number; of: number } {
  const vendor = vendorOf(vendorId);
  const ids = [...new Set(PACKAGES.filter((pkg) => pkg.category === vendor.category).map((pkg) => pkg.vendorId))];
  const groups: Group[] = ids.map((id) => ({
    vendor: vendorOf(id),
    packages: PACKAGES.filter((pkg) => pkg.vendorId === id),
  }));
  groups.sort(sorter(sort));
  return { position: groups.findIndex((group) => group.vendor.id === vendorId) + 1, of: groups.length };
}

/** Rough total for a brief, used only to say whether a lead fits the vendor's own price. */
function briefTotal(pkg: Package, guests: number): number | null {
  if (pkg.price == null) return null;
  if (pkg.unit === "person") return pkg.price * guests;
  if (pkg.unit === "hour") return pkg.price * (pkg.minHours ?? 2);
  return pkg.price;
}

export type LeadFit = { guests: boolean; budget: boolean | null };

/** Does a request fit the package it was sent for? Budget is null when the package has no public price. */
export function leadFit(request: RequestRec, item: RequestItem): LeadFit {
  const pkg = packageOf(item.packageId);
  const total = briefTotal(pkg, request.guests);
  const band = budgetById(request.budget);
  return {
    guests: fitsGuests(pkg, request.guests),
    budget: total == null ? null : inSpend(total, band.min, band.max),
  };
}
