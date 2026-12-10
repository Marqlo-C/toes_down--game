import { useCallback, useEffect, useRef } from "react";
import type { TouchEvent } from "react";

/** Minimum finger travel (px) before a touch counts as a swipe. */
const SWIPE_THRESHOLD_PX = 40;

interface SwipeControlsOptions {
  /** Ignore input while false (e.g. not playing, or an answer is animating). */
  enabled: boolean;
  onCorrect: () => void;
  onSkip: () => void;
}

/**
 * Game input: vertical swipe / ↑↓ = correct, horizontal swipe / ←→ = skip.
 * Spread the returned handlers onto the play-area element.
 */
export function useSwipeControls({ enabled, onCorrect, onSkip }: SwipeControlsOptions) {
  const touchStart = useRef<{ x: number; y: number } | null>(null);

  const onTouchStart = useCallback(
    (e: TouchEvent<HTMLElement>) => {
      const touch = e.changedTouches[0];
      touchStart.current = enabled && touch ? { x: touch.clientX, y: touch.clientY } : null;
    },
    [enabled]
  );

  const onTouchEnd = useCallback(
    (e: TouchEvent<HTMLElement>) => {
      const start = touchStart.current;
      const end = e.changedTouches[0];
      touchStart.current = null;
      if (!enabled || !start || !end) return;

      const dx = end.clientX - start.x;
      const dy = end.clientY - start.y;
      if (Math.max(Math.abs(dx), Math.abs(dy)) < SWIPE_THRESHOLD_PX) return;

      if (Math.abs(dy) >= Math.abs(dx)) onCorrect();
      else onSkip();
    },
    [enabled, onCorrect, onSkip]
  );

  // Desktop: arrow keys.
  useEffect(() => {
    if (!enabled) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowUp" || e.key === "ArrowDown") {
        e.preventDefault();
        onCorrect();
      } else if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
        e.preventDefault();
        onSkip();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [enabled, onCorrect, onSkip]);

  return { onTouchStart, onTouchEnd };
}
