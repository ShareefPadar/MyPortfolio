interface Result {
  dir: "up" | "down";
  label: string;
  note: string;
}

// Reported outcomes as scannable cards. Direction only: no invented figures.
const ResultCards = ({ items, source }: { items: Result[]; source: string }) => (
  <figure className="not-prose wide my-32">
    <div className="grid gap-12 sm:grid-cols-2 md:grid-cols-4">
      {items.map((r) => (
        <div key={r.label} className="card flex flex-col">
          <div className="card-body m-[10px] flex-1 p-16">
            <span
              aria-label={r.dir === "up" ? "Went up" : "Went down"}
              className={`block font-mono text-[28px] leading-none ${r.dir === "up" ? "text-blue" : "text-ink"}`}
            >
              {r.dir === "up" ? "↑" : "↓"}
            </span>
            <p className="mt-12 font-sans text-[16px] font-semibold leading-[1.35] text-ink">{r.label}</p>
            <p className="mt-4 font-sans text-[13px] leading-[1.5] text-mute">{r.note}</p>
          </div>
        </div>
      ))}
    </div>
    <figcaption className="mt-12 border-t border-line pt-12 font-sans text-[14px] leading-[1.55] text-mute">{source}</figcaption>
  </figure>
);

export default ResultCards;
