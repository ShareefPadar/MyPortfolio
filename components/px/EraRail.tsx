"use client";

import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useRef } from "react";
import PixelIcon from "@/components/px/PixelIcon";
import { eraHref, rememberEra, type EraItem } from "@/components/px/EraSwitch";
import { hintSwitcher, markIntroSeen, reducedMotion, useEraIntro, type EraIntroText } from "@/components/px/useEraIntro";

/**
 * The time machine as a rail: all five years standing on the right edge of
 * the page, always visible, one click each. The current year is sunk, which
 * is what sunk already means everywhere else in this system.
 *
 * Wide screens only (xl and up). The page column is 1100px, so below 1280
 * there is no gutter for the rail to stand in and it would sit on the copy;
 * there the year button beside the wordmark (EraSwitch) takes over instead.
 * The two never show together.
 *
 * First visit: the rail itself opens wider (a line about the time machine, each
 * year's design name, Stay), then folds back to years only in six stepped
 * frames (useEraIntro).
 *
 * Plain <a href="?era=">, never next/link, for the same reason as EraSwitch:
 * the other eras are static pages behind proxy.ts, so a switch has to be a
 * real page load.
 */
export default function EraRail({ label, items, intro }: { label: string; items: EraItem[]; intro: EraIntroText }) {
  const pathname = usePathname();
  const nav = useRef<HTMLElement>(null);
  const { state, fold, end, pauseProps } = useEraIntro(nav);
  const wide = state !== "off";
  const before = useRef<DOMRect | null>(null);
  const current = items.find((e) => e.id === "1995") ?? items[0];

  // folding, FLIP: note the open size, drop to the rail, then play the gap back in six steps
  useLayoutEffect(() => {
    if (state === "folding") {
      before.current = nav.current?.getBoundingClientRect() ?? null;
      end();
      return;
    }
    if (state !== "off" || !before.current || !nav.current) return;
    const el = nav.current;
    const a = before.current;
    before.current = null;
    if (reducedMotion()) { hintSwitcher(el); return; }
    const b = el.getBoundingClientRect();
    const anim = el.animate(
      [
        { transform: `translateY(-50%) scale(${a.width / b.width}, ${a.height / b.height})` },
        { transform: "translateY(-50%)" },
      ],
      { duration: 360, easing: "steps(6, end)" },
    );
    anim.onfinish = () => hintSwitcher(el);
  }, [state, end]);

  // a click anywhere else is the visitor moving on
  useEffect(() => {
    if (state !== "open") return;
    const down = (e: PointerEvent) => { if (!nav.current?.contains(e.target as Node)) fold(); };
    document.addEventListener("pointerdown", down);
    return () => document.removeEventListener("pointerdown", down);
  }, [state, fold]);

  return (
    <nav ref={nav} aria-label={label} className="erarail hidden xl:block" data-intro={wide || undefined} {...(wide ? pauseProps : {})}>
      {wide && (
        <div className="mb-12">
          <div className="mb-8 flex items-start justify-between gap-12">
            <p className="font-sans text-[16px] font-semibold leading-[1.3] text-ink">{intro.title}</p>
            <span className="focusable shrink-0">
              <button type="button" onClick={fold} aria-label={intro.close} className="sp sp-neutral-3 sp-s3 grid h-[28px] w-[28px] place-items-center text-ink">
                <PixelIcon name="close" size={8} />
              </button>
            </span>
          </div>
          <p className="font-sans text-[14px] leading-[1.5] text-ink">{intro.body}</p>
        </div>
      )}
      <ul className="grid gap-8">
        {items.map((e) => {
          const here = e.id === current.id;
          return (
            <li key={e.id}>
              <span className="focusable block">
                <a
                  data-era={e.id}
                  href={eraHref(pathname, e.id)}
                  aria-current={here ? "true" : undefined}
                  onClick={() => { if (wide) markIntroSeen(); rememberEra(e.id, "rail"); }}
                  className={`sp sp-neutral-3 sp-s3 ${here ? "sp-sunk" : ""} flex min-h-[44px] items-center text-ink ${wide ? "w-full justify-between gap-12 px-12" : "w-[64px] justify-center"}`}
                >
                  <b className="font-pix text-[12px] font-normal leading-none">{e.year}</b>
                  {wide && <span className="font-mono text-[11px] leading-none text-mute">{e.name}</span>}
                </a>
              </span>
            </li>
          );
        })}
      </ul>
      {wide && (
        <button type="button" onClick={fold} className="mt-12 font-mono text-[11px] uppercase tracking-[0.08em] text-ink underline underline-offset-4">
          {intro.stay} {current.year}
        </button>
      )}
    </nav>
  );
}
