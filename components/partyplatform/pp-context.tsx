"use client";

import { createContext, useContext } from "react";
import type { BudgetId, DialogName, Draft, Filters, RequestRec, Role, SearchNote, SeekerView } from "./types";

export type PpContextValue = {
  role: Role;
  view: SeekerView;
  filters: Filters;
  searchNote: SearchNote | null;
  saved: string[];
  requests: RequestRec[];
  draft: Draft | null;
  dialog: DialogName;
  vendorId: string;
  openRequestId: string | null;
  menu: "occasions" | "mobile" | null;
  setRole: (role: Role) => void;
  setView: (view: SeekerView) => void;
  setMenu: (menu: "occasions" | "mobile" | null) => void;
  patchFilters: (patch: Partial<Filters>) => void;
  toggleSaved: (vendorId: string) => void;
  patchDraft: (patch: Partial<Draft>) => void;
  setDialog: (dialog: DialogName) => void;
  chooseVendor: (id: string) => void;
  setOpenRequestId: (id: string | null) => void;
  goHome: () => void;
  openListing: (packageId: string) => void;
  openQuote: (packageId: string) => void;
  openStatus: (requestId: string) => void;
  applySearch: (raw: string) => void;
  clearFilters: () => void;
  setBudget: (id: BudgetId) => void;
  addSimilar: () => void;
  removeDraftPackage: (packageId: string) => void;
  sendRequest: () => void;
  markSeen: (requestId: string, vendorId: string) => void;
  sendVendorQuote: (requestId: string, vendorId: string, price: number) => void;
  acceptQuote: (requestId: string, vendorId: string) => void;
  nudge: (requestId: string, vendorId: string) => void;
};

export const PpContext = createContext<PpContextValue | null>(null);

export function usePp(): PpContextValue {
  const value = useContext(PpContext);
  if (!value) throw new Error("usePp must be used inside the prototype");
  return value;
}
