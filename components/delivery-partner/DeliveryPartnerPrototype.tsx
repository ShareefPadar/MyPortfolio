"use client";

import { useEffect, useRef, useState } from "react";
import { Wordmark } from "./bits";
import { ui } from "./copy";
import CustomerView from "./CustomerView";
import {
  DEFAULT_ESTIMATE,
  DOCS,
  EMPTY_INTEREST,
  SAMPLE_HOLDER,
  SAMPLE_IBAN,
  SAMPLE_INTEREST,
  docInfo,
  menuFor,
} from "./data";
import { DpContext, type DpContextValue } from "./dp-context";
import EstimateView from "./EstimateView";
import { ibanError, validateInterest } from "./logic";
import OnboardingView from "./OnboardingView";
import PayoutsView from "./PayoutsView";
import { prototypeCss } from "./prototype.css";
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

const EMPTY_DOC: DocState = { status: "not_started", fileName: null, reason: null };
const initialDocs = (): Record<DocId, DocState> => ({ licence: EMPTY_DOC, eid: EMPTY_DOC, tax: EMPTY_DOC });

const PRESETS: Record<Preset, Sim> = {
  day0: { day: 0, delayed: false, fix: "missing", preset: "day0" },
  day20: { day: 20, delayed: false, fix: "missing", preset: "day20" },
  day46: { day: 46, delayed: false, fix: "missing", preset: "day46" },
  delayed: { day: 46, delayed: true, fix: "missing", preset: "delayed" },
};

/**
 * Unsolicited concept for the restaurant side of a three-sided food-delivery
 * marketplace: an earnings estimate before signup, staged onboarding, and a
 * payouts view that designs the wait before the first payout.
 * Debranded on purpose: no platform name, logo or brand colour.
 * All state is in memory. Nothing is sent anywhere. Sample data only.
 */
