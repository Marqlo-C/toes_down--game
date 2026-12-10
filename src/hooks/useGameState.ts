import { useCallback, useEffect, useState } from "react";
import { shuffle } from "@/lib/shuffle";
import type { AnswerStatus, Card, GameScore, GameState } from "@/types/game";

/** Minimum time between answers, and how long feedback shows before the next card. */
const ANSWER_COOLDOWN_MS = 800;

const EMPTY_SCORE: GameScore = { correct: 0, skipped: 0, items: [] };

/**
 * Round state machine: selecting → ready (countdown) → playing → finished.
 * While playing, `paused` freezes the clock and ignores answers.
 */
export function useGameState(timeLimit: number) {
  const [gameState, setGameState] = useState<GameState>("selecting");
  const [timeLeft, setTimeLeft] = useState(timeLimit);
  const [items, setItems] = useState<Card[]>([]);
  const [itemIndex, setItemIndex] = useState(0);
  const [score, setScore] = useState<GameScore>(EMPTY_SCORE);
  const [actionInProgress, setActionInProgress] = useState(false);
  const [lastAnswerAt, setLastAnswerAt] = useState(0);
  const [paused, setPaused] = useState(false);

  const resetGame = useCallback(() => {
    setGameState("selecting");
    setTimeLeft(timeLimit);
    setItemIndex(0);
    setActionInProgress(false);
    setLastAnswerAt(0);
    setPaused(false);
    setScore(EMPTY_SCORE);
  }, [timeLimit]);

  const startGame = useCallback((newItems: Card[]) => {
    if (newItems.length === 0) return;
    setItems(shuffle(newItems));
    setGameState("ready");
  }, []);

  const beginPlay = useCallback(() => setGameState("playing"), []);
  const endGame = useCallback(() => setGameState("finished"), []);
  const pause = useCallback(() => setPaused(true), []);
  const resume = useCallback(() => setPaused(false), []);

  const recordAnswer = useCallback(
    (status: AnswerStatus) => {
      if (gameState !== "playing" || paused || actionInProgress) return;

      const now = Date.now();
      if (now - lastAnswerAt < ANSWER_COOLDOWN_MS) return;
      setLastAnswerAt(now);

      const answered = { text: items[itemIndex]?.text ?? "", status };
      setScore((prev) => ({
        correct: prev.correct + (status === "correct" ? 1 : 0),
        skipped: prev.skipped + (status === "skipped" ? 1 : 0),
        items: [...prev.items, answered],
      }));
      setActionInProgress(true);

      requestAnimationFrame(() => {
        setTimeout(() => {
          if (itemIndex < items.length - 1) {
            setItemIndex((prev) => prev + 1);
          } else {
            setGameState("finished"); // ran out of words
          }
          setActionInProgress(false);
        }, ANSWER_COOLDOWN_MS);
      });
    },
    [gameState, paused, actionInProgress, lastAnswerAt, items, itemIndex]
  );

  const markCorrect = useCallback(() => recordAnswer("correct"), [recordAnswer]);
  const markSkipped = useCallback(() => recordAnswer("skipped"), [recordAnswer]);

  // Countdown clock while playing (and not paused).
  useEffect(() => {
    if (gameState !== "playing" || paused) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          setGameState("finished");
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [gameState, paused]);

  return {
    gameState,
    timeLeft,
    currentCard: items[itemIndex] as Card | undefined,
    /** 1-based position of the current card in the round. */
    cardNumber: itemIndex + 1,
    score,
    actionInProgress,
    paused,
    pause,
    resume,
    resetGame,
    startGame,
    beginPlay,
    endGame,
    markCorrect,
    markSkipped,
  };
}
