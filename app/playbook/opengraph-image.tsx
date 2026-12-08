import { ImageResponse } from "next/og";
import { Card, LIME, NTEXT, SIZE, ogFonts } from "@/lib/og";

export const alt = "The Marketplace UX Playbook by Shareef Padar";
export const size = SIZE;
export const contentType = "image/png";

/** Fallback template (spec §10), same frame as About. */
export default async function Image() {
  return new ImageResponse(
    (
      <Card label="PLAYBOOK">
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <span style={{ fontFamily: "Geist", fontSize: 26, color: NTEXT }}>
            A book by Shareef Padar
          </span>
          <span
            style={{
              fontFamily: "Silkscreen",
              fontSize: 62,
              lineHeight: 1.45,
              color: LIME,
            }}
          >
            THE MARKETPLACE UX PLAYBOOK
          </span>
          <span
            style={{
              fontFamily: "Geist",
              fontSize: 30,
              lineHeight: 1.5,
              color: "#FFFFFF",
              maxWidth: 900,
            }}
          >
            Designing two-sided platforms that earn trust, build liquidity and keep
            transactions on the platform.
          </span>
        </div>
      </Card>
    ),
    { ...size, fonts: await ogFonts() },
  );
}
