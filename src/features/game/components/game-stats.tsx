import { RULES_FROM_ASSESSMENT } from "../config/game-rules";

interface GameStatsProps {
  readonly total: number | null;
  readonly score: number;
  readonly round: number;
  readonly exhaustionCount: number;
}

interface StatItemProps {
  readonly label: string;
  readonly value: string | number;
}

function StatItem({ label, value }: StatItemProps) {
  return (
    <div className="game-stat-item">
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}

export function GameStats({
  total,
  score,
  round,
  exhaustionCount,
}: GameStatsProps) {
  return (
    <section
      className="game-stats"
      aria-label="Current game statistics"
    >
      <StatItem label="Total" value={total ?? "—"} />
      <StatItem label="Score" value={score} />
      <StatItem label="Round" value={round} />

      <StatItem
        label="Reshuffles"
        value={`${exhaustionCount}/${RULES_FROM_ASSESSMENT.maximumDrawPileExhaustions}`}
      />
    </section>
  );
}