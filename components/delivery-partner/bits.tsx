"use client";

import type { ReactNode } from "react";
import { AREAS, CUISINES } from "./data";
import { aed } from "./logic";
import type { AreaId, CuisineId, MenuItem } from "./types";

/** Neutral concept wordmark. No platform name, logo or brand colour. */
export function Wordmark({ label }: { label: string }) {
  return (
    <span className="dp-word">
      <span className="dp-mark" aria-hidden="true">
        <svg width="18" height="18" viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" strokeWidth="2" />
          <path d="M7 12.5l3.2 3L17 9" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
      {label}
    </span>
  );
}

export function CheckIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function LockIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" aria-hidden="true">
      <rect x="5" y="10.5" width="14" height="10" rx="2" fill="none" stroke="currentColor" strokeWidth="2" />
      <path d="M8 10.5V8a4 4 0 0 1 8 0v2.5" fill="none" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}

export function Field({
  id,
  label,
  help,
  error,
  children,
}: {
  id: string;
  label: string;
  help?: string;
  error?: string | null;
  children: ReactNode;
}) {
  return (
    <div className={`dp-field ${error ? "has-error" : ""}`}>
      <label htmlFor={id}>{label}</label>
      {children}
      {error ? (
        <p className="dp-error" id={`${id}-msg`} role="alert">
          {error}
        </p>
      ) : help ? (
        <p className="dp-help" id={`${id}-msg`}>
          {help}
        </p>
      ) : null}
    </div>
  );
}

export function areaName(id: AreaId | "", lang: "en" | "ar" = "en"): string {
  const area = AREAS.find((item) => item.id === id);
  return area ? area[lang] : "";
}

export function cuisineName(id: CuisineId | "", lang: "en" | "ar" = "en"): string {
  const cuisine = CUISINES.find((item) => item.id === id);
  return cuisine ? cuisine[lang] : "";
}

const DISH_TONES = ["#d9d4c7", "#c9d3cc", "#d6cdc4", "#cfd3da", "#dcd6cc"];

/** The store as a customer would see it. Used in the menu step and in Customer view. */
export function StorePreview({
  name,
  area,
  cuisine,
  items,
  cart,
  onAdd,
  onRemove,
  compact = false,
}: {
  name: string;
  area: AreaId | "";
  cuisine: CuisineId | "";
  items: MenuItem[];
  cart?: Record<string, number>;
  onAdd?: (id: string) => void;
  onRemove?: (id: string) => void;
  compact?: boolean;
}) {
  const visible = items.filter((item) => !item.hidden);
  const initials = name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0]?.toUpperCase())
    .join("");
  return (
    <div className={`dp-store ${compact ? "compact" : ""}`}>
      <div className="dp-store-cover" aria-hidden="true">
        <span className="dp-store-logo">{initials || "SK"}</span>
      </div>
      <div className="dp-store-head">
        <h3>{name}</h3>
        <p className="dp-meta">
          {[cuisineName(cuisine), areaName(area)].filter(Boolean).join(" · ")}
        </p>
        <div className="dp-store-pills">
          <span>New on the app</span>
          <span>25 to 35 min</span>
          <span>Sample delivery fee</span>
        </div>
      </div>
      <ul className="dp-store-menu">
        {visible.length === 0 && <li className="dp-meta dp-store-empty">No items on the menu yet.</li>}
        {visible.map((item, index) => {
          const count = cart?.[item.id] ?? 0;
          return (
            <li key={item.id}>
              <div className="dp-dish-text">
                <strong>{item.name}</strong>
                <span className="dp-meta">{item.desc}</span>
                <span className="dp-price">{aed(item.price)}</span>
              </div>
              <div className="dp-dish-side">
                <span className="dp-dish-img" style={{ background: DISH_TONES[index % DISH_TONES.length] }} aria-hidden="true" />
                {onAdd &&
                  (count > 0 ? (
                    <span className="dp-stepper">
                      <button type="button" aria-label={`Remove one ${item.name}`} onClick={() => onRemove?.(item.id)}>
                        −
                      </button>
                      <span aria-live="polite">{count}</span>
                      <button type="button" aria-label={`Add one more ${item.name}`} onClick={() => onAdd(item.id)}>
                        +
                      </button>
                    </span>
                  ) : (
                    <button type="button" className="dp-add" aria-label={`Add ${item.name}`} onClick={() => onAdd(item.id)}>
                      Add
                    </button>
                  ))}
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
