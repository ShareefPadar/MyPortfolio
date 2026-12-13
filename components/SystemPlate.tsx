import Image from "next/image";
import Button from "@/components/px/Button";
import { MIZAN_URL } from "@/lib/work";

/**
 * Mizan, Shareef's design system, as a homepage plate. Same family as
 * BookPlate: a raised plate, the picture in a SUNK well, a paper body.
 * The picture is a landscape screen, so it takes a wider column than the
 * book's portrait cover. One sprite button, the other action tertiary.
 * No component count here: Mizan is still changing, and its own site keeps
 * the count current.
 */

const SystemPlate = () => (
  <div className="border-[3px] border-ink bg-plate shadow-[inset_3px_3px_0_var(--hi),inset_-3px_-3px_0_var(--sh)]">
    <div className="grid gap-0 md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
      <div className="well relative m-12 self-start overflow-hidden bg-panel">
        <Image
          src="/assets/work/mizan-cover.png"
          alt="The Mizan demo, a partner portal, in English and Arabic"
          width={1600}
          height={1000}
          sizes="(min-width: 768px) 480px, 100vw"
          className="block h-auto w-full"
        />
      </div>

      <div className="m-12 flex flex-col border-[3px] border-ink bg-paper p-16 md:p-24">
        <p className="mb-12 font-pix text-[11px] leading-[1.8] tracking-[0.02em] text-blue">
          THE DESIGN SYSTEM
        </p>
        <h3 className="mb-12 font-sans text-[19px] font-semibold leading-[1.4] text-ink md:text-[23px]">
          Mizan, a design system for B2B products
        </h3>
        <p className="mb-24 max-w-prose font-sans text-[16px] leading-[1.7] text-ink">
          My own design system for professional B2B products: calm screens, English and Arabic
          from the first line, and automatic checks on every release. A playful theme for
          customer-facing products comes next.
        </p>
        <p className="mb-24 font-mono text-[11px] leading-[1.5] tracking-[0.02em] text-mute">
          English and Arabic · light and dark · Version 0.1, in active development
        </p>
        <div className="mt-auto flex flex-wrap items-center gap-16">
          <Button level="secondary" href="/work/mizan">
            READ THE CASE STUDY
          </Button>
          <Button level="tertiary" href={MIZAN_URL} external icon="external">
            OPEN MIZAN
          </Button>
        </div>
      </div>
    </div>
  </div>
);

export default SystemPlate;
