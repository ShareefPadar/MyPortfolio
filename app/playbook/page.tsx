import fs from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Button from "@/components/px/Button";
import Reveal from "@/components/px/Reveal";
import Shot from "@/components/Shot";
import { PDF_HREF } from "@/components/BookPlate";

const TITLE = "The Marketplace UX Playbook | Shareef Padar";
const DESCRIPTION =
  "A practical guide to designing two-sided marketplaces: trust, liquidity, pricing, booking and payments. 12 frameworks, a 72-item audit and printable worksheets. Free to read online or download.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/playbook" },
  openGraph: { title: TITLE, description: DESCRIPTION, url: "/playbook", type: "book" },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
};

const SUBTITLE =
  "Designing Two-Sided Platforms That Earn Trust, Build Liquidity, and Keep Transactions on the Platform";

const AUDIENCE = [
  "Product designers moving into marketplaces, or already on one and tired of rebuilding the same patterns from scratch.",
  "Product managers and founders who need a shared language for supply, demand, trust and liquidity.",
  "Teams scaling into new categories, regions or B2B, including the Gulf: Arabic and RTL, Hijri dates, VAT and e-invoicing.",
  "Anyone auditing an existing two-sided product who wants a checklist rather than a hunch.",
];

type Chapter = { n?: string; title: string; framework?: string };

/** The online chapter a row opens. */
const slugFor = (c: Chapter) => (c.n ? `chapter-${Number(c.n)}` : c.title.toLowerCase());

const CHAPTERS: Chapter[] = [
  { title: "Preface" },
  { n: "01", title: "Why Marketplace UX Is Different", framework: "Two-Sided Map, Liquidity Funnel" },
  { n: "02", title: "Solving Cold Start Through Design", framework: "Atomic network" },
  { n: "03", title: "Supply-Side Onboarding", framework: "Staged onboarding gates" },
  { n: "04", title: "Demand-Side Discovery: Search, Filters and Matching" },
  { n: "05", title: "Trust and Safety by Design", framework: "Two-sided risk map, trust layers" },
  { n: "06", title: "Reviews and Reputation Systems", framework: "Review lifecycle" },
  { n: "07", title: "Pricing, Quotes and Fee Transparency", framework: "Price disclosure ladder" },
  { n: "08", title: "Booking, Checkout and Conversion", framework: "Three booking models, commitment moment" },
  { n: "09", title: "Fulfilment UX: SLAs, ETAs and Proof of Delivery", framework: "Promise chain" },
  { n: "10", title: "Retention and Disintermediation", framework: "Leakage balance" },
  { n: "11", title: "Measuring Marketplace UX", framework: "Metrics pyramid" },
  {
    n: "12",
    title: "Scaling: New Categories, Regions and B2B",
    framework: "Expansion template, plus a deep Gulf section: Arabic and RTL, Hijri dates, VAT and e-invoicing",
  },
  { title: "Conclusion", framework: "A maturity model" },
  { title: "Appendix", framework: "A 72-item audit" },
  { title: "Worksheets", framework: "9 printable worksheets" },
];

const FIGURES = [
  {
    src: "/playbook/fig-009-000.png",
    caption: "Shift's three groups of users and the path every move follows, from quote to review.",
  },
  {
    src: "/playbook/fig-015-002.png",
    caption: "Job, fear, effort, proof and success for each side, with conflict lines between them.",
  },
  {
    src: "/playbook/fig-095-015.png",
    caption: "Instant book, request to book, and hold, with supplier rules deciding which applies.",
  },
  {
    src: "/playbook/fig-133-023.png",
    caption: "A test can look like a win because it took supply from the control group.",
  },
];

/**
 * Chapter 8 ships as generated HTML. Read once at build time (this page is
 * static) and adapted to sit inside this page's outline:
 *   - headings drop two levels, so the page keeps one h1 and the chapter
 *     nests under its section h2
 *   - tables get a scroll wrapper, so a wide table never scrolls the page
 *   - checklist items lose their typed ☐, which CSS redraws as a pixel box
 *   - external links open in a new tab
 */
function loadChapter(): string {
  const file = path.join(process.cwd(), "content/playbook/chapter-8.html");
  return fs
    .readFileSync(file, "utf8")
    .replace(/<(\/?)h([1-4])(\s|>)/g, (_, slash: string, level: string, rest: string) => `<${slash}h${Number(level) + 2}${rest}`)
    .replace(/<table>/g, '<div class="table-wrap"><table>')
    .replace(/<\/table>/g, "</table></div>")
    .replace(/<li>☐\s*/g, "<li>")
    .replace(/<a href="(https?:[^"]+)">/g, '<a href="$1" target="_blank" rel="noopener noreferrer">');
}

const Marker = ({ n, title, id }: { n: string; title: string; id?: string }) => (
  <div id={id} className="mb-24 flex scroll-mt-128 items-baseline gap-12">
    <span className="font-pix text-[20px] font-bold leading-none text-blue">{n}</span>
    <h2 className="font-pix text-[14px] leading-[1.8] tracking-[0.02em] text-ink">{title}</h2>
  </div>
);

const HONESTY =
  "Researched and drafted with AI. Every source was checked by hand; the frameworks and judgement are mine.";

