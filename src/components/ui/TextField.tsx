import { type InputHTMLAttributes, forwardRef } from "react";
import clsx from "clsx";

interface Props extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
}

export const TextField = forwardRef<HTMLInputElement, Props>(function TextField(
  { label, className, id, ...rest },
  ref
) {
  return (
    <label className="block">
      {label && (
        <span className="block mb-1.5 text-sm font-medium text-[var(--color-sand-dim)]">{label}</span>
      )}
      <input
        ref={ref}
        id={id}
        className={clsx(
          "w-full rounded-2xl bg-[var(--color-surface)] border border-[var(--color-border-hi)] px-4 py-3 text-[15px] text-[var(--color-sand)]",
          "placeholder:text-[var(--color-mute)] outline-none transition-all duration-150",
          "focus:border-[var(--color-coral)]/60 focus:ring-2 focus:ring-[var(--color-coral)]/25",
          className
        )}
        {...rest}
      />
    </label>
  );
});
