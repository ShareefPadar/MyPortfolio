import type { AreaId, CuisineId, DocId, Estimate, Interest, MenuItem } from "./types";

/**
 * ILLUSTRATIVE ASSUMPTIONS ONLY.
 * Every rate below is a placeholder chosen to make the concept readable.
 * They are NOT Talabat's rates, NOT any platform's real contract terms, and
 * NOT taken from any confidential source. The UI labels them
 * "Illustrative rates, not a real contract".
 */
export const RATES = {
  /** Commission on order value, shown as a range (placeholder). */
  commissionLow: 0.18,
  commissionHigh: 0.28,
  /** Card and payment processing (placeholder): a share of order value plus a fixed amount per order. */
  paymentPct: 0.025,
  paymentFixed: 0.5,
  /** UAE VAT on the platform's charges to the restaurant (5% standard rate). */
  vat: 0.05,
  /** Optional marketing the restaurant can choose to buy. Default is 0. */
  marketingOptions: [0, 0.03, 0.05, 0.1],
} as const;

/**
 * Payout timeline. The "about 45 days, then every 2 weeks" wording comes from a
 * public partner page observed on 8 Dec 2026. Which orders each payout covers is
 * a sample model for this concept only.
 */
export const PAYOUT = {
  firstDay: 45,
  everyDays: 14,
  /** Sample model: the first payout covers orders up to this day after go-live. */
  firstCoversTo: 31,
} as const;

/** Sample go-live date for the day simulator. */
export const GO_LIVE_ISO = "2027-01-04";

export const AREAS: { id: AreaId; en: string; ar: string }[] = [
  { id: "marina", en: "Dubai Marina", ar: "دبي مارينا" },
  { id: "business-bay", en: "Business Bay", ar: "الخليج التجاري" },
  { id: "barsha", en: "Al Barsha", ar: "البرشاء" },
  { id: "deira", en: "Deira", ar: "ديرة" },
  { id: "jlt", en: "Jumeirah Lake Towers", ar: "أبراج بحيرات جميرا" },
  { id: "jumeirah", en: "Jumeirah", ar: "جميرا" },
];

export const CUISINES: { id: CuisineId; en: string; ar: string }[] = [
  { id: "arabic", en: "Arabic", ar: "عربي" },
  { id: "indian", en: "Indian", ar: "هندي" },
  { id: "burgers", en: "Burgers", ar: "برغر" },
  { id: "healthy", en: "Healthy", ar: "صحي" },
  { id: "asian", en: "Asian", ar: "آسيوي" },
  { id: "cafe", en: "Cafe and desserts", ar: "مقهى وحلويات" },
];

export const AOV_RANGE = { min: 20, max: 200, step: 5 } as const;
export const ORDERS_RANGE = { min: 10, max: 700, step: 10 } as const;

export const DEFAULT_ESTIMATE: Estimate = {
  area: "business-bay",
  cuisine: "arabic",
  aov: 60,
  ordersPerWeek: 120,
  marketing: 0,
};

export const EMPTY_INTEREST: Interest = { businessName: "", area: "", cuisine: "", mobile: "" };

export const SAMPLE_INTEREST = { businessName: "Sample Kitchen", mobile: "050 123 4567" };
export const SAMPLE_IBAN = "AE07 0331 2345 6789 0123 456";
export const SAMPLE_HOLDER = "Sample Kitchen LLC";

type MenuSeed = Omit<MenuItem, "hidden">;

