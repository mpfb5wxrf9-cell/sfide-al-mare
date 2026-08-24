import { useState } from "react";
import { GearSix, Trash } from "@phosphor-icons/react";
import { useAppStore } from "../../store/useAppStore";
import { Stepper } from "../ui/Stepper";
import { Toggle } from "../ui/Toggle";
import { ConfirmDialog } from "../ui/ConfirmDialog";
import { Card } from "../ui/Card";

export function SettingsScreen() {
  const settings = useAppStore((s) => s.settings);
  const updateSettings = useAppStore((s) => s.updateSettings);
  const resetAllData = useAppStore((s) => s.resetAllData);
  const [confirmReset, setConfirmReset] = useState(false);

  return (
    <div className="pb-6">
      <header className="mb-6">
        <h1 className="font-display text-2xl sm:text-3xl font-black mb-1">Impostazioni</h1>
        <p className="text-sm text-[var(--color-mute)]">Regole di estrazione per il gruppo</p>
      </header>

      <div className="flex flex-col gap-4">
        <Card className="p-4">
          <Stepper
            label="Sfide al giorno a testa"
            value={settings.challengesPerPerson}
            onChange={(v) => updateSettings({ challengesPerPerson: v })}
            min={1}
            max={5}
          />
        </Card>

        <Card className="p-4">
          <Toggle
            label="Evita ripetizioni"
            description="Nello stesso giorno, prova a non assegnare la stessa sfida a più persone"
            checked={settings.avoidSameDayRepeats}
            onChange={(v) => updateSettings({ avoidSameDayRepeats: v })}
          />
        </Card>

        <div className="mt-4">
          <p className="text-xs font-semibold tracking-[0.12em] uppercase text-[var(--color-mute)] mb-3 px-1">
            Zona pericolosa
          </p>
          <Card className="p-4 border-[var(--color-danger)]/25">
            <button
              onClick={() => setConfirmReset(true)}
              className="w-full flex items-center gap-3 text-left cursor-pointer"
            >
              <span className="w-10 h-10 rounded-xl bg-[var(--color-danger)]/12 flex items-center justify-center shrink-0">
                <Trash size={17} color="var(--color-danger)" />
              </span>
              <span>
                <span className="block text-[15px] text-[var(--color-danger)] font-medium">Cancella tutti i dati</span>
                <span className="block text-[13px] text-[var(--color-mute)] mt-0.5">
                  Rimuove gruppo, sfide e storico da questo dispositivo
                </span>
              </span>
            </button>
          </Card>
        </div>

        <p className="text-center text-xs text-[var(--color-mute)] mt-4 flex items-center justify-center gap-1.5">
          <GearSix size={13} /> Sfide al Mare · dati salvati solo su questo dispositivo
        </p>
      </div>

      <ConfirmDialog
        open={confirmReset}
        title="Cancellare tutti i dati?"
        description="Questa azione elimina gruppo, partecipanti, sfide e storico in modo permanente da questo dispositivo. Non si può annullare."
        confirmLabel="Cancella tutto"
        danger
        onCancel={() => setConfirmReset(false)}
        onConfirm={() => {
          resetAllData();
          setConfirmReset(false);
        }}
      />
    </div>
  );
}
