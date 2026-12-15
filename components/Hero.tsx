import Link from "next/link";
import PixelPortrait from "@/components/px/PixelPortrait";
import Button from "@/components/px/Button";
import Typewriter from "@/components/px/Typewriter";

/**
 * Hero (spec §7.1), on paper.
 *
 * The spec's §6.5 puts the hero and footer on night as two dark blocks
 * bookending the work. This deliberately departs from that: the hero shares
 * the page surface, so only the footer is dark.
 *
 * That change cascades, which is why it is not just a background swap:
 *   - the H1 is ink, not lime. Lime on paper has almost no contrast, and §1.3
 *     scopes lime to accents rather than large text anyway
 *   - buttons drop `onDark`, so their outlines darken again
 *   - the portrait switches to its paper ramp, where levels darken away from
 *     the surface instead of lightening
 */
const Hero = () => (
  <section className="bg-paper">
    {/* Top padding is smaller than bottom on purpose. <main> already carries
        pt-96/128 (app/layout.tsx) just to clear the fixed nav plate — the nav
        itself is only 90px tall, so that alone already overshoots by ~38px.
        The old py-64/96 stacked a second full gap on top of that clearance,
        pushing the heading almost 300px below the nav for no reason. Bottom
        keeps its size since nothing below the hero clears anything. */}
    <div className="mx-auto max-w-wide px-16 pb-64 pt-16 md:pb-96 md:pt-32">
      <div className="grid items-center gap-32 md:grid-cols-[1.1fr_0.9fr]">
        <div>
          <p className="mb-16 font-mono text-[11px] tracking-[0.02em] text-mute">
            Shareef Padar · Senior Product Designer · Dubai
          </p>

          <h1 className="mb-24">
            <Typewriter
              text="MARKETPLACE DESIGNER WHO SHIPS."
              as="span"
              className="block font-pix text-[24px] font-bold leading-[1.75] tracking-[0.01em] text-ink md:text-[38px]"
            />
          </h1>

          <p className="mb-32 max-w-lead font-sans text-[17px] leading-[1.65] text-ink md:text-[19px]">
            I design two-sided products: how buyers and sellers find each other, trust each
            other, book and pay. I ship working prototypes, not screenshots.
          </p>

          <div className="flex flex-wrap items-center gap-16">
            <Button level="primary" large href="/#work">
              VIEW WORK
            </Button>
            <Button
              level="secondary"
              large
              href="/assets/Shareef_Padar_Resume.pdf"
              external
              icon="download"
            >
              RÉSUMÉ
            </Button>
            {/* Third and quietest: a text button, so View work keeps the only
                plate that pulls. Until Dec 2026 the email was footer-only. */}
            <Button level="tertiary" large href="mailto:shareefpadar@gmail.com" icon="mail">
              EMAIL ME
            </Button>
          </div>

          {/* The book is the main marketplace credential, so it gets one quiet
              line under the CTAs rather than a third button competing with
              them. Geist, because it reads as a sentence. */}
          <p className="mt-24 font-sans text-[14px] leading-[1.6] text-ink">
            <Link href="/playbook" className="prose-link">
              Author of The Marketplace UX Playbook
            </Link>
          </p>
        </div>

        {/* Portrait sits right on desktop; below 900px it would crowd the
            statement, so it drops out rather than shrinking to mush.

            `transparent` knocks the white field out of the source art by
            flood-filling from the border, so the portrait sits on the page
            surface rather than in a white box.

            Fluid, not a fixed width. The grid track it sits in is ~459px at
            1280px wide but only ~310px at the md breakpoint where the
            portrait first appears, so any fixed size large enough to look
            right on a laptop overflows the column on a small tablet. w-full
            fills whatever the track actually is; max-w caps it.

            The cap is 420px because the art is 96x144 — a 1.5 ratio — so
            420px wide is 630px tall, which still fits inside the hero's
            existing 672px height. Going much past this starts pushing the
            fold down rather than making the portrait read bigger. */}
        <div className="hidden w-full justify-self-center md:block">
          <PixelPortrait transparent className="mx-auto w-full max-w-[420px]" />
        </div>
      </div>
    </div>
  </section>
);

export default Hero;
