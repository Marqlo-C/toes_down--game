import SkyDecor from "@/components/brand/SkyDecor";
import ToeO from "@/components/brand/ToeO";
import { Expand } from "@/components/ui/Icons";

interface GameSetupProps {
  cardCount: number;
  timeLimit: number;
  onStart: () => void;
  onBack: () => void;
}

const STEPS = [
  { title: "Phone on your forehead", detail: "Screen facing your friends." },
  { title: "They shout clues", detail: "No saying the word itself." },
  { title: "Swipe to answer", detail: "Up or down: got it. Sideways: skip." },
];

/** How-to-play screen before a round. Start must be a user tap so fullscreen is allowed. */
export default function GameSetup({ cardCount, timeLimit, onStart, onBack }: GameSetupProps) {
  return (
    <div className="screen">
      <SkyDecor />

      <header className="hero">
        <span className="chip">How to play</span>
        <h1 className="headline-3d" aria-label="Toes on the line.">
          <span aria-hidden="true">T</span>
          <ToeO />
          <span aria-hidden="true">es on the line.</span>
        </h1>
      </header>

      <ol className="steps">
        {STEPS.map((step, index) => (
          <li key={step.title} className="step glass">
            <span className="step__number" aria-hidden="true">{index + 1}</span>
            <div>
              <b>{step.title}</b>
              <br />
              <span>{step.detail}</span>
            </div>
          </li>
        ))}
      </ol>

      <div className="pill-row">
        <span className="info-pill info-pill--gold">{timeLimit} seconds</span>
        <span className="info-pill info-pill--blue">
          {cardCount} {cardCount === 1 ? "card" : "cards"} ready
        </span>
      </div>

      <div className="screen__spacer" />

      <div className="stack stack--tight">
        <button type="button" onClick={onStart} className="btn btn-candy" autoFocus>
          <Expand size={22} strokeWidth={2.8} />
          Go fullscreen &amp; start
        </button>
        <button type="button" onClick={onBack} className="btn btn-text">
          Back to packs
        </button>
      </div>
      <p className="footer-note">Made on the Quad, best played at the Silo</p>
    </div>
  );
}
