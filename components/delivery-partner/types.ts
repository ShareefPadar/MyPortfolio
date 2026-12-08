export type Lang = "en" | "ar";
export type Tab = "estimate" | "signup" | "payouts" | "customer";
export type AreaId = "marina" | "business-bay" | "barsha" | "deira" | "jlt" | "jumeirah";
export type CuisineId = "arabic" | "indian" | "burgers" | "healthy" | "asian" | "cafe";

export type Estimate = {
  area: AreaId;
  cuisine: CuisineId;
  /** Average order value in AED. */
  aov: number;
  ordersPerWeek: number;
  /** Optional marketing the restaurant chooses to buy, as a share of order value. 0 by default. */
  marketing: number;
};

export type Interest = {
  businessName: string;
  area: AreaId | "";
  cuisine: CuisineId | "";
  mobile: string;
};

export type InterestErrors = Partial<Record<keyof Interest, string>>;

export type Step = 1 | 2 | 3 | 4;

export type MenuItem = {
  id: string;
  name: string;
  desc: string;
  price: number;
  hidden: boolean;
};

export type DocId = "licence" | "eid" | "tax";
export type DocStatus = "not_started" | "uploaded" | "in_review" | "rejected" | "accepted";
export type DocState = { status: DocStatus; fileName: string | null; reason: string | null };

export type Bank = { holder: string; iban: string };

export type Preset = "day0" | "day20" | "day46" | "delayed";
/** Fix flow for the "Delayed: document missing" preset. */
export type FixStage = "missing" | "in_review" | "accepted";
export type Sim = { day: number; delayed: boolean; fix: FixStage; preset: Preset | null };

export type PayoutStatus = "landed" | "released" | "on_hold" | "scheduled" | "building";
export type PayoutRow = {
  index: number;
  landDay: number;
  fromDay: number;
  toDay: number;
  /** Full amount for the period, or the amount so far while the period is still running. */
  amount: number;
  status: PayoutStatus;
};
