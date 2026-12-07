"use client";

import MovingGrid from "../moving-grid";

const items = [
  { label: "Up, fast", props: { direction: "up", duration: 2, glow: "#10b981" } },
  { label: "Small cells", props: { direction: "down-left", cellSize: 20, duration: 3, glow: "#f59e0b" } },
  { label: "Still", props: { duration: 0, glow: null } },
] as const;

export default function DirectionsExample() {
  return (
    <div className="grid w-full gap-4 p-4 sm:grid-cols-3">
      {items.map((it) => (
        <MovingGrid key={it.label} className="h-40 rounded-xl border" parallax={0} {...it.props}>
          <p className="rounded-md border bg-background/80 px-3 py-1.5 text-sm font-medium">{it.label}</p>
        </MovingGrid>
      ))}
    </div>
  );
}
