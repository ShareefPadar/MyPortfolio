"use client";

import { useEffect, useRef, useState } from "react";
import AgentView from "./AgentView";
import { ui } from "./copy";
import { createListings } from "./data";
import DetailView from "./DetailView";
import { PfContext } from "./pf-context";
import { prototypeCss } from "./prototype.css";
import SearchView from "./SearchView";
import Sheets from "./Sheets";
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

/**
 * Unsolicited listings-marketplace concept: "Trust the listing before you enquire".
 * Seeker and agent views share one in-memory listing list, so a confirmation
 * or a removal on the agent side is visible in search immediately.
 * Debranded on purpose: no third-party name, logo or brand colour in the UI.
 * Not affiliated with any property portal. Not client work.
 */
export default function PropertyFinderPrototype({ fontClassName }: { fontClassName: string }) {
  const [lang, setLangState] = useState<Lang>("en");
  const [role, setRoleState] = useState<Role>("seeker");
  const [listings, setListings] = useState<Listing[]>(createListings);
  const [seekerView, setSeekerView] = useState<"search" | "detail">("search");
  const [activeId, setActiveId] = useState<string | null>(null);
  const [community, setCommunity] = useState<Community | "all">("all");
  const [query, setQuery] = useState("");
  const [verifiedOnly, setVerifiedOnly] = useState(false);
  const [confirmedWeek, setConfirmedWeek] = useState(false);
  const [superOnly, setSuperOnly] = useState(false);
  const [sort, setSort] = useState<SortKey>("confirmed");
  const [sheet, setSheet] = useState<Sheet | null>(null);
  const [sheetStep, setSheetStep] = useState<"form" | "sent" | "done">("form");
  const [timing, setTiming] = useState<Timing | null>(null);
  const [budget, setBudget] = useState<Budget | null>(null);
  const [reportReason, setReportReason] = useState<Reason | null>(null);
  const [reportNote, setReportNote] = useState("");
  const [toast, setToast] = useState<ToastKey | null>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const t = ui(lang);

  const patch = (id: string, fn: (listing: Listing) => Listing) => {
    setListings((prev) => prev.map((listing) => (listing.id === id ? fn(listing) : listing)));
  };

  useEffect(() => {
    const root = rootRef.current;
    const bar = barRef.current;
    if (!root || !bar) return;
    const apply = () => root.style.setProperty("--pf-bar", `${bar.offsetHeight}px`);
    apply();
    const observer = new ResizeObserver(apply);
    observer.observe(bar);
    return () => observer.disconnect();
  }, [lang, role]);

  useEffect(() => {
    const html = document.documentElement;
    const previous = html.getAttribute("lang");
    html.lang = lang === "ar" ? "ar" : "en";
    const title =
      lang === "ar"
        ? "ثق بالإعلان قبل أن تستفسر · نموذج مفهوم"
        : "Trust the listing before you enquire · concept prototype";
    document.title = title;
    return () => {
      if (previous) html.lang = previous;
    };
  }, [lang]);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 4600);
    return () => window.clearTimeout(timer);
  }, [toast]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [role, seekerView, activeId]);

  useEffect(() => {
    if (!sheet) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSheet(null);
    };
    window.addEventListener("keydown", onKey);
    const frame = window.requestAnimationFrame(() => {
      document.getElementById("pf-dialog-title")?.focus({ preventScroll: true });
    });
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
      window.cancelAnimationFrame(frame);
    };
  }, [sheet, sheetStep]);

  const value = {
    lang,
    role,
    t,
    listings,
    seekerView,
    activeId,
    community,
    query,
    verifiedOnly,
    confirmedWeek,
    superOnly,
    sort,
    sheet,
    sheetStep,
    timing,
    budget,
    reportReason,
    reportNote,
    toast,
    setLang: setLangState,
    setRole: (next: Role) => {
      setSheet(null);
      setRoleState(next);
    },
    setCommunity,
    setQuery,
    setVerifiedOnly,
    setConfirmedWeek,
    setSuperOnly,
    setSort,
    openListing: (id: string) => {
      setActiveId(id);
      setSeekerView("detail");
      setRoleState("seeker");
    },
    backToSearch: () => {
      setSeekerView("search");
      setSheet(null);
    },
    goHome: () => {
      setSheet(null);
      if (role === "agent") {
        window.scrollTo(0, 0);
        return;
      }
      setSeekerView("search");
      setActiveId(null);
    },
    clearFilters: () => {
      setCommunity("all");
      setQuery("");
      setVerifiedOnly(false);
      setConfirmedWeek(false);
      setSuperOnly(false);
    },
    openTrust: (id: string, badge: "verified" | "super") => {
      setSheet({ kind: "trust", id, badge });
      setSheetStep("form");
    },
    openEnquire: (id: string, channel: "whatsapp" | "call") => {
      const listing = listings.find((item) => item.id === id);
      const saved = listing?.enquiry;
      setTiming(saved?.timing ?? null);
      setBudget(saved?.budget ?? null);
      setSheet({ kind: "enquire", id, channel });
      setSheetStep(saved && saved.channel === channel ? "sent" : "form");
    },
    openReport: (id: string, reason?: Reason | null) => {
      const listing = listings.find((item) => item.id === id);
      if (listing?.report?.bySession && reason == null) {
        setSheet({ kind: "report", id });
        setSheetStep("done");
        return;
      }
      setReportReason(reason ?? null);
      setReportNote("");
      setSheet({ kind: "report", id });
      setSheetStep("form");
    },
    openFloor: (id: string) => {
      setSheet({ kind: "floor", id });
      setSheetStep("form");
    },
    openFlag: (id: string) => {
      setSheet({ kind: "flag", id });
      setSheetStep("form");
    },
    closeSheet: () => setSheet(null),
    setSheetStep,
    setTiming,
    setBudget,
    setReportReason,
    setReportNote,
    lockEnquiry: () => {
      if (!sheet || sheet.kind !== "enquire") return;
      const id = sheet.id;
      const channel = sheet.channel;
      patch(id, (listing) => ({ ...listing, enquiry: { channel, timing, budget } }));
      setSheetStep("sent");
    },
    submitReport: () => {
      if (!sheet || sheet.kind !== "report" || !reportReason) return;
      const id = sheet.id;
      const reason = reportReason;
      const note = reportNote.trim();
      patch(id, (listing) => ({
        ...listing,
        report: { reason, note, stage: "notified", bySession: true },
      }));
      setSheetStep("done");
    },
    answerContact: (answer: ContactAnswer) => {
      if (!sheet || sheet.kind !== "enquire") return;
      patch(sheet.id, (listing) => ({ ...listing, contact: answer }));
    },
    stillAvailable: (id: string) => {
      patch(id, (listing) => ({ ...listing, confirmedHoursAgo: 0 }));
      setToast("still");
    },
    markRented: (id: string) => {
      patch(id, (listing) => ({ ...listing, status: "rented" }));
      setToast("rented");
    },
    undoListing: (id: string) => {
      patch(id, (listing) => ({
        ...listing,
        status: "active",
        report: listing.report && listing.report.stage === "paused" ? { ...listing.report, stage: "notified" } : listing.report,
      }));
      setToast("undo");
    },
    respondFlag: (id: string, action: FlagAction) => {
      if (action === "confirm") {
        patch(id, (listing) => ({
          ...listing,
          confirmedHoursAgo: 0,
          report: listing.report ? { ...listing.report, stage: "agent_confirmed" } : listing.report,
        }));
        setToast("flagConfirm");
      } else if (action === "pause") {
        patch(id, (listing) => ({
          ...listing,
          status: "paused",
          report: listing.report ? { ...listing.report, stage: "paused" } : listing.report,
        }));
        setToast("flagPause");
      } else {
        patch(id, (listing) => ({
          ...listing,
          status: "rented",
          report: listing.report ? { ...listing.report, stage: "paused" } : listing.report,
        }));
        setToast("flagGone");
      }
      setSheet(null);
    },
    viewAsSeeker: (id: string) => {
      setSheet(null);
      setActiveId(id);
      setSeekerView("detail");
      setRoleState("seeker");
    },
  };

  const detail = role === "seeker" && seekerView === "detail";

  return (
    <PfContext.Provider value={value}>
      <div ref={rootRef} className={`pf ${fontClassName}`} dir={lang === "ar" ? "rtl" : "ltr"} lang={lang}>
        <style>{prototypeCss}</style>
        <div className="pf-top" ref={barRef}>
          <p className="pf-disclaimer">{t.concept}</p>
          <header className="pf-header">
            <div className="pf-header-inner">
            <div className="pf-header-start">
              <button type="button" className="pf-wordmark" onClick={value.goHome}>
                {t.brand}
              </button>
              <nav className="pf-nav" aria-label={lang === "ar" ? "الأقسام" : "Sections"}>
                <button type="button" disabled title={t.notInConcept}>
                  {lang === "ar" ? "شراء" : "Buy"}
                </button>
                <button type="button" className="on" aria-current="page">
                  {lang === "ar" ? "إيجار" : "Rent"}
                </button>
                <button type="button" disabled title={t.notInConcept}>
                  {lang === "ar" ? "مشاريع جديدة" : "New projects"}
                </button>
              </nav>
              <span className="pf-nav-note" aria-hidden="true">
                {lang === "ar" ? "الأقسام الرمادية: " : "Greyed out: "}
                {t.notInConcept.toLowerCase()}
              </span>
            </div>
            <div className="pf-header-end">
              <nav className="pf-nav pf-nav-quiet" aria-label={lang === "ar" ? "المزيد" : "More"}>
                <button type="button" disabled title={t.notInConcept}>
                  {lang === "ar" ? "الوسطاء" : "Find agents"}
                </button>
                <button type="button" disabled title={t.notInConcept}>
                  {lang === "ar" ? "المعاملات" : "Transactions"}
                </button>
              </nav>
              <div className="pf-seg" role="group" aria-label={t.roleLabel}>
                <button type="button" aria-pressed={role === "seeker"} onClick={() => value.setRole("seeker")}>
                  {lang === "ar" ? "باحث" : "Seeker"}
                </button>
                <button type="button" aria-pressed={role === "agent"} onClick={() => value.setRole("agent")}>
                  {lang === "ar" ? "وسيط" : "Agent"}
                </button>
              </div>
              <div className="pf-seg" role="group" aria-label={t.languageLabel}>
                <button type="button" aria-pressed={lang === "en"} onClick={() => setLangState("en")}>
                  EN
                </button>
                <button type="button" aria-pressed={lang === "ar"} onClick={() => setLangState("ar")}>
                  العربية
                </button>
              </div>
            </div>
            </div>
          </header>
        </div>
        <div className={`pf-stage ${detail ? "pf-stage-detail" : ""}`}>
          {role === "agent" ? <AgentView /> : detail ? <DetailView /> : <SearchView />}
        </div>
        <Sheets />
        {toast && (
          <div className="pf-toast" role="status">
            {t.toasts[toast]}
          </div>
        )}
      </div>
    </PfContext.Provider>
  );
}

