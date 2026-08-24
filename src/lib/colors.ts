import type { ChallengeCategory } from "../types";

export const PERSON_PALETTE = [
  "#FF6B4A", // coral
  "#2FD6C6", // teal
  "#F4B740", // gold
  "#FF4D7E", // berry
  "#8B7CF6", // violet
  "#5EC8FF", // sky
  "#9BE564", // lime
  "#FF9E6D", // apricot
];

export function nextPersonColor(existingCount: number): string {
  return PERSON_PALETTE[existingCount % PERSON_PALETTE.length];
}

export const CATEGORY_META: Record<ChallengeCategory, { label: string; color: string }> = {
  generale: { label: "Generale", color: "#9BA5B1" },
  acqua: { label: "Acqua", color: "#2FD6C6" },
  spiaggia: { label: "Spiaggia", color: "#F4B740" },
  sociale: { label: "Sociale", color: "#FF4D7E" },
  fisica: { label: "Fisica", color: "#5EC8FF" },
  assurda: { label: "Assurda", color: "#FF6B4A" },
};

export const CATEGORY_ORDER: ChallengeCategory[] = [
  "generale", "acqua", "spiaggia", "sociale", "fisica", "assurda",
];
