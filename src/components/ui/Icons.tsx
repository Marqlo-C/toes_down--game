// Small inline stroke icons. Decorative by default (aria-hidden); give the
// surrounding button an aria-label when the icon is its only content.

interface IconProps {
  size?: number;
  strokeWidth?: number;
  className?: string;
}

function Svg({ size = 20, strokeWidth = 2.6, className, children }: IconProps & { children: React.ReactNode }) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      {children}
    </svg>
  );
}

/** ↕ swipe up/down = correct */
export function ArrowsVertical(props: IconProps) {
  return <Svg {...props}><path d="M12 4v16M6 10l6-6 6 6M6 14l6 6 6-6" /></Svg>;
}

/** ↔ swipe sideways = skip */
export function ArrowsHorizontal(props: IconProps) {
  return <Svg {...props}><path d="M4 12h16M10 6l-6 6 6 6M14 6l6 6-6 6" /></Svg>;
}

export function Plus(props: IconProps) {
  return <Svg {...props}><path d="M12 5v14M5 12h14" /></Svg>;
}

export function Close(props: IconProps) {
  return <Svg {...props}><path d="M6 6l12 12M18 6L6 18" /></Svg>;
}

export function Pause(props: IconProps) {
  return <Svg {...props}><path d="M9 5v14M15 5v14" /></Svg>;
}

export function Play(props: IconProps) {
  return <Svg {...props}><path d="M7 4.5v15l12-7.5z" fill="currentColor" /></Svg>;
}

export function Expand(props: IconProps) {
  return <Svg {...props}><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" /></Svg>;
}

/** Filled check badge used on selected pack tiles. */
export function CheckBadge({ size = 26 }: { size?: number }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24">
      <circle cx="12" cy="12" r="11" fill="#022851" />
      <path d="M7 12.5l3.2 3L17 9" fill="none" stroke="#FFD24D" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Davis is the Bicycle Capital of America — the timer is a bike lane. */
export function Bike({ size = 30, className }: { size?: number; className?: string }) {
  return (
    <svg aria-hidden="true" width={size} height={(size * 2) / 3} viewBox="0 0 30 20" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <circle cx="6" cy="14" r="5" />
      <circle cx="24" cy="14" r="5" />
      <path d="M6 14l6-8h8l4 8M12 6l3 8h-9M18 3h4" />
    </svg>
  );
}

/** Unitrans double-decker. */
export function Bus(props: IconProps) {
  return (
    <Svg {...props} strokeWidth={props.strokeWidth ?? 2}>
      <rect x="4" y="3" width="16" height="15" rx="3" />
      <path d="M4 10h16M4 6.5h16M8 21v-3M16 21v-3" />
      <circle cx="8" cy="14" r="1" fill="currentColor" />
      <circle cx="16" cy="14" r="1" fill="currentColor" />
    </Svg>
  );
}

export function More(props: IconProps) {
  return (
    <Svg {...props}>
      <circle cx="5" cy="12" r="1.4" fill="currentColor" />
      <circle cx="12" cy="12" r="1.4" fill="currentColor" />
      <circle cx="19" cy="12" r="1.4" fill="currentColor" />
    </Svg>
  );
}

export function LinkIcon(props: IconProps) {
  return <Svg {...props}><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" /></Svg>;
}

export function Upload(props: IconProps) {
  return <Svg {...props}><path d="M12 15V4M7 9l5-5 5 5M5 20h14" /></Svg>;
}

/** iOS Share icon (square with upward arrow). */
export function Share(props: IconProps) {
  return <Svg {...props}><path d="M12 3v12M7 8l5-5 5 5M5 14v5a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-5" /></Svg>;
}

export function Download(props: IconProps) {
  return <Svg {...props}><path d="M12 4v11M7 10l5 5 5-5M5 20h14" /></Svg>;
}

export function Trash(props: IconProps) {
  return <Svg {...props}><path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3" /></Svg>;
}
