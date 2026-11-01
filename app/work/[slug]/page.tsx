import Link from "next/link";
import dynamic from "next/dynamic";
import { notFound } from "next/navigation";
import { projects } from "../data";
import MDXContentWrapper from "@/components/magazine/MDXContentWrapper";
import {
  FeatureHeader,
  Plate,
  PullQuote,
  ContinuedOn,
  Subscribe,
  Colophon,
} from "@/components/magazine";
import { getTocPage, getNextProject, ISSUE } from "@/lib/magazine";
import type { TocEntry } from "@/lib/magazine";

const mdxMap: Record<string, React.ComponentType> = {
  "google-maps-route-pass": dynamic(() => import("@/content/work/google-maps-route-pass.mdx")),
  "omni-cast-ai": dynamic(() => import("@/content/work/omni-cast-ai.mdx")),
  "almosafer-audit": dynamic(() => import("@/content/work/almosafer-audit.mdx")),
  "instagram-local": dynamic(() => import("@/content/work/instagram-local.mdx")),
  "roomy": dynamic(() => import("@/content/work/roomy.mdx")),
  "form": dynamic(() => import("@/content/work/form.mdx")),
};

function getHeadline(slug: string, title: string): React.ReactNode {
  const headlines: Record<string, React.ReactNode> = {
    roomy: <>Splitting the <em className="italic">rent.</em></>,
    form: <>Tracking the body, <em className="italic">offline.</em></>,
    "google-maps-route-pass": <>The encrypted <em className="italic">handshake.</em></>,
    "omni-cast-ai": <>Publishing with <em className="italic">confidence.</em></>,
    "almosafer-audit": <>Clearing the <em className="italic">booking path.</em></>,
    "instagram-local": <>Local by <em className="italic">design.</em></>,
  };
  return headlines[slug] ?? title;
}

export default async function WorkItem({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects[slug as keyof typeof projects];
  if (!project) notFound();

  const page = getTocPage(slug);
  const next = getNextProject(slug);
  const MDXContent = mdxMap[slug] ?? null;
  const stack = (project as { stack?: string }).stack;
  const externalUrl = (project as { externalUrl?: string }).externalUrl;
  const externalLabel = (project as { externalLabel?: string }).externalLabel;
  const secondaryUrl = (project as { secondaryUrl?: string }).secondaryUrl;
  const secondaryLabel = (project as { secondaryLabel?: string }).secondaryLabel;
  const quote = (project as { quote?: string }).quote;
  const isLive = externalUrl && externalUrl.startsWith("http") && !externalUrl.includes("notion") && !externalUrl.includes("medium");

  return (
    <div className="flex flex-col w-full">
      <article className="grain bg-creme">
        <div className="magazine-container py-8 md:py-12">
          <Link
            href="/"
            className="inline-block font-typewriter text-[10px] uppercase tracking-[0.15em] text-peach hover:text-maroon mb-8 transition-colors"
          >
            ← Back to Cover
          </Link>

          <FeatureHeader
            page={page}
            kicker={`Feature Story · ${ISSUE.shortLabel}`}
            headline={getHeadline(slug, project.title)}
            deck={project.description}
            role={project.role}
            stack={stack}
            status={isLive ? "Live" : undefined}
          />

          <Plate
            src={project.imageUrl}
            alt={project.title}
            caption={project.title}
            number="01"
            priority
          />

          {MDXContent ? (
            <MDXContentWrapper Content={MDXContent} />
          ) : (
            <FallbackContent project={project} />
          )}

          {quote && (
            <div className="my-10 md:my-14">
              <PullQuote quote={quote} attribution={`${project.title} · Shareef Padar`} />
            </div>
          )}

          {/* Results block */}
          <section className="py-8 md:py-10 border-t-[3px] border-clay border-double">
            <h2 className="font-display text-2xl md:text-3xl font-bold text-coffee mb-6">
              Results
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-[1fr_auto] gap-8 items-end">
              <p className="font-sans text-sm md:text-[15px] font-light text-leather leading-[1.75] max-w-xl">
                {project.growth}
              </p>
              {project.metric && (
                <div className="text-right">
                  <p className="font-display text-5xl font-bold text-maroon">{project.metric}</p>
                  <p className="font-typewriter text-[10px] uppercase tracking-[0.15em] text-leather mt-2">
                    {project.metricLabel}
                  </p>
                </div>
              )}
            </div>

            <div className="flex flex-wrap gap-4 mt-8">
              {externalUrl && externalUrl !== "#" && (
                <a
                  href={externalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block bg-coffee text-creme font-sans text-[10px] font-medium uppercase tracking-[0.18em] px-6 py-3 hover:bg-maroon transition-colors"
                >
                  {externalLabel ?? "View Project"} →
                </a>
              )}
              {secondaryUrl && secondaryUrl !== "#" && (
                <a
                  href={secondaryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block border border-coffee text-coffee font-sans text-[10px] font-medium uppercase tracking-[0.18em] px-6 py-3 hover:bg-coffee hover:text-creme transition-colors"
                >
                  {secondaryLabel ?? "Learn More"} →
                </a>
              )}
            </div>
          </section>

          {next && <ContinuedOn next={next as TocEntry} />}
        </div>
      </article>

      <Subscribe />
      <Colophon />
    </div>
  );
}

function FallbackContent({
  project,
}: {
  project: (typeof projects)[keyof typeof projects];
}) {
  return (
    <div className="space-y-10 py-8">
      <section>
        <h2 className="font-display text-2xl md:text-3xl font-bold text-coffee mb-6">
          The Problem
        </h2>
        <div className="two-column-spread drop-cap">
          <p className="font-sans text-sm md:text-[15px] font-light text-leather leading-[1.75]">
            {project.problem}
          </p>
        </div>
      </section>

      <section>
        <h2 className="font-display text-2xl md:text-3xl font-bold text-coffee mb-6">
          The Approach
        </h2>
        <div className="two-column-spread">
          <p className="font-sans text-sm md:text-[15px] font-light text-leather leading-[1.75]">
            {project.solution}
          </p>
        </div>
      </section>
    </div>
  );
}
