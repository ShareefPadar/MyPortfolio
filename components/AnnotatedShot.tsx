interface Marker {
  /** Position of the number, in % of the image (left, top). */
  x: number;
  y: number;
  label: string;
}

interface AnnotatedShotProps {
  src: string;
  alt: string;
  markers: Marker[];
  caption?: string;
}

// A screenshot with numbered markers on it and a numbered key below, so a
// scanner gets the point from the picture without reading the paragraph.
const AnnotatedShot = ({ src, alt, markers, caption }: AnnotatedShotProps) => (
  <figure className="not-prose wide my-32">
    <div className="well relative overflow-hidden bg-panel">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={alt} loading="lazy" className="block h-auto w-full" />
      {markers.map((m, i) => (
        <span
          key={m.label}
          aria-hidden="true"
          className="absolute flex h-24 w-24 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-blue font-mono text-[11px] text-white shadow md:h-28 md:w-28"
          style={{ left: `${m.x}%`, top: `${m.y}%` }}
        >
          {i + 1}
        </span>
      ))}
    </div>
    <ol className="mt-12 grid gap-8 border-t border-line pt-12 font-sans text-[14px] leading-[1.55] text-ink md:grid-cols-2">
      {markers.map((m, i) => (
        <li key={m.label} className="flex gap-8">
          <span className="font-mono text-[11px] text-blue">{String(i + 1).padStart(2, "0")}</span>
          <span>{m.label}</span>
        </li>
      ))}
    </ol>
    {caption && <figcaption className="mt-12 border-t border-line pt-12 font-sans text-[14px] leading-[1.55] text-mute">{caption}</figcaption>}
  </figure>
);

export default AnnotatedShot;
