import type { TouchEvent } from "react";
import type { ScoreSummary } from "@/types/game";

interface PlayingScreenProps {
  word: string;
  score: ScoreSummary;
  timeLeft: number;
  timeLimit: number;
  /** Briefly true after a correct answer, to flash "CORRECT!". */
  showCorrect: boolean;
  /** Dims the card while the next word is loading. */
  dimmed: boolean;
  needsFullscreenResume: boolean;
  onResumeFullscreen: () => void;
  onEndGame: () => void;
  onTouchStart: (e: TouchEvent<HTMLElement>) => void;
  onTouchEnd: (e: TouchEvent<HTMLElement>) => void;
}

function timerClassFor(percent: number): string {
  if (percent < 25) return "timer-danger";
  if (percent < 50) return "timer-warning";
  return "";
}

/** Landscape play area: skips | word card | correct count, with the timer on top. */
export default function PlayingScreen({
  word,
  score,
  timeLeft,
  timeLimit,
  showCorrect,
  dimmed,
  needsFullscreenResume,
  onResumeFullscreen,
  onEndGame,
  onTouchStart,
  onTouchEnd,
}: PlayingScreenProps) {
  const timerPercent = Math.max(0, Math.min(100, (timeLeft / timeLimit) * 100));

  return (
    <div className="game-fullscreen flex flex-col" onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
      {needsFullscreenResume && (
        <div className="absolute top-4 left-1/2 -translate-x-1/2 z-50">
          <button type="button" onClick={onResumeFullscreen} className="button button-primary">
            Tap to resume fullscreen
          </button>
        </div>
      )}

      <div className="game-timer-track">
        <div
          className={`timer-bar h-full ${timerClassFor(timerPercent)}`}
          style={{ width: `${timerPercent}%` }}
        />
      </div>

      <div className="flex-1 flex items-center px-3 md:px-6 gap-2 md:gap-4">
        <div className="game-side-indicator">
          <div className="text-3xl">↔</div>
          <div className="text-xs opacity-50 mt-1">Swipe L/R</div>
          <div className="skipped text-2xl font-bold mt-2">{score.skipped}</div>
        </div>

        <div
          className={`game-word-card flex-1 flex items-center justify-center rounded-2xl${
            showCorrect ? " game-word-card--correct" : ""
          }${dimmed ? " opacity-60" : ""}`}
        >
          <span className="game-word-text">{showCorrect ? "CORRECT!" : word}</span>
        </div>

        <div className="game-side-indicator">
          <div className="text-3xl">↕</div>
          <div className="text-xs opacity-50 mt-1">Swipe U/D</div>
          <div className="score-correct text-2xl font-bold mt-2">{score.correct}</div>
        </div>
      </div>

      <div className="flex items-center justify-between px-3 md:px-8 py-3 gap-2">
        <div className="text-xl font-bold opacity-70">{timeLeft}s</div>
        <button type="button" onClick={onEndGame} className="button text-sm">
          End Game
        </button>
      </div>
    </div>
  );
}
