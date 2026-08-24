import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Challenge, ChallengeCategory, DailyDraw, Person, Settings } from "../types";
import { makeId } from "../lib/id";
import { nextPersonColor } from "../lib/colors";
import { todayKey } from "../lib/date";
import { drawToday as computeDraw } from "../lib/draw";
import { DEFAULT_CHALLENGES } from "../lib/defaultChallenges";

interface AppState {
  onboarded: boolean;
  groupName: string;
  people: Person[];
  challenges: Challenge[];
  settings: Settings;
  draws: Record<string, DailyDraw>;

  completeOnboarding: (groupName: string, peopleNames: string[], settings: Settings) => void;

  addPerson: (name: string) => void;
  renamePerson: (id: string, name: string) => void;
  removePerson: (id: string) => void;
  reorderPeople: (orderedIds: string[]) => void;

  addChallenge: (text: string, category: ChallengeCategory) => void;
  updateChallenge: (id: string, patch: Partial<Pick<Challenge, "text" | "category" | "active">>) => void;
  removeChallenge: (id: string) => void;

  updateSettings: (patch: Partial<Settings>) => void;
  setGroupName: (name: string) => void;

  drawForToday: () => DailyDraw;
  toggleChallengeDone: (date: string, personId: string, challengeId: string) => void;

  resetAllData: () => void;
}

const DEFAULT_SETTINGS: Settings = {
  challengesPerPerson: 1,
  avoidSameDayRepeats: true,
};

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      onboarded: false,
      groupName: "",
      people: [],
      challenges: [],
      settings: DEFAULT_SETTINGS,
      draws: {},

      completeOnboarding: (groupName, peopleNames, settings) => {
        const people: Person[] = peopleNames
          .map((n) => n.trim())
          .filter(Boolean)
          .map((name, i) => ({ id: makeId(), name, color: nextPersonColor(i), createdAt: Date.now() }));
        const challenges: Challenge[] = DEFAULT_CHALLENGES.map((c) => ({
          id: makeId(),
          text: c.text,
          category: c.category,
          active: true,
          createdAt: Date.now(),
        }));
        set({ onboarded: true, groupName: groupName.trim() || "La mia squadra", people, challenges, settings });
      },

      addPerson: (name) => {
        const trimmed = name.trim();
        if (!trimmed) return;
        set((s) => ({
          people: [...s.people, { id: makeId(), name: trimmed, color: nextPersonColor(s.people.length), createdAt: Date.now() }],
        }));
      },
      renamePerson: (id, name) => {
        const trimmed = name.trim();
        if (!trimmed) return;
        set((s) => ({ people: s.people.map((p) => (p.id === id ? { ...p, name: trimmed } : p)) }));
      },
      removePerson: (id) => set((s) => ({ people: s.people.filter((p) => p.id !== id) })),
      reorderPeople: (orderedIds) =>
        set((s) => ({
          people: orderedIds
            .map((id) => s.people.find((p) => p.id === id))
            .filter((p): p is Person => Boolean(p)),
        })),

      addChallenge: (text, category) => {
        const trimmed = text.trim();
        if (!trimmed) return;
        set((s) => ({
          challenges: [
            { id: makeId(), text: trimmed, category, active: true, createdAt: Date.now() },
            ...s.challenges,
          ],
        }));
      },
      updateChallenge: (id, patch) =>
        set((s) => ({ challenges: s.challenges.map((c) => (c.id === id ? { ...c, ...patch } : c)) })),
      removeChallenge: (id) => set((s) => ({ challenges: s.challenges.filter((c) => c.id !== id) })),

      updateSettings: (patch) => set((s) => ({ settings: { ...s.settings, ...patch } })),
      setGroupName: (name) => set({ groupName: name.trim() || get().groupName }),

      drawForToday: () => {
        const date = todayKey();
        const existing = get().draws[date];
        if (existing) return existing;
        const draw = computeDraw(
          get().people,
          get().challenges.filter((c) => c.active),
          get().settings,
          date
        );
        set((s) => ({ draws: { ...s.draws, [date]: draw } }));
        return draw;
      },

      toggleChallengeDone: (date, personId, challengeId) =>
        set((s) => {
          const draw = s.draws[date];
          if (!draw) return s;
          const assignments = draw.assignments.map((a) => {
            if (a.personId !== personId) return a;
            return {
              ...a,
              items: a.items.map((it) =>
                it.challenge.id === challengeId
                  ? { ...it, done: !it.done, doneAt: !it.done ? Date.now() : null }
                  : it
              ),
            };
          });
          return { draws: { ...s.draws, [date]: { ...draw, assignments } } };
        }),

      resetAllData: () =>
        set({ onboarded: false, groupName: "", people: [], challenges: [], settings: DEFAULT_SETTINGS, draws: {} }),
    }),
    { name: "sfide-sperlonga-store", version: 1 }
  )
);
