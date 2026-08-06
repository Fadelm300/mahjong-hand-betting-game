"use client";

import { AnimatePresence } from "motion/react";
import { useRouter } from "next/navigation";

import { GameBoard } from "@/features/game/components/game-board";
import { GameDecorations } from "@/features/game/components/game-decorations";
import { GameOverPanel } from "@/features/game/components/game-over-panel";
import { GameStats } from "@/features/game/components/game-stats";
import { HandDisplay } from "@/features/game/components/hand-display";
import { HistoryPanel } from "@/features/game/components/history-panel";
import { PileDisplay } from "@/features/game/components/pile-display";
import { PredictionControls } from "@/features/game/components/prediction-controls";
import { RoundResultBanner } from "@/features/game/components/round-result-banner";
import { useGameHydration } from "@/features/game/hooks/use-game-hydration";
import { useGameStore } from "@/features/game/store/game-store";

export default function GamePage() {
  const router = useRouter();
  const hasHydrated = useGameHydration();

  const status = useGameStore((state) => state.status);
  const score = useGameStore((state) => state.score);
  const round = useGameStore((state) => state.round);
  const currentHand = useGameStore((state) => state.currentHand);
  const currentHandValue = useGameStore((state) => state.currentHandValue);
  const drawPileCount = useGameStore((state) => state.drawPile.length);
  const discardPile = useGameStore((state) => state.discardPile);
  const exhaustionCount = useGameStore((state) => state.exhaustionCount);
  const history = useGameStore((state) => state.history);
  const gameOverReasons = useGameStore((state) => state.gameOverReasons);
  const startGame = useGameStore((state) => state.startGame);
  const makePrediction = useGameStore((state) => state.makePrediction);

  const lastRound = history[history.length - 1] ?? null;
  const lastDiscardTile = discardPile[discardPile.length - 1] ?? null;
  const canPredict = status === "awaiting-prediction";
  const goHome = () => router.push("/");

  if (!hasHydrated) {
    return (
      <main className="mahjong-game-theme">
        <div className="mahjong-scene mahjong-scene--state">
          <GameBoard>
            <div className="game-state-card" aria-live="polite">
              <span className="game-loading-spinner" aria-hidden="true" />
              <p>Loading saved game...</p>
            </div>
          </GameBoard>
        </div>
      </main>
    );
  }

  if (status === "idle") {
    return (
      <main className="mahjong-game-theme">
        <div className="mahjong-scene mahjong-scene--state">
          <GameBoard>
            <div className="game-state-card">
              <p className="game-section-kicker">Mahjong prediction</p>
              <h1>No active game</h1>
              <p>Return to the home page to start a new game.</p>
              <button type="button" onClick={goHome} className="game-primary-action">
                Back to home
              </button>
            </div>
          </GameBoard>
        </div>
      </main>
    );
  }

  return (
    <main className="mahjong-game-theme">
      <div className="mahjong-scene">
        <GameBoard onExit={goHome}>
          <div className="game-top-grid">
            <HandDisplay
              hand={currentHand}
              lastTileValueChanges={lastRound?.resolution.tileValueChanges}
            />

            <GameStats
              total={currentHandValue}
              score={score}
              round={round}
              exhaustionCount={exhaustionCount}
            />
          </div>

          <div className="game-middle-grid">
            <PileDisplay
              drawPileCount={drawPileCount}
              discardPileCount={discardPile.length}
              lastDiscardTile={lastDiscardTile}
            />
            <HistoryPanel history={history} />
          </div>

          {status === "game-over" ? (
            <GameOverPanel
              score={score}
              round={round}
              reasons={gameOverReasons}
              onRestart={startGame}
              onExit={goHome}
            />
          ) : (
            <>
              <AnimatePresence mode="wait">
                <RoundResultBanner entry={lastRound} />
              </AnimatePresence>

              <PredictionControls
                currentHandValue={currentHandValue}
                disabled={!canPredict}
                onPredictHigher={() => makePrediction("higher")}
                onPredictLower={() => makePrediction("lower")}
              />
            </>
          )}
        </GameBoard>

        <GameDecorations />
      </div>
    </main>
  );
}
