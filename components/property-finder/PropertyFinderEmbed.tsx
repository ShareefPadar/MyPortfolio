import { DM_Sans } from "next/font/google";
import DeviceFrame from "@/components/DeviceFrame";
import PropertyFinderPrototype from "@/components/property-finder/PropertyFinderPrototype";

const latin = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-pf-latin",
  display: "swap",
});

/** The same prototype as /prototypes/property-finder, sunk in the case-study frame. */
export default function PropertyFinderEmbed() {
  return (
    <DeviceFrame
      url="prototypes/property-finder"
      label="Live prototype · seeker and agent"
      caption="Search, the listing, the enquiry handshake, reporting and the agent check-in, with a sample of eight listings."
    >
      <PropertyFinderPrototype fontClassName={latin.variable} />
    </DeviceFrame>
  );
}
