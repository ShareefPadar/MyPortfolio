import type { Metadata } from "next";
import { DM_Sans, Noto_Sans_Arabic } from "next/font/google";
import PropertyFinderPrototype from "@/components/property-finder/PropertyFinderPrototype";

const latin = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-pf-latin",
  display: "swap",
});

const arabic = Noto_Sans_Arabic({
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-pf-arabic",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Trust the listing before you enquire · concept prototype",
  description:
    "Unsolicited UX concept by Shareef Padar. A bilingual prototype of search, the listing, the enquiry handshake, reporting, and the agent check-in. Not affiliated with any property portal. Not client work.",
  robots: { index: false, follow: false },
  openGraph: {
    title: "Trust the listing before you enquire · concept prototype",
    description: "Unsolicited UX concept. Not affiliated with any property portal.",
  },
};

export default function PropertyFinderPrototypePage() {
  return <PropertyFinderPrototype fontClassName={`${latin.variable} ${arabic.variable}`} />;
}
