"use client";

import { useEffect, useState } from "react";
import BrowseView from "./BrowseView";
import { HeartIcon, Logo, MenuIcon } from "./bits";
import { BUDGETS, CLOCK_MS, OCCASIONS, SAMPLE_REQUEST } from "./data";
import ListingView from "./ListingView";
import {
  budgetById,
  defaultFilters,
  packageOf,
  parseQuery,
  quoteValidUntil,
  similarPackages,
  spendMatchesBand,
  vendorOf,
} from "./logic";
import { PpContext, usePp, type PpContextValue } from "./pp-context";
import { prototypeCss } from "./prototype.css";
import QuoteView from "./QuoteView";
import StatusView from "./StatusView";
import type { DialogName, Draft, Filters, RequestRec, Role, SearchNote, SeekerView } from "./types";
import VendorView from "./VendorView";

/**
 * Unsolicited PartyPlatform concept. Seeker and vendor share one in-memory
 * request list, so a quote sent on the vendor side shows on the seeker side
 * immediately. Not affiliated with The PartyPlatform. Not client work.
 */
export default function PartyPlatformPrototype({
  fontClassName,
  showDisclaimer = true,
}: {
  fontClassName: string;
  showDisclaimer?: boolean;
}) {
  const [role, setRoleState] = useState<Role>("seeker");
  const [view, setView] = useState<SeekerView>({ name: "browse" });
  const [filters, setFilters] = useState<Filters>(defaultFilters);
  const [searchNote, setSearchNote] = useState<SearchNote | null>(null);
  const [saved, setSaved] = useState<string[]>([]);
  const [requests, setRequests] = useState<RequestRec[]>([SAMPLE_REQUEST]);
  const [draft, setDraft] = useState<Draft | null>(null);
  const [dialog, setDialog] = useState<DialogName>(null);
  const [vendorId, setVendorId] = useState("bayloft");
  const [openRequestId, setOpenRequestId] = useState<string | null>("sample");
  const [menu, setMenu] = useState<"occasions" | "mobile" | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [role, view]);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 4200);
    return () => window.clearTimeout(timer);
  }, [toast]);

  useEffect(() => {
    if (!dialog) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setDialog(null);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [dialog]);

  const patchFilters = (patch: Partial<Filters>) => {
    setFilters((prev) => ({ ...prev, ...patch }));
    setSearchNote(null);
    setView({ name: "browse" });
    setRoleState("seeker");
  };

  const value: PpContextValue = {
    role,
    view,
    filters,
    searchNote,
    saved,
    requests,
    draft,
    dialog,
    vendorId,
    openRequestId,
    menu,
    setRole: (next) => {
      setMenu(null);
      setDialog(null);
      setRoleState(next);
    },
    setView,
    setMenu,
    patchFilters,
    toggleSaved: (id) => {
      setSaved((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
    },
    patchDraft: (patch) => setDraft((prev) => (prev ? { ...prev, ...patch } : prev)),
    setDialog,
    chooseVendor: (id) => {
      setVendorId(id);
      setOpenRequestId((current) => {
        const still = requests.find((item) => item.id === current && item.items.some((row) => row.vendorId === id));
        if (still) return current ?? null;
        return requests.find((item) => item.items.some((row) => row.vendorId === id))?.id ?? null;
      });
    },
    setOpenRequestId,
    goHome: () => {
      setRoleState("seeker");
      setFilters(defaultFilters());
      setSearchNote(null);
      setView({ name: "browse" });
      setMenu(null);
      setDialog(null);
    },
    openListing: (packageId) => {
      setRoleState("seeker");
      setView({ name: "listing", packageId });
      setMenu(null);
    },
    openQuote: (packageId) => {
      const pkg = packageOf(packageId);
      const band = spendMatchesBand(filters.spendMin, filters.spendMax);
      setDraft({
        date: filters.date ?? "",
        guests: filters.guests ? String(filters.guests) : "",
        emirate: pkg.emirate,
        budget: band ?? "",
        packageIds: [packageId],
        phone: "",
        consent: false,
      });
      setRoleState("seeker");
      setView({ name: "quote", step: 1 });
      setMenu(null);
    },
    openStatus: (requestId) => {
      setRoleState("seeker");
      setView({ name: "status", requestId });
      setMenu(null);
    },
    applySearch: (raw) => {
      const parsed = parseQuery(raw);
      setFilters((prev) => ({
        ...prev,
        category: parsed.category ?? prev.category,
        guests: parsed.guests,
        spendMin: parsed.spendMax != null ? parsed.spendMin : null,
        spendMax: parsed.spendMax,
        area: parsed.area,
        occasion: parsed.occasion,
        keyword: parsed.keyword,
        savedOnly: false,
      }));
      const read = parsed.read.length
        ? `Read as: ${parsed.read.join(", ")}.`
        : parsed.keyword
          ? `No match for “${parsed.keyword}”.`
          : "";
      setSearchNote(read || parsed.ignored ? { read, ignored: parsed.ignored } : null);
      setView({ name: "browse" });
      setRoleState("seeker");
    },
    clearFilters: () => {
      setFilters((prev) => ({ ...defaultFilters(), category: prev.category, sort: prev.sort }));
      setSearchNote(null);
    },
    setBudget: (id) => {
      const band = budgetById(id);
      const on = spendMatchesBand(filters.spendMin, filters.spendMax) === id;
      patchFilters(on ? { spendMin: null, spendMax: null } : { spendMin: band.min, spendMax: band.max });
    },
    addSimilar: () => {
      if (!draft) return;
      const extra = similarPackages(draft);
      if (!extra.length) {
        setToast("No similar vendor fits this guest count.");
        return;
      }
      setDraft({ ...draft, packageIds: [...draft.packageIds, ...extra.map((pkg) => pkg.id)] });
      const count = extra.length;
      setToast(count === 1 ? "Added 1 similar vendor." : `Added ${count} similar vendors.`);
    },
    removeDraftPackage: (packageId) => {
      setDraft((prev) => {
        if (!prev || prev.packageIds.length < 2) return prev;
        return { ...prev, packageIds: prev.packageIds.filter((id) => id !== packageId) };
      });
    },
    sendRequest: () => {
      if (!draft || !draft.emirate || !draft.budget) return;
      const id = `req-${requests.length + 1}`;
      const next: RequestRec = {
        id,
        sample: false,
        date: draft.date,
        guests: Number(draft.guests),
        emirate: draft.emirate,
        budget: draft.budget,
        sentAt: CLOCK_MS,
        phone: draft.phone.trim(),
        acceptedVendorId: null,
        items: draft.packageIds.map((packageId) => ({
          vendorId: packageOf(packageId).vendorId,
          packageId,
          stage: "sent" as const,
          quote: null,
          nudge: false,
        })),
      };
      setRequests((prev) => [next, ...prev]);
      setView({ name: "status", requestId: id });
      setToast("Request sent. Vendors see it in their view.");
    },
    markSeen: (requestId, id) => {
      setRequests((prev) =>
        prev.map((request) => {
          if (request.id !== requestId) return request;
          return {
            ...request,
            items: request.items.map((item) =>
              item.vendorId === id && item.stage === "sent" && !item.quote ? { ...item, stage: "seen" } : item,
            ),
          };
        }),
      );
    },
    sendVendorQuote: (requestId, id, price) => {
      setRequests((prev) =>
        prev.map((request) => {
          if (request.id !== requestId) return request;
          return {
            ...request,
            items: request.items.map((item) => {
              if (item.vendorId !== id || item.quote) return item;
              const pkg = packageOf(item.packageId);
              return {
                ...item,
                stage: "seen" as const,
                quote: {
                  price,
                  unit: pkg.quoteUnit,
                  included: pkg.included,
                  deposit: pkg.deposit,
                  cancellation: pkg.cancellation,
                  capacityMin: pkg.capacityMin,
                  capacityMax: pkg.capacityMax,
                  validUntil: quoteValidUntil(),
                  note: "Sent from the one-tap template.",
                },
              };
            }),
          };
        }),
      );
      setToast("Quote sent. The seeker can see it on the request.");
    },
    acceptQuote: (requestId, id) => {
      setRequests((prev) => prev.map((request) => (request.id === requestId ? { ...request, acceptedVendorId: id } : request)));
      setToast(`${vendorOf(id).name} can now see the phone number on this request.`);
    },
    nudge: (requestId, id) => {
      setRequests((prev) =>
        prev.map((request) => {
          if (request.id !== requestId) return request;
          return {
            ...request,
            items: request.items.map((item) => (item.vendorId === id ? { ...item, nudge: true } : item)),
          };
        }),
      );
      setToast("Nudge asked. Nothing is sent from this prototype.");
    },
  };

  const onExplore = () => {
    setRoleState("seeker");
    setView({ name: "browse" });
    setMenu(null);
  };

  return (
    <PpContext.Provider value={value}>
      <div className={`pp ${fontClassName}`}>
        <style>{prototypeCss}</style>
        <div className="pp-top">
          {showDisclaimer && (
            <p className="pp-disclaimer">Unsolicited UX concept · Not affiliated with The PartyPlatform · Not client work</p>
          )}
          <header className="pp-header">
            <div className="pp-header-inner">
              <button type="button" className="pp-brand" onClick={value.goHome}>
                <Logo />
                <span className="pp-word">PartyPlatform</span>
              </button>
              <nav className="pp-nav" aria-label="Sections">
                <button type="button" className={role === "seeker" && view.name === "browse" ? "on" : ""} onClick={onExplore}>
                  Explore
                </button>
                <span className="pp-nav-item">
                  <button
                    type="button"
                    aria-expanded={menu === "occasions"}
                    onClick={() => setMenu(menu === "occasions" ? null : "occasions")}
                  >
                    Occasions
                  </button>
                  {menu === "occasions" && (
                    <div className="pp-pop" role="group" aria-label="Occasions">
                      {OCCASIONS.map((occasion) => (
                        <button
                          key={occasion}
                          type="button"
                          aria-pressed={filters.occasion === occasion}
                          onClick={() => {
                            patchFilters({ occasion: filters.occasion === occasion ? null : occasion });
                            setMenu(null);
                          }}
                        >
                          {occasion}
                        </button>
                      ))}
                    </div>
                  )}
                </span>
                <button type="button" onClick={() => setDialog("inspiration")}>
                  Inspiration
                </button>
                <button type="button" className={view.name === "requests" || view.name === "status" ? "on" : ""} onClick={() => { setRoleState("seeker"); setView({ name: "requests" }); setMenu(null); }}>
                  Requests
                </button>
              </nav>
              <div className="pp-seg pp-role" role="group" aria-label="View">
                <button type="button" aria-pressed={role === "seeker"} onClick={() => value.setRole("seeker")}>
                  Seeker
                </button>
                <button type="button" aria-pressed={role === "vendor"} onClick={() => value.setRole("vendor")}>
                  Vendor
                </button>
              </div>
              <div className="pp-header-end">
                <button type="button" className="pp-icon" aria-label={`Saved, ${saved.length}`} onClick={() => patchFilters({ savedOnly: !filters.savedOnly })}>
                  <HeartIcon filled={filters.savedOnly || saved.length > 0} />
                  {saved.length > 0 && <span className="pp-badge">{saved.length}</span>}
                </button>
                <button type="button" className="pp-create" onClick={() => setDialog("event")}>
                  Create Event
                </button>
                <button
                  type="button"
                  className="pp-icon pp-burger"
                  aria-label="Menu"
                  aria-expanded={menu === "mobile"}
                  onClick={() => setMenu(menu === "mobile" ? null : "mobile")}
                >
                  <MenuIcon />
                </button>
              </div>
            </div>
            <div className={`pp-mobile-panel ${menu === "mobile" ? "open" : ""}`}>
              <button type="button" onClick={onExplore}>Explore</button>
              {OCCASIONS.map((occasion) => (
                <button key={occasion} type="button" onClick={() => { patchFilters({ occasion }); setMenu(null); }}>
                  {occasion}
                </button>
              ))}
              <button type="button" onClick={() => { setDialog("inspiration"); setMenu(null); }}>Inspiration</button>
              <button type="button" onClick={() => { setRoleState("seeker"); setView({ name: "requests" }); setMenu(null); }}>Requests</button>
              <button type="button" onClick={() => { setDialog("event"); setMenu(null); }}>Create Event</button>
            </div>
          </header>
        </div>

        <div className="pp-wrap">
          {role === "vendor" ? (
            <VendorView />
          ) : view.name === "listing" ? (
            <ListingView key={view.packageId} />
          ) : view.name === "quote" ? (
            <QuoteView />
          ) : view.name === "status" ? (
            <StatusView />
          ) : view.name === "requests" ? (
            <RequestsList />
          ) : (
            <BrowseView />
          )}
        </div>

        {role === "seeker" && (
          <footer className="pp-footer">
            <div className="pp-footer-inner">
              <div>
                <Logo />
                <p>A concept of the marketplace. Sample businesses, prices and reply times.</p>
              </div>
              <div>
                <h2>Explore</h2>
                <button type="button" onClick={() => patchFilters({ category: "venues" })}>Venues</button>
                <button type="button" onClick={() => patchFilters({ category: "yachts" })}>Yachts</button>
                <button type="button" onClick={() => { setRoleState("seeker"); setView({ name: "requests" }); }}>Requests</button>
              </div>
              <div>
                <h2>Already on the product</h2>
                <button type="button" onClick={() => setDialog("event")}>Create an event</button>
                <button type="button" onClick={() => setDialog("concierge")}>WhatsApp concierge</button>
                <button type="button" onClick={() => value.setRole("vendor")}>Vendor view</button>
              </div>
            </div>
            <p className="pp-legal">Concept prototype for a portfolio. Not The PartyPlatform. Not client work.</p>
          </footer>
        )}

        {dialog && (
          <div className="pp-dialog-back" onClick={() => setDialog(null)}>
            <div
              className="pp-dialog"
              role="dialog"
              aria-modal="true"
              aria-labelledby="pp-dialog-title"
              onClick={(event) => event.stopPropagation()}
            >
              <DialogBody name={dialog} filters={filters} onClose={() => setDialog(null)} />
            </div>
          </div>
        )}
        {toast && (
          <div className="pp-toast" role="status">
            {toast}
          </div>
        )}
      </div>
    </PpContext.Provider>
  );
}

function RequestsList() {
  const pp = usePp();
  return (
    <div>
      <h1 className="pp-h1">Requests</h1>
      <p className="pp-lede">Each request can go to 5 vendors. Open one to see replies.</p>
      {pp.requests.length === 0 && <p className="pp-note">No requests yet.</p>}
      {pp.requests.map((request) => (
        <button key={request.id} type="button" className="pp-request" onClick={() => pp.openStatus(request.id)}>
          <span>
            <strong>
              {request.guests} guests · {request.emirate}
              {request.sample && <span className="pp-tag">Sample</span>}
            </strong>
            <span className="pp-meta">
              {request.date} · {request.items.length} vendor{request.items.length === 1 ? "" : "s"} · {BUDGETS.find((band) => band.id === request.budget)?.label}
            </span>
          </span>
          <span className="pp-link">Open</span>
        </button>
      ))}
    </div>
  );
}

function DialogBody({ name, filters, onClose }: { name: Exclude<DialogName, null>; filters: Filters; onClose: () => void }) {
  const bits = [
    filters.guests ? `${filters.guests} guests` : null,
    filters.area,
    filters.occasion,
    spendMatchesBand(filters.spendMin, filters.spendMax)
      ? BUDGETS.find((band) => band.id === spendMatchesBand(filters.spendMin, filters.spendMax))?.label
      : null,
  ].filter(Boolean);
  const message = `I need ${filters.category === "yachts" ? "a yacht" : "a venue"}${bits.length ? ` (${bits.join(", ")})` : ""}.`;

  if (name === "concierge") {
    return (
      <>
        <h2 id="pp-dialog-title">WhatsApp concierge</h2>
        <p>On the live site this opens WhatsApp. Nothing is sent from this prototype.</p>
        <p>The message would say: “{message}”</p>
        <div className="pp-actions">
          <button type="button" className="pp-btn" onClick={onClose}>Close</button>
        </div>
      </>
    );
  }
  if (name === "event") {
    return (
      <>
        <h2 id="pp-dialog-title">Create an event</h2>
        <p>The free event page, with RSVPs and co-hosts, is already on The PartyPlatform. This concept does not change it.</p>
        <div className="pp-actions">
          <button type="button" className="pp-btn" onClick={onClose}>Close</button>
        </div>
      </>
    );
  }
  return (
    <>
      <h2 id="pp-dialog-title">Inspiration</h2>
      <p>Guides already sit on the category pages. This concept does not rewrite them.</p>
      <div className="pp-actions">
        <button type="button" className="pp-btn" onClick={onClose}>Close</button>
      </div>
    </>
  );
}
