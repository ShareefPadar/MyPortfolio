"use client";

import { CheckIcon, Field, LockIcon, StorePreview } from "./bits";
import { AREAS, CUISINES, DOCS, STEPS } from "./data";
import { useDp } from "./dp-context";
import { formatIban, normaliseIban } from "./logic";
import type { AreaId, CuisineId, DocStatus, Step } from "./types";

const STATUS_LABEL: Record<DocStatus, string> = {
  not_started: "Not started",
  uploaded: "Uploaded",
  in_review: "In review",
  rejected: "Needs a new upload",
  accepted: "Accepted",
};

export default function OnboardingView() {
  const dp = useDp();
  const { step, done } = dp;

  return (
    <div className="dp-onboard">
      <div className="dp-intro dp-intro-tight">
        <p className="dp-kicker">Sign up · Step {step} of 4</p>
        <h1 className="dp-h1 dp-h1-sm">We ask for each thing when it unlocks the next</h1>
      </div>
      <div className="dp-onboard-grid">
        <aside className="dp-progress" aria-label="Signup progress">
          <ol>
            {STEPS.map((item) => {
              const isDone = done[item.step];
              const isCurrent = item.step === step;
              const isLocked = item.step !== 1 && !done[(item.step - 1) as Step];
              return (
                <li key={item.step}>
                  <button
                    type="button"
                    className={`dp-progress-item ${isCurrent ? "current" : ""} ${isDone ? "done" : ""} ${isLocked ? "locked" : ""}`}
                    aria-current={isCurrent ? "step" : undefined}
                    onClick={() => dp.goToStep(item.step)}
                  >
                    <span className="dp-progress-num" aria-hidden="true">
                      {isDone ? <CheckIcon /> : isLocked ? <LockIcon /> : item.step}
                    </span>
                    <span className="dp-progress-text">
                      <strong>{item.title}</strong>
                      <span>{item.unlocks}</span>
                      <span className="dp-progress-state">{isDone ? "Done" : isLocked ? "Locked" : isCurrent ? "You're here" : "Open"}</span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>
          <p className="dp-help">Payouts start once you go live. You can try that part any time in the Payouts tab.</p>
        </aside>

        <section className="dp-card dp-step" aria-live="polite">
          {step === 1 ? <StepInterest /> : step === 2 ? <StepMenu /> : step === 3 ? <StepDocuments /> : <StepBank />}
        </section>
      </div>
    </div>
  );
}

function StepInterest() {
  const dp = useDp();
  const { interest, interestErrors: errors } = dp;
  return (
    <form
      noValidate
      onSubmit={(event) => {
        event.preventDefault();
        dp.submitInterest();
      }}
    >
      <div className="dp-step-head">
        <h2 className="dp-h2">1. Tell us about your restaurant</h2>
        <p className="dp-help">Four fields. Documents and bank details come later, when they unlock something for you.</p>
      </div>
      <div className="dp-form-grid">
        <Field id="dp-name" label="Business name" help="The name customers will see." error={errors.businessName}>
          <input
            id="dp-name"
            type="text"
            autoComplete="organization"
            value={interest.businessName}
            aria-invalid={Boolean(errors.businessName)}
            aria-describedby="dp-name-msg"
            onChange={(event) => dp.patchInterest({ businessName: event.target.value })}
          />
        </Field>
        <Field id="dp-mobile" label="Mobile" help="For your account manager. No code is sent in this concept." error={errors.mobile}>
          <input
            id="dp-mobile"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="050 123 4567"
            dir="ltr"
            value={interest.mobile}
            aria-invalid={Boolean(errors.mobile)}
            aria-describedby="dp-mobile-msg"
            onChange={(event) => dp.patchInterest({ mobile: event.target.value })}
          />
        </Field>
        <Field id="dp-s-area" label="Area" help="Filled in from your estimate." error={errors.area}>
          <select
            id="dp-s-area"
            value={interest.area}
            aria-invalid={Boolean(errors.area)}
            aria-describedby="dp-s-area-msg"
            onChange={(event) => dp.patchInterest({ area: event.target.value as AreaId | "" })}
          >
            <option value="">Choose an area</option>
            {AREAS.map((area) => (
              <option key={area.id} value={area.id}>
                {area.en}
              </option>
            ))}
          </select>
        </Field>
        <Field id="dp-s-cuisine" label="Cuisine" help="Filled in from your estimate." error={errors.cuisine}>
          <select
            id="dp-s-cuisine"
            value={interest.cuisine}
            aria-invalid={Boolean(errors.cuisine)}
            aria-describedby="dp-s-cuisine-msg"
            onChange={(event) => dp.patchInterest({ cuisine: event.target.value as CuisineId | "" })}
          >
            <option value="">Choose a cuisine</option>
            {CUISINES.map((cuisine) => (
              <option key={cuisine.id} value={cuisine.id}>
                {cuisine.en}
              </option>
            ))}
          </select>
        </Field>
      </div>
      <div className="dp-actions">
        <button type="submit" className="dp-btn dp-btn-primary">
          Save and continue
        </button>
        <button type="button" className="dp-btn dp-btn-quiet" onClick={dp.fillSampleInterest}>
          Use sample details
        </button>
      </div>
    </form>
  );
}

function StepMenu() {
  const dp = useDp();
  const { menu, interest } = dp;
  if (!menu) {
    return (
      <div>
        <div className="dp-step-head">
          <h2 className="dp-h2">2. Your menu draft</h2>
          <p className="dp-help">Send a photo or PDF of the menu you already use. We turn it into a draft you can check. No typing it all in.</p>
        </div>
        <div className="dp-drop">
          <p>
            <strong>Menu photo or PDF</strong>
          </p>
          <p className="dp-help">In this concept, the button loads a sample menu instead of opening your files.</p>
          <button type="button" className="dp-btn dp-btn-primary" onClick={dp.loadSampleMenu}>
            Upload menu (loads a sample)
          </button>
        </div>
        <p className="dp-help">Your store stays a draft. Customers don't see anything until you go live.</p>
      </div>
    );
  }
  return (
    <div>
      <div className="dp-step-head">
        <h2 className="dp-h2">2. Check your menu draft</h2>
        <p className="dp-help">We read these items from menu-photo.jpg. Fix any price, hide anything you don't sell on delivery.</p>
      </div>
      <div className="dp-menu-grid">
        <div>
          <ul className="dp-menu-edit">
            {menu.map((item) => (
              <li key={item.id} className={item.hidden ? "is-hidden" : ""}>
                <div className="dp-menu-name">
                  <strong>{item.name}</strong>
                  <span className="dp-meta">{item.hidden ? "Hidden from customers" : item.desc}</span>
                </div>
                <label className="dp-price-input">
                  <span className="dp-sr">Price for {item.name}</span>
                  <span className="dp-affix">AED</span>
                  <input
                    type="text"
                    inputMode="numeric"
                    dir="ltr"
                    value={item.price ? String(item.price) : ""}
                    disabled={item.hidden}
                    onChange={(event) => dp.setItemPrice(item.id, Number(event.target.value.replace(/[^\d]/g, "")) || 0)}
                  />
                </label>
                <button type="button" className="dp-btn dp-btn-quiet dp-btn-sm" onClick={() => dp.toggleItem(item.id)}>
                  {item.hidden ? "Show" : "Hide"}
                </button>
              </li>
            ))}
          </ul>
          <div className="dp-actions">
            <button type="button" className="dp-btn dp-btn-primary" onClick={dp.confirmMenu}>
              Looks right, continue
            </button>
            <button type="button" className="dp-btn dp-btn-quiet" onClick={dp.clearMenu}>
              Upload a different file
            </button>
          </div>
        </div>
        <div className="dp-preview-col">
          <p className="dp-small-title">Store preview · how customers will see it</p>
          <StorePreview name={dp.storeName} area={interest.area} cuisine={interest.cuisine} items={menu} compact />
          <button type="button" className="dp-link" onClick={() => dp.setTab("customer")}>
            Open the full customer view
          </button>
        </div>
      </div>
    </div>
  );
}

function StepDocuments() {
  const dp = useDp();
  const { docs, vatRegistered } = dp;
  const needed = DOCS.filter((doc) => doc.id !== "tax" || vatRegistered);
  const accepted = needed.filter((doc) => docs[doc.id].status === "accepted").length;
  return (
    <div>
      <div className="dp-step-head">
        <h2 className="dp-h2">3. Documents</h2>
        <p className="dp-help">
          {accepted} of {needed.length} accepted. Each one says why we ask and what a good upload looks like, so it passes the first time.
        </p>
      </div>

      <fieldset className="dp-field dp-fieldset dp-vat">
        <legend>Is your business VAT registered?</legend>
        <div className="dp-seg" role="group" aria-label="VAT registered">
          <button type="button" aria-pressed={vatRegistered} onClick={() => dp.setVatRegistered(true)}>
            Yes
          </button>
          <button type="button" aria-pressed={!vatRegistered} onClick={() => dp.setVatRegistered(false)}>
            No
          </button>
        </div>
      </fieldset>

      <ul className="dp-docs">
        {DOCS.map((doc) => {
          const state = docs[doc.id];
          const notNeeded = doc.id === "tax" && !vatRegistered;
          return (
            <li key={doc.id} className={`dp-doc ${notNeeded ? "not-needed" : ""} st-${state.status}`}>
              <div className="dp-doc-head">
                <h3>
                  {doc.title}
                  {doc.id === "tax" && <span className="dp-meta"> (if applicable)</span>}
                </h3>
                <span className={`dp-pill pill-${notNeeded ? "skip" : state.status}`}>
                  {notNeeded ? "Not needed" : STATUS_LABEL[state.status]}
                </span>
              </div>
              {notNeeded ? (
                <p className="dp-help">You said you're not VAT registered, so you can skip this. Change the answer above if that's wrong.</p>
              ) : (
                <>
                  <dl className="dp-doc-info">
                    <div>
                      <dt>Why we ask</dt>
                      <dd>{doc.why}</dd>
                    </div>
                    <div>
                      <dt>A good upload</dt>
                      <dd>{doc.good}</dd>
                    </div>
                  </dl>
                  {state.status === "rejected" && state.reason && (
                    <div className="dp-reject" role="alert">
                      <strong>{state.reason}</strong>
                      <span>How to fix it: {doc.fixHint}</span>
                    </div>
                  )}
                  {state.fileName && state.status !== "rejected" && <p className="dp-meta dp-file">{state.fileName}</p>}
                  <div className="dp-doc-actions">
                    {state.status === "not_started" && (
                      <button type="button" className="dp-btn dp-btn-primary dp-btn-sm" onClick={() => dp.uploadDoc(doc.id)}>
                        Upload (sample file)
                      </button>
                    )}
                    {state.status === "uploaded" && <span className="dp-meta">Checking the file is readable…</span>}
                    {state.status === "in_review" && (
                      <>
                        <span className="dp-meta">In this concept, a person checks it within 1 working day.</span>
                        <span className="dp-sim-inline">
                          <span className="dp-sim-tag">Simulate</span>
                          <button type="button" className="dp-btn dp-btn-quiet dp-btn-sm" onClick={() => dp.reviewDoc(doc.id, "accept")}>
                            Accept
                          </button>
                          <button type="button" className="dp-btn dp-btn-quiet dp-btn-sm" onClick={() => dp.reviewDoc(doc.id, "reject")}>
                            Reject
                          </button>
                        </span>
                      </>
                    )}
                    {state.status === "rejected" && (
                      <button type="button" className="dp-btn dp-btn-primary dp-btn-sm" onClick={() => dp.uploadDoc(doc.id)}>
                        Upload again (sample file)
                      </button>
                    )}
                    {state.status === "accepted" && (
                      <button type="button" className="dp-btn dp-btn-quiet dp-btn-sm" onClick={() => dp.uploadDoc(doc.id)}>
                        Replace file
                      </button>
                    )}
                  </div>
                </>
              )}
            </li>
          );
        })}
      </ul>

      <div className="dp-simbar" role="group" aria-label="Simulate the review">
        <span className="dp-sim-tag">Simulate</span>
        <button type="button" className="dp-btn dp-btn-quiet dp-btn-sm" onClick={dp.uploadAllSample}>
          Upload all sample files
        </button>
        <button type="button" className="dp-btn dp-btn-quiet dp-btn-sm" onClick={dp.acceptAllInReview}>
          Accept everything in review
        </button>
        <button type="button" className="dp-btn dp-btn-quiet dp-btn-sm" onClick={dp.rejectOne}>
          Reject one document
        </button>
      </div>

      <div className="dp-actions">
        <button
          type="button"
          className="dp-btn dp-btn-primary"
          onClick={() => {
            if (dp.done[3]) dp.goToStep(4);
            else dp.notify(`Bank details unlock when all ${needed.length} documents are accepted. ${accepted} so far.`);
          }}
        >
          Continue to bank details
        </button>
      </div>
    </div>
  );
}

function StepBank() {
  const dp = useDp();
  const { bank, bankError, holderError, done } = dp;
  if (done[4]) {
    return (
      <div className="dp-finish">
        <span className="dp-finish-icon" aria-hidden="true">
          <CheckIcon />
        </span>
        <h2 className="dp-h2">You're ready to go live</h2>
        <p>
          Bank account ending <bdi dir="ltr">{normaliseIban(bank.iban).slice(-4)}</bdi> is saved on this page only. In this concept, an
          account manager checks your store and you agree a go-live date together.
        </p>
        <p className="dp-help">Your first payout arrives about 45 days after you go live, then every 2 weeks.</p>
        <div className="dp-actions">
          <button
            type="button"
            className="dp-btn dp-btn-primary"
            onClick={() => {
              dp.applyPreset("day0");
              dp.setTab("payouts");
            }}
          >
            See your payouts from day 0
          </button>
          <button type="button" className="dp-btn dp-btn-quiet" onClick={() => dp.setTab("customer")}>
            See your store as customers do
          </button>
          <button type="button" className="dp-btn dp-btn-quiet" onClick={() => dp.patchBank({})}>
            Edit bank details
          </button>
        </div>
      </div>
    );
  }
  return (
    <form
      noValidate
      onSubmit={(event) => {
        event.preventDefault();
        dp.saveBank();
      }}
    >
      <div className="dp-step-head">
        <h2 className="dp-h2">4. Where should we pay you?</h2>
        <p className="dp-help">We ask for this last, after you've seen your store and your earnings estimate.</p>
      </div>
      <div className="dp-form-grid dp-form-one">
        <Field id="dp-holder" label="Account holder name" help="Exactly as it shows on the bank account." error={holderError}>
          <input
            id="dp-holder"
            type="text"
            autoComplete="off"
            value={bank.holder}
            aria-invalid={Boolean(holderError)}
            aria-describedby="dp-holder-msg"
            onChange={(event) => dp.patchBank({ holder: event.target.value })}
          />
        </Field>
        <Field
          id="dp-iban"
          label="IBAN"
          help="23 characters, starting with AE. We only check the format here. Nothing is sent anywhere."
          error={bankError}
        >
          <input
            id="dp-iban"
            type="text"
            autoComplete="off"
            spellCheck={false}
            dir="ltr"
            placeholder="AE00 0000 0000 0000 0000 000"
            value={formatIban(bank.iban)}
            aria-invalid={Boolean(bankError)}
            aria-describedby="dp-iban-msg"
            onChange={(event) => dp.patchBank({ iban: normaliseIban(event.target.value).slice(0, 34) })}
          />
        </Field>
      </div>
      <div className="dp-actions">
        <button type="submit" className="dp-btn dp-btn-primary">
          Check and save
        </button>
        <button type="button" className="dp-btn dp-btn-quiet" onClick={dp.fillSampleBank}>
          Use a sample IBAN
        </button>
      </div>
    </form>
  );
}
