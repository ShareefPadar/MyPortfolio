import Image from "next/image";
import Button from "@/components/px/Button";

/**
 * The Marketplace UX Playbook, as a homepage plate.
 *
 * Built from the work card's parts (spec §4.4) so it reads as the same family:
 * a raised plate (containing), the cover in a SUNK well (recessed, not
 * pressable), and a paper body for the words. It is not one big link like the
 * cards, because it carries two actions.
 *
 * Only one sprite button: two sprite buttons inside one card is spec §12 #13,
 * so the download drops to tertiary.
 */

export const PDF_HREF = "/assets/The-Marketplace-UX-Playbook.pdf";

/** Shareef's LinkedIn newsletter; the eras read the same link from site.json `writing`. */
const NEWSLETTER_HREF =
  "https://www.linkedin.com/newsletters/other-side-of-the-marketplace-7515418795776286720";

const BookPlate = () => (
  <div className="border-[3px] border-ink bg-plate shadow-[inset_3px_3px_0_var(--hi),inset_-3px_-3px_0_var(--sh)]">
    <div className="grid gap-0 sm:grid-cols-[200px_1fr] md:grid-cols-[240px_1fr]">
      <div className="well relative m-12 w-[160px] self-start overflow-hidden bg-panel sm:w-auto">
        <Image
          src="/playbook/cover.png"
          alt="Cover of The Marketplace UX Playbook"
          width={909}
          height={1287}
          sizes="240px"
          className="block h-auto w-full"
        />
      </div>

      <div className="m-[10px] flex flex-col border-[3px] border-ink bg-paper p-16 md:p-24">
        <p className="mb-12 font-pix text-[11px] leading-[1.8] tracking-[0.02em] text-blue">
          THE PLAYBOOK
        </p>
        <h3 className="mb-12 font-sans text-[19px] font-semibold leading-[1.4] text-ink md:text-[23px]">
          The Marketplace UX Playbook
        </h3>
        <p className="mb-24 max-w-prose font-sans text-[16px] leading-[1.7] text-ink">
          A practical guide to designing two-sided marketplaces: trust, liquidity, pricing,
          booking and payments, with 12 frameworks, a 72-item audit and printable worksheets.
        </p>
        <p className="mb-24 font-mono text-[11px] leading-[1.5] tracking-[0.02em] text-mute">
          171 pages · Free · Revised edition, <span className="whitespace-nowrap">December 2026</span>
        </p>
        <div className="mt-auto flex flex-wrap items-center gap-16">
          <Button level="primary" href="/playbook/read/chapter-1">
            READ ONLINE
          </Button>
          <Button level="tertiary" href={PDF_HREF} download icon="download">
            DOWNLOAD PDF
          </Button>
        </div>
        <p className="mt-24 font-sans text-[15px] leading-[1.6] text-ink">
          <a
            href={NEWSLETTER_HREF}
            className="tap underline decoration-2 underline-offset-4 hover:text-blue focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
          >
            Also writing: Other Side of the Marketplace, a newsletter on LinkedIn, every second
            Tuesday
          </a>
        </p>
      </div>
    </div>
  </div>
);

export default BookPlate;
