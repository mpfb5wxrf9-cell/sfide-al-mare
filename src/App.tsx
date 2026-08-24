import { useState, type ComponentType } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useAppStore } from "./store/useAppStore";
import type { Tab } from "./lib/nav";
import { AppShell } from "./components/layout/AppShell";
import { BackgroundAmbient } from "./components/layout/BackgroundAmbient";
import { OnboardingFlow } from "./components/onboarding/OnboardingFlow";
import { TodayScreen } from "./components/today/TodayScreen";
import { ChallengesScreen } from "./components/challenges/ChallengesScreen";
import { PeopleScreen } from "./components/people/PeopleScreen";
import { HistoryScreen } from "./components/history/HistoryScreen";
import { SettingsScreen } from "./components/settings/SettingsScreen";

const SCREENS: Record<Tab, ComponentType> = {
  today: TodayScreen,
  challenges: ChallengesScreen,
  people: PeopleScreen,
  history: HistoryScreen,
  settings: SettingsScreen,
};

export default function App() {
  const onboarded = useAppStore((s) => s.onboarded);
  const groupName = useAppStore((s) => s.groupName);
  const [tab, setTab] = useState<Tab>("today");

  if (!onboarded) {
    return (
      <div className="grain">
        <BackgroundAmbient />
        <OnboardingFlow />
      </div>
    );
  }

  const Screen = SCREENS[tab];

  return (
    <div className="grain">
      <AppShell active={tab} onChange={setTab} groupName={groupName}>
        <AnimatePresence mode="wait">
          <motion.div
            key={tab}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
          >
            <Screen />
          </motion.div>
        </AnimatePresence>
      </AppShell>
    </div>
  );
}
