import type { ReactNode } from "react";

// Folded depth for readers who want it. Scanners get the heading, the bold
// takeaway and the visual; the full explanation sits one click away.
const Details = ({ summary = "Read the details", children }: { summary?: string; children: ReactNode }) => (
  <details className="group my-24 border-l-2 border-line pl-[22px]">
    <summary className="list-none [&::-webkit-details-marker]:hidden font-mono text-[12px] tracking-[0.02em] text-blue">
      <span className="group-open:hidden">+ {summary}</span>
      <span className="hidden group-open:inline">− Hide the details</span>
    </summary>
    <div className="mt-12">{children}</div>
  </details>
);

export default Details;
