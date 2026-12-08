"use client";

import { useState } from "react";

// ── Harbor Business · account hold communication · prototype ──
// A concept by Shareef Padar. "Harbor" is an invented bank; the case,
// company, people, dates and amounts are illustrative. The problem it
// answers comes from dated public reviews of UAE business banking holds
// (ownership and director changes), cited in content/work/wio.mdx.
//
// Thesis: a review always has a stage, an owner and a clock. The
// customer usually gets "wait another 24 hours" instead.
//
// Illustrative timeline (working days, Mon to Fri, October):
//   Day 1  · 5 Oct   hold applied, 4 documents received
//   Day 2  · 6 Oct   all 4 accepted
//   Day 4  · 8 Oct   compliance review
//   Day 5  · 9 Oct   (waiting scenario only) 1 new document requested
//   Day 6  · 12 Oct  default view: on track
//   Day 8  · 14 Oct  external registry verification
//   Day 9–10         support says "within 24 hours"
//   Day 11 · 19 Oct  estimate missed, escalated, revised to 4–6 more days
//   Day 13 · 21 Oct  slipped scenario
//   Day 15 · 23 Oct  resolved, inside the revised range

type Scenario = "track" | "waiting" | "slipped" | "resolved";
type Doc = { name: string; state: "accepted" | "needed" | "submitted"; note: string };

const SCENARIO_DAY: Record<Scenario, number> = {
  track: 6,
  waiting: 6,
  slipped: 13,
  resolved: 15,
};

const NAV = [
  { id: "status", label: "Review status", sub: "Live tracker" },
  { id: "notice", label: "What happened", sub: "Notification" },
  { id: "action", label: "Action required", sub: "" },
  { id: "access", label: "What still works", sub: "Access scope" },
];

const STAGES = [
  { id: "received", label: "Documents received", done: "All 4 accepted on day 2", start: 1 },
  { id: "review", label: "Compliance review", done: "Completed day 8", start: 4 },
  { id: "external", label: "External verification", done: "Completed", start: 8 },
  { id: "decision", label: "Decision and reactivation", done: "Completed", start: 15 },
];

const BASE_DOCS: Doc[] = [
  { name: "Amended trade licence", state: "accepted", note: "Accepted day 2" },
  { name: "New shareholder passport copy", state: "accepted", note: "Accepted day 2" },
  { name: "Signed board resolution", state: "accepted", note: "Accepted day 2" },
  { name: "Updated memorandum of association", state: "accepted", note: "Accepted day 2" },
];

const NEW_REQUEST: Doc = {
  name: "Source of funds, new shareholder",
  state: "needed",
  note: "First request, made day 5. Six months of the new shareholder's personal statements.",
};

const docsFor = (s: Scenario): Doc[] => (s === "waiting" ? [...BASE_DOCS, NEW_REQUEST] : BASE_DOCS);

export default function HarborPrototype() {
  const [scenario, setScenario] = useState<Scenario>("track");
  const [screen, setScreen] = useState("status");
  const [docs, setDocs] = useState<Doc[]>(BASE_DOCS);
  const [settlement, setSettlement] = useState<string | null>(null);

  const day = SCENARIO_DAY[scenario];
  const resolved = scenario === "resolved";
  const slipped = scenario === "slipped";
  const outstanding = docs.filter((d) => d.state === "needed").length;
  const blocked = outstanding > 0;
  const justSent = docs.some((d) => d.state === "submitted");

  const go = (s: string) => setScreen(s);
  const pick = (s: Scenario) => {
    setScenario(s);
    setDocs(docsFor(s));
    setScreen("status");
  };

  let view;
  if (screen === "settle" && !resolved) {
    view = <Settle current={settlement} onDone={setSettlement} onGo={go} />;
  } else if (screen === "action") {
    view = <ActionRequired docs={docs} setDocs={setDocs} onGo={go} resolved={resolved} />;
  } else if (screen === "access") {
    view = <Access resolved={resolved} />;
  } else if (resolved) {
    view = <Resolved settlement={settlement} />;
  } else if (screen === "notice") {
    view = (
      <Notice onGo={go} blocked={blocked} outstanding={outstanding} settlement={settlement} />
    );
  } else {
    view = (
      <Status
        day={day}
        slipped={slipped}
        blocked={blocked}
        justSent={justSent}
        outstanding={outstanding}
        onGo={go}
      />
    );
  }

  return (
    <div className="mz">
      <Styles />
      <div className="mz-shell">
        <Rail current={screen} onGo={go} resolved={resolved} outstanding={outstanding} />
        <main className="mz-main">
          <Sim scenario={scenario} onPick={pick} />
          <TopStrip
            day={day}
            slipped={slipped}
            resolved={resolved}
            blocked={blocked}
            outstanding={outstanding}
            onGo={go}
          />
          <div key={screen + scenario + outstanding + justSent} className="mz-anim">
            {view}
          </div>
        </main>
      </div>
    </div>
  );
}

/* ── Rail ───────────────────────────────────────────────── */

