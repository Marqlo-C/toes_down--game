import type { TouchEvent } from "react";
import { ArrowsHorizontal, ArrowsVertical, Bike, Expand, Pause } from "@/components/ui/Icons";
import type { ScoreSummary } from "@/types/game";

/** Below this many seconds the lane turns Unitrans red. */
const DANGER_SECONDS = 10;

interface PlayingScreenProps {
  word: string;
  /** Name of the pack this card came from. */
  packName: string;
  /** 1-based card position, shown as "Card 6". */
  cardNumber: number;
  score: ScoreSummary;
  timeLeft: number;
  timeLimit: number;
  /** Briefly true after a correct answer, to flash "Got it!". */
  showCorrect: boolean;
  /** Dims the card while the next word is loading. */
  dimmed: boolean;
  /** Show the "Go fullscreen" pill (only where the browser supports it). */
  showFullscreenPrompt: boolean;
  onGoFullscreen: () => void;
  onPause: () => void;
  onTouchStart: (e: TouchEvent<HTMLElement>) => void;
  onTouchEnd: (e: TouchEvent<HTMLElement>) => void;
}

function formatClock(seconds: number): string {
  const s = Math.max(0, seconds);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}

/** Faint cow spots in the corners of the word card. */
function CardSpots() {
  return (
    <svg className="word-card__spots" aria-hidden="true" viewBox="0 0 500 240" preserveAspectRatio="none">
      <path d="M-10 -10c40-6 80 10 74 44s-48 40-70 28-18-66-4-72z" fill="#022851" opacity="0.08" />
      <path d="M440 170c30-12 70 4 66 34s-40 44-62 36-30-58-4-70z" fill="#022851" opacity="0.08" />
      <path d="M470 20c14-6 30 2 28 16s-18 18-28 14-12-26 0-30z" fill="#022851" opacity="0.06" />
    </svg>
  );
}

/** Play area: bike-lane timer on top, word card in the middle, skip / got-it counters at the sides. */
export default function PlayingScreen({
  word,
  packName,
  cardNumber,
  score,
  timeLeft,
  timeLimit,
  showCorrect,
  dimmed,
  showFullscreenPrompt,
  onGoFullscreen,
  onPause,
  onTouchStart,
  onTouchEnd,
}: PlayingScreenProps) {
  // The bike rides forward: the lane fills left to right as time passes,
  // starting from the 36px bike width so it moves immediately on second 1.
  const elapsedFraction = Math.max(0, Math.min(1, (timeLimit - timeLeft) / timeLimit));
  const inDanger = timeLeft <= DANGER_SECONDS;

  const cardClass = ["word-card", showCorrect && "word-card--correct", dimmed && !showCorrect && "word-card--dimmed"]
    .filter(Boolean)
    .join(" ");

  return (
    <div className="play" onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
      <div className="play__top">
        {packName && <span className="chip chip--gold play__pack">{packName}</span>}
        <div
          className="lane"
          role="progressbar"
          aria-label="Time left"
          aria-valuemin={0}
          aria-valuemax={timeLimit}
          aria-valuenow={timeLeft}
        >
          <span className="lane__finish" aria-hidden="true" />
          <div
            className={inDanger ? "lane__fill lane__fill--danger" : "lane__fill"}
            style={{ width: `calc(36px + (100% - 40px) * ${elapsedFraction})` }}
          >
            <Bike className="lane__bike" />
          </div>
        </div>
        <span className="clock">{formatClock(timeLeft)}</span>
        <button type="button" onClick={onPause} className="icon-button glass" aria-label="Pause">
          <Pause size={18} strokeWidth={2.8} />
        </button>
      </div>

      {showFullscreenPrompt && (
        <button type="button" onClick={onGoFullscreen} className="btn btn-glass" style={{ alignSelf: "center", width: "auto", height: 40 }}>
          <Expand size={16} strokeWidth={2.8} />
          Go fullscreen
        </button>
      )}

      <div className="play__main">
        <div className={cardClass} aria-live="polite">
          <CardSpots />
          <span className="word-card__label">Card {cardNumber}</span>
          <span className="word-card__word">{showCorrect ? "Got it!" : word}</span>
        </div>

        <div className="play__counters">
          <div className="side-panel side-panel--skip glass">
            <ArrowsHorizontal size={26} strokeWidth={2.6} />
            <span className="side-panel__count">{score.skipped}</span>
            <span className="side-panel__label">Skipped</span>
          </div>
          <div className="side-panel side-panel--gold">
            <ArrowsVertical size={26} strokeWidth={2.6} />
            <span className="side-panel__count">{score.correct}</span>
            <span className="side-panel__label">Got it</span>
          </div>
        </div>
      </div>

      <p className="play__hint">Swipe up or down when you get it · swipe sideways to skip</p>
    </div>
  );
}