export default function Playbook() {
  const chapter = loadChapter();

  return (
    <div className="mx-auto w-full max-w-wide px-16 py-48 md:py-64">
      {/* ── Header ─────────────────────────────────────────────── */}
      <header className="mb-64 grid items-start gap-32 sm:grid-cols-[200px_1fr] md:grid-cols-[280px_1fr] md:gap-48">
        <div className="well w-[160px] overflow-hidden bg-panel sm:w-auto">
          <Image
            src="/playbook/cover.png"
            alt="Cover of The Marketplace UX Playbook"
            width={909}
            height={1287}
            sizes="280px"
            priority
            className="block h-auto w-full"
          />
        </div>

        <div>
          <p className="mb-16 font-mono text-[11px] tracking-[0.02em] text-mute">
            Book · 171 pages · Free · Revised edition, <span className="whitespace-nowrap">December 2026</span>
          </p>
          {/* A page title is a statement, so Silkscreen, and it is four words. */}
          <h1 className="mb-16 font-pix text-[20px] font-bold leading-[1.8] text-ink md:text-[24px]">
            THE MARKETPLACE UX PLAYBOOK
          </h1>
          <p className="mb-32 max-w-lead font-sans text-[17px] leading-[1.65] text-ink md:text-[19px]">
            {SUBTITLE}
          </p>
          <div className="mb-24 flex flex-wrap items-center gap-16">
            <Button level="primary" large href="/playbook/read/chapter-1">
              READ ONLINE
            </Button>
            <Button level="tertiary" href={PDF_HREF} download icon="download">
              DOWNLOAD PDF
            </Button>
          </div>
          <p className="max-w-prose font-sans text-[14px] leading-[1.6] text-mute">{HONESTY}</p>
        </div>
      </header>

      {/* ── 01 Who it's for ────────────────────────────────────── */}
      <section className="mb-64">
        <Marker n="01" title="WHO IT'S FOR" />
        <ul className="max-w-prose list-none space-y-12 pl-0">
          {AUDIENCE.map((line) => (
            <li
              key={line}
              className="relative pl-24 font-sans text-[16px] leading-[1.7] text-ink before:absolute before:left-4 before:top-[0.62em] before:h-8 before:w-8 before:bg-blue before:content-['']"
            >
              {line}
            </li>
          ))}
        </ul>
      </section>

      {/* ── 02 What's inside ───────────────────────────────────── */}
      <section className="mb-64">
        <Marker n="02" title="WHAT'S INSIDE" />
        <ol className="max-w-col list-none border-t border-line pl-0">
          {CHAPTERS.map((c) => (
            <li
              key={c.title}
              className="grid grid-cols-[32px_1fr] gap-x-12 border-b border-line py-12"
            >
              <span className="pt-4 font-mono text-[11px] leading-[1.5] tracking-[0.08em] text-blue">
                {c.n ?? ""}
              </span>
              <div>
                <p className="font-sans text-[16px] font-semibold leading-[1.5] text-ink">
                  <Link href={`/playbook/read/${slugFor(c)}`} className="hover:text-blue hover:underline decoration-2 underline-offset-4">
                    {c.title}
                  </Link>
                </p>
                {c.framework && (
                  <p className="font-sans text-[14px] leading-[1.6] text-mute">{c.framework}</p>
                )}
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* ── 03 Diagrams ────────────────────────────────────────── */}
      <section className="mb-64">
        <Marker n="03" title="FROM THE BOOK" />
        <div className="grid gap-32 md:grid-cols-2 md:gap-48">
          {FIGURES.map((f) => (
            <Shot key={f.src} src={f.src} alt={f.caption} caption={f.caption} />
          ))}
        </div>
      </section>

      {/* ── 04 Chapter 8 ───────────────────────────────────────── */}
      <section className="mb-64">
        <Marker n="04" title="A CHAPTER TO START WITH" id="chapter-8" />
        <p className="mb-32 max-w-prose font-sans text-[16px] leading-[1.7] text-ink">
          Chapter 8 in full, as it appears in the book. It covers the three booking models, when
          to take payment, business approvals and the moment of commitment. Every other chapter is
          free to read online too.
        </p>
        <div
          className="chapter max-w-col border-t-[3px] border-ink pt-32"
          dangerouslySetInnerHTML={{ __html: chapter }}
        />
      </section>

      {/* ── Final CTA ──────────────────────────────────────────── */}
      <Reveal>
        <div className="sp sp-neutral-4 sp-s4 p-24 md:p-32">
          <p className="mb-12 font-pix text-[11px] leading-[1.8] tracking-[0.02em] text-blue">
            KEEP READING
          </p>
          <div className="flex flex-col items-start gap-24 sm:flex-row sm:items-end sm:justify-between sm:gap-32">
            <p className="max-w-prose font-sans text-[16px] leading-[1.7] text-ink">
              The whole book is free: all twelve chapters, the 72-item audit and nine printable
              worksheets, online or as a PDF.
            </p>
            <div className="flex flex-wrap items-center gap-16">
              <Button level="primary" large href="/playbook/read/chapter-1">
                READ ONLINE
              </Button>
              <Button level="tertiary" href={PDF_HREF} download icon="download">
                DOWNLOAD PDF
              </Button>
            </div>
          </div>
        </div>
      </Reveal>
    </div>
  );
}