function Rail({ current, onGo, resolved, outstanding }: any) {
  return (
    <aside className="rail">
      <div className="rail-brand">
        <span className="rail-mark">H</span>
        <span className="rail-name">Harbor<span className="rail-biz">Business</span></span>
      </div>

      <div className="rail-acct">
        <span className="rail-acct-name">Meridian Trading FZ-LLC</span>
        <span className={`rail-acct-state ${resolved ? "ok" : "held"}`}>
          {resolved ? "Active" : "On hold"}
        </span>
      </div>

      <nav className="rail-nav">
        {NAV.map((n) => (
          <button
            key={n.id}
            className={`rail-item ${current === n.id ? "on" : ""}`}
            aria-current={current === n.id ? "page" : undefined}
            onClick={() => onGo(n.id)}
          >
            <span className="rail-item-label">
              {n.label}
              {n.id === "action" && outstanding > 0 && (
                <span className="rail-badge">{outstanding}</span>
              )}
            </span>
            <span className="rail-item-sub">
              {n.id === "action"
                ? outstanding > 0
                  ? "Waiting on you"
                  : "Nothing outstanding"
                : n.id === "status" && resolved
                ? "Summary"
                : n.sub}
            </span>
          </button>
        ))}
      </nav>

      <div className="rail-foot">
        <span className="rail-foot-k">Case reference</span>
        <span className="rail-foot-v">HB-7302-14</span>
        <span className="rail-foot-note">Quote this on any call. Updates appear here first.</span>
      </div>
    </aside>
  );
}

/* ── Persistent top strip: the day counter lives everywhere ── */

function TopStrip({ day, slipped, resolved, blocked, outstanding, onGo }: any) {
  if (resolved) {
    return (
      <div className="strip ok">
        <span className="strip-dot ok" />
        <span className="strip-main">Account reactivated</span>
        <span className="strip-meta">Completed on working day {day}</span>
      </div>
    );
  }
  if (blocked) {
    return (
      <div className="strip block">
        <span className="strip-dot block" />
        <span className="strip-main">
          Clock paused at day 5 · waiting on {outstanding} document
          {outstanding > 1 ? "s" : ""} from you
        </span>
        <button className="strip-act" onClick={() => onGo("action")}>
          Review now
        </button>
      </div>
    );
  }
  return (
    <div className={`strip ${slipped ? "slip" : ""}`}>
      <span className={`strip-dot ${slipped ? "slip" : ""}`} />
      <span className="strip-main">
        {slipped
          ? `Working day ${day} · past our 10-day estimate`
          : `Working day ${day} of up to 10`}
      </span>
      <span className="strip-meta">Updated today, 09:12</span>
    </div>
  );
}

/* ── Status ─────────────────────────────────────────────── */

