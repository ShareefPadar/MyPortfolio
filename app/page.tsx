import {
  Nameplate,
  CoverStory,
  CoverBlurb,
  Stamp,
  Ticker,
  TableOfContents,
  PullQuote,
  Subscribe,
  Colophon,
  Rule,
} from "@/components/magazine";
import { ISSUE, TOC_ENTRIES, PULL_QUOTE } from "@/lib/magazine";

export default function Home() {
  return (
    <div className="flex flex-col w-full">
      {/* Cover block */}
      <section className="grain bg-creme">
        <div className="magazine-container py-8 md:py-12">
          <div className="flex items-center justify-between mb-6 md:mb-10">
            <span className="font-typewriter text-[10px] uppercase tracking-[0.15em] text-leather">
              {ISSUE.label}
            </span>
            <span className="font-typewriter text-[10px] uppercase tracking-[0.15em] text-peach">
              Always Free
            </span>
          </div>

          <Nameplate />

          <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] gap-10 lg:gap-16 items-start mt-4 md:mt-8">
            <CoverStory
              kicker="Cover Story"
              headline={
                <>
                  Design that actually <em className="italic font-bold">ships.</em>
                </>
              }
              deck="Most designers hand off to developers. I do both — which means fewer assumptions, faster iterations, and products that get built the way they were drawn."
              script="no handoff required."
            />

            <div className="flex flex-col gap-8 items-center lg:items-end">
              <CoverBlurb
                items={[
                  { label: "Roomy — splitting the rent for 21 roommates", href: "/work/roomy" },
                  { label: "Form — tracking the body, offline", href: "/work/form" },
                  { label: "Route Pass — the encrypted handshake", href: "/work/google-maps-route-pass" },
                ]}
              />
              <Stamp midText="Ships" topLabel="Verified" bottomLabel="2026" />
            </div>
          </div>
        </div>
      </section>

      <Ticker />

      {/* Table of contents */}
      <section className="grain bg-creme cv-auto">
        <div className="magazine-container py-10 md:py-12">
          <Rule className="mb-10 md:mb-12" />
          <TableOfContents entries={TOC_ENTRIES} />
        </div>
      </section>

      <PullQuote quote={PULL_QUOTE.quote} attribution={PULL_QUOTE.attribution} />

      <Subscribe />
      <Colophon />
    </div>
  );
}
