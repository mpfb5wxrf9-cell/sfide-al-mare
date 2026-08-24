import type { ReactNode } from "react";
import clsx from "clsx";

export function Chip({
  children,
  color,
  active,
  onClick,
  size = "md",
}: {
  children: ReactNode;
  color?: string;
  active?: boolean;
  onClick?: () => void;
  size?: "sm" | "md";
}) {
  const isInteractive = Boolean(onClick);
  return (
    <span
      onClick={onClick}
      role={isInteractive ? "button" : undefined}
      tabIndex={isInteractive ? 0 : undefined}
      onKeyDown={
        isInteractive
          ? (e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onClick?.();
              }
            }
          : undefined
      }
      className={clsx(
        "inline-flex items-center gap-1.5 font-medium rounded-full border transition-all duration-150",
        size === "sm" ? "text-xs px-2.5 py-1" : "text-sm px-3 py-1.5",
        isInteractive && "cursor-pointer active:scale-95",
        active
          ? "border-transparent"
          : "border-[var(--color-border-hi)] bg-white/[0.03] text-[var(--color-sand-dim)] hover:text-[var(--color-sand)]"
      )}
      style={
        active
          ? { backgroundColor: `${color ?? "var(--color-coral)"}22`, color: color ?? "var(--color-coral-hi)", boxShadow: `inset 0 0 0 1px ${color ?? "var(--color-coral)"}55` }
          : undefined
      }
    >
      {color && (
        <span
          className="w-1.5 h-1.5 rounded-full shrink-0"
          style={{ backgroundColor: color }}
        />
      )}
      {children}
    </span>
  );
}
