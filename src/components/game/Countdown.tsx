interface CountdownProps {
  secondsLeft: number;
}

/** "Get ready!" screen shown for a few seconds before play starts. */
export default function Countdown({ secondsLeft }: CountdownProps) {
  return (
    <div className="play" style={{ alignItems: "center", justifyContent: "center", textAlign: "center" }}>
      <span className="chip">Round incoming</span>
      <h2 className="headline-3d">Get ready!</h2>
      <div className="wordmark" aria-live="assertive">{secondsLeft}</div>
    </div>
  );
}