export default function DeliveryPartnerPrototype({ fontClassName }: { fontClassName: string }) {
  const [lang, setLang] = useState<Lang>("en");
  const [tab, setTabState] = useState<Tab>("estimate");
  const [estimate, setEstimate] = useState<Estimate>(DEFAULT_ESTIMATE);
  const [interest, setInterest] = useState<Interest>(EMPTY_INTEREST);
  const [interestErrors, setInterestErrors] = useState<InterestErrors>({});
  const [interestTried, setInterestTried] = useState(false);
  const [step, setStep] = useState<Step>(1);
  const [interestDone, setInterestDone] = useState(false);
  const [menu, setMenu] = useState<MenuItem[] | null>(null);
  const [menuDone, setMenuDone] = useState(false);
  const [vatRegistered, setVatRegisteredState] = useState(true);
  const [docs, setDocs] = useState<Record<DocId, DocState>>(initialDocs);
  const [bank, setBank] = useState<Bank>({ holder: "", iban: "" });
  const [bankTried, setBankTried] = useState(false);
  const [bankDone, setBankDone] = useState(false);
  const [sim, setSim] = useState<Sim>(PRESETS.day0);
  const [cart, setCart] = useState<Record<string, number>>({});
  const [toast, setToast] = useState<string | null>(null);
  const timers = useRef<number[]>([]);
  const t = ui(lang);

  useEffect(() => {
    const html = document.documentElement;
    const previous = html.getAttribute("lang");
    html.lang = lang;
    return () => {
      if (previous) html.lang = previous;
    };
  }, [lang]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [tab, step]);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 4200);
    return () => window.clearTimeout(timer);
  }, [toast]);

  useEffect(() => {
    const pending = timers.current;
    return () => pending.forEach((id) => window.clearTimeout(id));
  }, []);

  const docsDone =
    docs.licence.status === "accepted" &&
    docs.eid.status === "accepted" &&
    (!vatRegistered || docs.tax.status === "accepted");

  const done: Record<Step, boolean> = {
    1: interestDone,
    2: interestDone && menuDone,
    3: interestDone && menuDone && docsDone,
    4: interestDone && menuDone && docsDone && bankDone,
  };

  const unlocked = (target: Step) => target === 1 || done[(target - 1) as Step];

  const bankErr = ibanError(bank.iban);
  const holderErr = bank.holder.trim().length < 2 ? "Add the name exactly as it shows on the bank account." : null;

  const patchDoc = (id: DocId, patch: Partial<DocState>) => {
    setDocs((prev) => ({ ...prev, [id]: { ...prev[id], ...patch } }));
  };

  const queueReview = (ids: DocId[]) => {
    const timer = window.setTimeout(() => {
      setDocs((prev) => {
        const next = { ...prev };
        ids.forEach((id) => {
          if (next[id].status === "uploaded") next[id] = { ...next[id], status: "in_review" };
        });
        return next;
      });
    }, 1100);
    timers.current.push(timer);
  };

  const requiredDocs = DOCS.filter((doc) => doc.id !== "tax" || vatRegistered).map((doc) => doc.id);

  const value: DpContextValue = {
    lang,
    t,
    tab,
    estimate,
    interest,
    interestErrors,
    step,
    done,
    menu,
    vatRegistered,
    docs,
    bank,
    bankError: bankTried ? bankErr : null,
    holderError: bankTried ? holderErr : null,
    sim,
    cart,
    storeName: interest.businessName.trim() || "Sample Kitchen",
    setLang,
    setTab: (next) => setTabState(next),
    notify: setToast,
    patchEstimate: (patch) => setEstimate((prev) => ({ ...prev, ...patch })),
    resetEstimate: () => setEstimate(DEFAULT_ESTIMATE),
    startSignup: () => {
      setInterest((prev) => ({ ...prev, area: estimate.area, cuisine: estimate.cuisine }));
      setInterestErrors((prev) => ({ ...prev, area: undefined, cuisine: undefined }));
      setStep(1);
      setTabState("signup");
      setToast(t.carried);
    },
    patchInterest: (patch) => {
      const next = { ...interest, ...patch };
      setInterest(next);
      if (interestTried) setInterestErrors(validateInterest(next));
      if (interestDone) setInterestDone(false);
    },
    submitInterest: () => {
      const errors = validateInterest(interest);
      setInterestTried(true);
      setInterestErrors(errors);
      if (Object.keys(errors).length) {
        setToast("A few details need a look. They're marked in red.");
        return;
      }
      setInterestDone(true);
      setStep(2);
      setToast("Saved. Next, your menu draft.");
    },
    fillSampleInterest: () => {
      const next: Interest = {
        businessName: interest.businessName || SAMPLE_INTEREST.businessName,
        area: interest.area || estimate.area,
        cuisine: interest.cuisine || estimate.cuisine,
        mobile: SAMPLE_INTEREST.mobile,
      };
      setInterest(next);
      setInterestErrors(interestTried ? validateInterest(next) : {});
    },
    goToStep: (target) => {
      if (!unlocked(target)) {
        setToast(`Finish step ${target - 1} first. It unlocks this one.`);
        return;
      }
      setStep(target);
      setTabState("signup");
    },
    loadSampleMenu: () => {
      setMenu(menuFor(interest.cuisine || estimate.cuisine));
      setMenuDone(false);
      setToast("Sample menu loaded. We read 5 items. Check the prices.");
    },
    clearMenu: () => {
      setMenu(null);
      setMenuDone(false);
    },
    setItemPrice: (id, price) => {
      setMenu((prev) => prev?.map((item) => (item.id === id ? { ...item, price } : item)) ?? prev);
    },
    toggleItem: (id) => {
      setMenu((prev) => prev?.map((item) => (item.id === id ? { ...item, hidden: !item.hidden } : item)) ?? prev);
    },
    confirmMenu: () => {
      if (!menu) return;
      if (!menu.some((item) => !item.hidden)) {
        setToast("Keep at least one item on the menu.");
        return;
      }
      if (menu.some((item) => !item.hidden && !(item.price > 0))) {
        setToast("Every item on the menu needs a price above 0.");
        return;
      }
      setMenuDone(true);
      setStep(3);
      setToast("Menu draft saved. Next, documents.");
    },
    setVatRegistered: (next) => setVatRegisteredState(next),
    uploadDoc: (id) => {
      patchDoc(id, { status: "uploaded", fileName: docInfo(id).fileName, reason: null });
      queueReview([id]);
    },
    reviewDoc: (id, outcome) => {
      if (outcome === "accept") {
        patchDoc(id, { status: "accepted", reason: null });
        setToast(`${docInfo(id).title} accepted.`);
      } else {
        patchDoc(id, { status: "rejected", reason: docInfo(id).rejectReason });
        setToast(`${docInfo(id).title} needs a new upload. The reason is on the card.`);
      }
    },
    acceptAllInReview: () => {
      const ids = requiredDocs.filter((id) => docs[id].status === "in_review" || docs[id].status === "uploaded");
      if (!ids.length) {
        setToast("Nothing is in review. Upload a document first.");
        return;
      }
      setDocs((prev) => {
        const next = { ...prev };
        ids.forEach((id) => {
          next[id] = { ...next[id], status: "accepted", reason: null };
        });
        return next;
      });
      setToast(ids.length === 1 ? "1 document accepted." : `${ids.length} documents accepted.`);
    },
    rejectOne: () => {
      const order: DocId[] = ["licence", "eid", "tax"];
      const target = order.find(
        (id) => requiredDocs.includes(id) && ["uploaded", "in_review", "accepted"].includes(docs[id].status),
      );
      if (!target) {
        setToast("Upload a document first, then you can simulate a rejection.");
        return;
      }
      patchDoc(target, { status: "rejected", reason: docInfo(target).rejectReason });
      setToast(`${docInfo(target).title} rejected, with a reason you can fix.`);
    },
    uploadAllSample: () => {
      const ids = requiredDocs.filter((id) => docs[id].status === "not_started" || docs[id].status === "rejected");
      if (!ids.length) {
        setToast("Everything needed is already uploaded.");
        return;
      }
      setDocs((prev) => {
        const next = { ...prev };
        ids.forEach((id) => {
          next[id] = { status: "uploaded", fileName: docInfo(id).fileName, reason: null };
        });
        return next;
      });
      queueReview(ids);
    },
    patchBank: (patch) => {
      setBank((prev) => ({ ...prev, ...patch }));
      if (bankDone) setBankDone(false);
    },
    saveBank: () => {
      setBankTried(true);
      if (bankErr || holderErr) {
        setToast("Check the bank details marked in red.");
        return;
      }
      setBankDone(true);
      setToast("Bank details checked on this page. Nothing was sent anywhere.");
    },
    fillSampleBank: () => {
      setBank({ holder: interest.businessName.trim() ? `${interest.businessName.trim()} LLC` : SAMPLE_HOLDER, iban: SAMPLE_IBAN });
    },
    applyPreset: (preset) => setSim(PRESETS[preset]),
    setDay: (day) => setSim((prev) => ({ ...prev, day, preset: null })),
    fixUpload: () => {
      setSim((prev) => ({ ...prev, fix: "in_review" }));
      setToast("Tax certificate uploaded. It's in review now.");
    },
    fixAccept: () => {
      setSim((prev) => ({ ...prev, fix: "accepted" }));
      setToast("Certificate accepted. The held payout is released.");
    },
    addToCart: (id) => setCart((prev) => ({ ...prev, [id]: (prev[id] ?? 0) + 1 })),
    removeFromCart: (id) =>
      setCart((prev) => {
        const next = { ...prev };
        if ((next[id] ?? 0) <= 1) delete next[id];
        else next[id] -= 1;
        return next;
      }),
  };

  const rtl = lang === "ar";
  const englishOnly = rtl && tab !== "estimate";
  const tabs: Tab[] = ["estimate", "signup", "payouts", "customer"];

  return (
    <DpContext.Provider value={value}>
      <div className={`dp ${fontClassName}`} dir={rtl ? "rtl" : "ltr"} lang={lang}>
        <style>{prototypeCss}</style>
        <div className="dp-top">
          <p className="dp-banner">{t.banner}</p>
          <header className="dp-header">
            <div className="dp-header-inner">
              <button
                type="button"
                className="dp-brand"
                onClick={() => setTabState("estimate")}
                aria-label={`${t.brand}, ${t.tabs.estimate}`}
              >
                <Wordmark label={t.brand} />
              </button>
              <nav className="dp-tabs" aria-label={t.sections}>
                {tabs.map((id) => (
                  <button
                    key={id}
                    type="button"
                    className={tab === id ? "on" : ""}
                    aria-current={tab === id ? "page" : undefined}
                    onClick={() => setTabState(id)}
                  >
                    {t.tabs[id]}
                    {id === "signup" && (
                      <span className="dp-tab-count">{Object.values(done).filter(Boolean).length}/4</span>
                    )}
                  </button>
                ))}
              </nav>
              <div className="dp-seg dp-lang" role="group" aria-label={t.languageLabel}>
                <button type="button" aria-pressed={lang === "en"} onClick={() => setLang("en")}>
                  EN
                </button>
                <button type="button" aria-pressed={lang === "ar"} onClick={() => setLang("ar")} lang="ar">
                  العربية
                </button>
              </div>
            </div>
          </header>
        </div>

        {englishOnly && (
          <div className="dp-shell">
            <p className="dp-en-only">
              <span>{t.englishOnly}</span>
              <button type="button" className="dp-link" onClick={() => setTabState("estimate")}>
                {t.backToEstimate}
              </button>
            </p>
          </div>
        )}

        <div className="dp-shell dp-stage" dir={englishOnly ? "ltr" : undefined} lang={englishOnly ? "en" : undefined}>
          {tab === "estimate" ? (
            <EstimateView />
          ) : tab === "signup" ? (
            <OnboardingView />
          ) : tab === "payouts" ? (
            <PayoutsView />
          ) : (
            <CustomerView />
          )}
        </div>

        <footer className="dp-footer" dir={englishOnly ? "ltr" : undefined}>
          <div className="dp-shell">
            <p>
              {rtl && !englishOnly
                ? "نموذج مفهوم لملف أعمال. أسماء وأسعار ونسب تجريبية. لا يتم إرسال أي شيء."
                : "Concept prototype for a portfolio. Sample names, prices and rates. Nothing you type is sent anywhere."}
            </p>
          </div>
        </footer>

        {toast && (
          <div className="dp-toast" role="status" dir={englishOnly || !rtl ? "ltr" : "rtl"}>
            <span>{toast}</span>
            <button type="button" aria-label="Dismiss" onClick={() => setToast(null)}>
              ×
            </button>
          </div>
        )}
      </div>
    </DpContext.Provider>
  );
}
