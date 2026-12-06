"use client";

import { MagicCard } from "../magic";

const sets = [
  { name: "Sunset", colors: ["#f59e0b", "#ef4444", "#d946ef"] },
  { name: "Ocean", colors: ["#06b6d4", "#3b82f6", "#8b5cf6"] },
  { name: "Forest", colors: ["#84cc16", "#10b981", "#06b6d4"] },
];

export default function ColorsExample() {
  return (
    <div className="mx-auto grid w-full max-w-4xl gap-4 p-4 sm:grid-cols-3">
      {sets.map((s) => (
        <MagicCard key={s.name} colors={s.colors} gradientSize={260} className="rounded-2xl">
          <div className="space-y-1 p-6">
            <p className="font-semibold">{s.name}</p>
            <p className="text-sm text-muted-foreground">colors=[{s.colors.length} stops]</p>
          </div>
        </MagicCard>
      ))}
    </div>
  );
}
