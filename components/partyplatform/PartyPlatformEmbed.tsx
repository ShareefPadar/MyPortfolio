import { Inter, Montserrat } from "next/font/google";
import DeviceFrame from "@/components/DeviceFrame";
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

/** The same prototype as /prototypes/partyplatform, sunk in the case-study frame. */
export default function PartyPlatformEmbed() {
  return (
    <DeviceFrame
      url="prototypes/partyplatform"
      label="Live prototype · host and vendor"
      caption="Browse, the listing, the quote request, status after send, and the vendor view. One list, shared in memory."
    >
      <PartyPlatformPrototype fontClassName={`${sans.variable} ${display.variable}`} showDisclaimer={false} />
    </DeviceFrame>
  );
}