function Status({ day, slipped, blocked, justSent, outstanding, onGo }: any) {
  const currentIdx = blocked ? 1 : day >= 8 ? 2 : day >= 4 ? 1 : 0;

  const early = [
    ["Day 4 · 8 Oct", "Moved to compliance review"],
    ["Day 2 · 6 Oct", "All 4 documents accepted"],
    ["Day 1 · 5 Oct", "Hold applied · 4 documents received"],
  ];
  const log = slipped
    ? [
        ["Day 13 · 21 Oct", "Case owner chased the registry · no reply yet"],
        ["Day 12 · 20 Oct", "No change · still with the registry"],
        ["Day 11 · 19 Oct", "Estimate missed · escalated to A. Rahman · revised to 4–6 more days"],
        ["Day 9 · 15 Oct", "No change · still with the registry"],
        ["Day 8 · 14 Oct", "Moved to external registry verification"],
        ...early,
      ]
    : blocked
    ? [
        ["Day 6 · 12 Oct", "No change · waiting on your document"],
        ["Day 5 · 9 Oct", "We asked for 1 new document · clock paused"],
        ...early,
      ]
    : justSent
    ? [
        ["Day 6 · 12 Oct", "Your document arrived · clock restarted"],
        ["Day 5 · 9 Oct", "We asked for 1 new document · clock paused"],
        ...early,
      ]
    : [
        ["Day 6 · 12 Oct", "No change · still in compliance review"],
        ["Day 5 · 9 Oct", "No change · still in compliance review"],
        ...early,
      ];

  return (
    <div className="page">
      <p className="kicker">Review status</p>
      <h1 className="h1">Where your review is today</h1>
      <p className="lede">
        We can't share the details of a compliance review. We can always tell
        you which stage it's in, who has it, and when it last moved.
      </p>

      {blocked && (
        <div className="alert block">
          <span className="alert-title">The clock is paused while we wait on you</span>
          <p className="p">
            On day 5 we asked for {outstanding} document we hadn't asked for
            before. The day count stopped then and restarts when it arrives.
            The review can't move until it does.
          </p>
          <button className="btn small dark" onClick={() => onGo("action")}>
            See what's needed
          </button>
        </div>
      )}

      {slipped && (
        <div className="alert">
          <span className="alert-title">We've missed our 10-day estimate</span>
          <p className="p">
            Your review passed our estimate at the end of day 10. It's with
            external registry verification, which we don't control. On day 11
            we gave your case a named owner and revised the estimate to{" "}
            <strong>4–6 more working days</strong>.
          </p>
          <div className="promises">
            <span className="promises-title">What we told you before</span>
            <div className="promise-row">
              <span className="promise-when">Days 9 and 10</span>
              <span className="promise-what">
                Support told you it would be done within 24 hours. That wasn't
                accurate, and we're sorry. Support now sees the same stage you
                see on this page.
              </span>
            </div>
          </div>
          <span className="alert-meta">
            Owner: A. Rahman · Escalated day 11 · Next update by day 15, with or
            without news
          </span>
        </div>
      )}

      <div className="stages">
        {STAGES.map((s, i) => {
          const st = i < currentIdx ? "done" : i === currentIdx ? "now" : "todo";
          const waiting = blocked && i === 1;
          return (
            <div key={s.id} className={`stage ${st} ${waiting ? "wait" : ""}`}>
              <span className="stage-node">
                {st === "done" ? "✓" : waiting ? "!" : i + 1}
              </span>
              <div className="stage-body">
                <span className="stage-label">
                  {waiting ? "Compliance review · paused" : s.label}
                </span>
                <span className="stage-note">
                  {st === "done"
                    ? s.done
                    : waiting
                    ? "Waiting on 1 document from you"
                    : st === "now"
                    ? i === 2
                      ? "With the external registry, which we don't control"
                      : "In progress with our compliance team"
                    : "Not started"}
                </span>
              </div>
              <span className="stage-when">
                {st === "done" ? `Day ${s.start}` : st === "now" ? `Since day ${s.start}` : ""}
              </span>
            </div>
          );
        })}
      </div>

      <section className="panel">
        <h2 className="panel-title">Activity · what's changed</h2>
        <div className="log">
          {log.map(([when, what]) => (
            <div key={when + what} className="log-row">
              <span className="log-when">{when}</span>
              <span className="log-what">{what}</span>
            </div>
          ))}
        </div>
        <p className="p small logfoot">
          Every change appears here first, including the days when nothing
          moved. A call to support will show the same information as this page.
        </p>
      </section>

      <div className="grid2">
        <Panel title="Estimate">
          <p className="big-num">
            {blocked ? "Paused" : slipped ? "Day 15–17" : 10 - day}
          </p>
          <p className="p small">
            {blocked
              ? "restarts when your document arrives"
              : slipped
              ? "expected finish, revised on day 11"
              : "working days left on the estimate"}
          </p>
        </Panel>
        <Panel title="Last stage change">
          <p className="big-num">Day {slipped ? 8 : 4}</p>
          <p className="p small">
            {slipped
              ? "Moved to external registry verification. Nothing needed from you."
              : blocked
              ? "Moved to compliance review."
              : "Moved to compliance review. Nothing needed from you."}
          </p>
        </Panel>
      </div>
    </div>
  );
}

/* ── What happened ──────────────────────────────────────── */

function Notice({ onGo, blocked, outstanding, settlement }: any) {
  return (
    <div className="page">
      <p className="kicker">Notification · 5 October</p>
      <h1 className="h1">
        Your account is on hold while we complete your ownership change.
      </h1>
      <p className="lede">
        You asked us to change the ownership of this account on 5 October.
        Regulations require us to re-verify a business before it can operate
        under new ownership. Your funds stay in your account throughout.
      </p>

      <div className="grid2">
        <Panel title="What's affected">
          <ul className="ticks">
            <li className="no">
              POS settlement to this account
              <span className="tick-note">
                We know this one stops you trading. See below.
              </span>
            </li>
            <li className="no">Outgoing transfers and payments</li>
            <li className="no">Card transactions</li>
          </ul>
        </Panel>
        <Panel title="What still works">
          <ul className="ticks">
            <li className="yes">Viewing balances and statements</li>
            <li className="yes">Receiving incoming funds, held until the hold lifts</li>
            <li className="yes">Exporting data for your accountant</li>
          </ul>
          <button className="link-btn" onClick={() => onGo("access")}>
            See full access scope →
          </button>
        </Panel>
      </div>

      <Panel title="If your POS is linked to this account">
        {settlement ? (
          <p className="p">
            Card takings now settle to{" "}
            <strong>
              {settlement === "new"
                ? "your new account, once the name check passes"
                : `your account ending ${settlement}`}
            </strong>
            . Settlement switches back here automatically when the hold lifts.
          </p>
        ) : (
          <p className="p">
            Card takings keep being collected and <strong>held</strong>. They
            aren't rejected, and your customers see nothing unusual. You can
            nominate another account in the business's name to receive
            settlement while the hold is on.
          </p>
        )}
        <div className="btn-row">
          <button className="btn ghost" onClick={() => onGo("settle")}>
            {settlement ? "Change settlement account" : "Nominate a settlement account"}
          </button>
        </div>
      </Panel>

      <Panel title="What happens next" tone="quiet">
        <p className="p">
          We logged the four documents you sent on 5 October. Review normally
          takes <strong>up to 10 working days</strong>. We'll email you at every
          stage change, so you don't need to call to find out where it stands.
        </p>
        <div className="btn-row">
          <button className="btn" onClick={() => onGo("status")}>
            Track the review
          </button>
          {blocked && (
            <button className="btn ghost" onClick={() => onGo("action")}>
              {outstanding} item{outstanding > 1 ? "s" : ""} need you
            </button>
          )}
        </div>
      </Panel>
    </div>
  );
}

