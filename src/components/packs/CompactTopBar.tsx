import ToeO from "@/components/brand/ToeO";

interface CompactTopBarProps {
  /** Slides in once the big header has scrolled out of view. */
  shown: boolean;
  pickedCount: number;
}

/**
 * Slim frosted bar that takes over from the big header while scrolling
 * (the iOS "large title collapses into the nav bar" pattern).
 * Purely visual: everything in it is already on the page for screen readers.
 */
export default function CompactTopBar({ shown, pickedCount }: CompactTopBarProps) {
  return (
    <div className={shown ? "top-bar top-bar--shown" : "top-bar"} aria-hidden="true">
      <span className="mini-wordmark">
        t<ToeO />es down
      </span>
      <span className="count-pill">{pickedCount} picked</span>
    </div>
  );
}
