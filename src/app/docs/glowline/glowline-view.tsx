"use client";

import { GlowLine } from "./glowline";

const lines = [
  { top: "20%", color: "#3b82f6", animation: "none" as const },
  { top: "40%", color: "#22c55e", animation: "sweep" as const },
  { top: "60%", color: "#ef4444", animation: "pulse" as const },
  { top: "80%", color: "#a855f7", animation: "none" as const },
];

export default function GlowLineView() {
  return (
    <div className="relative h-72 w-full overflow-hidden rounded-xl bg-zinc-950">
      {lines.map((l) => (
        <GlowLine
          key={l.top}
          position={l.top}
          color={l.color}
          animation={l.animation}
          thickness={2}
        />
      ))}
    </div>
  );
}
