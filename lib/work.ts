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
  /** Short. Drives the browser tab and metadata when metaTitle is unset. */
  title: string;
  /**
   * The H1, the share image and the next-story link. The story's hook, the
   * same as card.headline (content/work/STORYTELLING.md, "The work card").
   */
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
   * `${title} | Shareef Padar` when unset, for a longer, keyword-bearing SEO
   * title than the short `title`.
   */
  metaTitle?: string;
  /** Overrides the meta/OG/Twitter description. See the note on `description`. */
  metaDescription?: string;
  role: string;
  /** Who I worked with, in one line (header "Team"). */
  team?: string;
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
    badge: "Concept" | "Live" | "Live beta" | "Stopped";
    description: string;
    thumbnail: string | null;
  };

  domain: Domain;
  industry: Industry;
  tier: Tier;
  /** Hidden from the public site: no card, no page, no sitemap entry. The MDX stays in the repo. */
  hidden?: boolean;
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

/**
 * The Mizan film, on the home page's Mizan plate and at the top of its case study. Made with
 * Remotion in video/mizan. The other eras read the same words from era-system/content/site.json
 * (system.video): change both together.
 */
/** A study's film: its files, what it shows (the video's label), and the player's words. */
export type Film = { mp4: string; webm: string; poster: string; label: string; play: string; soundOn: string; soundOff: string };

export const MIZAN_VIDEO: Film = {
  mp4: "/assets/work/mizan-video.mp4",
  webm: "/assets/work/mizan-video.webm",
  poster: "/assets/work/mizan-video-poster.jpg",
  label:
    "Mizan in 35 seconds, with music you can turn on: big words whose full stops grow into Mizan's controls. A button's corner, grid, sizes and states, then a checkbox, radio, switch, segmented control and input, four controls lined up on one corner, and a form that turns to Arabic, then dark",
  play: "Play the video",
  soundOn: "Sound on",
  soundOff: "Sound off",
};

const FILM_WORDS = { play: "Play the video", soundOn: "Sound on", soundOff: "Sound off" };
const film = (slug: string, label: string): Film => ({
  mp4: `/assets/work/${slug}-film.mp4`,
  webm: `/assets/work/${slug}-film.webm`,
  poster: `/assets/work/${slug}-film-poster.jpg`,
  label,
  ...FILM_WORDS,
});

