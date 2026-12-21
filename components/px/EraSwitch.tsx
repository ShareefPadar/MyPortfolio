"use client";

import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import PixelIcon from "@/components/px/PixelIcon";
import { hintSwitcher, markIntroSeen, reducedMotion, useEraIntro, type EraIntroText } from "@/components/px/useEraIntro";

/**
 * The time machine's year switcher, 1995 edition: a sprite pill floating in
 * the bottom-right corner below 1280px (from 1280px the EraRail takes over).
 * It opens a raised plate of sprite buttons upward, one per year, years only.
 *
 * Each year is a plain <a href="<this page>?era=<id>">, never next/link: the
 * other eras are static pages served by proxy.ts, so switching has to be a
 * real page load. The choice is remembered in a cookie by the proxy.
 *
 * Keys (same as every era): opens straight onto the current year from the
 * keyboard, ↑↓ ←→ Home End move between years, Esc and outside clicks close.
 *
 * First visit: the menu opens by itself, wider, with a line about the time
 * machine and each year's design name, then shrinks back into the pill in six
 * stepped frames (useEraIntro).
 */

export type EraItem = { id: string; year: string; name: string };

/** Remember the pick and flag the arrival wipe. Shared with EraRail, so both
    switchers leave the same trail for whichever era loads next. `via` is how
    the year was picked, for the era_switch event in public/analytics.js. */
export type EraVia = "menu" | "rail" | "shake";
export const rememberEra = (id: string, via: EraVia) => {
  try { localStorage.setItem("era", id); sessionStorage.setItem("era-arrive", id); sessionStorage.setItem("era-via", via); } catch {}
};

/** Where a year link goes. Only the pages every era has (/, /work, /about,
    /work/<slug>, the proxy's matcher) exist in the other years. From a page
    only 1995 has (the playbook, a prototype), another year starts at its home
    page: /playbook?era=2014 would be served by this app and land back in 1995. */
const SHARED_PAGE = /^\/(?:work(?:\/[^/]+)?|about)?$/;
export const eraHref = (pathname: string, id: string) => {
  const path = pathname.replace(/\/+$/, "") || "/";
  return id === "1995" || SHARED_PAGE.test(path) ? `${path}?era=${id}` : `/?era=${id}`;
};

type Shake = { hint: string };

/**
 * Shake to time-travel (an add-on, phones only, off under reduced motion): a firm shake lands on a random other year.
 * Same rules as shakeJS in era-system/eras/_shared/client.mjs. It turns itself on, no button: at once where it can,
 * else on the first tap anywhere (iPhone Safari shows its own motion prompt then, once).
 */
