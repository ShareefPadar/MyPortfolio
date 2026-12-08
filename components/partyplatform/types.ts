export type Category = "venues" | "yachts";

export type Unit = "person" | "hour" | "event";

export type Emirate =
  | "Dubai"
  | "Abu Dhabi"
  | "Sharjah"
  | "Ajman"
  | "Ras Al Khaimah"
  | "Fujairah"
  | "Umm Al Quwain";

export type BudgetId = "u5" | "5to15" | "15to40" | "40p";

export type Occasion = "Wedding" | "Corporate" | "Birthday" | "Kids" | "Proposal";

export type SortKey = "price" | "rating" | "reply";

export type Role = "seeker" | "vendor";

export type Stage = "sent" | "seen" | "quoted" | "expired";

export type Offer = {
  id: string;
  text: string;
  /** Inclusive end date, YYYY-MM-DD. Hidden once the prototype clock is past it. */
  ends: string;
};

export type Review = {
  id: string;
  name: string;
  date: string;
  occasion: Occasion;
  text: string;
  stars: number;
};

export type Package = {
  id: string;
  vendorId: string;
  name: string;
  category: Category;
  summary: string;
  price: number | null;
  unit: Unit;
  /** Hourly packages bill at least this many hours. */
  minHours?: number;
  capacityMin: number;
  capacityMax: number;
  included: string[];
  area: string;
  emirate: Emirate;
  deposit: string;
  cancellation: string;
  booked: string[];
  occasions: Occasion[];
  reviews: Review[];
  offers: Offer[];
  photos: string[];
  /** Prefilled figure on the vendor's one-tap quote. */
  quotePrice: number;
  quoteUnit: Unit;
};

export type Vendor = {
  id: string;
  name: string;
  category: Category;
  area: string;
  emirate: Emirate;
  blurb: string;
  googleRating: number | null;
  googleCount: number | null;
  replyHours: number;
  verified: boolean;
  /** YYYY-MM-DD the licence was checked. Null when not verified. */
  verifiedOn: string | null;
  /** Sample number. Shown only after a seeker accepts a quote. */
  phone: string;
  sponsored: boolean;
};

export type Quote = {
  price: number;
  unit: Unit;
  included: string[];
  deposit: string;
  cancellation: string;
  capacityMin: number;
  capacityMax: number;
  validUntil: string;
  note: string;
};

export type RequestItem = {
  vendorId: string;
  packageId: string;
  stage: "sent" | "seen";
  quote: Quote | null;
  nudge: boolean;
};

export type RequestRec = {
  id: string;
  sample: boolean;
  date: string;
  guests: number;
  emirate: Emirate;
  budget: BudgetId;
  sentAt: number;
  phone: string;
  items: RequestItem[];
  acceptedVendorId: string | null;
};

export type Filters = {
  category: Category;
  guests: number | null;
  spendMin: number | null;
  spendMax: number | null;
  area: string | null;
  date: string | null;
  occasion: Occasion | null;
  keyword: string | null;
  sort: SortKey;
  savedOnly: boolean;
};

export type SearchNote = {
  read: string;
  ignored: string | null;
};

export type Draft = {
  date: string;
  guests: string;
  emirate: Emirate | "";
  budget: BudgetId | "";
  packageIds: string[];
  phone: string;
  consent: boolean;
};

export type SeekerView =
  | { name: "browse" }
  | { name: "listing"; packageId: string }
  | { name: "quote"; step: 1 | 2 | 3 }
  | { name: "requests" }
  | { name: "status"; requestId: string };

export type DialogName = "concierge" | "event" | "inspiration" | null;

export type Group = {
  vendor: Vendor;
  packages: Package[];
};
