"use client";

import { useEffect, useRef, useState } from "react";

import type { RoundHistoryEntry } from "../state/game-state";
import { TileCard } from "./tile-card";

interface HistoryPanelProps {
  readonly history: readonly RoundHistoryEntry[];
}

export function HistoryPanel({ history }: HistoryPanelProps) {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [selectedRoundNumber, setSelectedRoundNumber] = useState<number | null>(
    null,
  );
  const visibleHistory = history.slice(-8);
  const latestEntry = history[history.length - 1] ?? null;
  const selectedEntry =
    history.find((entry) => entry.roundNumber === selectedRoundNumber) ??
    latestEntry ??
    null;

  const scrollToLatest = () => {
    const scrollContainer = scrollContainerRef.current;

    if (!scrollContainer) {
      return;
    }

    scrollContainer.scrollTo({
      left: scrollContainer.scrollWidth,
      behavior: "smooth",
    });
  };

  useEffect(() => {
    const animationFrame = window.requestAnimationFrame(() => {
      setSelectedRoundNumber(null);

      const scrollContainer = scrollContainerRef.current;

      if (scrollContainer) {
        scrollContainer.scrollTo({
          left: scrollContainer.scrollWidth,
          behavior: "smooth",
        });
      }
    });

    return () => window.cancelAnimationFrame(animationFrame);
  }, [history.length]);

  return (
    <section className="history-panel" aria-labelledby="history-title">
      <div className="history-heading-row">
        <div>
          <p className="game-section-kicker">Previous hands</p>
          <h2 id="history-title">Game History</h2>
        </div>

        {selectedRoundNumber !== null &&
          selectedRoundNumber !== latestEntry?.roundNumber && (
          <button
            type="button"
            onClick={() => {
              setSelectedRoundNumber(null);
              scrollToLatest();
            }}
            className="history-latest-button"
          >
            Latest
          </button>
          )}
      </div>

      {visibleHistory.length === 0 ? (
        <div className="history-empty-state">
          <div aria-hidden="true">
            {Array.from({ length: 4 }, (_, index) => (
              <span key={index}>◇</span>
            ))}
          </div>
          <p>Your played hands will appear here.</p>
        </div>
      ) : (
        <>
          <div
            ref={scrollContainerRef}
            className="history-scroll"
            tabIndex={0}
            aria-label="Played rounds"
          >
            {visibleHistory.map((entry) => {
              const isSelected = entry.roundNumber === selectedEntry?.roundNumber;
              const isLatest = entry.roundNumber === latestEntry?.roundNumber;

              return (
                <button
                  type="button"
                  key={entry.roundNumber}
                  onClick={() => setSelectedRoundNumber(entry.roundNumber)}
                  className={`history-hand ${isSelected ? "history-hand--selected" : ""} ${isLatest ? "history-hand--latest" : ""}`}
                  aria-pressed={isSelected}
                  aria-label={`View round ${entry.roundNumber}`}
                >
                  <span className="history-round-number">Round {entry.roundNumber}</span>
                  <span className="history-tile-row" aria-hidden="true">
                    {entry.resolution.settledHand.map((tile, index) => (
                      <TileCard
                        key={tile.id}
                        tile={tile}
                        index={index}
                        variant="compact"
                      />
                    ))}
                  </span>
                  <span
                    className={`history-outcome history-outcome--${entry.resolution.prediction.outcome}`}
                  >
                    {entry.resolution.prediction.outcome}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="history-timeline" aria-hidden="true">
            <span />
            {visibleHistory.map((entry) => (
              <i
                key={entry.roundNumber}
                className={
                  entry.roundNumber === selectedEntry?.roundNumber
                    ? "history-timeline-marker--active"
                    : ""
                }
              />
            ))}
          </div>

          {selectedEntry && (
            <p className="history-detail" aria-live="polite">
              Round {selectedEntry.roundNumber} · Predicted{" "}
              <strong>{selectedEntry.resolution.prediction.direction}</strong> ·{" "}
              Revealed {selectedEntry.resolution.revealedHandValue} · Settled{" "}
              {selectedEntry.resolution.settledHandValue}
            </p>
          )}
        </>
      )}
    </section>
  );
}