/* ── Nominate a settlement account ──────────────────────── */

function Settle({ current, onDone, onGo }: any) {
  const [choice, setChoice] = useState<string | null>(current);
  const [done, setDone] = useState(false);
  const options = [
    {
      id: "2291",
      label: "Meridian Trading FZ-LLC · other bank · ending 2291",
      note: "Already on your profile and verified in the business's name.",
    },
    {
      id: "new",
      label: "Add another account in the business's name",
      note: "We check the name matches before switching, usually the same day.",
    },
  ];

  if (done) {
    return (
      <div className="page">
        <p className="kicker ok">Settlement account</p>
        <h1 className="h1">
          {choice === "new" ? "Name check started" : "Settlement switched"}
        </h1>
        <p className="lede">
          {choice === "new"
            ? "Card takings stay held until the name check passes. We'll email you when settlement switches."
            : "Card takings settle to the account ending 2291 from the next batch."}{" "}
          Takings already held stay held and are released when the review
          completes. Settlement switches back to this account automatically
          when the hold lifts.
        </p>
        <div className="btn-row">
          <button className="btn" onClick={() => onGo("status")}>
            Back to status
          </button>
          <button className="btn ghost" onClick={() => onGo("notice")}>
            Back to what happened
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="page">
      <p className="kicker">Settlement account</p>
      <h1 className="h1">Where should card takings settle during the hold?</h1>
      <p className="lede">
        The account must be in the business's name. This only changes where
        POS settlement goes; nothing else about the hold changes.
      </p>
      <div className="choices" role="radiogroup" aria-label="Settlement account">
        {options.map((o) => (
          <button
            key={o.id}
            role="radio"
            aria-checked={choice === o.id}
            className={`choice ${choice === o.id ? "on" : ""}`}
            onClick={() => setChoice(o.id)}
          >
            <span className="choice-dot" />
            <span className="choice-text">
              <span className="choice-label">{o.label}</span>
              <span className="choice-note">{o.note}</span>
            </span>
          </button>
        ))}
      </div>
      <div className="btn-row">
        <button
          className="btn"
          disabled={!choice}
          onClick={() => {
            onDone(choice);
            setDone(true);
          }}
        >
          {choice === "new" ? "Start name check" : "Switch settlement"}
        </button>
        <button className="btn ghost" onClick={() => onGo("notice")}>
          Cancel
        </button>
      </div>
    </div>
  );
}

/* ── Action required ────────────────────────────────────── */

function ActionRequired({ docs, setDocs, onGo, resolved }: any) {
  const outstanding = docs.filter((d: Doc) => d.state === "needed").length;
  const isNew = docs.length > BASE_DOCS.length;
  const upload = (i: number) =>
    setDocs(
      docs.map((d: Doc, j: number) =>
        j === i ? { ...d, state: "submitted", note: "Sent just now" } : d,
      ),
    );

  return (
    <div className="page">
      <p className="kicker">Action required</p>
      <h1 className="h1">
        {resolved
          ? "Nothing outstanding. The review is complete."
          : outstanding === 0
          ? "Nothing outstanding. It's with us."
          : `${outstanding} document we need from you`}
      </h1>
      <p className="lede">
        Everything you sent on 5 October was accepted on day 2. You don't need
        to send any of it again.
      </p>

      <div className="docs">
        {docs.map((d: Doc, i: number) => (
          <div key={d.name} className={`doc ${d.state}`}>
            <div className="doc-row">
              <span className={`doc-pip ${d.state}`} />
              <div className="doc-text">
                <span className="doc-name">{d.name}</span>
                <span className="doc-meta">{d.note}</span>
              </div>
              {d.state === "needed" ? (
                <button className="btn small" onClick={() => upload(i)}>
                  Upload
                </button>
              ) : (
                <span className={`tag ${d.state}`}>
                  {d.state === "accepted" ? "Accepted" : "Sent"}
                </span>
              )}
            </div>
          </div>
        ))}
      </div>

      {outstanding > 0 ? (
        <Panel title="Why we're asking" tone="quiet">
          <p className="p">
            This is the first time we've asked for this document. It's needed
            for the new shareholder only, because they become a beneficial
            owner of the business.
          </p>
        </Panel>
      ) : isNew ? (
        <Panel title="What happens now">
          <p className="p">
            We have everything. The clock restarts today and the review
            continues in compliance. <strong>Nothing else is needed from you.</strong>
          </p>
          <div className="btn-row">
            <button className="btn" onClick={() => onGo("status")}>
              View updated status
            </button>
          </div>
        </Panel>
      ) : null}

      <button className="btn ghost wide" onClick={() => onGo("status")}>
        ← Back to status
      </button>
    </div>
  );
}

/* ── Access scope ───────────────────────────────────────── */

function Access({ resolved }: any) {
  const rows: [string, boolean][] = [
    ["View balances and transaction history", true],
    ["Download statements and export data", true],
    ["Receive incoming transfers (held in account)", true],
    ["Add or view team members", true],
    ["Outgoing transfers and payments", false],
    ["Card spending", false],
    ["POS settlement to this account", false],
    ["Closing the account", false],
  ];
  return (
    <div className="page">
      <p className="kicker">Access scope</p>
      <h1 className="h1">
        {resolved
          ? "Everything is available again"
          : "Exactly what you can and can't do right now"}
      </h1>
      <p className="lede">
        {resolved
          ? "The hold lifted on day 15 and every restriction has been removed."
          : "A hold doesn't mean a blackout. We restrict only what the review requires, and everything else stays open so you can keep running your books."}
      </p>
      <div className="scope">
        {rows.map(([label, okBase]) => {
          const ok = resolved || okBase;
          return (
            <div key={label} className={`scope-row ${ok ? "on" : "off"}`}>
              <span className="scope-mark">{ok ? "✓" : "✕"}</span>
              <span className="scope-label">
                {resolved ? label.replace(" (held in account)", "") : label}
              </span>
              <span className="scope-state">{ok ? "Available" : "Restricted"}</span>
            </div>
          );
        })}
      </div>
      {!resolved && (
        <Panel title="About incoming payments" tone="quiet">
          <p className="p">
            Money sent to you is <strong>held in your account</strong> and
            lands in your balance the moment the hold lifts. Your customers
            don't see a failed payment, and you don't lose the transaction.
          </p>
        </Panel>
      )}
    </div>
  );
}

/* ── Resolved ───────────────────────────────────────────── */

function Resolved({ settlement }: any) {
  return (
    <div className="page">
      <div className="done-mark">✓</div>
      <p className="kicker ok">Resolved · 23 October</p>
      <h1 className="h1">Your account is active again.</h1>
      <p className="lede">
        The ownership change is complete and all restrictions have been lifted.
        Incoming funds held during the review have been released into your
        balance.
      </p>
      <Panel title="What happened, in short">
        <div className="summary">
          <div><span>Hold started</span><span>5 Oct · ownership change</span></div>
          <div><span>Documents accepted</span><span>4 of 4, on day 2</span></div>
          <div><span>Original estimate</span><span>10 working days</span></div>
          <div><span>Actual</span><span>15 working days · inside the revised day 15–17</span></div>
          <div><span>Held funds released</span><span>AED 48,200 · 3 transfers</span></div>
          <div>
            <span>POS settlement</span>
            <span>{settlement ? "Switched back to this account" : "To this account"}</span>
          </div>
        </div>
      </Panel>
      <Panel title="One thing to know" tone="quiet">
        <p className="p">
          Your next annual compliance refresh is due in October 2027. We'll ask
          for documents <strong>4 weeks ahead</strong> so it doesn't interrupt
          trading.
        </p>
      </Panel>
    </div>
  );
}

/* ── Shared ─────────────────────────────────────────────── */

function Panel({ title, children, tone }: any) {
  return (
    <section className={`panel ${tone || ""}`}>
      <h2 className="panel-title">{title}</h2>
      {children}
    </section>
  );
}

const SCENARIOS: { id: Scenario; label: string }[] = [
  { id: "track", label: "Day 6 · on track" },
  { id: "waiting", label: "Waiting on you" },
  { id: "slipped", label: "Day 13 · past estimate" },
  { id: "resolved", label: "Resolved" },
];

function Sim({ scenario, onPick }: { scenario: Scenario; onPick: (s: Scenario) => void }) {
  return (
    <div className="sim" role="group" aria-label="Prototype scenarios">
      <span className="sim-label">Prototype · try a state</span>
      <div className="sim-actions">
        {SCENARIOS.map((s) => (
          <button
            key={s.id}
            className={`sim-btn ${scenario === s.id ? "on" : ""}`}
            aria-pressed={scenario === s.id}
            onClick={() => onPick(s.id)}
          >
            {s.label}
          </button>
        ))}
      </div>
    </div>
  );
}

/* ── Styles ─────────────────────────────────────────────── */

function Styles() {
  return (
    <style>{`
    @import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@400;500;600&family=IBM+Plex+Mono:wght@400;500&display=swap');

    .mz{
      --ink:#14161A; --ink2:#4E545E; --ink3:#878D98;
      --paper:#F7F7F5; --card:#FFFFFF; --line:#E4E5E2; --line2:#D3D5D1;
      --dark:#1B1F26; --dark2:#252A33; --dark3:#8A929E;
      --go:#1F7A5A; --go-soft:#E8F2ED;
      --hold:#B5761C; --hold-soft:#FAF0DF;
      --stop:#B4443F;
      --sans:'IBM Plex Sans',system-ui,sans-serif;
      --mono:'IBM Plex Mono',ui-monospace,monospace;
      font-family:var(--sans); color:var(--ink); background:var(--paper);
      -webkit-font-smoothing:antialiased; width:100%;
    }
    .mz *{box-sizing:border-box}
    .mz button{font-family:inherit;cursor:pointer}
    .mz :is(button,a):focus-visible{outline:2px solid var(--go);outline-offset:2px}

    .mz-shell{display:flex;min-height:640px;max-width:1120px;margin:0 auto;
      background:var(--paper);border:1px solid var(--line);border-radius:14px;overflow:hidden}

    /* Rail */
    .rail{width:252px;flex-shrink:0;background:var(--dark);color:#fff;
      display:flex;flex-direction:column;padding:22px 18px}
    .rail-brand{display:flex;align-items:center;gap:10px;margin-bottom:26px}
    .rail-mark{width:28px;height:28px;border-radius:7px;background:#fff;color:var(--dark);
      display:grid;place-items:center;font-weight:600;font-size:15px}
    .rail-name{font-size:15px;font-weight:600;letter-spacing:-.01em}
    .rail-biz{display:block;font-size:10.5px;font-weight:400;color:var(--dark3);
      letter-spacing:.14em;text-transform:uppercase;margin-top:1px}
    .rail-acct{background:var(--dark2);border-radius:9px;padding:12px 13px;margin-bottom:22px}
    .rail-acct-name{display:block;font-size:13px;font-weight:500;margin-bottom:6px}
    .rail-acct-state{display:inline-block;font-size:11px;font-weight:500;padding:3px 9px;
      border-radius:99px;letter-spacing:.02em}
    .rail-acct-state.held{background:rgba(181,118,28,.22);color:#E5B268}
    .rail-acct-state.ok{background:rgba(31,122,90,.24);color:#6ECBA3}
    .rail-nav{display:flex;flex-direction:column;gap:2px;flex:1}
    .rail-item{background:none;border:none;text-align:left;padding:10px 11px;border-radius:8px;
      color:var(--dark3);transition:.15s}
    .rail-item:hover{background:var(--dark2);color:#fff}
    .rail-item.on{background:var(--dark2);color:#fff}
    .rail-item-label{display:block;font-size:13.5px;font-weight:500}
    .rail-item-sub{display:block;font-size:11.5px;color:var(--dark3);margin-top:1px}
    .rail-item.on .rail-item-sub{color:#A9B2BF}
    .rail-foot{border-top:1px solid var(--dark2);padding-top:16px;margin-top:16px}
    .rail-foot-k{display:block;font-size:10.5px;letter-spacing:.12em;text-transform:uppercase;color:var(--dark3)}
    .rail-foot-v{display:block;font-family:var(--mono);font-size:16px;margin:4px 0 6px}
    .rail-foot-note{display:block;font-size:11.5px;line-height:1.45;color:var(--dark3)}

    /* Main */
    .mz-main{flex:1;min-width:0;display:flex;flex-direction:column}
    .strip{display:flex;align-items:center;gap:11px;padding:13px 26px;background:var(--card);
      border-bottom:1px solid var(--line);font-size:13.5px}
    .strip-dot{width:8px;height:8px;border-radius:99px;background:var(--go);flex-shrink:0}
    .strip-dot.slip{background:var(--hold)}
    .strip-dot.ok{background:var(--go)}
    .strip.slip{background:var(--hold-soft)}
    .strip.ok{background:var(--go-soft)}
    .strip.block{background:var(--hold-soft)}
    .strip-dot.block{background:var(--hold)}
    .strip-act{margin-left:auto;background:var(--dark);color:#fff;border:none;border-radius:99px;
      padding:6px 14px;font-size:12.5px;font-weight:500}
    .strip-act:hover{background:#000}
    .rail-badge{display:inline-grid;place-items:center;min-width:17px;height:17px;padding:0 5px;
      margin-left:7px;border-radius:99px;background:var(--hold);color:#fff;
      font-size:10.5px;font-weight:600;vertical-align:middle}
    .tick-note{display:block;font-size:12px;color:var(--hold);margin-top:3px}
    .promises{background:rgba(255,255,255,.6);border-radius:8px;padding:13px 15px;margin-top:14px}
    .promises-title{display:block;font-size:11px;font-weight:600;letter-spacing:.1em;
      text-transform:uppercase;color:var(--hold);margin-bottom:10px}
    .promise-row{display:flex;gap:14px;padding:7px 0;align-items:baseline}
    .promise-row:not(:last-child){border-bottom:1px solid rgba(181,118,28,.18)}
    .promise-when{font-family:var(--mono);font-size:11.5px;color:var(--hold);
      min-width:106px;flex-shrink:0}
    .promise-what{font-size:13px;line-height:1.5;color:var(--ink2)}
    .alert.block{background:var(--hold-soft);border-color:#EBD5AE}
    .btn.dark{background:var(--dark);color:#fff;border:none;margin-top:13px}
    .stage.wait .stage-node{border-color:var(--hold);background:var(--hold);color:#fff;
      box-shadow:0 0 0 3px rgba(181,118,28,.15)}
    .stage.wait .stage-label{color:var(--hold)}
    .log{display:flex;flex-direction:column}
    .log-row{display:flex;gap:16px;padding:9px 0;font-size:13.5px;align-items:baseline}
    .log-row:not(:last-child){border-bottom:1px solid var(--line)}
    .log-when{font-family:var(--mono);font-size:11.5px;color:var(--ink3);
      min-width:108px;flex-shrink:0}
    .log-what{color:var(--ink2)}
    .logfoot{margin-top:13px;padding-top:12px;border-top:1px dashed var(--line2)}
    .strip-main{font-weight:500}
    .strip-meta{margin-left:auto;font-family:var(--mono);font-size:11.5px;color:var(--ink3)}

    .page{padding:34px 40px 20px;max-width:720px}
    .kicker{font-size:11px;font-weight:600;letter-spacing:.14em;text-transform:uppercase;
      color:var(--ink3);margin:0 0 12px}
    .kicker.ok{color:var(--go)}
    .h1{font-size:27px;line-height:1.24;font-weight:600;letter-spacing:-.018em;margin:0 0 12px;max-width:22ch}
    .lede{font-size:15.5px;line-height:1.6;color:var(--ink2);margin:0 0 26px;max-width:56ch}
    .p{font-size:14.5px;line-height:1.6;color:var(--ink2);margin:0}
    .p.small{font-size:13px;margin-top:4px}
    .p strong{color:var(--ink);font-weight:600}

    .panel{background:var(--card);border:1px solid var(--line);border-radius:11px;
      padding:18px 20px;margin-bottom:16px}
    .panel.quiet{background:transparent;border-style:dashed}
    .panel-title{font-size:11px;font-weight:600;letter-spacing:.12em;text-transform:uppercase;
      color:var(--ink3);margin:0 0 12px}
    .grid2{display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-bottom:16px}
    .grid2 .panel{margin:0}

    .ticks{list-style:none;padding:0;margin:0;display:flex;flex-direction:column;gap:9px}
    .ticks li{font-size:14px;color:var(--ink2);padding-left:22px;position:relative;line-height:1.45}
    .ticks li::before{position:absolute;left:0;top:0;font-weight:600}
    .ticks li.yes::before{content:"✓";color:var(--go)}
    .ticks li.no::before{content:"✕";color:var(--stop)}

    .link-btn{background:none;border:none;padding:0;margin-top:13px;color:var(--go);
      font-size:13px;font-weight:500}
    .link-btn:hover{text-decoration:underline}

    .btn{background:var(--dark);color:#fff;border:none;border-radius:8px;padding:11px 18px;
      font-size:14px;font-weight:500;transition:.15s}
    .btn:hover{background:#000}
    .btn.ghost{background:none;color:var(--ink);border:1px solid var(--line2)}
    .btn.ghost:hover{border-color:var(--ink2);background:var(--card)}
    .btn.small{padding:7px 14px;font-size:13px}
    .btn.wide{width:100%;margin-top:4px}
    .btn-row{display:flex;gap:10px;margin-top:16px}

    .alert{background:var(--hold-soft);border:1px solid #EBD5AE;border-radius:11px;
      padding:17px 19px;margin-bottom:20px}
    .alert-title{display:block;font-size:14.5px;font-weight:600;color:var(--hold);margin-bottom:7px}
    .alert-meta{display:block;font-family:var(--mono);font-size:11.5px;color:var(--hold);margin-top:11px}

    .stages{background:var(--card);border:1px solid var(--line);border-radius:11px;
      padding:6px 20px;margin-bottom:16px}
    .stage{display:flex;align-items:center;gap:14px;padding:15px 0;position:relative}
    .stage:not(:last-child){border-bottom:1px solid var(--line)}
    .stage-node{width:24px;height:24px;border-radius:99px;flex-shrink:0;display:grid;place-items:center;
      font-size:11.5px;font-weight:600;border:1.5px solid var(--line2);color:var(--ink3);background:var(--card)}
    .stage.done .stage-node{background:var(--go);border-color:var(--go);color:#fff}
    .stage.now .stage-node{border-color:var(--hold);color:var(--hold);background:var(--hold-soft);
      box-shadow:0 0 0 3px rgba(181,118,28,.13)}
    .stage-body{flex:1;display:flex;flex-direction:column;gap:2px}
    .stage-label{font-size:14.5px;font-weight:500}
    .stage.todo .stage-label{color:var(--ink3)}
    .stage-note{font-size:12.5px;color:var(--ink3);line-height:1.4}
    .stage-when{font-family:var(--mono);font-size:12px;color:var(--ink3);flex-shrink:0}

    .big-num{font-family:var(--mono);font-size:30px;font-weight:500;margin:0;letter-spacing:-.02em}

    .docs{display:flex;flex-direction:column;gap:10px;margin-bottom:16px}
    .doc{background:var(--card);border:1px solid var(--line);border-radius:10px;padding:14px 16px}
    .doc.needed{border-color:#EBD5AE;background:var(--hold-soft)}
    .doc-row{display:flex;align-items:center;gap:13px}
    .doc-pip{width:8px;height:8px;border-radius:99px;flex-shrink:0;background:var(--go)}
    .doc-pip.needed{background:var(--hold)}
    .doc-pip.submitted{background:var(--ink3)}
    .doc-text{flex:1;min-width:0;display:flex;flex-direction:column;gap:3px}
    .doc-name{font-size:14.5px;font-weight:500}
    .doc-meta{font-size:12.5px;color:var(--ink2);line-height:1.45}
    .tag{font-size:11.5px;font-weight:500;padding:4px 10px;border-radius:99px;white-space:nowrap}
    .tag.accepted{background:var(--go-soft);color:var(--go)}
    .tag.submitted{background:#EDEEEB;color:var(--ink2)}

    .scope{background:var(--card);border:1px solid var(--line);border-radius:11px;
      padding:4px 20px;margin-bottom:16px}
    .scope-row{display:flex;align-items:center;gap:14px;padding:12px 0;font-size:14px}
    .scope-row:not(:last-child){border-bottom:1px solid var(--line)}
    .scope-mark{width:18px;font-weight:600;flex-shrink:0}
    .scope-row.on .scope-mark{color:var(--go)}
    .scope-row.off .scope-mark{color:var(--stop)}
    .scope-label{flex:1}
    .scope-row.off .scope-label{color:var(--ink2)}
    .scope-state{font-size:12px;color:var(--ink3);font-family:var(--mono)}

    .done-mark{width:46px;height:46px;border-radius:99px;background:var(--go);color:#fff;
      display:grid;place-items:center;font-size:20px;margin-bottom:18px}
    .summary{display:flex;flex-direction:column;gap:1px}
    .summary > div{display:flex;justify-content:space-between;gap:16px;padding:9px 0;font-size:14px}
    .summary > div:not(:last-child){border-bottom:1px solid var(--line)}
    .summary span:first-child{color:var(--ink2)}
    .summary span:last-child{font-weight:500;font-family:var(--mono);font-size:13px}

    /* Scenario switcher: first thing in the main column and sticky, so it is
       visible without scrolling inside the fixed-height frame. */
    .sim{position:sticky;top:0;z-index:3;display:flex;align-items:center;gap:12px;
      padding:10px 26px;border-bottom:1px dashed var(--line2);background:#EFEFEC;flex-wrap:wrap}
    .sim-label{font-size:10.5px;letter-spacing:.13em;text-transform:uppercase;color:var(--ink3);font-weight:600}
    .sim-actions{display:flex;gap:8px;flex-wrap:wrap}
    .sim-btn{background:var(--card);border:1px solid var(--line2);border-radius:99px;padding:6px 13px;
      font-size:12.5px;color:var(--ink2);transition:.15s}
    .sim-btn:hover{border-color:var(--ink2);color:var(--ink)}
    .sim-btn.on{background:var(--dark);border-color:var(--dark);color:#fff}

    .choices{display:flex;flex-direction:column;gap:10px;margin-bottom:8px}
    .choice{display:flex;gap:13px;align-items:flex-start;text-align:left;background:var(--card);
      border:1px solid var(--line);border-radius:10px;padding:14px 16px;color:var(--ink);transition:.15s}
    .choice:hover{border-color:var(--ink2)}
    .choice.on{border-color:var(--go);box-shadow:0 0 0 3px rgba(31,122,90,.12)}
    .choice-dot{width:16px;height:16px;border-radius:99px;border:1.5px solid var(--line2);
      flex-shrink:0;margin-top:2px}
    .choice.on .choice-dot{border:5px solid var(--go)}
    .choice-text{display:flex;flex-direction:column;gap:3px}
    .choice-label{font-size:14.5px;font-weight:500}
    .choice-note{font-size:12.5px;color:var(--ink2);line-height:1.45}
    .btn:disabled{opacity:.4;cursor:not-allowed}

    .mz-anim{animation:mzIn .4s cubic-bezier(.4,0,.2,1)}
    @keyframes mzIn{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}

    @media(max-width:820px){
      .mz-shell{flex-direction:column;border-radius:0;border-left:none;border-right:none}
      .rail{width:100%;padding:16px}
      .rail-nav{flex-direction:row;overflow-x:auto;gap:6px}
      .rail-item{white-space:nowrap;padding:8px 12px}
      .rail-item-sub{display:none}
      .rail-foot{display:flex;align-items:baseline;gap:10px;flex-wrap:wrap}
      .rail-foot-note{display:none}
      .rail-foot-v{margin:0}
      .page{padding:26px 20px 16px}
      .h1{font-size:23px}
      .grid2{grid-template-columns:1fr}
      .strip{padding:12px 20px;flex-wrap:wrap;gap:8px}
      .strip-meta{margin-left:0;width:100%}
      .sim{padding:12px 20px}
    }
    @media(prefers-reduced-motion:reduce){.mz-anim{animation:none}}
    `}</style>
  );
}
