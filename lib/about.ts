/**
 * About-page content. Lifted out of the page so the page is a template rather
 * than a wall of hardcoded JSX — the old version inlined five jobs, three
 * principles and three bio paragraphs directly in the markup.
 */

export interface Job {
  role: string;
  company: string;
  period: string;
  desc: string;
}

export const JOBS: Job[] = [
  {
    role: "Senior Product Designer",
    company: "Cargoz · Dubai",
    period: "2025 – Present",
    desc: "Sole designer. Designed Cargoz Connect, which gets a business into warehouse space within 24 hours, the customer onboarding journeys in email and WhatsApp, and the cargoz.com and cargoz.sa marketplace websites. Built Crate, the design system six developers work from, in design and code, and shipped the Google Ads landing pages myself.",
  },
  {
    role: "Product Designer, then Senior Product Designer",
    company: "Pixelmind IT Solutions · Bengaluru, then Dubai (Remote)",
    period: "2023 – 2025",
    desc: "Sole designer with no product manager, working directly with the CEO. Redesigned Gymnago, a gym management product, from version 1 to version 2 and did the product research behind it. Gym customers grew from 7 to 24 while I was there. Built the component library, design tokens and developer docs.",
  },
  {
    role: "UX Designer",
    company: "Illuminz · India",
    period: "2022",
    desc: "Sole UX lead across two mobile apps at once, grounding features in personas and journey maps and using rapid prototyping to shorten feedback loops.",
  },
  {
    role: "UX Designer",
    company: "iOSys Software · India",
    period: "2021 – 2022",
    desc: "Designed client websites across industries as part of a three-designer agency team.",
  },
  {
    role: "UI Designer",
    company: "Addwiser · India",
    period: "2019 – 2021",
    desc: "Client UI and brand visuals across e-commerce, tech, and services.",
  },
];

export interface Principle {
  title: string;
  body: string;
}

export const PRINCIPLES: Principle[] = [
  {
    title: "Design for both sides of the deal",
    body: "Most changes on a marketplace help one side and cost the other. Before I draw anything I write down who pays for the change, not only who gains, so the trade-off is decided on purpose instead of discovered in support tickets.",
  },
  {
    title: "I show the constraint instead of hiding it",
    body: "In the Sanad flow the honest move was telling people the form takes ten minutes and the review takes two days, rather than pretending it was shorter. Hidden scope does not reduce drop-off, it just delays it to the moment someone feels misled.",
  },
  {
    title: "Research until the decision is obvious, then stop",
    body: "Interviews, competitor teardowns, usability tests. All of it useful right up to the point where it stops changing what I would draw. Process theatre helps nobody.",
  },
  {
    title: "I audit my own work like someone else made it",
    body: "After building the Sanad prototype I held it to the same standard as the writing and found four things wrong, including a consent checkbox that was a dark pattern. That audit is still published on the case study.",
  },
];

export const BIO = [
  "I'm a Senior Product Designer and Design Engineer who specialises in marketplaces: products where two sides have to find, trust and pay each other. Seven years, usually the only designer in the room, across logistics, travel, fintech and healthcare. The same problems keep showing up: onboarding the hard side, earning trust before the first deal, and keeping the deal on the platform. Most of that work sits under NDA.",
  "At Cargoz I designed Cargoz Connect, which gets a business into warehouse space inside 24 hours, and the cargoz.com and cargoz.sa marketplace websites, and built the design system six developers now work from. Before that, at Pixelmind, there was no product manager, so I did the product work as well as the design. Gymnago grew from 7 to 24 gym customers while I redesigned it, reporting straight to the CEO, which taught me how to defend a design decision to someone who owns the P&L.",
  "My degree is in computer science, and I treat that as a design advantage. I know what is expensive to build, so I stop proposing it. I can read the codebase to check whether a pattern already exists before inventing another one. And when an idea needs proving, I would rather build it than describe it, which is why the prototypes in the Sanad and business-banking case studies are real working software instead of screenshots.",
];

export const PHILOSOPHY =
  "The problems worth taking are the ones where the constraint does not move. You cannot delete the compliance step or shorten the ten-day wait, so the only thing left to design is how it feels to live through. The Sanad and business-banking prototypes are that, running. Bring me one of yours on a call.";

export const EDUCATION =
  "B.E. Computer Science & Engineering, Sahyadri College of Engineering & Management (2019) · UX Design, Interaction Design Foundation.";
