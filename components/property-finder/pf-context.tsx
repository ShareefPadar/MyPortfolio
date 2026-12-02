"use client";

import { createContext, useContext } from "react";
import type { Copy } from "./copy";
import type {
  Budget,
  Community,
  ContactAnswer,
  FlagAction,
  Lang,
  Listing,
  Reason,
  Role,
  Sheet,
  SortKey,
  Timing,
  ToastKey,
} from "./types";

export type PfContextValue = {
  lang: Lang;
  role: Role;
  t: Copy;
  listings: Listing[];
  seekerView: "search" | "detail";
  activeId: string | null;
  community: Community | "all";
  query: string;
  verifiedOnly: boolean;
  confirmedWeek: boolean;
  superOnly: boolean;
  sort: SortKey;
  sheet: Sheet | null;
  sheetStep: "form" | "sent" | "done";
  timing: Timing | null;
  budget: Budget | null;
  reportReason: Reason | null;
  reportNote: string;
  toast: ToastKey | null;
  setLang: (lang: Lang) => void;
  setRole: (role: Role) => void;
  setCommunity: (community: Community | "all") => void;
  setQuery: (query: string) => void;
  setVerifiedOnly: (value: boolean) => void;
  setConfirmedWeek: (value: boolean) => void;
  setSuperOnly: (value: boolean) => void;
  setSort: (sort: SortKey) => void;
  openListing: (id: string) => void;
  backToSearch: () => void;
  goHome: () => void;
  clearFilters: () => void;
  openTrust: (id: string, badge: "verified" | "super") => void;
  openEnquire: (id: string, channel: "whatsapp" | "call") => void;
  openReport: (id: string, reason?: Reason | null) => void;
  openFloor: (id: string) => void;
  openFlag: (id: string) => void;
  closeSheet: () => void;
  setSheetStep: (step: "form" | "sent" | "done") => void;
  setTiming: (timing: Timing | null) => void;
  setBudget: (budget: Budget | null) => void;
  setReportReason: (reason: Reason) => void;
  setReportNote: (note: string) => void;
  lockEnquiry: () => void;
  submitReport: () => void;
  answerContact: (answer: ContactAnswer) => void;
  stillAvailable: (id: string) => void;
  markRented: (id: string) => void;
  undoListing: (id: string) => void;
  respondFlag: (id: string, action: FlagAction) => void;
  viewAsSeeker: (id: string) => void;
};

export const PfContext = createContext<PfContextValue | null>(null);

export function usePf(): PfContextValue {
  const value = useContext(PfContext);
  if (!value) throw new Error("usePf must be used inside the prototype");
  return value;
}
