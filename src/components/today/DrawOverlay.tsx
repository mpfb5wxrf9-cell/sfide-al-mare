import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Confetti } from "@phosphor-icons/react";
import type { Assignment, Challenge, DailyDraw } from "../../types";
import { buildReelStrip } from "../../lib/draw";
import { Avatar } from "../ui/Avatar";
import { Button } from "../ui/Button";
import { SlotReel } from "./SlotReel";

interface ReelSpec {
  personId: string;
  personName: string;
  personColor: string;
  slotIndex: number;
  strip: Challenge[];
  duration: number;
}

export function DrawOverlay({
  draw,
  challengePool,
  onDone,
}: {
  draw: DailyDraw;
  challengePool: Challenge[];
  onDone: () => void;
}) {
  const reelSpecs = useMemo<ReelSpec[]>(() => {
    const specs: ReelSpec[] = [];
    let i = 0;
    for (const a of draw.assignments) {
      a.items.forEach((item, slotIndex) => {
        const target: Challenge = {
          id: item.challenge.id,
          text: item.challenge.text,
          category: item.challenge.category,
          active: true,
          createdAt: 0,
        };
        specs.push({
          personId: a.personId,
          personName: a.personName,
          personColor: a.personColor,
          slotIndex,
          strip: buildReelStrip(target, challengePool.length ? challengePool : [target]),
          duration: 2.1 + i * 0.16,
        });
        i++;
      });
    }
    return specs;
  }, [draw, challengePool]);

  const [settledCount, setSettledCount] = useState(0);
  const allSettled = settledCount >= reelSpecs.length;

  const byPerson = useMemo(() => {
    const map = new Map<string, { a: Assignment; specs: ReelSpec[] }>();
    for (const a of draw.assignments) {
      map.set(
        a.personId,
        { a, specs: reelSpecs.filter((r) => r.personId === a.personId) }
      );
    }
    return [...map.values()];
  }, [draw, reelSpecs]);

  return (
    <div className="fixed inset-0 z-50 bg-[var(--color-bg)] overflow-y-auto">
      <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[560px] h-[560px] rounded-full bg-[var(--color-coral)]/14 blur-[140px] pointer-events-none" />
      <div className="relative max-w-2xl mx-auto px-5 sm:px-8 pt-[max(2.5rem,env(safe-area-inset-top))] pb-32">
        <div className="text-center mb-8">
          <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[var(--color-coral-hi)] mb-2">
            {allSettled ? "Sfide del giorno" : "Estrazione in corso"}
          </p>
          <h1 className="font-display text-2xl sm:text-3xl font-black">
            {allSettled ? "Ecco cosa vi aspetta oggi" : "Le ruote stanno girando..."}
          </h1>
        </div>

        <div className="flex flex-col gap-5">
          {byPerson.map(({ a, specs }, pi) => (
            <motion.div
              key={a.personId}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: pi * 0.05, duration: 0.4 }}
              className="rounded-3xl border border-[var(--color-border)] bg-[var(--color-surface)]/70 backdrop-blur-xl p-4 sm:p-5"
            >
              <div className="flex items-center gap-3 mb-3.5">
                <Avatar name={a.personName} color={a.personColor} size={34} />
                <span className="font-display font-bold">{a.personName}</span>
              </div>
              <div className={specs.length > 1 ? "grid grid-cols-2 sm:grid-cols-3 gap-3" : ""}>
                {specs.map((spec) => (
                  <SlotReel
                    key={`${spec.personId}-${spec.slotIndex}`}
                    strip={spec.strip}
                    duration={spec.duration}
                    accent={a.personColor}
                    onSettled={() => setSettledCount((c) => c + 1)}
                  />
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="fixed bottom-0 left-0 right-0 px-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-10 bg-gradient-to-t from-[var(--color-bg)] via-[var(--color-bg)] to-transparent">
        <div className="max-w-2xl mx-auto">
          {allSettled ? (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
              <Button size="lg" fullWidth onClick={onDone}>
                <Confetti size={19} weight="fill" />
                Vai alle sfide di oggi
                <ArrowRight size={18} weight="bold" />
              </Button>
            </motion.div>
          ) : (
            <p className="text-center text-sm text-[var(--color-mute)]">
              {settledCount}/{reelSpecs.length} sfide assegnate
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
