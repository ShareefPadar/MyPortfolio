export const ISSUE = {
  volume: "VI",
  number: "06",
  label: "Vol. VI · Issue Nº06 · The Portfolio Edition",
  shortLabel: "Issue Nº06",
  established: "2019",
  location: "Dubai, UAE",
};

export type TocEntry = {
  num: string;
  title: string;
  italic?: string;
  desc: string;
  page: string;
  slug: string;
};

export const TOC_ENTRIES: TocEntry[] = [
  {
    num: "01",
    title: "Splitting the",
    italic: "rent.",
    desc: "A bedspace OS for 21 roommates — built solo, shipped live.",
    page: "12",
    slug: "roomy",
  },
  {
    num: "02",
    title: "Tracking the body,",
    italic: "offline.",
    desc: "Privacy-first health tracker with zero account friction.",
    page: "24",
    slug: "form",
  },
  {
    num: "03",
    title: "The encrypted",
    italic: "handshake.",
    desc: "Multi-stop navigation transfers without the privacy tradeoff.",
    page: "36",
    slug: "google-maps-route-pass",
  },
  {
    num: "04",
    title: "Publishing with",
    italic: "confidence.",
    desc: "AI-assisted omnichannel campaigns with explainable automation.",
    page: "48",
    slug: "omni-cast-ai",
  },
  {
    num: "05",
    title: "Clearing the",
    italic: "booking path.",
    desc: "Hick's Law applied to the Middle East's leading travel platform.",
    page: "58",
    slug: "almosafer-audit",
  },
  {
    num: "06",
    title: "Local by",
    italic: "design.",
    desc: "Bridging global reach with neighbourhood discovery on Instagram.",
    page: "68",
    slug: "instagram-local",
  },
];

export const TICKER_ITEMS = [
  "Design Engineering",
  "UX Strategy",
  "Full-Stack",
  "Research",
  "Systems Thinking",
  "Shipping Products",
  "Vibe Coding",
  "B2B SaaS",
  "Mobile-First",
  "Local-First",
];

export const PULL_QUOTE = {
  quote: "Most designers stop at the mockup. I ship what I draw.",
  attribution: "Shareef Padar · Design Engineer",
};

export function getTocPage(slug: string): string {
  return TOC_ENTRIES.find((e) => e.slug === slug)?.page ?? "—";
}

export function getNextProject(slug: string): TocEntry | null {
  const index = TOC_ENTRIES.findIndex((e) => e.slug === slug);
  if (index === -1) return TOC_ENTRIES[0] ?? null;
  return TOC_ENTRIES[(index + 1) % TOC_ENTRIES.length];
}
