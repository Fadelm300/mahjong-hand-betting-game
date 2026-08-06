import type { NumberRank, Tile } from "../types/game";

const CHINESE_NUMBER: Record<NumberRank, string> = {
  1: "一",
  2: "二",
  3: "三",
  4: "四",
  5: "五",
  6: "六",
  7: "七",
  8: "八",
  9: "九",
};

const WIND_GLYPH: Record<
  Extract<Tile, { category: "wind" }>["kind"],
  string
> = {
  east: "東",
  south: "南",
  west: "西",
  north: "北",
};

const DRAGON_GLYPH: Record<
  Extract<Tile, { category: "dragon" }>["kind"],
  string
> = {
  red: "中",
  green: "發",
  white: "白",
};

const SUIT_LABEL: Record<
  Extract<Tile, { category: "number" }>["suit"],
  string
> = {
  characters: "characters",
  bamboo: "bamboo",
  dots: "dots",
};

export function getTileAccessibleLabel(tile: Tile): string {
  if (tile.category === "number") {
    return `${tile.rank} ${SUIT_LABEL[tile.suit]}`;
  }

  if (tile.category === "wind") {
    return `${tile.kind} wind`;
  }

  return `${tile.kind} dragon`;
}

interface MahjongFaceProps {
  readonly tile: Tile;
}

function DotFace({ rank }: { readonly rank: NumberRank }) {
  return (
    <span className="mahjong-dot-grid" data-rank={rank} aria-hidden="true">
      {Array.from({ length: rank }, (_, index) => (
        <span
          key={index}
          className={`mahjong-dot mahjong-dot--${index % 3}`}
        />
      ))}
    </span>
  );
}

function BambooFace({ rank }: { readonly rank: NumberRank }) {
  return (
    <span className="mahjong-bamboo-grid" data-rank={rank} aria-hidden="true">
      {Array.from({ length: rank }, (_, index) => (
        <span key={index} className="mahjong-bamboo-stick">
          <span />
          <span />
        </span>
      ))}
    </span>
  );
}

export function MahjongFace({ tile }: MahjongFaceProps) {
  if (tile.category === "number" && tile.suit === "characters") {
    return (
      <span className="mahjong-character-face" aria-hidden="true">
        <span>{CHINESE_NUMBER[tile.rank]}</span>
        <span>萬</span>
      </span>
    );
  }

  if (tile.category === "number" && tile.suit === "bamboo") {
    return <BambooFace rank={tile.rank} />;
  }

  if (tile.category === "number") {
    return <DotFace rank={tile.rank} />;
  }

  if (tile.category === "wind") {
    return (
      <span className="mahjong-honor-face mahjong-honor-face--wind" aria-hidden="true">
        {WIND_GLYPH[tile.kind]}
      </span>
    );
  }

  return (
    <span
      className={`mahjong-honor-face mahjong-honor-face--dragon-${tile.kind}`}
      aria-hidden="true"
    >
      {DRAGON_GLYPH[tile.kind]}
    </span>
  );
}
