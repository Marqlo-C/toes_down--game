import Wordmark from "@/components/brand/Wordmark";

interface GameSetupProps {
  onStart: () => void;
  onBack: () => void;
}

/** How-to-play card shown before a round. Start must be a user tap so fullscreen is allowed. */
export default function GameSetup({ onStart, onBack }: GameSetupProps) {
  return (
    <div className="container flex flex-col items-center justify-center min-h-[70vh]">
      <div className="card text-center p-6 md:p-8 max-w-sm w-full">
        <Wordmark as="h2" className="title-logo-sm mb-3" />
        <p className="text-sm font-semibold opacity-50 uppercase tracking-widest mb-3">How to play</p>
        <p className="mb-6 opacity-60 text-sm leading-relaxed">
          Go fullscreen and swipe to score. Vertical swipe (up or down)
          counts as correct. Horizontal swipe (left or right) skips.
        </p>
        <div className="flex justify-around mb-8 gap-2">
          <div className="text-center">
            <div className="text-4xl mb-1">↕</div>
            <div className="text-sm opacity-60">Swipe up/down</div>
            <div className="text-xs opacity-40 mt-0.5">Correct</div>
          </div>
          <div className="text-center opacity-40 self-center text-2xl">·</div>
          <div className="text-center">
            <div className="text-4xl mb-1">↔</div>
            <div className="text-sm opacity-60">Swipe left/right</div>
            <div className="text-xs opacity-40 mt-0.5">Skip</div>
          </div>
        </div>
        <button
          type="button"
          onClick={onStart}
          className="button button-primary w-full py-3 md:py-4 text-base font-bold"
        >
          Go fullscreen &amp; start
        </button>
        <button type="button" onClick={onBack} className="button w-full mt-2 text-sm">
          Back
        </button>
      </div>
    </div>
  );
}
