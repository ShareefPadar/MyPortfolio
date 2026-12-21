import Link from "next/link";
import { BUILT, BUILT_HEADING } from "@/lib/built";

// "Designed, built & live": things Shareef designed and also built. Same card
// shell as the rest of the home page; links only where the item has them.
const BuiltPlate = () => (
  <section aria-labelledby="built-h" className="card">
    <span className="card-tab" id="built-h">{BUILT_HEADING}</span>
    <div className="card-body m-[10px] divide-y divide-line p-16 md:p-24">
      {BUILT.map((b) => (
        <article key={b.title} className="py-16 first:pt-0 last:pb-0">
          <p className="font-mono text-[11px] tracking-[0.02em] text-mute">
            {b.tag} · {b.status}
          </p>
          <h3 className="mt-4 font-sans text-[18px] font-medium leading-[1.3] text-ink">{b.title}</h3>
          <p className="mt-4 font-mono text-[11px] tracking-[0.02em] text-mute">{b.meta}</p>
          <p className="mt-8 max-w-prose font-sans text-[15px] leading-[1.65] text-ink">{b.summary}</p>
          {(b.caseStudy || b.launch) && (
            <div className="mt-8 flex flex-wrap gap-16 font-mono text-[12px]">
              {b.caseStudy && (
                <Link href={b.caseStudy} className="tap text-blue underline underline-offset-4">
                  Case study
                </Link>
              )}
              {b.launch && (
                <a href={b.launch} target="_blank" rel="noopener" className="tap text-blue underline underline-offset-4">
                  {b.launchLabel ?? "Launch app"}
                </a>
              )}
            </div>
          )}
        </article>
      ))}
    </div>
  </section>
);

export default BuiltPlate;