/** The short films at the top of the other studies, made in video/mizan (src/cases). */
export const CASE_FILMS: Record<string, Film> = {
  cargoz: film("cargoz", "Cargoz in 31 seconds, with music you can turn on: the old homepage wiping to the new one, monthly prices with the total in sight, a card that answers your size, searches with no dead ends, the Verified checks, and cargoz.sa in Arabic, right to left"),
  "almosafer-audit": film("almosafer-audit", "The audit in 14 seconds, with music you can turn on: Almosafer's homepage with three ways into a flight search, then the reworked homepage with one; a room card with two red buttons, then one"),
  wio: film("wio", "The concept in 20 seconds, with music you can turn on: where the review is, a clock that can't quietly reset, a missed estimate said first, and what still works during the hold"),
  sanad: film("sanad", "The concept in 20 seconds, with music you can turn on: the whole path and its times up front, the reason beside a sensitive field, a document added later, and a rejection that names one file"),
  "property-finder": film("property-finder", "The concept in 20 seconds, with music you can turn on: freshness in search and a filter for it, the confirmed date on a listing, and an agent's weekly tap"),
  partyplatform: film("partyplatform", "The concept in 17 seconds, with music you can turn on: a host's request with four facts, every request's status side by side, and the brief a vendor sees with a one-tap quote"),
  "google-maps-route-pass": film("google-maps-route-pass", "The concept in 16 seconds, with music you can turn on: the passenger shares the route as a QR, the pass hides the final stop, and the driver sees every stop in one scan"),
  freelax: film("freelax", "Freelax in 17 seconds, with music you can turn on: the dashboard's three numbers, the tax page's four figures and one next step, and the tax copilot's review flag"),
};

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: "cargoz",
    title: "Find a warehouse without finding a broker",
    headline: "Cargoz: designing a warehouse marketplace for the UAE and Saudi Arabia",
    description:
      "UAE businesses still find warehouses through a broker on WhatsApp. I designed Cargoz, the two-sided marketplace built to replace that deal, live in the UAE and Saudi Arabia.",
    metaTitle: "Find a warehouse without finding a broker | Cargoz",
    metaDescription:
      "Shipped work on Cargoz, a warehouse marketplace in the UAE and KSA: a website that won more and better leads, landing pages that cut junk leads, Cargoz Connect for storage within 24 hours, and the Crate design system.",
    role: "Senior Product Designer",
    team: "Only designer, with sales, marketing and a remote engineering team; I reported to the engineering manager and the CTO",
    type: "Shipped product",
    duration: "2025 to now",
    outcome: "Live. Qualified leads up about 33%, sales up about 12%, and cost per qualified lead down about 30%. Instant storage brings 10 to 20 leads a month, and front-end work takes about half as long on Crate.",
    stack: "Figma · Claude Code",
    imageUrl: "/assets/work/cargoz-cover.webp",
    bgColor: "#F5F3FF",
    card: {
      headline: "Cargoz: designing a warehouse marketplace for the UAE and Saudi Arabia",
      title: "Cargoz · warehouse marketplace, UAE and KSA",
      category: "Marketplace",
      badge: "Live",
      description:
        "UAE businesses find warehouses through brokers who take 5 to 10% and are gone by month six. As Cargoz's only product designer, I designed the website, storage within 24 hours and the design system.",
      thumbnail: "/assets/work/thumb-cargoz.webp",
    },
    domain: "TRUST",
    industry: "MARKETPLACES",
    tier: 1,
    showOnHome: true,
    order: -1,
    nextOrder: 9.5,
  },  {
    slug: "property-finder",
    title: "Trust the listing before you enquire",
    headline: "Property Finder: showing which listings are still available",
    description: "A seeker on Property Finder can't tell if a home is still free, so I designed an unsolicited concept: freshness in search, an enquiry the marketplace can follow up, and a weekly agent check-in.",
    metaTitle: "Trust the listing before you enquire | Property Finder concept",
    metaDescription: "An unsolicited concept for Property Finder on supply quality at scale: freshness as liquidity, and the agent loop that keeps listings true. Not client work.",
    role: "Product Designer",
    team: "Just me, an unsolicited concept",
    type: "Unsolicited concept",
    duration: "2026",
    outcome: "A clickable concept of both sides. Not shipped, no interviews, not user-tested.",
    quote: "An unsolicited concept. Not affiliated with Property Finder, and not client work.",
    stack: "Next.js · React",
    imageUrl: "/assets/work/property-finder-cover.png",
    bgColor: "#F8F9FA",
    liveUrl: "/prototypes/property-finder",
    liveLabel: "Open the prototype",
    card: {
      headline: "Property Finder: showing which listings are still available",
      title: "Property Finder · trust before you enquire",
      category: "Marketplace",
      badge: "Concept",
      description: "A seeker enquires about a Verified flat and hears it has already gone. An unsolicited concept that shows freshness in search and gives agents a reason to keep listings true.",
      thumbnail: "/assets/work/thumb-property-finder.webp",
    },
    domain: "TRUST",
    industry: "MARKETPLACES",
    tier: 1,
    order: 3,
    nextOrder: 3,
    showOnHome: true,
  },
  {
    slug: "freelax",
    title: "Freelax: Tax That Stops Being a Surprise",
    headline: "Freelax: a UK tax app for freelancers, which I co-founded",
    description:
      "UK freelancers find out what they owe in January, often more than they saved. I co-founded Freelax, a tax app that shows the number all year, and designed and built everything the user sees.",
    metaTitle: "Building tax software for one person, not a small business",
    metaDescription:
      "Co-founded a UK tax app for freelancers: turning a prototype into a calm product, leaving payroll out, an AI copilot that never gives a verdict, and why it stopped.",
    role: "Co-founder, Design & Engineering",
    team: "Two co-founders: he built the first prototype and tested; I designed and built the product",
    type: "Launched product, stopped",
    duration: "2026",
    outcome: "Built and launched in beta, with MTD submission tested in HMRC's sandbox. Launched weeks late, no sign-ups, stopped.",
    quote:
      "Freelax tells you what you owe. Sometimes it will be wrong, and when it is wrong, the letter from HMRC arrives at the user's house, not ours. That fact sat with me the whole build.",
    stack: "Next.js · TypeScript · Supabase · Tailwind · Stripe · Claude API · HMRC MTD API",
    imageUrl: "/assets/work/freelax-thumb.webp",
    bgColor: "#EDF2EE",
    repoUrl: "https://github.com/Freelax1/Freelax",
    card: {
      headline: "Freelax: a UK tax app for freelancers, which I co-founded",
      title: "Freelax · UK tax for freelancers",
      category: "Fintech",
      badge: "Stopped",
      description: "UK freelancers find out what they owe in January, often more than they saved. I co-founded Freelax and designed and built the app that shows it all year.",
      thumbnail: "/assets/work/thumb-freelax.webp",
    },
    domain: "PAYMENTS",
    industry: "FINTECH",
    tier: 1,
    showOnHome: true,
    order: 2,
    nextOrder: 2,
  },
  {
    slug: "partyplatform",
    hidden: true,
    title: "Make the vendor fee earn itself",
    headline: "The PartyPlatform: a booking flow that qualifies leads for vendors",
    description: "An early-stage UAE events marketplace asks vendors to pay before its leads are proven. I audited The PartyPlatform and redesigned both sides of the lead funnel so those leads fit.",
    metaTitle: "Make the vendor fee earn itself | The PartyPlatform concept",
    metaDescription: "An unsolicited concept for an early-stage UAE events marketplace: qualifying host requests so the leads vendors pay for fit. Not client work.",
    role: "Product Designer",
    type: "Unsolicited concept",
    duration: "2026",
    outcome: "A clickable concept of both sides, with request fit and Premium renewal to test. Not shipped or tested with users.",
    quote:
      "An unsolicited concept for The PartyPlatform. Not affiliated with The PartyPlatform. Not client work.",
    stack: "Next.js · React",
    imageUrl: "/assets/work/partyplatform-cover.png",
    bgColor: "#F7F7F9",
    liveUrl: "/prototypes/partyplatform",
    liveLabel: "Open the prototype",
    card: {
      headline: "The PartyPlatform: a booking flow that qualifies leads for vendors",
      title: "The PartyPlatform · lead quality concept",
      category: "Marketplace",
      badge: "Concept",
      description: "Vendors on a young UAE events marketplace pay before its leads are proven. An unsolicited concept that qualifies every host request, so the leads a vendor pays for are ones they can price.",
      thumbnail: "/assets/work/thumb-partyplatform.webp",
    },
    domain: "BOOKING",
    industry: "MARKETPLACES",
    tier: 2,
    showOnHome: false,
    order: 6,
    nextOrder: 6,
  },
  {
    slug: "gymnago",
    title: "Gymnago: gym management software",
    headline: "Gymnago: gym management software and its member app",
    description: "Gymnago runs gyms, most of them in Saudi Arabia. As its only designer, with no product manager, I took it from version 1 to version 2: the front desk, the owner's numbers and a member app each gym brands as its own.",
    metaTitle: "Gymnago | Gym management software and member app, shipped",
    metaDescription: "Sole designer on Gymnago, gym management software used mostly in Saudi Arabia. Version 2 grew from 7 to 24 gyms. The member app is live on the App Store and Google Play.",
    role: "Product Designer, then Senior Product Designer (the only designer)",
    team: "Only designer in a team of about 10 (engineers and testers), no product manager; I worked directly with the CEO",
    type: "Shipped product, client work under NDA",
    duration: "2023 to 2025",
    outcome: "Shipped. 24 gyms on version 2 when I left, up from 7 on version 1. The member app is live in both app stores.",
    quote: "Every request came from one gym. How do I design it so it works for every gym?",
    stack: "Figma",
    imageUrl: "/assets/work/gymnago-cover.webp",
    bgColor: "#F4F1F8",
    liveUrl: "https://apps.apple.com/us/app/gymnago/id6499132679",
    liveLabel: "See the app on the App Store",
    card: {
      headline: "Gymnago: gym management software and its member app",
      title: "Gymnago · gym management",
      category: "B2B SaaS",
      badge: "Live",
      description: "To book half an hour with a trainer, the front desk ticked two of 24 boxes, one trainer per screen. As Gymnago's only designer, I put every trainer on one calendar, and we grew from 7 gyms to 24.",
      thumbnail: "/assets/work/thumb-gymnago.webp",
    },
    domain: "BOOKING",
    industry: "OTHER",
    tier: 1,
    showOnHome: true,
    order: 0,
    nextOrder: 0,
  },
  {
    slug: "sanad",
    hidden: true,
    title: "Sanad: KYB Onboarding",
    headline: "Sanad: a six-screen business verification flow for a UAE bank",
    // Reordered so the real experience leads and the invented wrapper follows
    // as a clarification, not the headline fact. Every existing disclosure
    // (Companies House, the concept-brand admission, the rigor rule) is kept
    // verbatim — nothing here is new copy, only resequenced.
    description: "Business verification that people start and abandon. I designed a six-screen KYB flow for Sanad, a concept UAE business bank, and built it as a working React prototype without making it less rigorous.",
    // Ticket's literal replacement runs 181 characters — 21 over the 160-char
    // truncation point the ticket itself cites as the reason this field
    // exists. Trimmed to the same claim at 139 chars so it actually stops
    // truncating rather than moving the cutoff.
    metaTitle: "Making KYB verification feel fast without weakening it",
    metaDescription: "A six-screen KYB onboarding flow for a concept UAE business bank, built as a working prototype and audited twice against its own claims.",
    role: "Product Designer & Builder",
    type: "Product concept",
    duration: "2026",
    outcome: "A working six-screen prototype, audited twice against its own claims. A concept: design intent, not results.",
    quote:
      "A real problem, a concept product. The frustration, the research, and the working prototype are all real. Sanad, the business-banking brand they're wrapped in, is the part I invented so I could solve the whole problem.",
    stack: "React · Custom CSS",
    imageUrl: "/assets/work/sanad-thumb.png",
    bgColor: "#EEF0FD",
    card: {
      headline: "Sanad: a six-screen business verification flow for a UAE bank",
      title: "Sanad · KYB verification",
      category: "Fintech",
      badge: "Concept",
      description: "The verification every marketplace runs before a seller’s first payout, and the point where people quit. A six-screen KYB flow, built as a working prototype and audited against its own promises.",
      thumbnail: "/assets/work/thumb-sanad.webp",
    },
    domain: "ONBOARDING",
    industry: "FINTECH",
    tier: 2,
    showOnHome: false,
    order: 4,
    nextOrder: 4,
  },
  {
    slug: "wio",
    hidden: true,
    // The SEO-facing title lives in metaTitle. The concept bank's prototype files
    // are named "harbor-*" (Harbor Business); "Mizan" is Shareef's design system.
    title: "When the Bank Knows and the Customer Doesn't",
    headline: "Business banking: status updates for a frozen account",
    description: "When a business account is frozen for review, support says “another 24 hours” on every call while the POS stops settling. I designed and prototyped what the customer is told during the wait.",
    metaTitle: "When the bank knows and the customer doesn't | Business account holds",
    metaDescription: "A concept communication layer for business accounts frozen mid-review: stage, clock, honest slips and a scope that keeps the business trading. Designed against dated public reviews.",
    role: "Product Designer & Builder",
    type: "Product concept",
    duration: "2026",
    outcome: "A working, untested concept prototype: stage, running clock, admitted slips, one-time requests and a published access scope.",
    quote:
      "Several of the causes here cannot be designed away: mandatory holds, external registry timelines, reasons the bank is not allowed to give. What can be designed is what the customer is told while they wait.",
    stack: "React · Custom CSS",
    imageUrl: "/assets/work/harbor-thumb.png",
    bgColor: "#F7F7F5",
    card: {
      headline: "Business banking: status updates for a frozen account",
      title: "Business banking · account-hold communication",
      category: "Fintech",
      badge: "Concept",
      description: "A business account frozen for a month, and the same answer on every call. I designed what the customer sees during the hold, the wait a seller also faces when a payout is held.",
      thumbnail: "/assets/work/thumb-wio.webp",
    },
    domain: "PAYMENTS",
    industry: "FINTECH",
    tier: 2,
    showOnHome: false,
    order: 5,
    nextOrder: 5,
  },
  {
    slug: "mizan",
    title: "Mizan, a design system for B2B products",
    headline: "Mizan: a design system for professional B2B products",
    description: "B2B tools usually get built last, so I designed and built Mizan, my own design system for them: calm screens, English and Arabic from the first line, and automatic checks on every release.",
    metaTitle: "Mizan | A design system for professional B2B products",
    metaDescription: "Mizan is Shareef Padar's own design system for professional B2B products: English and Arabic, light and dark, tokens in one file, and automatic checks. Version 0.1.",
    role: "Designer and builder",
    team: "Just me, my own system",
    type: "Own design system",
    duration: "2026, ongoing",
    outcome: "Live beta, version 0.1: one professional theme, demo screens in English and Arabic, in active development, not yet used by a team.",
    quote: "People run their work from these screens all day. They deserve the same care as the customer app.",
    stack: "HTML · CSS · JavaScript",
    imageUrl: "/assets/work/mizan-cover.png",
    bgColor: "#F6F6F4",
    liveUrl: MIZAN_URL,
    liveLabel: "Open Mizan",
    card: {
      headline: "Mizan: a design system for professional B2B products",
      title: "Mizan · design system",
      category: "Own project",
      badge: "Live",
      description: "The tools people work in all day usually get built last. My own design system for professional B2B products, with English and Arabic from the first line and every rule checked. Version 0.1.",
      thumbnail: "/assets/work/thumb-mizan.webp",
    },
    domain: "SYSTEMS",
    industry: "DESIGN SYSTEM",
    tier: 1,
    showOnHome: false,
    order: 1,
    nextOrder: 1,
  },
  {
    slug: "almosafer-audit",
    hidden: true,
    title: "Almosafer UX Audit",
    headline: "Almosafer: a UX audit of the booking funnel",
    description: "A self-initiated UX audit of two screens in Almosafer's booking funnel: one search on the homepage and one primary button per room card, using layout alone inside the existing design system.",
    role: "Product Designer",
    type: "Self-initiated UX audit",
    duration: "1 week",
    outcome:
      "Two booking-funnel fixes with no brand changes; an unshipped concept, though the homepage has since moved the same way.",
    quote: "On a travel marketplace, every room card is a supplier competing for one tap, so the hierarchy decides which offer wins.",
    imageUrl: "/assets/almosafer-preview.png",
    bgColor: "#FEFCE8",
    card: {
      headline: "Almosafer: a UX audit of the booking funnel",
      title: "Almosafer · UX audit",
      category: "Marketplace",
      badge: "Concept",
      description: "Almosafer’s homepage showed Flights, Stays and Activities three times above the fold. Two booking screens reworked with layout alone, inside the existing brand.",
      thumbnail: "/assets/work/thumb-almosafer.webp",
    },
    domain: "BOOKING",
    industry: "MARKETPLACES",
    tier: 2,
    showOnHome: false,
    order: 7,
    nextOrder: 7,
  },
  {
    slug: "google-maps-route-pass",
    hidden: true,
    title: "Google Maps Route Pass",
    headline: "Google Maps: handing a multi-stop route to the driver by QR",
    description:
      "A multi-stop route planned in Google Maps stays stuck on the passenger's phone. I designed a privacy-first QR handshake that passes the whole route to the driver in one scan.",
    role: "Product Designer (solo concept)",
    type: "Product concept",
    duration: "4 weeks",
    outcome: "Concept, not shipped. Of 19 Dubai commuters surveyed, 74% rated their comfort sharing a number with drivers at 1 or 2.",
    quote: "Treat privacy as the core feature instead of an afterthought, and Route Pass works for commuters everywhere.",
    imageUrl: "/assets/google-maps-preview.png",
    bgColor: "#E1F2ED",
    card: {
      headline: "Google Maps: handing a multi-stop route to the driver by QR",
      title: "Google Maps · Route Pass",
      category: "Mobility",
      badge: "Concept",
      description: "Passengers with a multi-stop route hand over their phone or their number to explain it. A privacy-first QR handshake that passes the whole route to the driver in one scan.",
      thumbnail: "/assets/work/thumb-google-maps.webp",
    },
    domain: "OTHER",
    industry: "OTHER",
    tier: 2,
    showOnHome: false,
    order: 8,
    nextOrder: 8,
  },
];

/* ── selectors ────────────────────────────────────────────────── */

/** Only the public studies. Hidden ones (Shareef, 18 Dec 2026: keep the work page short) stay in CASE_STUDIES. */
const visible = CASE_STUDIES.filter((s) => !s.hidden);
const byOrder = [...visible].sort((a, b) => a.order - b.order);

export const allStudies = byOrder;
export const slugs = byOrder.map((s) => s.slug);

export const getStudy = (slug: string): CaseStudy | undefined =>
  visible.find((s) => s.slug === slug);

/** Homepage Selected Work, in `order`: Gymnago, Freelax, Property Finder. Mizan has its own block on the homepage. */
export const featured = byOrder.filter((s) => s.showOnHome);

/**
 * Next story. Walks `nextOrder` rather than `order`, preserving exactly where
 * the old implementation pointed (it wrapped Object.keys(data.ts)).
 */
export function nextStory(slug: string): CaseStudy {
  const current = getStudy(slug);
  const ring = [...visible].sort((a, b) => a.nextOrder - b.nextOrder);
  const i = current ? ring.findIndex((s) => s.slug === current.slug) : -1;
  return ring[(i + 1) % ring.length];
}
