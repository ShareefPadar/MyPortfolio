// Page one of the results, sorted by rating, drawn as two mini result lists:
// one card per storage option (one warehouse fills the page) against one card
// per warehouse. An illustration of a proposal that isn't live: example data.
type Row = { name: string; area: string; detail: string; highlight?: boolean };

const LIVE: Row[] = [
  "Rack A", "Rack B", "Rack C", "Unit 1", "Unit 2", "Floor 1",
].map((d) => ({ name: "Warehouse A", area: "Jebel Ali", detail: d, highlight: true }));

const PROPOSED: Row[] = [
  { name: "Warehouse A", area: "Jebel Ali", detail: "14 options" },
  { name: "Warehouse B", area: "Al Quoz", detail: "3 options" },
  { name: "Warehouse C", area: "Al Qusais", detail: "6 options" },
  { name: "Warehouse D", area: "JAFZA", detail: "2 options" },
  { name: "Warehouse E", area: "Ras Al Khor", detail: "5 options" },
  { name: "Warehouse F", area: "Sharjah", detail: "4 options" },
];

const List = ({ title, rows, more, note }: { title: string; rows: Row[]; more: string; note: string }) => (
  <div className="card">
    <span className="card-tab">{title}</span>
    <div className="card-body m-[10px] p-16">
      <p className="mb-8 font-mono text-[11px] tracking-[0.02em] text-mute">Page 1 · sorted by rating</p>
      <ol className="space-y-[6px]" aria-hidden="true">
        {rows.map((r, i) => (
          <li key={i} className="flex items-center gap-[10px] rounded-[4px] border border-line bg-white px-[8px] py-[6px]">
            <span className={`h-[22px] w-[30px] shrink-0 rounded-[3px] ${r.highlight ? "bg-blue/70" : "bg-line"}`} />
            <span className="min-w-0 flex-1 font-sans text-[13px] leading-[1.3] text-ink">
              <strong className="font-semibold">{r.name}</strong> · {r.area}
            </span>
            <span className="shrink-0 font-mono text-[11px] text-mute">{r.detail}</span>
          </li>
        ))}
      </ol>
      <p className="mt-[8px] font-mono text-[11px] text-mute">{more}</p>
      <p className="mt-12 font-sans text-[14px] leading-[1.5] text-ink">{note}</p>
    </div>
  </div>
);

const PageOneGrid = () => (
  <figure className="not-prose wide my-32">
    <div className="grid gap-16 md:grid-cols-2">
      <List
        title="Live: one card per storage option"
        rows={LIVE}
        more="+ 8 more cards, all Warehouse A"
        note="The top-rated warehouse has 14 options, so it takes the whole first page."
      />
      <List
        title="Proposed: one card per warehouse"
        rows={PROPOSED}
        more="+ 8 more warehouses"
        note="Page one shows 14 different warehouses, each with how many options it has."
      />
    </div>
    <figcaption className="mt-12 border-t border-line pt-12 font-sans text-[14px] leading-[1.55] text-mute">
      An illustration with example names. Same search, same sort: only what counts as a result changes.
    </figcaption>
  </figure>
);

export default PageOneGrid;
