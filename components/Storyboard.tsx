interface StoryboardProps {
  /** Tab label, e.g. "One enquiry, through the public product". */
  title: string;
  /** One short beat per step, in order. Six or fewer. */
  steps: string[];
  /** Number of the first beat, so a second board can continue a first one. */
  start?: number;
}

// A numbered walk through someone's experience, one beat per row. Text, not
// screenshots, so it reads fast and stays selectable.
//
// Same card shell and the same <dl> markup as <Summary> on purpose: the era
// extractor (era-system/scripts/lib/extract-study.js) reads any card aside as
// a summary block, so a storyboard reaches the other eras as numbered rows
// with no extractor change. Guide: content/work/STORYTELLING.md.
const Storyboard = ({ title, steps, start = 1 }: StoryboardProps) => (
  <aside aria-label={title} className="card not-prose my-48 mt-[17px]">
    <span className="card-tab">{title}</span>
    <div className="card-body m-[10px] p-16 md:p-24">
      <dl className="divide-y divide-line">
        {steps.map((step, i) => (
          <div
            key={i}
            className="grid grid-cols-[1.75rem_1fr] gap-8 py-16 first:pt-0 last:pb-0 md:grid-cols-[2.5rem_1fr] md:gap-24"
          >
            <dt className="font-mono text-[11px] tracking-[0.02em] text-mute md:pt-4">
              {String(start + i).padStart(2, "0")}
            </dt>
            <dd className="font-sans text-[16px] leading-[1.7] text-ink">{step}</dd>
          </div>
        ))}
      </dl>
    </div>
  </aside>
);

export default Storyboard;
