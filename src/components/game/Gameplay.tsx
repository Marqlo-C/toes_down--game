"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Countdown from "@/components/game/Countdown";
import GameSetup from "@/components/game/GameSetup";
import PausedDialog from "@/components/game/PausedDialog";
import PlayingScreen from "@/components/game/PlayingScreen";
import { useFullscreen } from "@/hooks/useFullscreen";
import { useGameSounds } from "@/hooks/useGameSounds";
import { useGameState } from "@/hooks/useGameState";
import { useSwipeControls } from "@/hooks/useSwipeControls";
import type { Card, GameScore } from "@/types/game";

const COUNTDOWN_SECONDS = 3;
/** How long "Got it!" shows before the answer is recorded. */
const CORRECT_FLASH_MS = 500;
/** History entry pushed at round start so the phone's back gesture pauses instead of leaving. */
const HISTORY_TRAP = { toesDownGame: true };

interface GameplayProps {
  gameItems: Card[];
  timeLimit: number;
  onFinish: (score: GameScore) => void;
  onCancel: () => void;
}

/**
 * Runs one round: setup → countdown → playing (→ paused). Owns fullscreen,
 * sounds and back-gesture handling; hands the score to `onFinish` when the round ends.
 */
export default function Gameplay({ gameItems, timeLimit, onFinish, onCancel }: GameplayProps) {
  const [gameStarted, setGameStarted] = useState(false);
  const [countdown, setCountdown] = useState(COUNTDOWN_SECONDS);
  const [showCorrect, setShowCorrect] = useState(false);
  const historyTrapArmedRef = useRef(false);
  const finishingRef = useRef(false);
  const wasFullscreenRef = useRef(false);

  const {
    enter: enterFullscreen,
    exit: exitFullscreen,
    isSupported: fullscreenSupported,
    isFullscreen,
  } = useFullscreen();
  const playSound = useGameSounds();
  const {
    gameState,
    timeLeft,
    currentCard,
    cardNumber,
    score,
    actionInProgress,
    paused,
    pause,
    resume,
    startGame,
    beginPlay,
    markCorrect,
    markSkipped,
  } = useGameState(timeLimit);

  const armHistoryTrap = useCallback(() => {
    if (historyTrapArmedRef.current) return;
    window.history.pushState(HISTORY_TRAP, "", window.location.href);
    historyTrapArmedRef.current = true;
  }, []);

  // ── Setup: must run from a user tap, which the fullscreen API requires ──
  const handleSetup = useCallback(() => {
    // Ask for fullscreen inside this tap (browsers require that), but start the
    // round right away instead of waiting for fullscreen/rotation to finish.
    void enterFullscreen();
    armHistoryTrap();
    setGameStarted(true);
    startGame(gameItems);
  }, [enterFullscreen, armHistoryTrap, startGame, gameItems]);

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
  const canAnswer = gameState === "playing" && !paused && !actionInProgress;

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
  const finish = useCallback(() => {
    if (finishingRef.current) return;
    finishingRef.current = true;
    exitFullscreen();
    onFinish(score);
  }, [exitFullscreen, onFinish, score]);

  useEffect(() => {
    if (gameState === "finished") finish();
  }, [gameState, finish]);

  // ── Pause / resume ──────────────────────────────────────────────────────
  const handleResume = useCallback(async () => {
    armHistoryTrap();
    if (fullscreenSupported && !document.fullscreenElement) {
      await enterFullscreen(); // the Resume tap counts as the required user gesture
    }
    resume();
  }, [armHistoryTrap, fullscreenSupported, enterFullscreen, resume]);

  // Back gesture: pause mid-round, or bail out during the countdown.
  useEffect(() => {
    const handlePopState = () => {
      historyTrapArmedRef.current = false;
      if (finishingRef.current) return;
      if (gameState === "playing") {
        pause();
      } else if (gameState === "ready") {
        exitFullscreen();
        onCancel();
      }
    };
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, [gameState, pause, exitFullscreen, onCancel]);

  // Dropping out of fullscreen mid-round (Esc, system gesture) pauses too.
  useEffect(() => {
    if (wasFullscreenRef.current && !isFullscreen && gameState === "playing" && !finishingRef.current) {
      pause();
    }
    wasFullscreenRef.current = isFullscreen;
  }, [isFullscreen, gameState, pause]);

  const handleCancel = useCallback(() => {
    exitFullscreen();
    onCancel();
  }, [exitFullscreen, onCancel]);

  // ── Render ──────────────────────────────────────────────────────────────
  if (!gameStarted) {
    return (
      <GameSetup cardCount={gameItems.length} timeLimit={timeLimit} onStart={handleSetup} onBack={handleCancel} />
    );
  }

  if (gameState === "ready") {
    return <Countdown secondsLeft={countdown} />;
  }

  if (gameState === "playing") {
    return (
      <>
        <PlayingScreen
          word={currentCard?.text ?? ""}
          packName={currentCard?.pack ?? ""}
          cardNumber={cardNumber}
          score={score}
          timeLeft={timeLeft}
          timeLimit={timeLimit}
          showCorrect={showCorrect}
          dimmed={actionInProgress}
          showFullscreenPrompt={fullscreenSupported && !isFullscreen && !paused}
          onGoFullscreen={enterFullscreen}
          onPause={pause}
          {...swipeHandlers}
        />
        {paused && (
          <PausedDialog timeLeft={timeLeft} score={score} onResume={handleResume} onEndRound={finish} />
        )}
      </>
    );
  }

  // "finished" is handed to the parent via onFinish, which swaps to the results screen.
  return (
    <div className="screen">
      <p className="tagline">Loading game…</p>
    </div>
  );
}
