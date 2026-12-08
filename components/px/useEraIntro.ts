"use client";

import { useCallback, useEffect, useRef, useState, type RefObject } from "react";

/**
 * First visit only: the year switcher introduces itself. It opens up with a
 * line about the time machine and the name of each year's design, then folds
 * back into its usual self, so the visitor sees what it is and where it lives.
 *
 * Shared by both switchers (EraRail from 1280px, EraSwitch below). Each one
 * draws and folds itself; this hook only decides when. Only the switcher that
 * is actually on screen at load takes part.
 *
 * Never blocks the page: no backdrop, no focus trap. It folds on its own after
 * a while (paused while the pointer or focus is on it), on Stay or ×, on Esc,
 * on a click elsewhere, or once the visitor scrolls on.
 *
 * Who gets it is decided before paint by INTRO_SCRIPT (layout.tsx), which sets
 * html[data-era-intro]. Clippy keeps quiet while that attribute is there.
 */

export type EraIntroText = { title: string; body: string; stay: string; close: string };

const SEEN_KEY = "era-intro-seen";
const ATTR = "data-era-intro";

/** Runs in <head>: a first visit (intro never seen, year never switched) gets the attribute. */
export const INTRO_SCRIPT = `try{if(!location.pathname.startsWith('/prototypes')&&!localStorage.getItem('${SEEN_KEY}')&&!localStorage.getItem('era'))document.documentElement.setAttribute('${ATTR}','')}catch(e){}`;

const SHOW_AFTER = 1200; // let the hero land first
const AUTO_FOLD = 9000;
const SCROLL_AWAY = 320; // px scrolled on from where it opened

/** Seen: never again, and Clippy may speak. */
export const markIntroSeen = () => {
  try { localStorage.setItem(SEEN_KEY, "1"); } catch {}
  document.documentElement.removeAttribute(ATTR);
};

export const reducedMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

/** After folding, point at the switcher: three stepped blinks (steady under reduced motion). */
export const hintSwitcher = (el: HTMLElement | null) => {
  if (!el) return;
  el.classList.add("era-hint");
  setTimeout(() => el.classList.remove("era-hint"), 1500);
};

export type IntroState = "off" | "open" | "folding";

export function useEraIntro(root: RefObject<HTMLElement | null>) {
  const [state, setState] = useState<IntroState>("off");
  const paused = useRef(false);

  const fold = useCallback(() => {
    markIntroSeen();
    setState((s) => (s === "open" ? "folding" : s));
  }, []);
  const end = useCallback(() => setState("off"), []);

  // first visit, and this switcher is the one on screen → open after the hero lands
  useEffect(() => {
    if (!document.documentElement.hasAttribute(ATTR)) return;
    const t = setTimeout(() => {
      if ((root.current?.getBoundingClientRect().width ?? 0) > 0) setState("open");
    }, SHOW_AFTER);
    return () => clearTimeout(t);
  }, [root]);

  // while open: fold on a timer, on Esc, or once the visitor scrolls on
  useEffect(() => {
    if (state !== "open") return;
    const startY = window.scrollY;
    let left = AUTO_FOLD;
    let last = performance.now();
    const timer = setInterval(() => {
      const now = performance.now();
      if (!paused.current) left -= now - last;
      last = now;
      if (left <= 0) fold();
    }, 250);
    const onScroll = () => { if (Math.abs(window.scrollY - startY) > SCROLL_AWAY) fold(); };
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") fold(); };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("keydown", onKey);
    return () => {
      clearInterval(timer);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKey);
    };
  }, [state, fold]);

  const pauseProps = {
    onPointerEnter: () => { paused.current = true; },
    onPointerLeave: () => { paused.current = false; },
    onFocus: () => { paused.current = true; },
    onBlur: () => { paused.current = false; },
  };

  return { state, fold, end, pauseProps };
}
