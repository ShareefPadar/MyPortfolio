interface Result {
  dir: "up" | "down";
  label: string;
  note: string;
}

// Columns follow the count, so no card is left alone on a row: 3 in a row; 4 as 2 + 2, then a row;
// 5 as 2 + 3 (a row of five is too narrow for the notes); 6 as rows of 2, then rows of 3.
const GRID: Record<number, string> = {
  3: "sm:grid-cols-3",
  5: "sm:grid-cols-6",
  6: "sm:grid-cols-2 lg:grid-cols-3",
};
const span = (n: number, i: number) => (n === 5 ? (i < 2 ? "sm:col-span-3" : "sm:col-span-2") : "");

// Reported outcomes as scannable cards. Direction only: no invented figures.
const ResultCards = ({ items, source }: { items: Result[]; source: string }) => (
  <figure className="not-prose wide my-32">
    <div className={`grid gap-12 ${GRID[items.length] ?? "sm:grid-cols-2 md:grid-cols-4"}`}>
      {items.map((r, i) => (
        <div key={r.label} className={`card flex flex-col ${span(items.length, i)}`}>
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
