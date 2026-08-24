import { motion } from "framer-motion";
import { Check } from "@phosphor-icons/react";
import type { Assignment } from "../../types";
import { CATEGORY_META } from "../../lib/colors";
import { Avatar } from "../ui/Avatar";
import { ProgressRing } from "../ui/ProgressRing";
import { Card } from "../ui/Card";

export function PersonResultCard({
  assignment,
  onToggle,
}: {
  assignment: Assignment;
  onToggle: (challengeId: string) => void;
}) {
  const total = assignment.items.length;
  const done = assignment.items.filter((i) => i.done).length;
  const allDone = total > 0 && done === total;

  return (
    <Card glow={allDone ? "coral" : "none"} className="p-4 sm:p-5">
      <div className="flex items-center gap-3 mb-4">
        <Avatar name={assignment.personName} color={assignment.personColor} size={38} />
        <span className="flex-1 font-display font-bold text-[15px]">{assignment.personName}</span>
        <ProgressRing value={done} total={total} color={assignment.personColor} />
      </div>

      <div className="flex flex-col gap-2">
        {assignment.items.map((item) => {
          const meta = CATEGORY_META[item.challenge.category];
          return (
            <div
              key={item.challenge.id}
              className="flex items-center gap-3 rounded-2xl px-3.5 py-3 transition-colors duration-200"
              style={{
                backgroundColor: item.done ? "rgba(52,211,153,0.08)" : "rgba(255,255,255,0.02)",
                border: `1px solid ${item.done ? "rgba(52,211,153,0.25)" : "var(--color-border)"}`,
              }}
            >
              <span className="w-1.5 h-1.5 rounded-full shrink-0" style={{ backgroundColor: meta.color }} />
              <p
                className="flex-1 text-[14.5px] leading-snug"
                style={{
                  color: item.done ? "var(--color-sand-dim)" : "var(--color-sand)",
                  textDecorationLine: item.done ? "line-through" : "none",
                  textDecorationColor: "var(--color-mute)",
                }}
              >
                {item.challenge.text}
              </p>
              <motion.button
                whileTap={{ scale: 0.85 }}
                onClick={() => onToggle(item.challenge.id)}
                aria-pressed={item.done}
                aria-label={item.done ? "Segna come non fatta" : "Segna come fatta"}
                className="shrink-0 w-9 h-9 rounded-full flex items-center justify-center cursor-pointer transition-colors duration-200"
                style={{
                  backgroundColor: item.done ? "var(--color-success)" : "rgba(255,255,255,0.06)",
                  color: item.done ? "var(--color-ink)" : "var(--color-mute)",
                  boxShadow: item.done ? "0 0 0 1px rgba(52,211,153,0.4)" : "0 0 0 1px var(--color-border-hi)",
                }}
              >
                <Check size={16} weight="bold" />
              </motion.button>
            </div>
          );
        })}
      </div>
    </Card>
  );
}
