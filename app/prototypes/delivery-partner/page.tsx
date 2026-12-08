import type { Metadata } from "next";
import { IBM_Plex_Sans, IBM_Plex_Sans_Arabic } from "next/font/google";
import DeliveryPartnerPrototype from "@/components/delivery-partner/DeliveryPartnerPrototype";

const latin = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-dp-latin",
  display: "swap",
});

const arabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-dp-arabic",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Know what you'll earn before you join · concept prototype",
  description:
    "Unsolicited UX concept by Shareef Padar. A prototype of the restaurant side of a food-delivery marketplace: an earnings estimate before signup, staged onboarding, and a payouts view. Not affiliated with any delivery platform. Sample data.",
  robots: { index: false, follow: false },
  openGraph: {
    title: "Know what you'll earn before you join · concept prototype",
    description: "Unsolicited UX concept. Not affiliated with any delivery platform.",
  },
};

export default function DeliveryPartnerPrototypePage() {
  return <DeliveryPartnerPrototype fontClassName={`${latin.variable} ${arabic.variable}`} />;
}
