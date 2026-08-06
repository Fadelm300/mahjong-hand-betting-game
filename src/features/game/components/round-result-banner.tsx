import { motion } from "motion/react";

import type { RoundHistoryEntry } from "../state/game-state";

interface RoundResultBannerProps {
  readonly entry: RoundHistoryEntry | null;
}

const OUTCOME_COPY = {
  win: { icon: "✓", title: "Correct prediction" },
  loss: { icon: "×", title: "Incorrect prediction" },
  push: { icon: "=", title: "Equal hand" },
} as const;

export function RoundResultBanner({ entry }: RoundResultBannerProps) {
  if (!entry) {
    return null;
  }

  const { prediction, currentHandValue, revealedHandValue, settledHandValue } =
    entry.resolution;
  const copy = OUTCOME_COPY[prediction.outcome];

  return (
    <motion.section
      key={entry.roundNumber}
      initial={{ opacity: 0, y: 10, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -6 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      aria-live="polite"
      className={`round-result-banner round-result-banner--${prediction.outcome}`}
    >
      <span className="round-result-icon" aria-hidden="true">
        {copy.icon}
      </span>
      <div className="round-result-copy">
        <p>
          Round {entry.roundNumber} · {prediction.direction}
        </p>
        <h2>{copy.title}</h2>
        <span>
          {currentHandValue} → {revealedHandValue} revealed · {settledHandValue}{" "}
          settled · Score +{prediction.scoreDelta}
        </span>
      </div>
    </motion.section>
  );
}
