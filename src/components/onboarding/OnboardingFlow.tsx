import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, Plus, Sparkle, Users, Waves, X } from "@phosphor-icons/react";
import { useAppStore } from "../../store/useAppStore";
import { Button } from "../ui/Button";
import { TextField } from "../ui/TextField";
import { Stepper } from "../ui/Stepper";
import { Toggle } from "../ui/Toggle";
import { Avatar } from "../ui/Avatar";
import { nextPersonColor } from "../../lib/colors";
import { BackgroundAmbient } from "../layout/BackgroundAmbient";

const STEPS = ["intro", "group", "people", "rules", "review"] as const;
type Step = (typeof STEPS)[number];

export function OnboardingFlow() {
  const completeOnboarding = useAppStore((s) => s.completeOnboarding);
  const [step, setStep] = useState<Step>("intro");
  const [groupName, setGroupName] = useState("");
  const [people, setPeople] = useState<string[]>([]);
  const [personInput, setPersonInput] = useState("");
  const [challengesPerPerson, setChallengesPerPerson] = useState(1);
  const [avoidSameDayRepeats, setAvoidSameDayRepeats] = useState(true);

  const idx = STEPS.indexOf(step);

  function addPerson() {
    const trimmed = personInput.trim();
    if (!trimmed) return;
    setPeople((p) => [...p, trimmed]);
    setPersonInput("");
  }

  function goNext() {
    const next = STEPS[idx + 1];
    if (next) setStep(next);
  }
  function goBack() {
    const prev = STEPS[idx - 1];
    if (prev) setStep(prev);
  }

  function finish() {
    completeOnboarding(groupName, people, { challengesPerPerson, avoidSameDayRepeats });
  }

  const canProceed =
    (step === "group" && groupName.trim().length > 0) ||
    (step === "people" && people.length > 0) ||
    step === "intro" ||
    step === "rules" ||
    step === "review";

  return (
    <div className="min-h-dvh flex flex-col relative">
      <BackgroundAmbient />
      {step !== "intro" && (
        <div className="px-6 pt-[max(1.5rem,env(safe-area-inset-top))] flex items-center gap-3">
          <button
            onClick={goBack}
            className="w-9 h-9 rounded-full bg-white/5 flex items-center justify-center cursor-pointer active:scale-90 transition-transform"
            aria-label="Indietro"
          >
            <ArrowLeft size={17} />
          </button>
          <div className="flex-1 flex gap-1.5">
            {STEPS.slice(1).map((s, i) => (
              <div
                key={s}
                className="h-1 flex-1 rounded-full transition-colors duration-300"
                style={{ backgroundColor: i <= idx - 1 ? "var(--color-coral)" : "rgba(255,255,255,0.08)" }}
              />
            ))}
          </div>
        </div>
      )}

      <div className="flex-1 flex flex-col justify-center px-6 py-10 max-w-md w-full mx-auto">
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -24 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
          >
            {step === "intro" && (
              <div className="text-center">
                <div className="w-20 h-20 mx-auto rounded-[1.8rem] bg-gradient-to-br from-[var(--color-coral)] to-[var(--color-berry)] flex items-center justify-center mb-7 shadow-[var(--shadow-glow-coral)]">
                  <Waves size={36} weight="bold" color="var(--color-ink)" />
                </div>
                <h1 className="font-display text-[2rem] leading-[1.05] font-black mb-3">
                  Sfide<br /><span className="text-[var(--color-coral-hi)]">al Mare</span>
                </h1>
                <p className="text-[var(--color-sand-dim)] text-[15px] leading-relaxed mb-10">
                  Ogni giorno una sfida diversa per ogni persona del gruppo. Estrai, scopri, completa.
                </p>
                <Button size="lg" fullWidth onClick={() => setStep("group")}>
                  Inizia <ArrowRight size={18} weight="bold" />
                </Button>
              </div>
            )}

            {step === "group" && (
              <div>
                <Sparkle size={26} weight="fill" color="var(--color-gold)" className="mb-4" />
                <h2 className="font-display text-2xl font-bold mb-2">Come si chiama il gruppo?</h2>
                <p className="text-[var(--color-mute)] text-sm mb-6">Sarà il nome della vostra squadra estiva.</p>
                <TextField
                  autoFocus
                  placeholder="Es. Squadra Estate 2026"
                  value={groupName}
                  onChange={(e) => setGroupName(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && canProceed && goNext()}
                />
              </div>
            )}

            {step === "people" && (
              <div>
                <Users size={26} weight="fill" color="var(--color-teal)" className="mb-4" />
                <h2 className="font-display text-2xl font-bold mb-2">Chi partecipa?</h2>
                <p className="text-[var(--color-mute)] text-sm mb-6">Aggiungi tutte le persone del gruppo.</p>
                <div className="flex gap-2 mb-4">
                  <TextField
                    autoFocus
                    placeholder="Nome"
                    value={personInput}
                    onChange={(e) => setPersonInput(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && addPerson()}
                  />
                  <Button size="md" onClick={addPerson} aria-label="Aggiungi persona">
                    <Plus size={18} weight="bold" />
                  </Button>
                </div>
                <div className="flex flex-col gap-2 max-h-64 overflow-y-auto">
                  {people.map((name, i) => (
                    <div
                      key={i}
                      className="flex items-center gap-3 bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl px-3.5 py-2.5"
                    >
                      <Avatar name={name} color={nextPersonColor(i)} size={32} />
                      <span className="flex-1 text-[15px]">{name}</span>
                      <button
                        onClick={() => setPeople((p) => p.filter((_, idx2) => idx2 !== i))}
                        className="w-7 h-7 rounded-full flex items-center justify-center text-[var(--color-mute)] hover:text-[var(--color-danger)] cursor-pointer"
                        aria-label={`Rimuovi ${name}`}
                      >
                        <X size={14} weight="bold" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {step === "rules" && (
              <div>
                <h2 className="font-display text-2xl font-bold mb-2">Quante sfide al giorno?</h2>
                <p className="text-[var(--color-mute)] text-sm mb-6">Per ogni persona, ogni giorno. Potrai cambiarlo quando vuoi.</p>
                <div className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl px-4 py-4 mb-4">
                  <Stepper label="Sfide a testa" value={challengesPerPerson} onChange={setChallengesPerPerson} min={1} max={5} />
                </div>
                <div className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl px-4 py-4">
                  <Toggle
                    label="Evita ripetizioni"
                    description="Nello stesso giorno, sfide diverse tra le persone quando possibile"
                    checked={avoidSameDayRepeats}
                    onChange={setAvoidSameDayRepeats}
                  />
                </div>
              </div>
            )}

            {step === "review" && (
              <div>
                <h2 className="font-display text-2xl font-bold mb-6">Tutto pronto</h2>
                <div className="flex flex-col gap-3 mb-8">
                  <div className="flex items-center justify-between bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl px-4 py-3.5">
                    <span className="text-sm text-[var(--color-mute)]">Gruppo</span>
                    <span className="font-display font-bold">{groupName}</span>
                  </div>
                  <div className="flex items-center justify-between bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl px-4 py-3.5">
                    <span className="text-sm text-[var(--color-mute)]">Partecipanti</span>
                    <span className="font-display font-bold">{people.length}</span>
                  </div>
                  <div className="flex items-center justify-between bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl px-4 py-3.5">
                    <span className="text-sm text-[var(--color-mute)]">Sfide al giorno a testa</span>
                    <span className="font-display font-bold">{challengesPerPerson}</span>
                  </div>
                </div>
                <p className="text-xs text-[var(--color-mute)] leading-relaxed mb-6">
                  Abbiamo già inserito un mazzo di sfide di partenza: potrai modificarle, aggiungerne altre o rimuoverle in qualsiasi momento dalla sezione Sfide.
                </p>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {step !== "intro" && (
        <div className="px-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] max-w-md w-full mx-auto">
          <Button size="lg" fullWidth disabled={!canProceed} onClick={step === "review" ? finish : goNext}>
            {step === "review" ? "Crea il gruppo" : "Continua"}
            {step !== "review" && <ArrowRight size={18} weight="bold" />}
          </Button>
        </div>
      )}
    </div>
  );
}
