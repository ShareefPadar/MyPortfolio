import fs from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Button from "@/components/px/Button";
import { PDF_HREF } from "@/components/BookPlate";
import CHAPTERS from "@/content/playbook/chapters.json";

/**
 * The online edition of The Marketplace UX Playbook: one static page per
 * chapter, from the HTML the book source exports (book/export-web.mjs in the
 * career-workspace repo writes content/playbook/chapters/). The book is free,
 * so every chapter is here, the same words as the PDF.
 */

type Entry = { slug: string; n: number | null; title: string; heading: string };
const LIST = CHAPTERS as Entry[];

export const dynamicParams = false;
export const generateStaticParams = () => LIST.map(({ slug }) => ({ slug }));

const find = (slug: string) => LIST.findIndex((c) => c.slug === slug);
const label = (c: Entry) => (c.n ? `Chapter ${c.n}: ${c.title}` : c.title);

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const c = LIST[find(slug)];
  if (!c) return {};
  const title = `${label(c)} | The Marketplace UX Playbook`;
  const description = `${c.heading}, from The Marketplace UX Playbook by Shareef Padar. Free to read online or download.`;
  return {
    title,
    description,
    alternates: { canonical: `/playbook/read/${slug}` },
    openGraph: { title, description, url: `/playbook/read/${slug}`, type: "book" },
  };
}

/** Generated HTML, adapted: the chapter's own h1 becomes this page's h1, tables
    scroll inside a wrapper, the typed ☐ is redrawn by CSS, outside links open
    in a new tab. */
function load(slug: string) {
  const html = fs.readFileSync(path.join(process.cwd(), "content/playbook/chapters", `${slug}.html`), "utf8");
  return html
    .replace(/^\s*<h1>[\s\S]*?<\/h1>\s*/, "")
    .replace(/<table>/g, '<div class="table-wrap"><table>')
    .replace(/<\/table>/g, "</table></div>")
    .replace(/<li>☐\s*/g, "<li>")
    .replace(/<a href="(https?:[^"]+)">/g, '<a href="$1" target="_blank" rel="noopener noreferrer">');
}

export default async function ReadChapter({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const i = find(slug);
  if (i < 0) notFound();
  const c = LIST[i];
  const prev = LIST[i - 1];
  const next = LIST[i + 1];

  return (
    <div className="mx-auto w-full max-w-wide px-16 py-48 md:py-64">
      <nav aria-label="Breadcrumb" className="mb-32 font-mono text-[11px] leading-[1.5] tracking-[0.02em] text-mute">
        <Link href="/playbook" className="underline decoration-1 underline-offset-4 hover:text-blue">
          The Marketplace UX Playbook
        </Link>
        <span aria-hidden="true"> / </span>
        <span>Read online</span>
      </nav>

      <div className="grid gap-48 lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-64">
        <aside className="order-2 lg:order-1">
          <details className="lg:hidden border-[3px] border-ink bg-paper p-16" open={false}>
            <summary className="cursor-pointer font-sans text-[15px] font-semibold text-ink">All chapters</summary>
            <Contents current={slug} />
          </details>
          <div className="hidden lg:sticky lg:top-96 lg:block">
            <p className="mb-12 font-pix text-[11px] leading-[1.8] tracking-[0.02em] text-blue">CONTENTS</p>
            <Contents current={slug} />
          </div>
        </aside>

        <article className="order-1 min-w-0 lg:order-2">
          <p className="mb-12 font-mono text-[11px] leading-[1.5] tracking-[0.02em] text-mute">
            {c.n ? `Chapter ${c.n} of 12` : "The Marketplace UX Playbook"}
          </p>
          <h1 className="mb-32 max-w-col font-sans text-[28px] font-semibold leading-[1.25] tracking-[-0.02em] text-ink md:text-[34px]">
            {c.title}
          </h1>
          <div className="chapter reader max-w-col" dangerouslySetInnerHTML={{ __html: load(slug) }} />

          <nav aria-label="Chapters" className="mt-64 grid max-w-col gap-16 border-t-[3px] border-ink pt-24 sm:grid-cols-2">
            {prev ? (
              <Link href={`/playbook/read/${prev.slug}`} className="group block">
                <span className="block font-mono text-[11px] tracking-[0.02em] text-mute">← Previous</span>
                <span className="font-sans text-[16px] font-semibold text-ink group-hover:text-blue">{label(prev)}</span>
              </Link>
            ) : (
              <span />
            )}
            {next ? (
              <Link href={`/playbook/read/${next.slug}`} className="group block sm:text-right">
                <span className="block font-mono text-[11px] tracking-[0.02em] text-mute">Next →</span>
                <span className="font-sans text-[16px] font-semibold text-ink group-hover:text-blue">{label(next)}</span>
              </Link>
            ) : null}
          </nav>
          <div className="mt-32 flex flex-wrap items-center gap-16">
            <Button level="tertiary" href={PDF_HREF} download icon="download">
              DOWNLOAD PDF
            </Button>
          </div>
        </article>
      </div>
    </div>
  );
}

function Contents({ current }: { current: string }) {
  return (
    <ol className="mt-12 list-none space-y-4 pl-0 lg:mt-0">
      {LIST.map((c) => (
        <li key={c.slug}>
          <Link
            href={`/playbook/read/${c.slug}`}
            aria-current={c.slug === current ? "page" : undefined}
            className="grid grid-cols-[24px_1fr] gap-x-8 py-4 font-sans text-[14px] leading-[1.5] text-ink hover:text-blue aria-[current=page]:font-semibold aria-[current=page]:text-blue"
          >
            <span className="font-mono text-[11px] leading-[21px] text-mute">{c.n ?? ""}</span>
            <span>{c.title}</span>
          </Link>
        </li>
      ))}
    </ol>
  );
}