function useShake(menu: React.RefObject<HTMLDivElement | null>) {
  const [mode, setMode] = useState<"off" | "on">("off");
  useEffect(() => {
    const box = menu.current;
    if (!box || !("DeviceMotionEvent" in window) || !matchMedia("(hover: none) and (pointer: coarse)").matches || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const others = [...box.querySelectorAll<HTMLAnchorElement>("a[data-era]")].filter((a) => !a.hasAttribute("aria-current"));
    if (!others.length) return;
    const born = performance.now();
    // g-force per reading, as in shakeJS: over 2.3g is a hit, two hits 150ms to 1s apart is a shake
    let hits: number[] = [], gone = false;
    const onMotion = (e: DeviceMotionEvent) => {
      const g = e.accelerationIncludingGravity; if (!g || g.x == null || g.y == null || gone) return;
      const now = performance.now(), force = Math.hypot(g.x, g.y, g.z ?? 0) / 9.81;
      if (force < 2.3 || now - born < 1500 || (hits.length && now - hits[hits.length - 1] < 150)) return;
      hits = hits.filter((t) => now - t < 1000); hits.push(now);
      if (hits.length >= 2) { gone = true; const a = others[Math.floor(Math.random() * others.length)]; rememberEra(a.dataset.era!, "shake"); location.href = a.href; }
    };
    const listen = () => { window.addEventListener("devicemotion", onMotion); setMode("on"); };
    const DME = DeviceMotionEvent as unknown as { requestPermission?: () => Promise<string> };
    if (typeof DME.requestPermission !== "function") { listen(); return () => window.removeEventListener("devicemotion", onMotion); }
    // no button (Shareef's call): ask straight away, and where that needs a gesture (iPhone Safari), on the first tap anywhere
    let asked = false;
    const request = () => { if (asked) return; DME.requestPermission!().then((s) => { if (s === "granted") { asked = true; listen(); } }).catch(() => {}); };
    const onTap = () => { request(); asked = true; };
    request();
    window.addEventListener("touchend", onTap, { once: true });
    return () => { window.removeEventListener("devicemotion", onMotion); window.removeEventListener("touchend", onTap); };
  }, [menu]);
  return mode;
}

export default function EraSwitch({ label, items, shake, intro }: { label: string; items: EraItem[]; shake: Shake; intro: EraIntroText }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const btn = useRef<HTMLButtonElement>(null);
  const viaKeys = useRef(false);
  const menu = useRef<HTMLDivElement>(null);
  const shakeMode = useShake(menu);
  const current = items.find((e) => e.id === "1995") ?? items[0];
  const { state: introState, fold, end, pauseProps } = useEraIntro(root);
  const introOn = introState !== "off";

  // first visit: open by itself
  useEffect(() => { if (introState === "open") setOpen(true); }, [introState]);

  // folding: the menu shrinks into the pill in six stepped frames, then the pill blinks
  useLayoutEffect(() => {
    if (introState !== "folding") return;
    const box = menu.current;
    const pill = btn.current;
    const finish = () => { end(); setOpen(false); hintSwitcher(root.current); };
    if (!box || !pill || reducedMotion()) { finish(); return; }
    const a = box.getBoundingClientRect();
    const b = pill.getBoundingClientRect();
    const dx = Math.round(b.left + b.width / 2 - (a.left + a.width / 2));
    const dy = Math.round(b.top + b.height / 2 - (a.top + a.height / 2));
    const s = Math.max(0.08, Math.min(b.width / a.width, b.height / a.height));
    const anim = box.animate(
      [{ transform: "none" }, { transform: `translate(${dx}px, ${dy}px) scale(${s})` }],
      { duration: 360, easing: "steps(6, end)", fill: "forwards" },
    );
    // clear the frozen last frame only once the menu has hidden, or it flashes back full size for a frame
    anim.onfinish = () => { finish(); requestAnimationFrame(() => anim.cancel()); };
  }, [introState, end]);

  // keyboard opens onto the current year
  useEffect(() => {
    if (!open || !viaKeys.current) return;
    root.current?.querySelector<HTMLAnchorElement>('a[aria-current="true"]')?.focus();
  }, [open]);

  // outside clicks close, and only close: the tap must not also press the link or button under it
  useEffect(() => {
    if (!open) return;
    const swallow = (e: MouseEvent) => { e.preventDefault(); e.stopPropagation(); };
    const down = (e: PointerEvent) => {
      if (root.current?.contains(e.target as Node)) return;
      (introState === "open" ? fold() : setOpen(false));
      document.addEventListener("click", swallow, { capture: true, once: true });
      setTimeout(() => document.removeEventListener("click", swallow, { capture: true }), 600);   // a drag never clicks
    };
    document.addEventListener("pointerdown", down);
    return () => document.removeEventListener("pointerdown", down);
  }, [open, introState, fold]);

  // closing the menu on navigation within the 1995 app
  useEffect(() => setOpen(false), [pathname]);

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "Escape" && open) { setOpen(false); btn.current?.focus(); return; }
    const links = [...(root.current?.querySelectorAll<HTMLAnchorElement>("a[data-era]") ?? [])];
    const i = links.indexOf(document.activeElement as HTMLAnchorElement);
    if (i < 0) return;
    const to = ({ ArrowDown: i + 1, ArrowRight: i + 1, ArrowUp: i - 1, ArrowLeft: i - 1, Home: 0, End: links.length - 1 } as Record<string, number>)[e.key];
    if (to === undefined) return;
    e.preventDefault();
    links[(to + links.length) % links.length].focus();
  };

  const pick = (id: string) => rememberEra(id, "menu");

  return (
    <div
      ref={root}
      // position as utilities too, not only the .eraswitch rule in globals.css: the first preview on a real phone showed
      // the pill unpositioned at the top left, so the placement no longer rests on that one rule
      className="eraswitch fixed right-16 bottom-[calc(16px+env(safe-area-inset-bottom,0px))] z-[66] xl:hidden"
      data-open={open}
      onKeyDown={onKey}
      onBlur={(e) => {
        pauseProps.onBlur();
        if (open && !root.current?.contains(e.relatedTarget as Node)) (introState === "open" ? fold() : setOpen(false));
      }}
      onFocus={pauseProps.onFocus}
      onPointerEnter={pauseProps.onPointerEnter}
      onPointerLeave={pauseProps.onPointerLeave}
    >
      <span className="focusable">
        <button
          ref={btn}
          type="button"
          aria-expanded={open}
          aria-controls="eramenu"
          onClick={(e) => { if (introState === "open") { fold(); return; } viaKeys.current = e.detail === 0; setOpen((v) => !v); }}
          className="sp sp-neutral-3 sp-s3 erabtn inline-flex min-h-[36px] items-center gap-[6px] px-[10px] font-pix text-[12px] leading-none text-ink"
        >
          <span className="sr-only">{label}: </span>
          {current.year}
          <PixelIcon name="chevron" size={8} />
        </button>
      </span>
      <div id="eramenu" ref={menu} className="eramenu" hidden={!open} data-intro={introOn || undefined}>
        {introOn ? (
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
        ) : (
          <p className="mb-8 font-mono text-[11px] uppercase tracking-[0.08em] text-mute" aria-hidden="true">{label}</p>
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
                    onClick={() => { if (introOn) markIntroSeen(); pick(e.id); }}
                    className={`sp sp-neutral-3 sp-s3 ${here ? "sp-sunk" : ""} flex min-h-[40px] w-full items-center px-12 py-8 text-ink ${introOn ? "justify-between gap-12" : "justify-center"}`}
                  >
                    <b className="font-pix text-[13px] font-normal">{e.year}</b>
                    {introOn && <span className="font-mono text-[11px] leading-none text-mute">{e.name}</span>}
                  </a>
                </span>
              </li>
            );
          })}
        </ul>
        {introOn && (
          <button type="button" onClick={fold} className="mt-12 font-mono text-[11px] uppercase tracking-[0.08em] text-ink underline underline-offset-4">
            {intro.stay} {current.year}
          </button>
        )}
        {shakeMode === "on" && (
          <p className="mt-8 font-mono text-[11px] leading-[1.5] text-mute">{shake.hint}</p>
        )}
      </div>
    </div>
  );
}
