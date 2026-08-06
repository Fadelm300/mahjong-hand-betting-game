import { motion } from "motion/react";

import type { GameOverReason } from "../engine/find-game-over-reasons";

interface GameOverPanelProps {
  readonly score: number;
  readonly round: number;
  readonly reasons: readonly GameOverReason[];
  readonly onRestart: () => void;
  readonly onExit: () => void;
}

function getGameOverReasonLabel(reason: GameOverReason): string {
  switch (reason.type) {
    case "tile-value-minimum":
      return `An honor tile reached the minimum value of ${reason.value}.`;

    case "tile-value-maximum":
      return `An honor tile reached the maximum value of ${reason.value}.`;

    case "draw-pile-exhausted":
      return `The draw pile was exhausted ${reason.exhaustionCount} times.`;
  }
}

export function GameOverPanel({
  score,
  round,
  reasons,
  onRestart,
  onExit,
}: GameOverPanelProps) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 16, scale: 0.985 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.42, ease: "easeOut" }}
      aria-live="polite"
      className="game-over-panel"
    >
      <div className="game-over-heading">
        <p>Session complete</p>
        <h2>Game over</h2>
      </div>

      <div className="game-over-stat-grid">
        <div>
          <span>Final score</span>
          <strong>{score}</strong>
        </div>

        <div>
          <span>Rounds played</span>
          <strong>{round}</strong>
        </div>
      </div>

      <div className="game-over-reasons">
        <h3>Why the session ended</h3>

        <ul>
          {reasons.map((reason, index) => (
            <li key={`${reason.type}-${index}`}>
              <span aria-hidden="true">◆</span>
              {getGameOverReasonLabel(reason)}
            </li>
          ))}
        </ul>
      </div>

      <div className="game-over-actions">
        <button
          type="button"
          onClick={onRestart}
          className="game-primary-action"
        >
          Start another game
        </button>

        <button
          type="button"
          onClick={onExit}
          className="game-secondary-action"
        >
          Back to home
        </button>
      </div>
    </motion.section>
  );
}