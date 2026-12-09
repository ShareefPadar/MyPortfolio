/** Photos: all from Unsplash, used under the Unsplash License. Credits: public/prototypes/PHOTO-CREDITS.md. */
import type { AgentId } from "./types";

export const BANNER = "/prototypes/property-finder/banner.jpg";

export const INTERIORS = [1, 2, 3, 4, 5, 6, 7, 8].map(
  (n) => `/prototypes/property-finder/int-${n}.jpg`,
);

export const FACES: Record<AgentId, string> = {
  lina: "/prototypes/property-finder/face-1.jpg",
  omar: "/prototypes/property-finder/face-2.jpg",
  maya: "/prototypes/property-finder/face-3.jpg",
};

export function galleryFor(ref: string): [string, string, string] {
  const n = Number(ref.replace(/\D/g, "")) || 0;
  const start = n % INTERIORS.length;
  return [0, 1, 2].map((step) => INTERIORS[(start + step) % INTERIORS.length]) as [string, string, string];
}
