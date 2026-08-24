import { useState } from "react";
import { motion } from "framer-motion";
import type { Challenge } from "../../types";
import { CATEGORY_META } from "../../lib/colors";

const ITEM_H = 76;

function prefersReducedMotion() {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function SlotReel({
  strip,
  duration,
  onSettled,
  accent,
}: {
  strip: Challenge[];
  duration: number;
  onSettled: () => void;
  accent: string;
}) {
  const targetIndex = strip.length - 1;
  const finalY = ITEM_H - targetIndex * ITEM_H;
  const reduced = prefersReducedMotion();
  const [settled, setSettled] = useState(reduced);

  const overshoot = ITEM_H * 0.32;
  const animateY = reduced ? finalY : [ITEM_H, finalY - overshoot, finalY];
  const transition = reduced
    ? { duration: 0 }
    : { duration, times: [0, 0.82, 1], ease: ["circIn", "backOut"] as ["circIn", "backOut"] };

  return (
    <div
      className="relative w-full overflow-hidden rounded-2xl border"
      style={{
        height: ITEM_H * 3,
        borderColor: settled ? `${accent}55` : "var(--color-border-hi)",
        background: "linear-gradient(180deg, rgba(0,0,0,0.35), rgba(0,0,0,0.1) 50%, rgba(0,0,0,0.35))",
        transition: "border-color 400ms ease",
      }}
    >
      <motion.div
        animate={{ y: animateY }}
        transition={transition}
        onAnimationComplete={() => {
          setSettled(true);
          onSettled();
        }}
      >
        {strip.map((c, i) => {
          const meta = CATEGORY_META[c.category];
          const isTarget = i === targetIndex;
          return (
            <div
              key={`${c.id}-${i}`}
              className="flex items-center gap-2 px-4"
              style={{ height: ITEM_H }}
            >
              <span className="w-1.5 h-1.5 rounded-full shrink-0" style={{ backgroundColor: meta.color }} />
              <p
                className="text-[13.5px] leading-snug line-clamp-2"
                style={{ color: isTarget && settled ? "var(--color-sand)" : "var(--color-sand-dim)" }}
              >
                {c.text}
              </p>
            </div>
          );
        })}
      </motion.div>

      {/* center focus frame */}
      <div
        className="pointer-events-none absolute left-0 right-0 border-y"
        style={{ top: ITEM_H, height: ITEM_H, borderColor: settled ? `${accent}88` : "rgba(255,255,255,0.14)" }}
      />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-6 bg-gradient-to-b from-[var(--color-bg-soft)] to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-6 bg-gradient-to-t from-[var(--color-bg-soft)] to-transparent" />
    </div>
  );
}
