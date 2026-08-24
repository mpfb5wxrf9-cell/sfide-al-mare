import type { ReactNode } from "react";

export function EmptyState({
  icon,
  title,
  description,
  action,
}: {
  icon: ReactNode;
  title: string;
  description: string;
  action?: ReactNode;
}) {
  return (
    <div className="flex flex-col items-center text-center py-16 px-6">
      <div className="w-16 h-16 rounded-3xl bg-white/5 border border-[var(--color-border-hi)] flex items-center justify-center mb-5 text-[var(--color-coral)]">
        {icon}
      </div>
      <h3 className="font-display font-bold text-lg mb-1.5">{title}</h3>
      <p className="text-sm text-[var(--color-mute)] max-w-xs leading-relaxed mb-6">{description}</p>
      {action}
    </div>
  );
}
