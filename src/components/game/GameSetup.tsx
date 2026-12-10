import SkyDecor from "@/components/brand/SkyDecor";
import Wordmark from "@/components/brand/Wordmark";

interface GameSetupProps {
  onStart: () => void;
  onBack: () => void;
}

/** How-to-play card shown before a round. Start must be a user tap so fullscreen is allowed. */
export default function GameSetup({ onStart, onBack }: GameSetupProps) {
  return (
    <div className="screen">
      <SkyDecor />
      <header className="hero">
        <Wordmark as="h2" size="sm" />
        <p className="tagline">Swipe up or down when you get it. Swipe sideways to skip.</p>
      </header>
      <div className="screen__spacer" />
      <div className="stack stack--tight">
        <button type="button" onClick={onStart} className="btn btn-candy">
          Go fullscreen &amp; start
        </button>
        <button type="button" onClick={onBack} className="btn btn-text">
          Back
        </button>
      </div>
    </div>
  );
}
