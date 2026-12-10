/**
 * The single source of truth for case studies.
 *
 * Replaces app/work/data.ts (untyped, forced seven `as any` casts) and
 * app/work/workList.ts, which duplicated title/headline/description with
 * DIFFERENT values in each file. Rather than pick a winner, the card is
 * modelled as its own artifact: "Almosafer UX Audit" is a page title,
 * "Almosafer · UX audit" is a card title, and both are correct in place.
 */

/**
 * Card tab content (spec §4.4): domain only, never a year or a discipline.
 * The domains are the stages of a marketplace deal (the Liquidity Funnel in
 * Shareef's Marketplace UX Playbook), plus OTHER for work outside it.
 */
export type Domain =
  | "ONBOARDING"
  | "DISCOVERY"
  | "TRUST"
  | "BOOKING"
  | "PAYMENTS"
  | "SYSTEMS"
  | "OTHER";

/** Filter order on /work: the order a deal moves through, not the order projects appear. */
export const DOMAIN_ORDER: Domain[] = ["ONBOARDING", "DISCOVERY", "TRUST", "BOOKING", "PAYMENTS", "SYSTEMS", "OTHER"];

/** How each domain reads on a card tab. */
export const DOMAIN_LABEL: Record<Domain, string> = {
  ONBOARDING: "Onboarding",
  DISCOVERY: "Discovery",
  TRUST: "Trust",
  BOOKING: "Booking",
  PAYMENTS: "Payments",
  SYSTEMS: "Design system",
  OTHER: "Other",
};

/**
 * Work-index filter: by industry, the way a recruiter looks ("show me fintech"),
 * not by deal stage. The domain still shows on each card's tab. Same four as the
 * other eras (era-system/content/site.json workIndex.filterOrder).
 */
export type Industry = "MARKETPLACES" | "FINTECH" | "DESIGN SYSTEM" | "OTHER";

export const INDUSTRY_ORDER: Industry[] = ["MARKETPLACES", "FINTECH", "DESIGN SYSTEM", "OTHER"];

/** ?filter= value for an industry: lower case, spaces as hyphens (fintech, design-system). */
export const industrySlug = (i: Industry) => i.toLowerCase().replace(/\s+/g, "-");

/** Work index tiering (spec §7.2). Tier 1 is the "START HERE" pair. */
export type Tier = 1 | 2;

export interface CaseStudy {
  slug: string;

  /* ── page voice ─────────────────────────────────────────────── */
  /** Short. Drives the browser tab, metadata, and the next-story link. */
  title: string;
  /** The H1. States the problem solved rather than naming the product. */
  headline: string;
  /**
   * The on-page overview paragraph, rendered verbatim under the H1. Also the
   * meta/OG description fallback when metaDescription isn't set — but the
   * two jobs pull in different directions: this wants to be complete on the
   * page, a link preview wants to be short and truncate cleanly near 155
   * characters. Add metaDescription once a study's real description is long
   * enough that both can't be the same string without one of them losing.
   */
  description: string;
  /**
   * Overrides the <title> tag and OG/Twitter title. Falls back to
   * `${title} | Shareef Padar` when unset. Exists because `title` also drives
   * the next-story link text elsewhere, so it has to stay short and
   * link-shaped — it can't also carry a longer, keyword-bearing SEO title.
   */
  metaTitle?: string;
  /** Overrides the meta/OG/Twitter description. See the note on `description`. */
  metaDescription?: string;
  role: string;
  type: string;
  duration: string;
  outcome: string;
  quote?: string;
  stack?: string;
  imageUrl: string;
  /**
   * Quote-banner background on the case-study page.
   * TODO(Phase 7): the 8-bit cards are plate/paper, so per-project pastels go
   * away when the case-study template is rebuilt. Kept until then so this
   * refactor stays visually identical.
   */
  bgColor: string;
  liveUrl?: string;
  liveLabel?: string;
  repoUrl?: string;
  repoLabel?: string;

