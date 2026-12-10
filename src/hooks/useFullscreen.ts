import { useCallback, useEffect, useState } from "react";

// `lock`/`unlock` exist on Android Chrome but are missing from some TS DOM typings and from iOS Safari.
type LockableOrientation = ScreenOrientation & {
  lock?: (type: string) => Promise<void>;
  unlock?: () => void;
};

/**
 * Fullscreen + landscape lock for gameplay. `enter` must run inside a user tap.
 * `isSupported` is false where the page can't go fullscreen at all (e.g. iPhone Safari).
 */
export function useFullscreen() {
  const [isSupported, setIsSupported] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    setIsSupported(Boolean(document.fullscreenEnabled));
    const sync = () => setIsFullscreen(Boolean(document.fullscreenElement));
    sync();
    document.addEventListener("fullscreenchange", sync);
    return () => document.removeEventListener("fullscreenchange", sync);
  }, []);

  /** Resolves `true` if the page actually went fullscreen. */
  const enter = useCallback(async (): Promise<boolean> => {
    try {
      if (document.documentElement.requestFullscreen) {
        await document.documentElement.requestFullscreen();
      }
      // Don't wait for the rotation: on Android Chrome the lock can take seconds to
      // settle, and waiting for it left the game stuck on the how-to-play screen.
      const orientation = screen.orientation as LockableOrientation;
      orientation?.lock?.("landscape")?.catch(() => {
        // Not supported on iOS Safari or tablets — safe to ignore.
      });
    } catch {
      return false; // Fullscreen API unavailable — play continues without it.
    }
    return Boolean(document.fullscreenElement);
  }, []);

  const exit = useCallback(() => {
    const orientation = screen.orientation as LockableOrientation;
    const finishExit = () => {
      if (document.fullscreenElement) {
        document.exitFullscreen().catch(() => {});
      }
      try {
        orientation?.unlock?.();
      } catch {
        // ignore
      }
    };

    if (document.fullscreenElement && orientation?.lock) {
      // Briefly lock portrait while still fullscreen so Android snaps back upright
      // instead of lingering in landscape after game over.
      Promise.race([
        orientation.lock("portrait").catch(() => {}),
        new Promise<void>((resolve) => setTimeout(resolve, 250)),
      ]).then(finishExit);
    } else {
      finishExit();
    }
  }, []);

  return { enter, exit, isSupported, isFullscreen };
}
