import { motion } from "motion/react";

import type { HonorValueChange } from "../engine/adjust-honor-values";
import type { Tile } from "../types/game";
import { getTileAccessibleLabel, MahjongFace } from "./mahjong-face";

export type TileCardVariant = "hand" | "compact" | "discard";

interface TileCardProps {
  readonly tile: Tile;
  readonly valueChange?: HonorValueChange | null;
  readonly index?: number;
  readonly variant?: TileCardVariant;
}

export function TileCard({
  tile,
  valueChange = null,
  index = 0,
  variant = "hand",
}: TileCardProps) {
  const delta = valueChange
    ? valueChange.nextValue - valueChange.previousValue
    : 0;
  const isPrimaryTile = variant === "hand";

  return (
    <motion.div
      key={tile.id}
      data-tile-id={tile.id}
      role="img"
      aria-label={`${getTileAccessibleLabel(tile)}, value ${tile.value}`}
      initial={
        isPrimaryTile
          ? { rotateY: 88, opacity: 0, y: 12 }
          : { opacity: 0, y: 4 }
      }
      animate={{ rotateY: 0, opacity: 1, y: 0 }}
      whileHover={isPrimaryTile ? { y: -6, rotateX: 2 } : { y: -2 }}
      transition={{
        duration: isPrimaryTile ? 0.48 : 0.24,
        delay: isPrimaryTile ? index * 0.08 : index * 0.025,
        ease: "easeOut",
      }}
      style={{ transformStyle: "preserve-3d", perspective: 900 }}
      className={`mahjong-tile mahjong-tile--${variant}`}
    >
      <span className="mahjong-tile-depth" aria-hidden="true" />
      <span className="mahjong-tile-inset" aria-hidden="true" />

      <span className="mahjong-tile-value">{tile.value}</span>

      <span className="mahjong-tile-face">
        <MahjongFace tile={tile} />
      </span>

      {delta !== 0 && (
        <motion.span
          initial={{ opacity: 0, y: 5, scale: 0.82 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ delay: index * 0.08 + 0.35 }}
          className={`mahjong-tile-delta ${
            delta > 0
              ? "mahjong-tile-delta--positive"
              : "mahjong-tile-delta--negative"
          }`}
        >
          {delta > 0 ? "+" : ""}
          {delta}
        </motion.span>
      )}
    </motion.div>
  );
}
