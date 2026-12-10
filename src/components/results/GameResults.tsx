"use client";

import SkyDecor from "@/components/brand/SkyDecor";
import RankBadge from "@/components/results/RankBadge";
import { rankFor } from "@/lib/ranks";
import type { GameScore } from "@/types/game";

interface GameResultsProps {
  score: GameScore;
  /** Replay with the same words, reshuffled. */
  onRunItBack: () => void;
  onChangePacks: () => void;
}

/** End-of-round score card plus a recap of every word that came up. */
export default function GameResults({ score, onRunItBack, onChangePacks }: GameResultsProps) {
  const total = score.correct + score.skipped;
  const accuracy = total > 0 ? Math.round((score.correct / total) * 100) : 0;
  const { rank, level, next } = rankFor(score.correct);

  return (
    <div className="screen">
      <SkyDecor />

      <header className="hero">
        <span className="chip">Round over</span>
        <h1 className="headline-3d">{rank.headline}</h1>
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

      <section className={`rank-card rank-card--${rank.icon} glass`} aria-label="Your rank">
        <RankBadge icon={rank.icon} level={level} />
        <div className="rank-card__body">
          <div className="rank-card__label">Your rank</div>
          <div className="rank-card__name">{rank.name}</div>
        </div>
        <div className="rank-card__next">
          {next ? (
            <>
              Next: {next.name}
              <br />
              at {next.min}+
            </>
          ) : (
            <>
              Top of
              <br />
              the herd
            </>
          )}
        </div>
      </section>

      <section className="stack stack--tight" aria-labelledby="recap-heading">
        <h2 id="recap-heading" className="section-title" style={{ fontSize: "1.375rem" }}>
          Word recap
        </h2>
        {score.items.length === 0 ? (
          <div className="recap">
            <p className="recap__empty">No cards answered this round.</p>
          </div>
        ) : (
          <ol className="recap recap--scroll">
            {score.items.map((item, index) => (
              <li key={`${index}-${item.text}`} className="recap__row">
                <span>{item.text}</span>
                <span className={item.status === "correct" ? "tag tag--got" : "tag tag--skip"}>
                  {item.status === "correct" ? "Got it" : "Skipped"}
                </span>
              </li>
            ))}
          </ol>
        )}
      </section>

      <div className="screen__spacer" />

      <div className="stack stack--tight">
        <button type="button" onClick={onRunItBack} className="btn btn-candy btn-candy--white">
          Run it back
        </button>
        <button type="button" onClick={onChangePacks} className="btn btn-text">
          Change packs
        </button>
      </div>
    </div>
  );
}
