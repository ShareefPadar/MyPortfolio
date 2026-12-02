import type { Scene } from "./types";

const PALETTES = [
  { wall: "#E7D5C0", floor: "#CDB89A", wood: "#8C5A3C", sky: "#C5D9E8", leaf: "#2F6B4F", ink: "#2A2420", shade: "#F4E7D8", glass: "#E7F1F6" },
  { wall: "#D7E3DB", floor: "#B7C4B8", wood: "#6E4B3A", sky: "#E7D7C2", leaf: "#1F4D3A", ink: "#24302C", shade: "#E7F0EA", glass: "#F6F1E8" },
  { wall: "#E6D9C8", floor: "#B7C3CE", wood: "#5C4636", sky: "#F0E2CE", leaf: "#3D5A4C", ink: "#2A2622", shade: "#F7F1E8", glass: "#EAF2F6" },
  { wall: "#E8E0D4", floor: "#D0BBA4", wood: "#7A3E32", sky: "#D5E4DC", leaf: "#3E6B58", ink: "#2C2824", shade: "#F6F1E8", glass: "#E7F0EA" },
];

export function ListingArt({ scene, tone, fit = "slice" }: { scene: Scene; tone: number; fit?: "slice" | "meet" }) {
  const p = PALETTES[tone % PALETTES.length];
  return (
    <svg viewBox="0 0 320 200" preserveAspectRatio={fit === "meet" ? "xMidYMid meet" : "xMidYMid slice"} aria-hidden="true">
      {scene === "living" && <Living p={p} />}
      {scene === "bed" && <Bed p={p} />}
      {scene === "skyline" && <Skyline p={p} />}
    </svg>
  );
}

type Palette = (typeof PALETTES)[number];

function Living({ p }: { p: Palette }) {
  return (
    <>
      <rect width="320" height="200" fill={p.wall} />
      <rect y="132" width="320" height="68" fill={p.floor} />
      <rect x="28" y="146" width="168" height="36" rx="4" fill={p.shade} opacity="0.7" />
      <rect x="168" y="18" width="124" height="96" rx="4" fill={p.sky} />
      <rect x="168" y="18" width="124" height="96" rx="4" fill="none" stroke={p.ink} strokeWidth="3" />
      <path d="M230 18v96M168 66h124" stroke={p.ink} strokeWidth="2" />
      <rect x="184" y="34" width="36" height="22" fill={p.glass} />
      <rect x="36" y="118" width="150" height="46" rx="10" fill={p.wood} />
      <rect x="48" y="108" width="126" height="22" rx="8" fill={p.leaf} />
      <rect x="52" y="112" width="28" height="14" rx="4" fill={p.shade} />
      <rect x="108" y="112" width="28" height="14" rx="4" fill={p.shade} />
      <ellipse cx="118" cy="158" rx="28" ry="10" fill={p.ink} opacity="0.85" />
      <rect x="112" y="150" width="12" height="8" fill={p.shade} />
      <rect x="24" y="96" width="16" height="36" rx="8" fill={p.leaf} />
      <circle cx="32" cy="90" r="14" fill={p.leaf} />
      <circle cx="248" cy="40" r="8" fill="#F4E7C8" opacity="0.9" />
    </>
  );
}

function Bed({ p }: { p: Palette }) {
  return (
    <>
      <rect width="320" height="200" fill={p.wall} />
      <rect y="140" width="320" height="60" fill={p.floor} />
      <rect x="196" y="22" width="96" height="78" rx="4" fill={p.sky} />
      <rect x="196" y="22" width="96" height="78" fill="none" stroke={p.ink} strokeWidth="3" />
      <path d="M244 22v78M196 61h96" stroke={p.ink} strokeWidth="2" />
      <rect x="40" y="108" width="168" height="58" rx="8" fill={p.shade} />
      <rect x="40" y="96" width="168" height="22" rx="6" fill={p.wood} />
      <rect x="52" y="78" width="36" height="28" rx="6" fill={p.leaf} />
      <rect x="96" y="84" width="44" height="24" rx="6" fill="#F4E7C8" />
      <rect x="22" y="124" width="14" height="28" fill={p.wood} />
      <rect x="214" y="118" width="10" height="28" fill={p.wood} />
      <ellipse cx="219" cy="114" rx="12" ry="6" fill={p.leaf} />
      <rect x="214" y="108" width="10" height="8" fill={p.ink} />
    </>
  );
}

function Skyline({ p }: { p: Palette }) {
  return (
    <>
      <rect width="320" height="200" fill={p.sky} />
      <circle cx="250" cy="36" r="16" fill="#F4E7C8" />
      <rect x="18" y="78" width="28" height="70" fill={p.ink} opacity="0.75" />
      <rect x="52" y="48" width="22" height="100" fill={p.ink} opacity="0.55" />
      <rect x="80" y="64" width="40" height="84" fill={p.leaf} />
      <rect x="128" y="36" width="18" height="112" fill={p.ink} opacity="0.8" />
      <rect x="152" y="70" width="36" height="78" fill={p.wood} />
      <rect x="196" y="54" width="26" height="94" fill={p.ink} opacity="0.65" />
      <rect x="230" y="88" width="48" height="60" fill={p.leaf} opacity="0.85" />
      <rect y="146" width="320" height="54" fill={p.floor} />
      <path d="M16 146h288" stroke={p.ink} strokeWidth="3" />
      <path d="M16 158h288M16 170h288" stroke={p.ink} strokeWidth="1.4" opacity="0.45" />
      <rect x="36" y="150" width="46" height="28" rx="4" fill={p.shade} />
      <rect x="92" y="156" width="18" height="22" rx="3" fill={p.wood} />
    </>
  );
}

export function FloorPlan({ labels }: { labels: { living: string; bed: string; kitchen: string; bath: string; balcony: string } }) {
  const room = (x: number, y: number, w: number, h: number, name: string) => (
    <g>
      <rect x={x} y={y} width={w} height={h} fill="#F7F4EE" stroke="#1A1F1C" strokeWidth="2" />
      <text x={x + w / 2} y={y + h / 2} textAnchor="middle" dominantBaseline="middle" fill="#1A1F1C" fontSize="13" fontFamily="inherit">
        {name}
      </text>
    </g>
  );
  return (
    <svg viewBox="0 0 320 220" aria-hidden="true" className="pf-floor-svg">
      {room(16, 16, 176, 120, labels.living)}
      {room(192, 16, 112, 78, labels.bed)}
      {room(192, 94, 112, 70, labels.kitchen)}
      {room(16, 136, 80, 68, labels.bath)}
      {room(96, 136, 96, 68, labels.balcony)}
    </svg>
  );
}
