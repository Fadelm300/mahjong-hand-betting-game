import type { ReactNode } from "react";

interface GameBoardProps {
  readonly children: ReactNode;
  readonly onExit?: () => void;
}

function BoardEmblem() {
  return (
    <div className="mahjong-emblem" aria-hidden="true">
      <svg viewBox="0 0 64 64" role="presentation">
        <path d="M32 9 53 32 32 55 11 32 32 9Z" />
        <path d="M20 32h24M32 20v24M23 23l18 18M41 23 23 41" />
        <path d="m32 15 6 9-6 5-6-5 6-9Zm0 34-6-9 6-5 6 5-6 9Z" />
      </svg>
    </div>
  );
}

export function GameBoard({ children, onExit }: GameBoardProps) {
  return (
    <section className="mahjong-board">
      <BoardEmblem />

      {onExit && (
        <button type="button" onClick={onExit} className="mahjong-exit-button">
          <span aria-hidden="true">←</span>
          Exit
        </button>
      )}

      {(["top-left", "top-right", "bottom-left", "bottom-right"] as const).map(
        (position) => (
          <span
            key={position}
            className={`mahjong-board-corner mahjong-board-corner--${position}`}
            aria-hidden="true"
          />
        ),
      )}

      <div className="mahjong-board-inner">{children}</div>
    </section>
  );
}
