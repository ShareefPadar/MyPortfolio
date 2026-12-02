export type Lang = "en" | "ar";
export type Role = "seeker" | "agent";
export type Community = "business-bay" | "jvc" | "marina" | "downtown";
export type AgentId = "lina" | "omar" | "maya";
export type Placement = "spotlight" | "organic";
export type ListingStatus = "active" | "rented" | "paused";
export type Reason = "gone" | "price" | "photos" | "silent";
export type Timing = "asap" | "d30" | "m3" | "flex";
export type Budget = "ok" | "lower" | "fees";
export type ContactAnswer = "yes" | "gone" | "higher" | "noreply";
export type ReportStage = "notified" | "paused" | "agent_confirmed";
export type FlagAction = "confirm" | "pause" | "gone";
export type SortKey = "confirmed" | "price";
export type Scene = "living" | "bed" | "skyline";

export type Report = {
  reason: Reason;
  note: string;
  stage: ReportStage;
  bySession: boolean;
};

export type Enquiry = {
  channel: "whatsapp" | "call";
  timing: Timing | null;
  budget: Budget | null;
};

export type Listing = {
  id: string;
  ref: string;
  owner: "lina" | "other";
  agentId: AgentId;
  community: Community;
  buildingEn: string;
  buildingAr: string;
  beds: number;
  baths: number;
  sqft: number;
  price: number;
  listedDaysAgo: number;
  confirmedHoursAgo: number;
  verified: boolean;
  verifiedDaysAgo: number;
  parking: boolean;
  furnished: boolean;
  cheques: number;
  availableFrom: string;
  placement: Placement;
  premium: boolean;
  permit: string;
  tone: number;
  priceDrop?: number;
  status: ListingStatus;
  report: Report | null;
  contact: ContactAnswer | null;
  enquiry: Enquiry | null;
};

export type Agent = {
  id: AgentId;
  nameEn: string;
  nameAr: string;
  agencyEn: string;
  agencyAr: string;
  initials: string;
  superAgent: boolean;
  reviewedDaysAgo: number;
  rating: number;
  reviews: number;
  replyMin: number;
  brokerLicence: string;
  agentLicence: string;
  color: string;
};

export type Sheet =
  | { kind: "trust"; id: string; badge: "verified" | "super" }
  | { kind: "enquire"; id: string; channel: "whatsapp" | "call" }
  | { kind: "report"; id: string }
  | { kind: "flag"; id: string }
  | { kind: "floor"; id: string };

export type ToastKey = "still" | "rented" | "undo" | "flagConfirm" | "flagPause" | "flagGone";
