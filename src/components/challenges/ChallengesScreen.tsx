import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { ListChecks, PencilSimple, Plus, Trash } from "@phosphor-icons/react";
import { useAppStore } from "../../store/useAppStore";
import type { Challenge, ChallengeCategory } from "../../types";
import { CATEGORY_META, CATEGORY_ORDER } from "../../lib/colors";
import { Button } from "../ui/Button";
import { IconButton } from "../ui/IconButton";
import { Chip } from "../ui/Chip";
import { EmptyState } from "../ui/EmptyState";
import { Sheet } from "../ui/Sheet";
import { TextField } from "../ui/TextField";
import { ConfirmDialog } from "../ui/ConfirmDialog";

export function ChallengesScreen() {
  const challenges = useAppStore((s) => s.challenges);
  const addChallenge = useAppStore((s) => s.addChallenge);
  const updateChallenge = useAppStore((s) => s.updateChallenge);
  const removeChallenge = useAppStore((s) => s.removeChallenge);

  const [filter, setFilter] = useState<ChallengeCategory | "all">("all");
  const [editing, setEditing] = useState<Challenge | null>(null);
  const [creating, setCreating] = useState(false);
  const [toDelete, setToDelete] = useState<Challenge | null>(null);

  const visible = useMemo(
    () => (filter === "all" ? challenges : challenges.filter((c) => c.category === filter)),
    [challenges, filter]
  );

  const activeCount = challenges.filter((c) => c.active).length;

  return (
    <div className="pb-6">
      <header className="mb-6 flex items-start justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-black mb-1">Sfide</h1>
          <p className="text-sm text-[var(--color-mute)]">{activeCount} attive su {challenges.length}</p>
        </div>
        <Button size="sm" onClick={() => setCreating(true)}>
          <Plus size={16} weight="bold" />
          Nuova
        </Button>
      </header>

      <div className="relative mb-5">
        <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1 pr-8">
          <Chip active={filter === "all"} onClick={() => setFilter("all")}>
            Tutte
          </Chip>
          {CATEGORY_ORDER.map((cat) => (
            <Chip key={cat} active={filter === cat} color={CATEGORY_META[cat].color} onClick={() => setFilter(cat)}>
              {CATEGORY_META[cat].label}
            </Chip>
          ))}
        </div>
        <div className="pointer-events-none absolute right-0 top-0 bottom-1 w-8 bg-gradient-to-l from-[var(--color-bg)] to-transparent" />
      </div>

      {visible.length === 0 && (
        <EmptyState
          icon={<ListChecks size={26} weight="bold" />}
          title="Nessuna sfida qui"
          description="Aggiungi una nuova sfida al mazzo per iniziare a estrarla nei prossimi giorni."
          action={
            <Button size="sm" onClick={() => setCreating(true)}>
              <Plus size={16} weight="bold" /> Aggiungi sfida
            </Button>
          }
        />
      )}

      <div className="flex flex-col gap-2.5">
        {visible.map((c) => {
          const meta = CATEGORY_META[c.category];
          return (
            <motion.div
              layout
              key={c.id}
              className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)]/80 px-4 py-3.5"
              style={{ opacity: c.active ? 1 : 0.5 }}
            >
              <div className="flex items-start gap-2.5 mb-3">
                <span className="w-2 h-2 rounded-full shrink-0 mt-[7px]" style={{ backgroundColor: meta.color }} />
                <p className="flex-1 text-[14.5px] leading-snug">{c.text}</p>
              </div>
              <div className="flex items-center justify-between gap-3 pl-[18px]">
                <span className="text-xs text-[var(--color-mute)]">{meta.label}</span>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    role="switch"
                    aria-checked={c.active}
                    onClick={() => updateChallenge(c.id, { active: !c.active })}
                    className="relative shrink-0 w-9 h-5 rounded-full transition-colors cursor-pointer"
                    style={{ backgroundColor: c.active ? "var(--color-coral)" : "rgba(255,255,255,0.12)" }}
                    aria-label={c.active ? "Disattiva sfida" : "Attiva sfida"}
                  >
                    <span
                      className="absolute top-0.5 left-0.5 w-4 h-4 rounded-full bg-white transition-transform"
                      style={{ transform: c.active ? "translateX(16px)" : "translateX(0)" }}
                    />
                  </button>
                  <IconButton size={34} onClick={() => setEditing(c)} aria-label="Modifica sfida">
                    <PencilSimple size={15} />
                  </IconButton>
                  <IconButton size={34} variant="danger" onClick={() => setToDelete(c)} aria-label="Elimina sfida">
                    <Trash size={15} />
                  </IconButton>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      <ChallengeFormSheet
        open={creating}
        onClose={() => setCreating(false)}
        title="Nuova sfida"
        onSubmit={(text, category) => {
          addChallenge(text, category);
          setCreating(false);
        }}
      />

      <ChallengeFormSheet
        open={Boolean(editing)}
        onClose={() => setEditing(null)}
        title="Modifica sfida"
        initialText={editing?.text}
        initialCategory={editing?.category}
        onSubmit={(text, category) => {
          if (editing) updateChallenge(editing.id, { text, category });
          setEditing(null);
        }}
      />

      <ConfirmDialog
        open={Boolean(toDelete)}
        title="Eliminare questa sfida?"
        description={`"${toDelete?.text ?? ""}" verrà rimossa dal mazzo. Le estrazioni già fatte non cambiano.`}
        confirmLabel="Elimina"
        danger
        onCancel={() => setToDelete(null)}
        onConfirm={() => {
          if (toDelete) removeChallenge(toDelete.id);
          setToDelete(null);
        }}
      />
    </div>
  );
}

function ChallengeFormSheet({
  open,
  onClose,
  title,
  initialText,
  initialCategory,
  onSubmit,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  initialText?: string;
  initialCategory?: ChallengeCategory;
  onSubmit: (text: string, category: ChallengeCategory) => void;
}) {
  const [text, setText] = useState(initialText ?? "");
  const [category, setCategory] = useState<ChallengeCategory>(initialCategory ?? "generale");

  useEffect(() => {
    if (open) {
      setText(initialText ?? "");
      setCategory(initialCategory ?? "generale");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  return (
    <Sheet
      open={open}
      onClose={onClose}
      title={title}
    >
      <div>
        <TextField
          autoFocus
          label="Testo della sfida"
          placeholder="Es. Fai un castello di sabbia gigante"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <p className="mt-5 mb-2 text-sm font-medium text-[var(--color-sand-dim)]">Categoria</p>
        <div className="flex flex-wrap gap-2 mb-7">
          {CATEGORY_ORDER.map((cat) => (
            <Chip key={cat} active={category === cat} color={CATEGORY_META[cat].color} onClick={() => setCategory(cat)}>
              {CATEGORY_META[cat].label}
            </Chip>
          ))}
        </div>
        <Button fullWidth size="lg" disabled={!text.trim()} onClick={() => onSubmit(text, category)}>
          Salva
        </Button>
      </div>
    </Sheet>
  );
}
