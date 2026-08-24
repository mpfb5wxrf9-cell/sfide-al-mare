export type Tab = "today" | "challenges" | "people" | "history" | "settings";

export const TABS: { id: Tab; label: string }[] = [
  { id: "today", label: "Oggi" },
  { id: "challenges", label: "Sfide" },
  { id: "people", label: "Gruppo" },
  { id: "history", label: "Storico" },
  { id: "settings", label: "Impostazioni" },
];
