"use client";

import SkyDecor from "@/components/brand/SkyDecor";
import type { ScoreSummary } from "@/types/game";

interface GameResultsProps {
  score: ScoreSummary;
  onPlayAgain: () => void;
}

/** End-of-round score card. */
export default function GameResults({ score, onPlayAgain }: GameResultsProps) {
  const total = score.correct + score.skipped;
  const accuracy = total > 0 ? Math.round((score.correct / total) * 100) : 0;

  return (
    <div className="screen">
      <SkyDecor />

      <header className="hero">
        <span className="chip">Round over</span>
        <h1 className="headline-3d">That&apos;s the round!</h1>
      </header>

      <section className="score-card pop-in" aria-label="Final score">
        <div>
          <div className="score-card__big">{score.correct}</div>
          <div className="score-card__label">Got it</div>
        </div>
        <div className="score-card__stats">
          <div className="stat-pill">
            <div className="stat-pill__value">{accuracy}%</div>
            <div className="stat-pill__label">accuracy</div>
          </div>
          <div className="stat-pill">
            <div className="stat-pill__value">{score.skipped}</div>
            <div className="stat-pill__label">skipped</div>
          </div>
        </div>
      </section>

      <div className="screen__spacer" />

      <button type="button" onClick={onPlayAgain} className="btn btn-candy btn-candy--white">
        Play again
      </button>
    </div>
  );
}
