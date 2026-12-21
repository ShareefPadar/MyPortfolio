"use client";

import { useRouter, useSearchParams } from "next/navigation";
import PixelIcon from "@/components/px/PixelIcon";
import { industrySlug, type Industry } from "@/lib/work";

/**
 * Industry filter chips (spec §7.2). Deep-linkable via ?filter=fintech, so a
 * filtered view can be shared or bookmarked rather than only clicked into.
 *
 * A small client island. The page around it stays static — this is wrapped in
 * <Suspense> by the caller because useSearchParams opts a component out of
 * static rendering.
 *
 * Chips reuse the sprite: raised means selectable, sunk means current, the
 * same bevel language as everything else.
 */
const WorkFilter = ({ industries }: { industries: Industry[] }) => {
  const router = useRouter();
  const params = useSearchParams();
  const want = params.get("filter")?.toLowerCase();
  const active = industries.find((i) => industrySlug(i) === want) ?? null;

  const set = (d: Industry | null) => {
    router.replace(d ? `/work?filter=${industrySlug(d)}` : "/work", { scroll: false });
  };

  return (
    <div className="flex flex-wrap items-center gap-8" role="group" aria-label="Filter by industry">
      <span className="focusable">
        <button
          type="button"
          onClick={() => set(null)}
          aria-pressed={!active}
          className={`sp sp-neutral-3 sp-s3 ${!active ? "sp-sunk" : ""} inline-flex min-h-[44px] items-center px-12 font-mono text-[11px] uppercase tracking-[0.11em] ${
            !active ? "text-ink" : "text-mute"
          }`}
        >
          All
        </button>
      </span>

      {industries.map((d) => {
        const on = active === d;
        return (
          <span key={d} className="focusable">
            <button
              type="button"
              onClick={() => set(on ? null : d)}
              aria-pressed={on}
              className={`sp sp-neutral-3 sp-s3 ${on ? "sp-sunk" : ""} inline-flex min-h-[44px] items-center gap-8 px-12 font-mono text-[11px] uppercase tracking-[0.11em] ${
                on ? "text-ink" : "text-mute"
              }`}
            >
              {d}
              {on && <PixelIcon name="close" size={8} />}
            </button>
          </span>
        );
      })}
    </div>
  );
};

export default WorkFilter;
