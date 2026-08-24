export function BackgroundAmbient() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none grain">
      <div className="absolute -top-40 -right-32 w-[520px] h-[520px] rounded-full bg-[var(--color-coral)]/18 blur-[120px]" />
      <div className="absolute top-1/3 -left-40 w-[440px] h-[440px] rounded-full bg-[var(--color-teal)]/12 blur-[130px]" />
      <div className="absolute bottom-[-160px] right-1/4 w-[420px] h-[420px] rounded-full bg-[var(--color-gold)]/10 blur-[140px]" />
    </div>
  );
}
