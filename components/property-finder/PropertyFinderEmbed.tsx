import { DM_Sans, Noto_Sans_Arabic } from "next/font/google";
import DeviceFrame from "@/components/DeviceFrame";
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

/** The same prototype as /prototypes/property-finder, sunk in the case-study frame. */
export default function PropertyFinderEmbed() {
  return (
    <DeviceFrame
      url="prototypes/property-finder"
      label="Live prototype · seeker and agent, English and Arabic"
      caption="Search, the listing, the enquiry handshake, reporting and the agent check-in, with a sample of eight listings. The language switch flips the whole interface."
    >
      <PropertyFinderPrototype fontClassName={`${latin.variable} ${arabic.variable}`} />
    </DeviceFrame>
  );
}
