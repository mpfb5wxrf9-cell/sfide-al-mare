import { AnimatePresence, motion } from "framer-motion";
import { WarningCircle } from "@phosphor-icons/react";
import { Button } from "./Button";

export function ConfirmDialog({
  open,
  title,
  description,
  confirmLabel = "Conferma",
  danger,
  onConfirm,
  onCancel,
}: {
  open: boolean;
  title: string;
  description: string;
  confirmLabel?: string;
  danger?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}) {
  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/65 backdrop-blur-sm z-[60]"
            onClick={onCancel}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ type: "spring", damping: 28, stiffness: 340 }}
            className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-[70] w-[88vw] max-w-sm rounded-3xl border border-[var(--color-border-hi)] bg-[var(--color-bg-soft)] p-6 shadow-2xl"
            role="alertdialog"
            aria-modal="true"
            aria-label={title}
          >
            <div
              className="w-11 h-11 rounded-2xl flex items-center justify-center mb-4"
              style={{ backgroundColor: danger ? "rgba(242,84,91,0.15)" : "rgba(255,107,74,0.15)" }}
            >
              <WarningCircle size={22} weight="bold" color={danger ? "var(--color-danger)" : "var(--color-coral)"} />
            </div>
            <h3 className="font-display text-lg font-bold mb-1.5">{title}</h3>
            <p className="text-sm text-[var(--color-sand-dim)] leading-relaxed mb-6">{description}</p>
            <div className="flex gap-3">
              <Button variant="ghost" size="sm" fullWidth onClick={onCancel}>
                Annulla
              </Button>
              <Button variant={danger ? "danger" : "primary"} size="sm" fullWidth onClick={onConfirm}>
                {confirmLabel}
              </Button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
