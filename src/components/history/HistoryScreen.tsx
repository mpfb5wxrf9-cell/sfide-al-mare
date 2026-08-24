import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CaretDown, ClockCounterClockwise } from "@phosphor-icons/react";
import { useAppStore } from "../../store/useAppStore";
import { formatDateShortIt, todayKey } from "../../lib/date";
import { EmptyState } from "../ui/EmptyState";
import { Card } from "../ui/Card";
import { Avatar } from "../ui/Avatar";

export function HistoryScreen() {
  const draws = useAppStore((s) => s.draws);
  const [expanded, setExpanded] = useState<string | null>(null);

  const dates = useMemo(
    () => Object.keys(draws).filter((d) => d !== todayKey()).sort((a, b) => (a < b ? 1 : -1)),
    [draws]
  );

  return (
    <div className="pb-6">
      <header className="mb-6">
        <h1 className="font-display text-2xl sm:text-3xl font-black mb-1">Storico</h1>
        <p className="text-sm text-[var(--color-mute)]">Le giornate di sfide passate</p>
      </header>

      {dates.length === 0 && (
        <EmptyState
          icon={<ClockCounterClockwise size={26} weight="bold" />}
          title="Ancora nessuna giornata"
          description="Dopo la prima estrazione, qui troverai lo storico di tutte le sfide completate."
        />
      )}

      <div className="flex flex-col gap-3">
        {dates.map((date) => {
          const draw = draws[date];
          const total = draw.assignments.reduce((n, a) => n + a.items.length, 0);
          const done = draw.assignments.reduce((n, a) => n + a.items.filter((i) => i.done).length, 0);
          const isOpen = expanded === date;
          const pct = total > 0 ? Math.round((done / total) * 100) : 0;

          return (
            <Card key={date} className="overflow-hidden">
              <button
                onClick={() => setExpanded(isOpen ? null : date)}
                className="w-full flex items-center gap-3 px-4 sm:px-5 py-4 text-left cursor-pointer"
              >
                <div className="flex-1 min-w-0">
                  <p className="font-display font-bold capitalize">{formatDateShortIt(date)}</p>
                  <p className="text-xs text-[var(--color-mute)] mt-0.5">
                    {done}/{total} sfide completate · {pct}%
                  </p>
                </div>
                <div className="w-20 h-1.5 rounded-full bg-white/5 overflow-hidden shrink-0 hidden sm:block">
                  <div
                    className="h-full rounded-full"
                    style={{ width: `${pct}%`, backgroundColor: pct === 100 ? "var(--color-success)" : "var(--color-coral)" }}
                  />
                </div>
                <motion.span animate={{ rotate: isOpen ? 180 : 0 }} className="text-[var(--color-mute)]">
                  <CaretDown size={16} weight="bold" />
                </motion.span>
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="px-4 sm:px-5 pb-4 flex flex-col gap-3 border-t border-[var(--color-border)] pt-4">
                      {draw.assignments.map((a) => (
                        <div key={a.personId} className="flex items-start gap-3">
                          <Avatar name={a.personName} color={a.personColor} size={28} />
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium mb-1">{a.personName}</p>
                            {a.items.map((it) => (
                              <p
                                key={it.challenge.id}
                                className="text-[13px] leading-snug mb-0.5"
                                style={{
                                  color: it.done ? "var(--color-sand-dim)" : "var(--color-mute)",
                                  textDecoration: it.done ? "line-through" : "none",
                                }}
                              >
                                {it.done ? "✓ " : "· "}
                                {it.challenge.text}
                              </p>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
