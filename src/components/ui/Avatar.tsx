export function Avatar({ name, color, size = 40 }: { name: string; color: string; size?: number }) {
  const initial = name.trim().charAt(0).toUpperCase() || "?";
  return (
    <div
      className="rounded-full flex items-center justify-center font-display font-bold shrink-0"
      style={{
        width: size,
        height: size,
        fontSize: size * 0.4,
        background: `linear-gradient(155deg, ${color}33, ${color}18)`,
        color,
        boxShadow: `inset 0 0 0 1.5px ${color}55`,
      }}
      aria-hidden="true"
    >
      {initial}
    </div>
  );
}
