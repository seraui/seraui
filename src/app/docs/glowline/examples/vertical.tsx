"use client";

import { GlowLine } from "../glowline";

export default function Vertical() {
  return (
    <div className="relative h-64 w-full overflow-hidden rounded-xl bg-zinc-950">
      <GlowLine orientation="vertical" position="25%" color="#06b6d4" animation="sweep" thickness={2} />
      <GlowLine orientation="vertical" position="50%" color="#f59e0b" animation="pulse" thickness={2} />
      <GlowLine orientation="vertical" position="75%" color="#ec4899" animation="sweep" thickness={2} />
    </div>
  );
}
