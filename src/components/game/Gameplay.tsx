"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Countdown from "@/components/game/Countdown";
import GameSetup from "@/components/game/GameSetup";
import PlayingScreen from "@/components/game/PlayingScreen";
import { useFullscreen } from "@/hooks/useFullscreen";
import { useGameSounds } from "@/hooks/useGameSounds";
import { useGameState } from "@/hooks/useGameState";
import { useSwipeControls } from "@/hooks/useSwipeControls";
import type { ScoreSummary } from "@/types/game";

const COUNTDOWN_SECONDS = 3;
/** How long "CORRECT!" shows before the answer is recorded. */
const CORRECT_FLASH_MS = 500;
const END_GAME_PROMPT = "End this game now? Your current score will be finalized.";

interface GameplayProps {
  gameItems: string[];
  timeLimit: number;
  onFinish: (score: ScoreSummary) => void;
  onCancel: () => void;
}

/**
 * Runs one round: setup → countdown → playing. Owns fullscreen, sounds and
 * back-gesture handling; hands the score to `onFinish` when the round ends.
 */
export default function Gameplay({ gameItems, timeLimit, onFinish, onCancel }: GameplayProps) {
  const [gameStarted, setGameStarted] = useState(false);
  const [countdown, setCountdown] = useState(COUNTDOWN_SECONDS);
  const [showCorrect, setShowCorrect] = useState(false);
  const [needsFullscreenResume, setNeedsFullscreenResume] = useState(false);
  const navigationPromptActiveRef = useRef(false);
  const suppressNavigationHandlingRef = useRef(false);

  const { enter: enterFullscreen, exit: exitFullscreen } = useFullscreen();
  const playSound = useGameSounds();
  const {
    gameState,
    timeLeft,
    currentItem,
    score,
    actionInProgress,
    startGame,
    beginPlay,
    markCorrect,
    markSkipped,
    resetGame,
  } = useGameState(timeLimit);

  // ── Setup: must run from a user tap, which the fullscreen API requires ──
  const handleSetup = useCallback(async () => {
    const isFullscreen = await enterFullscreen();
    setNeedsFullscreenResume(!isFullscreen);
    window.history.pushState({ toesDownGame: true }, "", window.location.href);
    setGameStarted(true);
    startGame(gameItems);
  }, [enterFullscreen, startGame, gameItems]);

  // ── Countdown ───────────────────────────────────────────────────────────
  useEffect(() => {
    if (gameState !== "ready") return;
    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          beginPlay();
          return COUNTDOWN_SECONDS;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [gameState, beginPlay]);

  // ── Answers ─────────────────────────────────────────────────────────────
  const canAnswer = gameState === "playing" && !actionInProgress;

  const handleCorrect = useCallback(() => {
    if (!canAnswer) return;
    playSound("correct");
    setShowCorrect(true);
    setTimeout(() => {
      markCorrect();
      setShowCorrect(false);
    }, CORRECT_FLASH_MS);
  }, [canAnswer, playSound, markCorrect]);

  const handleSkip = useCallback(() => {
    if (!canAnswer) return;
    playSound("skip");
    markSkipped();
  }, [canAnswer, playSound, markSkipped]);

  const swipeHandlers = useSwipeControls({
    enabled: canAnswer,
    onCorrect: handleCorrect,
    onSkip: handleSkip,
  });

  // ── Ending the round ────────────────────────────────────────────────────
  useEffect(() => {
    if (gameState === "finished") {
      exitFullscreen();
      onFinish({ correct: score.correct, skipped: score.skipped });
    }
  }, [gameState, score, onFinish, exitFullscreen]);

  const finalizeGame = useCallback(() => {
    suppressNavigationHandlingRef.current = true;
    exitFullscreen();
    resetGame();
    onFinish({ correct: score.correct, skipped: score.skipped });
    setTimeout(() => {
      suppressNavigationHandlingRef.current = false;
    }, 0);
  }, [exitFullscreen, resetGame, onFinish, score.correct, score.skipped]);

  const handleEndGame = useCallback(() => {
    if (window.confirm(END_GAME_PROMPT)) finalizeGame();
  }, [finalizeGame]);

  // Back gesture or leaving fullscreen mid-round asks before ending the game.
  const promptToEndGame = useCallback(async () => {
    if (navigationPromptActiveRef.current) return;
    if (!gameStarted || gameState === "finished") return;

    navigationPromptActiveRef.current = true;
    if (window.confirm(END_GAME_PROMPT)) {
      finalizeGame();
    } else {
      window.history.pushState({ toesDownGame: true }, "", window.location.href);
      if (!document.fullscreenElement) {
        setNeedsFullscreenResume(!(await enterFullscreen()));
      } else {
        setNeedsFullscreenResume(false);
      }
    }
    navigationPromptActiveRef.current = false;
  }, [gameStarted, gameState, finalizeGame, enterFullscreen]);

  useEffect(() => {
    const handlePopState = () => {
      if (suppressNavigationHandlingRef.current) return;
      void promptToEndGame();
    };
    const handleFullscreenChange = () => {
      if (suppressNavigationHandlingRef.current || document.fullscreenElement) return;
      void promptToEndGame();
    };

    window.addEventListener("popstate", handlePopState);
    document.addEventListener("fullscreenchange", handleFullscreenChange);
    return () => {
      window.removeEventListener("popstate", handlePopState);
      document.removeEventListener("fullscreenchange", handleFullscreenChange);
    };
  }, [promptToEndGame]);

  const handleCancel = useCallback(() => {
    exitFullscreen();
    onCancel();
  }, [exitFullscreen, onCancel]);

  const handleResumeFullscreen = useCallback(async () => {
    setNeedsFullscreenResume(!(await enterFullscreen()));
  }, [enterFullscreen]);

  // ── Render ──────────────────────────────────────────────────────────────
  if (!gameStarted) {
    return <GameSetup onStart={handleSetup} onBack={handleCancel} />;
  }

  if (gameState === "ready") {
    return <Countdown secondsLeft={countdown} />;
  }

  if (gameState === "playing") {
    return (
      <PlayingScreen
        word={currentItem}
        score={score}
        timeLeft={timeLeft}
        timeLimit={timeLimit}
        showCorrect={showCorrect}
        dimmed={actionInProgress}
        needsFullscreenResume={needsFullscreenResume}
        onResumeFullscreen={handleResumeFullscreen}
        onEndGame={handleEndGame}
        {...swipeHandlers}
      />
    );
  }

  // "finished" is handed to the parent via onFinish, which swaps to the results screen.
  return (
    <div className="container">
      <div className="text-center opacity-60">Loading game...</div>
    </div>
  );
}
