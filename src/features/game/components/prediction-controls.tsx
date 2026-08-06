import Image from "next/image";

import emeraldButton from "@/assets/MahjongButtonEmerald.webp";
import rubyButton from "@/assets/MahjongButtonRuby.webp";

interface PredictionControlsProps {
  readonly currentHandValue: number | null;
  readonly disabled: boolean;
  readonly onPredictHigher: () => void;
  readonly onPredictLower: () => void;
}

export function PredictionControls({
  currentHandValue,
  disabled,
  onPredictHigher,
  onPredictLower,
}: PredictionControlsProps) {
  return (
    <section className="prediction-controls" aria-label="Make a prediction">
      <p className="prediction-question">
        Will the next hand be higher or lower than{" "}
        <strong>{currentHandValue ?? "—"}</strong>?
      </p>

      <div className="prediction-button-grid">
        <button
          type="button"
          disabled={disabled}
          onClick={onPredictHigher}
          className="prediction-button"
        >
          <Image
            src={emeraldButton}
            alt=""
            fill
            loading="eager"
            unoptimized
            sizes="(max-width: 500px) 100vw, 50vw"
            className="prediction-button-art"
            draggable={false}
          />

          <span className="prediction-button-label">Higher</span>

        <span
            className="prediction-arrow prediction-arrow--up"
            aria-hidden="true"
          />
        </button>

        <span className="prediction-divider" aria-hidden="true" />

        <button
          type="button"
          disabled={disabled}
          onClick={onPredictLower}
          className="prediction-button"
        >
          <Image
            src={rubyButton}
            alt=""
            fill
            loading="eager"
            unoptimized
            sizes="(max-width: 500px) 100vw, 50vw"
            className="prediction-button-art"
            draggable={false}
          />

          <span className="prediction-button-label">Lower</span>

         <span
                className="prediction-arrow prediction-arrow--down"
                aria-hidden="true"
              />
        </button>
      </div>
    </section>
  );
}