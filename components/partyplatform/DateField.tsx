"use client";

import { useEffect, useId, useState } from "react";
import { CLOCK_DATE } from "./data";

const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

const WEEKDAYS = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"];

function pad(n: number): string {
  return String(n).padStart(2, "0");
}

export function isoToDmy(iso: string): string {
  const [year, month, day] = iso.split("-");
  if (!year || !month || !day) return "";
  return `${day}/${month}/${year}`;
}

/** Accepts 6/2/2027, 06/02/2027, or the same with dashes or dots. */
export function dmyToIso(raw: string): string | null {
  const match = raw.trim().match(/^(\d{1,2})[\/\-.](\d{1,2})[\/\-.](\d{4})$/);
  if (!match) return null;
  const day = Number(match[1]);
  const month = Number(match[2]);
  const year = Number(match[3]);
  if (month < 1 || month > 12 || day < 1 || day > 31) return null;
  const date = new Date(Date.UTC(year, month - 1, day));
  if (date.getUTCFullYear() !== year || date.getUTCMonth() !== month - 1 || date.getUTCDate() !== day) return null;
  return `${year}-${pad(month)}-${pad(day)}`;
}

function parts(iso: string): { year: number; month: number } {
  const [year, month] = (iso || CLOCK_DATE).split("-").map(Number);
  return { year, month: month - 1 };
}

/**
 * Day-first date control. The value stored by the prototype stays YYYY-MM-DD.
 * The field and the calendar both read as dd/mm/yyyy.
 */
export default function DateField({
  value,
  onChange,
  min,
}: {
  value: string;
  onChange: (iso: string) => void;
  min?: string;
}) {
  const labelId = useId();
  const [text, setText] = useState(value ? isoToDmy(value) : "");
  const [open, setOpen] = useState(false);
  const start = parts(value);
  const [cursor, setCursor] = useState(start);

  useEffect(() => {
    setText(value ? isoToDmy(value) : "");
  }, [value]);

  const commit = (raw: string) => {
    setText(raw);
    if (raw.trim() === "") {
      onChange("");
      return;
    }
    const iso = dmyToIso(raw);
    if (iso) onChange(iso);
  };

  const cells = (() => {
    const first = new Date(Date.UTC(cursor.year, cursor.month, 1));
    const lead = (first.getUTCDay() + 6) % 7;
    const count = new Date(Date.UTC(cursor.year, cursor.month + 1, 0)).getUTCDate();
    const days: Array<number | null> = Array.from({ length: lead }, () => null);
    for (let day = 1; day <= count; day += 1) days.push(day);
    while (days.length % 7) days.push(null);
    return days;
  })();

  const shift = (by: number) => {
    const date = new Date(Date.UTC(cursor.year, cursor.month + by, 1));
    setCursor({ year: date.getUTCFullYear(), month: date.getUTCMonth() });
  };

  return (
    <div className="pp-date">
      <input
        value={text}
        placeholder="dd/mm/yyyy"
        inputMode="numeric"
        aria-describedby={labelId}
        onChange={(event) => commit(event.target.value)}
        onBlur={() => {
          const iso = dmyToIso(text);
          if (iso) setText(isoToDmy(iso));
        }}
      />
      <button
        type="button"
        className="pp-date-btn"
        aria-label="Open calendar, dd/mm/yyyy"
        aria-expanded={open}
        onClick={() => {
          setCursor(parts(value));
          setOpen((prev) => !prev);
        }}
      >
        <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
          <rect x="3.5" y="5" width="17" height="15" rx="2" fill="none" stroke="currentColor" strokeWidth="1.7" />
          <path d="M3.5 10h17M8 3.5v4M16 3.5v4" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      </button>
      <span id={labelId} className="pp-sr">
        Day, month, year. For example 06/02/2027.
      </span>
      {open && (
        <div className="pp-cal" role="dialog" aria-label="Choose a date">
          <div className="pp-cal-head">
            <button type="button" aria-label="Previous month" onClick={() => shift(-1)}>
              ‹
            </button>
            <strong>
              {MONTHS[cursor.month]} {cursor.year}
            </strong>
            <button type="button" aria-label="Next month" onClick={() => shift(1)}>
              ›
            </button>
          </div>
          <div className="pp-cal-grid">
            {WEEKDAYS.map((day) => (
              <span key={day} className="pp-cal-dow">
                {day}
              </span>
            ))}
            {cells.map((day, index) => {
              if (!day) return <span key={`e-${index}`} />;
              const iso = `${cursor.year}-${pad(cursor.month + 1)}-${pad(day)}`;
              const blocked = !!min && iso < min;
              return (
                <button
                  key={iso}
                  type="button"
                  aria-pressed={value === iso}
                  disabled={blocked}
                  onClick={() => {
                    onChange(iso);
                    setText(isoToDmy(iso));
                    setOpen(false);
                  }}
                >
                  {day}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
