import Image from "next/image";

import drawPileArtwork from "@/assets/MahjongDrawPile.webp";
import type { Tile } from "../types/game";
import { TileCard } from "./tile-card";

interface PileDisplayProps {
  readonly drawPileCount: number;
  readonly discardPileCount: number;
  readonly lastDiscardTile: Tile | null;
}

function DrawPileStack() {
  return (
    <Image
      src={drawPileArtwork}
      alt=""
      width={96}
      height={115}
      loading="eager"
      unoptimized
      style={{ height: "auto" }}
      className="mahjong-draw-pile-image"
      draggable={false}
    />
  );
}

export function PileDisplay({
  drawPileCount,
  discardPileCount,
  lastDiscardTile,
}: PileDisplayProps) {
  return (
    <section className="pile-display-grid" aria-label="Tile piles">
      <div className="pile-panel pile-panel--draw">
        <p className="game-section-label">Draw Pile</p>
        <div className="pile-panel-content">
          <DrawPileStack />
          <strong className="pile-count">{drawPileCount}</strong>
        </div>
      </div>

      <div className="pile-panel pile-panel--discard">
        <p className="game-section-label">Discard Pile</p>
        <div className="pile-panel-content pile-panel-content--discard">
          {lastDiscardTile ? (
            <TileCard tile={lastDiscardTile} variant="discard" />
          ) : (
            <div className="empty-discard-tile" aria-hidden="true">
              <span>◇</span>
            </div>
          )}
          <strong className="pile-count">{discardPileCount}</strong>
        </div>
      </div>
    </section>
  );
}
