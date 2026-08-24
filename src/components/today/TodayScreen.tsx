import { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle, SunHorizon, Users, Waves } from "@phosphor-icons/react";
import { useAppStore } from "../../store/useAppStore";
import { todayKey, formatDateLongIt } from "../../lib/date";
import { Button } from "../ui/Button";
import { EmptyState } from "../ui/EmptyState";
import { DrawOverlay } from "./DrawOverlay";
import { PersonResultCard } from "./PersonResultCard";

export function TodayScreen() {
  const people = useAppStore((s) => s.people);
  const challenges = useAppStore((s) => s.challenges);
  const settings = useAppStore((s) => s.settings);
  const groupName = useAppStore((s) => s.groupName);
  const draws = useAppStore((s) => s.draws);
  const drawForToday = useAppStore((s) => s.drawForToday);
  const toggleChallengeDone = useAppStore((s) => s.toggleChallengeDone);

  const date = todayKey();
  const draw = draws[date];
  const [showOverlay, setShowOverlay] = useState(false);

  const activeChallenges = challenges.filter((c) => c.active);
  const canDraw = people.length > 0 && activeChallenges.length > 0;

  function handleDraw() {
    drawForToday();
    setShowOverlay(true);
  }

  const totalItems = draw?.assignments.reduce((n, a) => n + a.items.length, 0) ?? 0;
  const doneItems = draw?.assignments.reduce((n, a) => n + a.items.filter((i) => i.done).length, 0) ?? 0;

  return (
    <div className="pb-6">
      <header className="mb-7">
        <p className="text-sm text-[var(--color-mute)] mb-1 capitalize">{formatDateLongIt(date)}</p>
        <h1 className="font-display text-2xl sm:text-3xl font-black">{groupName}</h1>
      </header>

      {!canDraw && (
        <EmptyState
          icon={<Users size={26} weight="bold" />}
          title={people.length === 0 ? "Aggiungi il gruppo" : "Aggiungi qualche sfida"}
          description={
            people.length === 0
              ? "Vai su Gruppo per aggiungere le persone che parteciperanno alle sfide."
              : "Vai su Sfide per creare il mazzo di sfide da estrarre ogni giorno."
          }
        />
      )}

      {canDraw && !draw && (
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="rounded-[2rem] border border-[var(--color-border-hi)] bg-gradient-to-b from-[var(--color-surface-hi)] to-[var(--color-surface)] p-7 sm:p-9 text-center overflow-hidden relative"
        >
          <div className="absolute inset-0 opacity-40" style={{ background: "radial-gradient(circle at 50% 0%, var(--color-coral)/25, transparent 60%)" }} />
          <div className="relative">
            <div className="w-16 h-16 mx-auto rounded-3xl bg-gradient-to-br from-[var(--color-coral)] to-[var(--color-berry)] flex items-center justify-center mb-5 shadow-[var(--shadow-glow-coral)]">
              <Waves size={28} weight="bold" color="var(--color-ink)" />
            </div>
            <h2 className="font-display text-xl font-bold mb-2">Pronti per le sfide di oggi?</h2>
            <p className="text-sm text-[var(--color-sand-dim)] mb-7 max-w-xs mx-auto leading-relaxed">
              {people.length} {people.length === 1 ? "persona" : "persone"} · {settings.challengesPerPerson}{" "}
              {settings.challengesPerPerson === 1 ? "sfida a testa" : "sfide a testa"}
            </p>
            <Button size="lg" fullWidth onClick={handleDraw}>
              <SunHorizon size={19} weight="bold" />
              Estrai le sfide di oggi
            </Button>
            <p className="text-xs text-[var(--color-mute)] mt-4">Puoi estrarre una sola volta al giorno</p>
          </div>
        </motion.div>
      )}

      {canDraw && draw && !showOverlay && (
        <div>
          <div className="flex items-center gap-2.5 mb-5 px-1">
            <CheckCircle size={18} weight="fill" color="var(--color-success)" />
            <p className="text-sm text-[var(--color-sand-dim)]">
              {doneItems}/{totalItems} sfide completate oggi
            </p>
          </div>
          <div className="flex flex-col gap-4">
            {draw.assignments.map((a) => (
              <PersonResultCard
                key={a.personId}
                assignment={a}
                onToggle={(challengeId) => toggleChallengeDone(date, a.personId, challengeId)}
              />
            ))}
          </div>
        </div>
      )}

      {draw && showOverlay && (
        <DrawOverlay draw={draw} challengePool={activeChallenges} onDone={() => setShowOverlay(false)} />
      )}
    </div>
  );
}
