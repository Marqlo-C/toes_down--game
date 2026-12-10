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
      const orientation = screen.orientation as LockableOrientation;
      if (orientation?.lock) {
        await orientation.lock("landscape").catch(() => {
          // Not supported on iOS Safari — safe to ignore.
        });
      }
    } catch {
      return false; // Fullscreen API unavailable — play continues without it.
    }
    return Boolean(document.fullscreenElement);
  }, []);

  const exit = useCallback(() => {
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    }
    try {
      (screen.orientation as LockableOrientation).unlock?.();
    } catch {
      // ignore
    }
  }, []);

  return { enter, exit, isSupported, isFullscreen };
}
