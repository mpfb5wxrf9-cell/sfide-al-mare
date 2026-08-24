import { Minus, Plus } from "@phosphor-icons/react";
import { IconButton } from "./IconButton";

export function Stepper({
  value,
  onChange,
  min = 1,
  max = 5,
  label,
}: {
  value: number;
  onChange: (v: number) => void;
  min?: number;
  max?: number;
  label?: string;
}) {
  return (
    <div className="flex items-center justify-between gap-4">
      {label && <span className="text-[15px] text-[var(--color-sand)]">{label}</span>}
      <div className="flex items-center gap-3 bg-[var(--color-surface)] border border-[var(--color-border-hi)] rounded-full px-2 py-1.5">
        <IconButton
          size={32}
          onClick={() => onChange(Math.max(min, value - 1))}
          disabled={value <= min}
          aria-label="Diminuisci"
        >
          <Minus size={15} weight="bold" />
        </IconButton>
        <span className="w-6 text-center font-display font-bold text-lg tabular-nums">{value}</span>
        <IconButton
          size={32}
          onClick={() => onChange(Math.min(max, value + 1))}
          disabled={value >= max}
          aria-label="Aumenta"
        >
          <Plus size={15} weight="bold" />
        </IconButton>
      </div>
    </div>
  );
}