  /* ── card voice ─────────────────────────────────────────────── */
  card: {
    headline: string;
    title: string;
    /** The context a project sits in (Marketplace, Fintech…), shown in the status line. The tab shows the domain. */
    category: string;
    /** Status only — never a discipline or a work type. */
    badge: "Concept" | "Live" | "Live beta";
    description: string;
    thumbnail: string | null;
  };

  domain: Domain;
  industry: Industry;
  tier: Tier;
  /** Homepage Selected Work. False keeps the study on /work. */
  showOnHome: boolean;
  /** Display order in the grids. */
  order: number;
  /**
   * Legacy next-story order, preserved from the old data.ts key order so this
   * refactor changes nothing. It is deliberately NOT the same as `order`.
   * TODO(Phase 7): unify these two once the case-study template is rebuilt —
   * it changes where "next story" points, so it needs a conscious decision.
   */
  nextOrder: number;
}

/** Mizan's live site. One place to change it (a subdomain may replace it). */
export const MIZAN_URL = "https://mizan.shareefpadar.com";

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: "property-finder",
    title: "Trust the listing before you enquire",
    headline: "Trust the listing before you enquire",
    description: "On 1 and 8 December 2026 I looked at the English and Arabic product, then designed freshness filters, badges that explain themselves, an enquiry the marketplace can follow up, and a weekly agent check-in, each tied to a business metric.",
    metaTitle: "Trust the listing before you enquire | Property Finder concept",
    metaDescription: "An unsolicited concept for Property Finder on supply quality at scale: freshness as liquidity, Arabic and English parity, and the agent loop. Not client work.",
    role: "Product Designer",
    type: "Unsolicited concept",
    duration: "2026",
    outcome: "A clickable concept of both sides in English and Arabic. Not shipped, no interviews, and not tested with renters or agents.",
    quote: "An unsolicited concept. Not affiliated with Property Finder, and not client work.",
    stack: "Next.js · React",
    imageUrl: "/assets/work/property-finder-cover.png",
    bgColor: "#F8F9FA",
    liveUrl: "/prototypes/property-finder",
    liveLabel: "Open the prototype",
    card: {
      headline: "Trust the listing before you enquire",
      title: "Property Finder · trust before you enquire",
      category: "Marketplace",
      badge: "Concept",
      description: "A concept for a mature marketplace: keeping listings fresh and trustworthy in Arabic and English without breaking what works. Built on Verified and SuperAgent.",
      thumbnail: "/assets/work/property-finder-cover.png",
    },
    domain: "TRUST",
    industry: "MARKETPLACES",
    tier: 1,
    order: 0,
    nextOrder: 10,
    showOnHome: true,
  },
  {
    slug: "freelax",
    title: "Freelax: Tax That Stops Being a Surprise",
    headline: "Tax that stops being a surprise",
    description:
      "From April 2026, UK sole traders and landlords with qualifying income over £50,000 must keep digital records and send HMRC quarterly updates through compatible software. The tools waiting for them are built for businesses with payroll and an accountant on retainer, not for one person doing the work and the books at eleven at night. I co-founded Freelax to be the different shape that gap needs, and I own everything you can see.",
    metaTitle: "Building tax software for one person, not a small business",
    metaDescription:
      "Co-founded a live UK tax product for freelancers against an April 2026 legal deadline. On saying no to payroll, and clearing 182 contrast failures in one line.",
    role: "Co-founder, Product & Design",
    type: "Live product (beta)",
    duration: "2026",
    outcome: "Live in beta and taking sign-ups. Invoicing, expenses, the tax engine, IR35 and the Self Assessment pack all work. MTD submission is built against HMRC's sandbox and pending recognition.",
    quote:
      "Freelax tells you what you owe. Sometimes it will be wrong, and when it is wrong, the letter from HMRC arrives at the user's house, not ours. That fact sat with me the whole build.",
    stack: "Next.js · Supabase · Tailwind · Stripe",
    imageUrl: "/assets/work/freelax-thumb.webp",
    bgColor: "#EDF2EE",
    liveUrl: "https://app.freelax.co.uk",
    repoUrl: "https://github.com/Freelax1/Freelax",
    card: {
      headline: "Tax that stops being a surprise",
      title: "Freelax · UK tax for freelancers",
      category: "Fintech",
      badge: "Live beta",
      description: "A legal deadline, more than 860,000 people in the first wave (HMRC), and accounting tools built for someone bigger. Co-founded, designed end to end, live in beta.",
      thumbnail: "/assets/work/freelax-thumb.webp",
    },
    domain: "PAYMENTS",
    industry: "FINTECH",
    tier: 1,
    showOnHome: false,
    order: 3,
    nextOrder: 9,
  },
  {
    slug: "partyplatform",
    title: "Make the vendor fee earn itself",
    headline: "Make the vendor fee earn itself",
    description: "An early-stage marketplace asks vendors to pay before its leads are proven. I audited The PartyPlatform in December 2026 and redesigned the lead funnel on both sides: a filterable list with a labelled Sponsored slot, package fact sheets, a shorter request, after-send status, and a vendor view of plan, rank and lead fit.",
    metaTitle: "Make the vendor fee earn itself | The PartyPlatform concept",
    metaDescription: "An unsolicited concept for an early-stage UAE events marketplace: qualifying host requests so the leads vendors pay for fit. Not client work.",
    role: "Product Designer",
    type: "Unsolicited concept",
    duration: "2026",
    outcome: "A clickable concept of both sides of the lead funnel, with request fit and Premium renewal as the numbers to test. Not shipped, and not tested with hosts or vendors.",
    quote:
      "An unsolicited concept for The PartyPlatform. Not affiliated with The PartyPlatform. Not client work.",
    stack: "Next.js · React",
    imageUrl: "/assets/work/partyplatform-cover.png",
    bgColor: "#F7F7F9",
    liveUrl: "/prototypes/partyplatform",
    liveLabel: "Open the prototype",
    card: {
      headline: "Make the vendor fee earn itself",
      title: "The PartyPlatform · lead quality concept",
      category: "Marketplace",
      badge: "Concept",
      description: "An unsolicited concept for a young UAE events marketplace where vendors pay for leads up front. I redesigned the funnel that decides whether those leads fit.",
      thumbnail: "/assets/work/partyplatform-cover.png",
    },
    domain: "BOOKING",
    industry: "MARKETPLACES",
    tier: 1,
    showOnHome: true,
    order: 1,
    nextOrder: 11,
  },
  {
    slug: "sanad",
    title: "Sanad: KYB Onboarding",
    headline: "Making business verification feel fast without making it less rigorous",
    // Reordered so the real experience leads and the invented wrapper follows
    // as a clarification, not the headline fact. Every existing disclosure
    // (Companies House, the concept-brand admission, the rigor rule) is kept
    // verbatim — nothing here is new copy, only resequenced.
    description: "I designed the full KYB onboarding flow for Sanad, a concept UAE business bank, after going through UK Companies House myself, and built it as a working React prototype. One rule shaped everything: you can't make the process easier by making it less rigorous.",
    // Ticket's literal replacement runs 181 characters — 21 over the 160-char
    // truncation point the ticket itself cites as the reason this field
    // exists. Trimmed to the same claim at 139 chars so it actually stops
    // truncating rather than moving the cutoff.
    metaTitle: "Making KYB verification feel fast without weakening it",
    metaDescription: "A six-screen KYB onboarding flow for a concept UAE business bank, built as a working prototype and audited twice against its own claims.",
    role: "Product Designer & Builder",
    type: "Product concept",
    duration: "2026",
    outcome: "A working six-screen prototype, embedded in the case study and audited twice against its own claims. Regulators decide the steps; the design decides how each one feels.",
    quote:
      "A real problem, a concept product. The frustration, the research, and the working prototype are all real. Sanad, the business-banking brand they're wrapped in, is the part I invented so I could solve the whole problem.",
    stack: "React · Custom CSS",
    imageUrl: "/assets/work/sanad-thumb.png",
    bgColor: "#EEF0FD",
    card: {
      headline: "Onboarding that feels fast without cutting corners",
      title: "Sanad · KYB verification",
      category: "Fintech",
      badge: "Concept",
      description: "Every marketplace runs this check on its sellers before a first payout. A six-screen KYB flow for a concept UAE business bank, built as a working prototype.",
      thumbnail: "/assets/work/sanad-thumb.png",
    },
    domain: "ONBOARDING",
    industry: "FINTECH",
    tier: 1,
    showOnHome: false,
    order: 2,
    nextOrder: 5,
  },
  {
    slug: "wio",
    // `title` drives the next-story link text elsewhere on the site; the
    // SEO-facing title lives in metaTitle. The concept bank's prototype files
    // are named "harbor-*" (Harbor Business); "Mizan" is Shareef's design system.
    title: "When the Bank Knows and the Customer Doesn't",
    headline: "When the bank knows and the customer doesn't",
    description: "A business account is frozen for an ownership change. The documents go in on day one, the 10-day estimate passes, and support says \"another 24 hours\" on every call while the POS stops settling. The review always had a stage; the customer never saw it. I designed the communication layer for the wait.",
    metaTitle: "When the bank knows and the customer doesn't | Business account holds",
    metaDescription: "A concept communication layer for business accounts frozen mid-review: stage, clock, honest slips and a scope that keeps the business trading. Designed against dated public reviews.",
    role: "Product Designer & Builder",
    type: "Product concept",
    duration: "2026",
    outcome: "A working prototype for the wait itself: a stage tracker, a running clock, an admitted miss, a one-time request and a published access scope. Built against dated public complaints and constrained by what compliance cannot disclose.",
    quote:
      "Several of the causes here cannot be designed away: mandatory holds, external registry timelines, reasons the bank is not allowed to give. What can be designed is what the customer is told while they wait.",
    stack: "React · Custom CSS",
    imageUrl: "/assets/work/harbor-thumb.png",
    bgColor: "#F7F7F5",
    card: {
      headline: "Telling a frozen business where it actually stands",
      title: "Business banking · account-hold communication",
      category: "Fintech",
      badge: "Concept",
      description: "Business accounts frozen for weeks with no stage and no clock, the same silence sellers face when a payout is held. A communication layer designed against dated public complaints about UAE business banking.",
      thumbnail: "/assets/work/harbor-thumb.png",
    },
    domain: "PAYMENTS",
    industry: "FINTECH",
    tier: 1,
    showOnHome: false,
    order: 4,
    nextOrder: 6,
  },
  {
    slug: "mizan",
    title: "Mizan, a design system for partner portals",
    headline: "A design system for the seller side of a marketplace",
    description: "Mizan is my own bilingual design system for the portals a marketplace gives its sellers, agents and suppliers: calm screens, Arabic from the first line, and automatic checks on every release.",
    metaTitle: "Mizan | A bilingual design system for marketplace partner portals",
    metaDescription: "Mizan is Shareef Padar's own design system for marketplace partner portals: English and Arabic, light and dark, tokens in one file, and automatic checks. Version 0.1.",
    role: "Designer and builder",
    type: "Own design system",
    duration: "2026, ongoing",
    outcome: "A live design system with partner portal screens in English and Arabic. Version 0.1, in active development, not yet used by a team.",
    quote: "Partners run their business from these screens all day. They deserve the same care as the shopping app.",
    stack: "HTML · CSS · JavaScript",
    imageUrl: "/assets/work/mizan-cover.png",
    bgColor: "#F6F6F4",
    liveUrl: MIZAN_URL,
    liveLabel: "Open Mizan",
    card: {
      headline: "A design system for the seller side of a marketplace",
      title: "Mizan · design system",
      category: "Design system",
      badge: "Live beta",
      description: "My own bilingual design system for marketplace partner portals: calm, precise, Arabic from the first line, and checked automatically. Version 0.1.",
      thumbnail: "/assets/work/mizan-cover.png",
    },
    domain: "SYSTEMS",
    industry: "DESIGN SYSTEM",
    tier: 1,
    showOnHome: false,
    order: 6,
    nextOrder: 12,
  },
  {
    slug: "almosafer-audit",
    title: "Almosafer UX Audit",
    headline: "Cutting decision fatigue in Almosafer's booking funnel",
    description: "A short UX audit of two booking-funnel screens on a major travel platform in the region, fixed with layout alone inside the existing design system.",
    role: "Product Designer",
    type: "Self-initiated UX audit",
    duration: "1 week",
    outcome:
      "Two high-stakes friction points in the booking funnel, both fixed inside the existing design system with no brand changes.",
    quote: "On a travel marketplace, every room card is a supplier competing for one tap, so the hierarchy decides which offer wins.",
    imageUrl: "/assets/almosafer-preview.png",
    bgColor: "#FEFCE8",
    card: {
      headline: "Cutting decision fatigue in a travel marketplace's booking funnel",
      title: "Almosafer · UX audit",
      category: "Marketplace",
      badge: "Concept",
      description: "Two booking-funnel screens on a travel marketplace, reworked so one search and one Select button win attention, inside the existing design system.",
      thumbnail: "/assets/almosafer-preview.png",
    },
    domain: "BOOKING",
    industry: "MARKETPLACES",
    tier: 2,
    showOnHome: false,
    order: 5,
    nextOrder: 3,
  },
  {
    slug: "google-maps-route-pass",
    title: "Google Maps Route Pass",
    headline: "Passing a full multi-stop route between phones in one scan",
    description:
      "A privacy-first, encrypted handshake for instant multi-stop navigation transfers between passengers and drivers.",
    role: "Product Designer (solo concept)",
    type: "Product concept",
    duration: "4 weeks",
    outcome: "Surveyed 19 Dubai commuters: 74% rated their comfort sharing a number with a driver at 1 or 2 out of 5, and 53% had avoided a multi-stop route because it was hard to explain.",
    quote: "Treat privacy as the core feature instead of an afterthought, and Route Pass works for commuters everywhere.",
    imageUrl: "/assets/google-maps-preview.png",
    bgColor: "#E1F2ED",
    card: {
      headline: "Handing off a full route between phones in one scan",
      title: "Google Maps · Route Pass",
      category: "Mobility",
      badge: "Concept",
      description:
        "An encrypted QR handshake for multi-stop navigation, with destination privacy built in.",
      thumbnail: "/assets/google-maps-preview.png",
    },
    domain: "OTHER",
    industry: "OTHER",
    tier: 2,
    showOnHome: false,
    order: 7,
    nextOrder: 1,
  },
];

/* ── selectors ────────────────────────────────────────────────── */

const byOrder = [...CASE_STUDIES].sort((a, b) => a.order - b.order);

export const allStudies = byOrder;
export const slugs = byOrder.map((s) => s.slug);

export const getStudy = (slug: string): CaseStudy | undefined =>
  CASE_STUDIES.find((s) => s.slug === slug);

/** Homepage Selected Work, in `order`: Property Finder, PartyPlatform, Sanad, Freelax. */
export const featured = byOrder.filter((s) => s.showOnHome);

/**
 * Next story. Walks `nextOrder` rather than `order`, preserving exactly where
 * the old implementation pointed (it wrapped Object.keys(data.ts)).
 */
export function nextStory(slug: string): CaseStudy {
  const current = getStudy(slug);
  const ring = [...CASE_STUDIES].sort((a, b) => a.nextOrder - b.nextOrder);
  const i = current ? ring.findIndex((s) => s.slug === current.slug) : -1;
  return ring[(i + 1) % ring.length];
}
