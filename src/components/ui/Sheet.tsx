import { type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "@phosphor-icons/react";
import { IconButton } from "./IconButton";

export function Sheet({
  open,
  onClose,
  title,
  children,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
}) {
  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
            onClick={onClose}
          />
          <motion.div
            key="sheet"
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", damping: 32, stiffness: 320 }}
            className="fixed left-0 right-0 bottom-0 z-50 max-h-[86dvh] overflow-y-auto rounded-t-[2rem] border-t border-x border-[var(--color-border-hi)] bg-[var(--color-bg-soft)] shadow-[0_-20px_60px_-20px_rgba(0,0,0,0.7)] sm:left-1/2 sm:right-auto sm:bottom-8 sm:w-[440px] sm:-translate-x-1/2 sm:rounded-[2rem] sm:border"
            role="dialog"
            aria-modal="true"
            aria-label={title}
          >
            <div className="sticky top-0 flex items-center justify-between px-6 pt-6 pb-4 bg-[var(--color-bg-soft)]/95 backdrop-blur-md">
              <h2 className="font-display text-lg font-bold">{title}</h2>
              <IconButton onClick={onClose} aria-label="Chiudi">
                <X size={18} weight="bold" />
              </IconButton>
            </div>
            <div className="px-6 pb-8">{children}</div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
