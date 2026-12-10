"use client";

import { useState } from "react";
import Gameplay from "@/components/game/Gameplay";
import PackSelection from "@/components/packs/PackSelection";
import GameResults from "@/components/results/GameResults";
import type { ScoreSummary } from "@/types/game";

/** Length of a round, in seconds. */
const ROUND_SECONDS = 60;

type Screen = "selection" | "playing" | "results";

export default function Home() {
  const [screen, setScreen] = useState<Screen>("selection");
  const [gameItems, setGameItems] = useState<string[]>([]);
  const [score, setScore] = useState<ScoreSummary>({ correct: 0, skipped: 0 });

  const handleStartGame = (items: string[]) => {
    setGameItems(items);
    setScreen("playing");
  };

  const handleGameFinish = (finalScore: ScoreSummary) => {
    setScore(finalScore);
    setScreen("results");
  };

  return (
    <main className="min-h-screen flex flex-col">
      <div className="flex-grow py-4 md:py-6">
        {screen === "selection" && <PackSelection onStartGame={handleStartGame} />}

        {screen === "playing" && (
          <Gameplay
            gameItems={gameItems}
            timeLimit={ROUND_SECONDS}
            onFinish={handleGameFinish}
            onCancel={() => setScreen("selection")}
          />
        )}

        {screen === "results" && (
          <GameResults score={score} onPlayAgain={() => setScreen("selection")} />
        )}
      </div>
    </main>
  );
}
