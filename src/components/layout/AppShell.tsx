import type { ReactNode } from "react";
import { ClockCounterClockwise, GearSix, ListChecks, SunHorizon, Users } from "@phosphor-icons/react";
import clsx from "clsx";
import type { Tab } from "../../lib/nav";
import { TABS } from "../../lib/nav";
import { BackgroundAmbient } from "./BackgroundAmbient";

const ICONS: Record<Tab, typeof SunHorizon> = {
  today: SunHorizon,
  challenges: ListChecks,
  people: Users,
  history: ClockCounterClockwise,
  settings: GearSix,
};

export function AppShell({
  active,
  onChange,
  groupName,
  children,
}: {
  active: Tab;
  onChange: (t: Tab) => void;
  groupName: string;
  children: ReactNode;
}) {
  return (
    <div className="min-h-dvh flex flex-col md:flex-row">
      <BackgroundAmbient />

      {/* Desktop / tablet sidebar */}
      <aside className="hidden md:flex flex-col w-64 shrink-0 border-r border-[var(--color-border)] px-5 pb-7 pt-[max(1.75rem,env(safe-area-inset-top))] gap-8">
        <div className="flex items-center gap-2.5 px-2">
          <span className="w-9 h-9 rounded-xl bg-gradient-to-br from-[var(--color-coral)] to-[var(--color-berry)] flex items-center justify-center font-display font-black text-[var(--color-ink)]">
            S
          </span>
          <div className="min-w-0">
            <p className="font-display font-bold text-[15px] leading-tight truncate">{groupName}</p>
            <p className="text-xs text-[var(--color-mute)]">Sfide al Mare</p>
          </div>
        </div>
        <nav className="flex flex-col gap-1">
          {TABS.map((tab) => {
            const Icon = ICONS[tab.id];
            const isActive = active === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => onChange(tab.id)}
                className={clsx(
                  "flex items-center gap-3 px-3.5 py-2.5 rounded-2xl text-[15px] font-medium transition-all cursor-pointer",
                  isActive
                    ? "bg-white/[0.06] text-[var(--color-sand)]"
                    : "text-[var(--color-mute)] hover:text-[var(--color-sand-dim)] hover:bg-white/[0.03]"
                )}
              >
                <Icon size={20} weight={isActive ? "fill" : "regular"} color={isActive ? "var(--color-coral)" : undefined} />
                {tab.label}
              </button>
            );
          })}
        </nav>
      </aside>

      <div className="flex-1 flex flex-col min-w-0">
        <main className="flex-1 pb-28 md:pb-10 px-5 sm:px-7 md:px-10 pt-[max(1.5rem,env(safe-area-inset-top))] md:pt-10 max-w-3xl w-full mx-auto md:mx-0">
          {children}
        </main>
      </div>

      {/* Mobile bottom tab bar */}
      <nav
        className="md:hidden fixed bottom-0 left-0 right-0 z-30 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-2 bg-gradient-to-t from-[var(--color-bg)] via-[var(--color-bg)]/95 to-transparent"
        aria-label="Navigazione principale"
      >
        <div className="flex items-center justify-between bg-[var(--color-surface)]/95 backdrop-blur-xl border border-[var(--color-border-hi)] rounded-[1.6rem] px-2 py-2 shadow-[0_12px_40px_-12px_rgba(0,0,0,0.6)]">
          {TABS.map((tab) => {
            const Icon = ICONS[tab.id];
            const isActive = active === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => onChange(tab.id)}
                aria-current={isActive ? "page" : undefined}
                className="flex flex-col items-center justify-center gap-1 flex-1 py-1.5 rounded-2xl cursor-pointer active:scale-95 transition-transform min-w-11 min-h-11"
              >
                <Icon
                  size={22}
                  weight={isActive ? "fill" : "regular"}
                  color={isActive ? "var(--color-coral)" : "var(--color-mute)"}
                />
                <span
                  className="text-[10.5px] font-medium"
                  style={{ color: isActive ? "var(--color-coral-hi)" : "var(--color-mute)" }}
                >
                  {tab.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
