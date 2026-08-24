import { type ButtonHTMLAttributes, type ReactNode, forwardRef } from "react";
import clsx from "clsx";

type Variant = "primary" | "secondary" | "ghost" | "danger";
type Size = "md" | "lg" | "sm";

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  icon?: ReactNode;
  fullWidth?: boolean;
}

const variantClasses: Record<Variant, string> = {
  primary:
    "bg-gradient-to-br from-[var(--color-coral-hi)] to-[var(--color-coral)] text-[var(--color-ink)] shadow-[var(--shadow-glow-coral)] hover:brightness-105",
  secondary:
    "bg-[var(--color-surface-hi)] text-[var(--color-sand)] border border-[var(--color-border-hi)] hover:bg-[var(--color-surface-hi)]/80",
  ghost: "bg-transparent text-[var(--color-sand-dim)] hover:text-[var(--color-sand)] hover:bg-white/5",
  danger: "bg-[var(--color-danger)]/15 text-[var(--color-danger)] border border-[var(--color-danger)]/30 hover:bg-[var(--color-danger)]/25",
};

const sizeClasses: Record<Size, string> = {
  sm: "text-sm px-3.5 py-2 rounded-xl gap-1.5",
  md: "text-[15px] px-5 py-3 rounded-2xl gap-2",
  lg: "text-base px-7 py-4 rounded-[1.4rem] gap-2.5",
};

export const Button = forwardRef<HTMLButtonElement, Props>(function Button(
  { variant = "primary", size = "md", icon, fullWidth, className, children, disabled, ...rest },
  ref
) {
  return (
    <button
      ref={ref}
      disabled={disabled}
      className={clsx(
        "font-display font-semibold inline-flex items-center justify-center transition-all duration-200 active:scale-[0.97] cursor-pointer select-none",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-coral)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-bg)]",
        "disabled:opacity-40 disabled:cursor-not-allowed disabled:active:scale-100 disabled:shadow-none",
        variantClasses[variant],
        sizeClasses[size],
        fullWidth && "w-full",
        className
      )}
      {...rest}
    >
      {icon}
      {children}
    </button>
  );
});
