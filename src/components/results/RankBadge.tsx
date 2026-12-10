import type { RankIcon } from "@/lib/ranks";

/** Line icons for each campus rank, drawn in the same style as the game's other icons. */
function Glyph({ icon }: { icon: RankIcon }) {
  const common = {
    width: 26,
    height: 26,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
  };
  switch (icon) {
    case "pin": // Lost on the Quad
      return (
        <svg {...common}>
          <path d="M12 21s-6.5-6-6.5-11a6.5 6.5 0 0 1 13 0c0 5-6.5 11-6.5 11z" />
          <path d="M10.4 8.6a1.8 1.8 0 1 1 2.4 1.7c-.5.2-.8.6-.8 1.1v.4" />
          <circle cx="12" cy="13.8" r="0.6" fill="currentColor" />
        </svg>
      );
    case "bike": // Bike Circle Survivor
      return (
        <svg {...common} viewBox="0 0 30 20" width={30} height={22}>
          <circle cx="6" cy="14" r="5" />
          <circle cx="24" cy="14" r="5" />
          <path d="M6 14l6-8h8l4 8M12 6l3 8h-9M18 3h4" />
        </svg>
      );
    case "bus": // Unitrans Regular (double-decker)
      return (
        <svg {...common}>
          <rect x="4" y="3" width="16" height="15" rx="3" />
          <path d="M4 10h16M4 6.5h16M8 21v-3M16 21v-3" />
          <circle cx="8" cy="14" r="1" fill="currentColor" />
          <circle cx="16" cy="14" r="1" fill="currentColor" />
        </svg>
      );
    case "egg": // Egghead
      return (
        <svg {...common}>
          <path d="M12 3c3.6 0 6.5 5.4 6.5 10a6.5 6.5 0 0 1-13 0C5.5 8.4 8.4 3 12 3z" />
          <path d="M9.5 12.5h.01M14.5 12.5h.01" strokeWidth={2.6} />
          <path d="M10 15.5c1.2.8 2.8.8 4 0" />
        </svg>
      );
    case "mustang": // Gunrock (horse-head profile + sparkle)
      return (
        <svg {...common} width={28} height={28}>
          <path d="M6 20h12" />
          <path d="M7.5 20c-.8-3.5-.6-7 1-9.8 1.1-1.9 2.5-3.2 4-3.7V4l2 2.2 3.8 1.8c.6.3.9 1 .6 1.7-.4.9-1.4 1.6-2.8 1.5l-1.9-.3c1.6 2 2.5 5 2.5 9.1" />
          <circle cx="13" cy="8.5" r="0.7" fill="currentColor" stroke="none" />
          <path d="M4.8 4.2l.7 1.6 1.6.7-1.6.7-.7 1.6-.7-1.6-1.6-.7 1.6-.7z" fill="currentColor" stroke="none" />
        </svg>
      );
  }
}

/** Raised badge with the rank's icon and its level underneath. */
export default function RankBadge({ icon, level }: { icon: RankIcon; level: number }) {
  return (
    <span className="rank-badge-wrap" aria-hidden="true">
      <span className={`rank-badge rank-badge--${icon}`}>
        <Glyph icon={icon} />
      </span>
      <span className="rank-badge__level">Lvl {level}</span>
    </span>
  );
}
