export function Toggle({
  checked,
  onChange,
  label,
  description,
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
  label: string;
  description?: string;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className="w-full flex items-center justify-between gap-4 py-1 text-left cursor-pointer"
    >
      <span>
        <span className="block text-[15px] text-[var(--color-sand)]">{label}</span>
        {description && <span className="block text-[13px] text-[var(--color-mute)] mt-0.5">{description}</span>}
      </span>
      <span
        className="relative shrink-0 w-12 h-7 rounded-full transition-colors duration-200"
        style={{ backgroundColor: checked ? "var(--color-coral)" : "rgba(255,255,255,0.1)" }}
      >
        <span
          className="absolute top-0.5 left-0.5 w-6 h-6 rounded-full bg-white shadow-md transition-transform duration-200"
          style={{ transform: checked ? "translateX(20px)" : "translateX(0)" }}
        />
      </span>
    </button>
  );
}
