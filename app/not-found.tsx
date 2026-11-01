import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] px-6 text-center grain bg-creme">
      <div className="space-y-6 max-w-lg">
        <span className="font-typewriter text-[10px] uppercase tracking-[0.15em] text-peach block">
          Page Not Found · Erratum
        </span>
        <h1 className="font-display text-5xl md:text-6xl font-bold leading-tight text-coffee">
          This spread was <em className="italic">removed.</em>
        </h1>
        <p className="font-sans text-sm md:text-base font-light text-leather leading-relaxed">
          The page you&apos;re looking for doesn&apos;t exist or has moved to a future issue. Return to the cover to find your way.
        </p>
        <div className="pt-6">
          <Link
            href="/"
            className="inline-block bg-coffee text-creme font-sans text-[10px] font-medium uppercase tracking-[0.18em] px-6 py-3 hover:bg-maroon transition-colors"
          >
            ← Back to Cover
          </Link>
        </div>
      </div>
    </div>
  );
}
