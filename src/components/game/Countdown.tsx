interface CountdownProps {
  secondsLeft: number;
}

/** "Get ready!" with a big gold 3-2-1 ball, shown before play starts. */
export default function Countdown({ secondsLeft }: CountdownProps) {
  return (
    <div className="play countdown">
      <div className="countdown__copy">
        <span className="chip">Round incoming</span>
        <h2 className="headline-3d" style={{ fontSize: "3.25rem" }}>Get ready!</h2>
        <p className="tagline">
          Phone up to your forehead.
          <br />
          Up/down got it · sideways skip.
        </p>
      </div>
      <div className="countdown__ball" aria-live="assertive">
        {/* key restarts the pop animation on every tick */}
        <span key={secondsLeft} className="countdown__number">{secondsLeft}</span>
      </div>
    </div>
  );
}
