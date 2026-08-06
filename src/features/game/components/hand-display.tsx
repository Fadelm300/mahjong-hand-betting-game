import { AnimatePresence } from "motion/react";

import type { HonorValueChange } from "../engine/adjust-honor-values";
import type { Hand } from "../types/game";
import { TileCard } from "./tile-card";

interface HandDisplayProps {
  readonly hand: Hand;
  readonly lastTileValueChanges?: readonly HonorValueChange[];
}

export function HandDisplay({
  hand,
  lastTileValueChanges = [],
}: HandDisplayProps) {
  return (
    <section
      className="current-hand-section"
      aria-labelledby="current-hand-title"
    >
      <p className="game-section-kicker">Mahjong tiles</p>
      <h1 id="current-hand-title">Current Hand</h1>

      <ul className="current-hand-grid">
        <AnimatePresence mode="popLayout">
          {hand.map((tile, index) => {
            const valueChange =
              lastTileValueChanges.find(
                (change) => change.tileId === tile.id,
              ) ?? null;

            return (
              <li key={tile.id}>
                <TileCard
                  tile={tile}
                  valueChange={valueChange}
                  index={index}
                />
              </li>
            );
          })}
        </AnimatePresence>
      </ul>
    </section>
  );
}