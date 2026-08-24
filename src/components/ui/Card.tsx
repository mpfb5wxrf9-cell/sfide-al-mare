import type { HTMLAttributes, ReactNode } from "react";
import clsx from "clsx";

interface Props extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  glow?: "coral" | "teal" | "none";
}

export function Card({ children, glow = "none", className, ...rest }: Props) {
  return (
    <div
      className={clsx(
        "rounded-3xl border border-[var(--color-border)] bg-[var(--color-surface)]/90 backdrop-blur-xl shadow-[var(--shadow-card)]",
        glow === "coral" && "shadow-[var(--shadow-glow-coral)]",
        glow === "teal" && "shadow-[var(--shadow-glow-teal)]",
        className
      )}
      {...rest}
    >
      {children}
    </div>
  );
}
