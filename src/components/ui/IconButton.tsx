import { type ButtonHTMLAttributes, type ReactNode, forwardRef } from "react";
import clsx from "clsx";

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: "default" | "danger" | "active";
  size?: number;
}

export const IconButton = forwardRef<HTMLButtonElement, Props>(function IconButton(
  { children, variant = "default", size = 40, className, ...rest },
  ref
) {
  return (
    <button
      ref={ref}
      style={{ width: size, height: size }}
      className={clsx(
        "inline-flex items-center justify-center rounded-full transition-all duration-200 active:scale-90 cursor-pointer shrink-0",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-coral)]",
        variant === "default" && "bg-white/5 text-[var(--color-sand-dim)] hover:bg-white/10 hover:text-[var(--color-sand)]",
        variant === "danger" && "bg-[var(--color-danger)]/10 text-[var(--color-danger)] hover:bg-[var(--color-danger)]/20",
        variant === "active" && "bg-[var(--color-coral)]/15 text-[var(--color-coral-hi)]",
        className
      )}
      {...rest}
    >
      {children}
    </button>
  );
});
