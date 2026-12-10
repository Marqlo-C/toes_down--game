import { useCallback, useEffect, useRef } from "react";

const SOUND_URLS = {
  correct: "/sounds/correct.mov",
  skip: "/sounds/skip.mp3",
} as const;

type SoundName = keyof typeof SOUND_URLS;

/** Preloads the answer sounds and returns a `play(name)` that restarts them from the top. */
export function useGameSounds() {
  const sounds = useRef<Partial<Record<SoundName, HTMLAudioElement>>>({});

  useEffect(() => {
    const loaded = sounds.current;
    for (const name of Object.keys(SOUND_URLS) as SoundName[]) {
      const audio = new Audio(SOUND_URLS[name]);
      audio.preload = "auto";
      loaded[name] = audio;
    }
    return () => {
      for (const name of Object.keys(loaded) as SoundName[]) delete loaded[name];
    };
  }, []);

  return useCallback((name: SoundName) => {
    const audio = sounds.current[name];
    if (!audio) return;
    audio.currentTime = 0;
    audio.play().catch(() => {}); // Autoplay may be blocked; sound is optional.
  }, []);
}