/** Sample menus, as if read from an uploaded photo. Names and prices are invented. */
export const SAMPLE_MENUS: Record<CuisineId, MenuSeed[]> = {
  arabic: [
    { id: "a1", name: "Chicken shawarma plate", desc: "Garlic sauce, pickles, fries", price: 38 },
    { id: "a2", name: "Mixed grill", desc: "Kebab, shish tawook, lamb chops, rice", price: 72 },
    { id: "a3", name: "Hummus", desc: "With olive oil and warm bread", price: 22 },
    { id: "a4", name: "Fattoush", desc: "Crisp bread, sumac, pomegranate", price: 24 },
    { id: "a5", name: "Kunafa", desc: "Cheese, syrup, pistachio", price: 28 },
  ],
  indian: [
    { id: "i1", name: "Butter chicken", desc: "With jeera rice", price: 44 },
    { id: "i2", name: "Paneer tikka", desc: "Charred, mint chutney", price: 36 },
    { id: "i3", name: "Chicken biryani", desc: "Raita and salan", price: 42 },
    { id: "i4", name: "Garlic naan", desc: "From the tandoor", price: 9 },
    { id: "i5", name: "Gulab jamun", desc: "Two pieces", price: 16 },
  ],
  burgers: [
    { id: "b1", name: "Classic smash burger", desc: "Double patty, cheese, house sauce", price: 42 },
    { id: "b2", name: "Crispy chicken burger", desc: "Slaw, pickles", price: 39 },
    { id: "b3", name: "Loaded fries", desc: "Cheese sauce, jalapeño", price: 24 },
    { id: "b4", name: "Veggie burger", desc: "Black bean patty, avocado", price: 37 },
    { id: "b5", name: "Milkshake", desc: "Vanilla, chocolate or date", price: 22 },
  ],
  healthy: [
    { id: "h1", name: "Grilled chicken bowl", desc: "Quinoa, greens, tahini", price: 46 },
    { id: "h2", name: "Salmon poke", desc: "Rice, edamame, sesame", price: 58 },
    { id: "h3", name: "Falafel wrap", desc: "Wholewheat, hummus, salad", price: 32 },
    { id: "h4", name: "Green smoothie", desc: "Spinach, apple, ginger", price: 24 },
    { id: "h5", name: "Overnight oats", desc: "Berries, chia, honey", price: 26 },
  ],
  asian: [
    { id: "s1", name: "Chicken pad thai", desc: "Peanuts, lime, tamarind", price: 44 },
    { id: "s2", name: "Beef ramen", desc: "Soy broth, egg, spring onion", price: 52 },
    { id: "s3", name: "Vegetable gyoza", desc: "Six pieces, chilli soy", price: 28 },
    { id: "s4", name: "Chicken katsu curry", desc: "Rice, pickles", price: 48 },
    { id: "s5", name: "Mango sticky rice", desc: "Coconut cream", price: 26 },
  ],
  cafe: [
    { id: "c1", name: "Flat white", desc: "Double shot", price: 20 },
    { id: "c2", name: "Saffron latte", desc: "With cardamom", price: 24 },
    { id: "c3", name: "Croissant", desc: "Butter or zaatar", price: 16 },
    { id: "c4", name: "Pistachio cake", desc: "One slice", price: 32 },
    { id: "c5", name: "Date cookies", desc: "Box of six", price: 28 },
  ],
};

export function menuFor(cuisine: CuisineId): MenuItem[] {
  return SAMPLE_MENUS[cuisine].map((item) => ({ ...item, hidden: false }));
}

export type DocInfo = {
  id: DocId;
  title: string;
  why: string;
  good: string;
  fileName: string;
  /** The fixable reason shown when the simulator rejects this document. */
  rejectReason: string;
  fixHint: string;
};

export const DOCS: DocInfo[] = [
  {
    id: "licence",
    title: "Trade licence",
    why: "It shows your business can sell food. We match the name on it to your store name.",
    good: "The PDF, or a flat photo of every page. The licence number and expiry date must be easy to read.",
    fileName: "trade-licence.pdf",
    rejectReason: "We can't read the expiry date. The bottom of the photo is blurry.",
    fixHint: "Upload the PDF, or retake the photo in good light with the page flat.",
  },
  {
    id: "eid",
    title: "Emirates ID",
    why: "We need to know who signs for the business. Only the onboarding team sees it.",
    good: "Front and back, all four corners in view, no glare on the card.",
    fileName: "emirates-id.jpg",
    rejectReason: "Only the front of the card came through.",
    fixHint: "Upload one file with both sides, or two photos one after the other.",
  },
  {
    id: "tax",
    title: "Tax certificate",
    why: "If you are VAT registered, your invoices need your tax registration number.",
    good: "The certificate PDF showing your tax registration number and business name.",
    fileName: "tax-certificate.pdf",
    rejectReason: "The business name on the certificate doesn't match your trade licence.",
    fixHint: "Upload the certificate issued to the same business name as your licence.",
  },
];

export function docInfo(id: DocId): DocInfo {
  return DOCS.find((doc) => doc.id === id) ?? DOCS[0];
}

/** What each onboarding step unlocks, for the side progress list. */
export const STEPS: { step: 1 | 2 | 3 | 4; title: string; unlocks: string }[] = [
  { step: 1, title: "Interest", unlocks: "Unlocks your menu draft" },
  { step: 2, title: "Menu draft", unlocks: "Unlocks your store preview and documents" },
  { step: 3, title: "Documents", unlocks: "Unlocks bank details" },
  { step: 4, title: "Bank details", unlocks: "Unlocks payouts once you go live" },
];
