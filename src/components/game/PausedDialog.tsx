import { useEffect } from "react";
import { Play } from "@/components/ui/Icons";
import type { ScoreSummary } from "@/types/game";

interface PausedDialogProps {
  timeLeft: number;
  score: ScoreSummary;
  onResume: () => void;
  onEndRound: () => void;
}

function formatClock(seconds: number): string {
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;
}

/**
 * Shown when the round is paused — from the pause button, the back gesture, or
 * leaving fullscreen. Replaces the browser's confirm() pop-up.
 */
export default function PausedDialog({ timeLeft, score, onResume, onEndRound }: PausedDialogProps) {
  // Escape resumes, like closing any other dialog.
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onResume();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onResume]);

  return (
    <div className="overlay overlay--center">
      <div className="dialog sheet-surface" role="dialog" aria-modal="true" aria-labelledby="paused-title">
        <h2 id="paused-title" className="headline-3d dialog__title">Paused</h2>
        <div className="pill-row" style={{ gap: 8 }}>
          <span className="info-pill info-pill--plain">{formatClock(timeLeft)} left</span>
          <span className="info-pill info-pill--gold">{score.correct} got it</span>
          <span className="info-pill info-pill--blue">{score.skipped} skipped</span>
        </div>
        <div className="dialog__actions">
          <button type="button" onClick={onEndRound} className="btn btn-glass">
            End round
          </button>
          <button type="button" onClick={onResume} className="btn btn-candy" style={{ fontSize: "1.3rem" }} autoFocus>
            <Play size={18} />
            Resume
          </button>
        </div>
        <p className="dialog__note">Ending keeps your score.</p>
      </div>
    </div>
  );
}
