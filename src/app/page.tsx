"use client";

import { useEffect, useState } from "react";
import Gameplay from "@/components/game/Gameplay";
import PackSelection, { type PackSelectionState } from "@/components/packs/PackSelection";
import GameResults from "@/components/results/GameResults";
import { loadSavedPacks, savePacks } from "@/lib/customPacks";
import type { Card, GameScore } from "@/types/game";

/** Length of a round, in seconds. */
const ROUND_SECONDS = 60;

type Screen = "selection" | "playing" | "results";

const EMPTY_SCORE: GameScore = { correct: 0, skipped: 0, items: [] };

export default function Home() {
  const [screen, setScreen] = useState<Screen>("selection");
  const [packSelection, setPackSelection] = useState<PackSelectionState>({ selectedKeys: [], customPacks: [] });
  const [gameItems, setGameItems] = useState<Card[]>([]);
  const [score, setScore] = useState<GameScore>(EMPTY_SCORE);
  // Bumped for every round so <Gameplay> remounts with fresh state (and a fresh shuffle).
  const [roundId, setRoundId] = useState(0);
  const [packsLoaded, setPacksLoaded] = useState(false);

  // Custom packs are saved in this browser until the player deletes them.
  useEffect(() => {
    const saved = loadSavedPacks();
    setPackSelection((prev) => ({ ...prev, customPacks: [...saved, ...prev.customPacks] }));
    setPacksLoaded(true);
  }, []);

  useEffect(() => {
    if (packsLoaded) savePacks(packSelection.customPacks); // never overwrite storage before loading it
  }, [packsLoaded, packSelection.customPacks]);

  const startRound = (items: Card[]) => {
    setGameItems(items);
    setRoundId((id) => id + 1);
    setScreen("playing");
  };

  const handleGameFinish = (finalScore: GameScore) => {
    setScore(finalScore);
    setScreen("results");
  };

  return (
    <main>
      {screen === "selection" && (
        <PackSelection value={packSelection} onChange={setPackSelection} onStartGame={startRound} />
      )}

      {screen === "playing" && (
        <Gameplay
          key={roundId}
          gameItems={gameItems}
          timeLimit={ROUND_SECONDS}
          onFinish={handleGameFinish}
          onCancel={() => setScreen("selection")}
        />
      )}

      {screen === "results" && (
        <GameResults
          score={score}
          onRunItBack={() => startRound(gameItems)}
          onChangePacks={() => setScreen("selection")}
        />
      )}
    </main>
  );
}
