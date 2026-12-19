import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getStudy } from "@/lib/work";
import { Inter, Montserrat } from "next/font/google";
import PartyPlatformPrototype from "@/components/partyplatform/PartyPlatformPrototype";

const sans = Inter({
  subsets: ["latin"],
  variable: "--font-pp-sans",
  display: "swap",
});

const display = Montserrat({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-pp-display",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Qualify the lead before a vendor pays for it · concept prototype",
  description:
    "Unsolicited UX concept by Shareef Padar. A prototype of an events marketplace lead funnel: browse, the listing, a shorter quote, status after send, and a vendor inbox and listing view. Not affiliated with The PartyPlatform. Not client work.",
  robots: { index: false, follow: false },
  openGraph: {
    title: "Qualify the lead before a vendor pays for it · concept prototype",
    description: "Unsolicited UX concept. Not affiliated with The PartyPlatform.",
  },
};

export default function PartyPlatformPrototypePage() {
  // Hidden with its case study (Shareef, 19 Dec 2026): getStudy returns nothing for a hidden study.
  if (!getStudy("partyplatform")) notFound();
  return <PartyPlatformPrototype fontClassName={`${sans.variable} ${display.variable}`} />;
}
