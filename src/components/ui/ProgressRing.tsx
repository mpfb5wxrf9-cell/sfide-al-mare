export function ProgressRing({
  value,
  total,
  size = 44,
  stroke = 4,
  color = "var(--color-coral)",
}: {
  value: number;
  total: number;
  size?: number;
  stroke?: number;
  color?: string;
}) {
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const pct = total > 0 ? value / total : 0;
  const offset = circumference * (1 - pct);
  const done = total > 0 && value >= total;

  return (
    <div className="relative shrink-0" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="rgba(255,255,255,0.08)"
          strokeWidth={stroke}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={done ? "var(--color-success)" : color}
          strokeWidth={stroke}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          style={{ transition: "stroke-dashoffset 500ms cubic-bezier(0.16,1,0.3,1), stroke 300ms" }}
        />
      </svg>
      <span className="absolute inset-0 flex items-center justify-center text-[11px] font-display font-bold text-[var(--color-sand-dim)]">
        {value}/{total}
      </span>
    </div>
  );
}
