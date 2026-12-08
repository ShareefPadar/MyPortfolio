import type { Metadata } from "next";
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
  title: "Decide before you ask for a quote · concept prototype",
  description:
    "Unsolicited UX concept by Shareef Padar. A prototype of browse, the listing, a shorter quote, and what happens after you send. Not affiliated with The PartyPlatform. Not client work.",
  robots: { index: false, follow: false },
  openGraph: {
    title: "Decide before you ask for a quote · concept prototype",
    description: "Unsolicited UX concept. Not affiliated with The PartyPlatform.",
  },
};

export default function PartyPlatformPrototypePage() {
  return <PartyPlatformPrototype fontClassName={`${sans.variable} ${display.variable}`} />;
}
