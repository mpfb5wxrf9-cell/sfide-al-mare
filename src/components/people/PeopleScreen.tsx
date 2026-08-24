import { useState } from "react";
import { motion } from "framer-motion";
import { PencilSimple, Plus, Trash, Users } from "@phosphor-icons/react";
import { useAppStore } from "../../store/useAppStore";
import type { Person } from "../../types";
import { Avatar } from "../ui/Avatar";
import { Button } from "../ui/Button";
import { IconButton } from "../ui/IconButton";
import { EmptyState } from "../ui/EmptyState";
import { Sheet } from "../ui/Sheet";
import { TextField } from "../ui/TextField";
import { ConfirmDialog } from "../ui/ConfirmDialog";

export function PeopleScreen() {
  const people = useAppStore((s) => s.people);
  const addPerson = useAppStore((s) => s.addPerson);
  const renamePerson = useAppStore((s) => s.renamePerson);
  const removePerson = useAppStore((s) => s.removePerson);
  const groupName = useAppStore((s) => s.groupName);
  const setGroupName = useAppStore((s) => s.setGroupName);

  const [adding, setAdding] = useState(false);
  const [editing, setEditing] = useState<Person | null>(null);
  const [toDelete, setToDelete] = useState<Person | null>(null);
  const [nameInput, setNameInput] = useState("");
  const [groupInput, setGroupInput] = useState(groupName);

  return (
    <div className="pb-6">
      <header className="mb-6 flex items-start justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-black mb-1">Gruppo</h1>
          <p className="text-sm text-[var(--color-mute)]">{people.length} partecipanti</p>
        </div>
        <Button size="sm" onClick={() => setAdding(true)}>
          <Plus size={16} weight="bold" />
          Aggiungi
        </Button>
      </header>

      <div className="mb-6 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)]/80 p-4">
        <TextField
          label="Nome del gruppo"
          value={groupInput}
          onChange={(e) => setGroupInput(e.target.value)}
          onBlur={() => setGroupName(groupInput)}
          onKeyDown={(e) => e.key === "Enter" && (e.target as HTMLInputElement).blur()}
        />
      </div>

      {people.length === 0 && (
        <EmptyState
          icon={<Users size={26} weight="bold" />}
          title="Nessun partecipante"
          description="Aggiungi le persone che parteciperanno alle sfide giornaliere."
          action={
            <Button size="sm" onClick={() => setAdding(true)}>
              <Plus size={16} weight="bold" /> Aggiungi persona
            </Button>
          }
        />
      )}

      <div className="flex flex-col gap-2.5">
        {people.map((p) => (
          <motion.div
            layout
            key={p.id}
            className="flex items-center gap-3 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)]/80 px-4 py-3"
          >
            <Avatar name={p.name} color={p.color} size={38} />
            <span className="flex-1 text-[15px] font-medium">{p.name}</span>
            <IconButton size={34} onClick={() => { setEditing(p); setNameInput(p.name); }} aria-label="Modifica nome">
              <PencilSimple size={15} />
            </IconButton>
            <IconButton size={34} variant="danger" onClick={() => setToDelete(p)} aria-label="Rimuovi persona">
              <Trash size={15} />
            </IconButton>
          </motion.div>
        ))}
      </div>

      <Sheet open={adding} onClose={() => setAdding(false)} title="Nuovo partecipante">
        <TextField
          autoFocus
          label="Nome"
          placeholder="Es. Giulia"
          value={nameInput}
          onChange={(e) => setNameInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && nameInput.trim()) {
              addPerson(nameInput);
              setNameInput("");
              setAdding(false);
            }
          }}
        />
        <Button
          fullWidth
          size="lg"
          className="mt-6"
          disabled={!nameInput.trim()}
          onClick={() => {
            addPerson(nameInput);
            setNameInput("");
            setAdding(false);
          }}
        >
          Aggiungi al gruppo
        </Button>
      </Sheet>

      <Sheet open={Boolean(editing)} onClose={() => setEditing(null)} title="Modifica nome">
        <TextField
          autoFocus
          label="Nome"
          value={nameInput}
          onChange={(e) => setNameInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && editing && nameInput.trim()) {
              renamePerson(editing.id, nameInput);
              setEditing(null);
            }
          }}
        />
        <Button
          fullWidth
          size="lg"
          className="mt-6"
          disabled={!nameInput.trim()}
          onClick={() => {
            if (editing) renamePerson(editing.id, nameInput);
            setEditing(null);
          }}
        >
          Salva
        </Button>
      </Sheet>

      <ConfirmDialog
        open={Boolean(toDelete)}
        title="Rimuovere questa persona?"
        description={`${toDelete?.name ?? ""} non riceverà più sfide dai prossimi giorni. Lo storico resta invariato.`}
        confirmLabel="Rimuovi"
        danger
        onCancel={() => setToDelete(null)}
        onConfirm={() => {
          if (toDelete) removePerson(toDelete.id);
          setToDelete(null);
        }}
      />
    </div>
  );
}
