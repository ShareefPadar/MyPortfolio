/**
 * "Designed, built & live" on the home page: work Shareef designed AND built,
 * as proof behind "Design Engineer". Mirrors site.json `live` (the other eras);
 * change both together. caseStudy and launch are optional per item.
 */
export interface BuiltItem {
  tag: string;
  status: string;
  title: string;
  meta: string;
  summary: string;
  caseStudy?: string;
  launch?: string;
  launchLabel?: string;
}

export const BUILT_HEADING = "Designed, built & live";

export const BUILT: BuiltItem[] = [
  {
    tag: "Marketplace",
    status: "Live",
    title: "cargoz.com and its Google Ads landing pages",
    meta: "Designed the site · designed and coded the landing pages with Claude Code",
    summary: "I designed the new cargoz.com and cargoz.sa, then designed, coded and shipped the Google Ads landing pages myself. The marketing team reported fewer leads, and a higher share of them qualified.",
    caseStudy: "/work/cargoz",
    launch: "https://www.cargoz.com",
    launchLabel: "Visit cargoz.com",
  },
  {
    tag: "Fintech",
    status: "Stopped",
    title: "Freelax, a UK tax app",
    meta: "Next.js · Supabase · Tailwind · Stripe · Claude API",
    summary: "My co-founder and I turned his prototype into the product: invoicing, a live tax figure, an AI copilot and HMRC submission tested in its sandbox. It launched, then stopped.",
    caseStudy: "/work/freelax",
  },
  {
    tag: "Portfolio",
    status: "Live",
    title: "This site, in five eras",
    meta: "Next.js · Tailwind · Remotion films",
    summary: "Five designs, one for each year, all built from one shared content file, with the case-study films made in code.",
  },
];
