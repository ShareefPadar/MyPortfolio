"use client";

import { createContext, useContext } from "react";
import type { Copy } from "./copy";
import type {
  Bank,
  DocId,
  DocState,
  Estimate,
  Interest,
  InterestErrors,
  Lang,
  MenuItem,
  Preset,
  Sim,
  Step,
  Tab,
} from "./types";

export type DpContextValue = {
  lang: Lang;
  t: Copy;
  tab: Tab;
  estimate: Estimate;
  interest: Interest;
  interestErrors: InterestErrors;
  step: Step;
  done: Record<Step, boolean>;
  menu: MenuItem[] | null;
  vatRegistered: boolean;
  docs: Record<DocId, DocState>;
  bank: Bank;
  bankError: string | null;
  holderError: string | null;
  sim: Sim;
  cart: Record<string, number>;
  storeName: string;
  setLang: (lang: Lang) => void;
  setTab: (tab: Tab) => void;
  notify: (message: string) => void;
  patchEstimate: (patch: Partial<Estimate>) => void;
  resetEstimate: () => void;
  startSignup: () => void;
  patchInterest: (patch: Partial<Interest>) => void;
  submitInterest: () => void;
  fillSampleInterest: () => void;
  goToStep: (step: Step) => void;
  loadSampleMenu: () => void;
  clearMenu: () => void;
  setItemPrice: (id: string, price: number) => void;
  toggleItem: (id: string) => void;
  confirmMenu: () => void;
  setVatRegistered: (value: boolean) => void;
  uploadDoc: (id: DocId) => void;
  reviewDoc: (id: DocId, outcome: "accept" | "reject") => void;
  acceptAllInReview: () => void;
  rejectOne: () => void;
  uploadAllSample: () => void;
  patchBank: (patch: Partial<Bank>) => void;
  saveBank: () => void;
  fillSampleBank: () => void;
  applyPreset: (preset: Preset) => void;
  setDay: (day: number) => void;
  fixUpload: () => void;
  fixAccept: () => void;
  addToCart: (id: string) => void;
  removeFromCart: (id: string) => void;
};

export const DpContext = createContext<DpContextValue | null>(null);

export function useDp(): DpContextValue {
  const value = useContext(DpContext);
  if (!value) throw new Error("useDp must be used inside the prototype");
  return value;
}
