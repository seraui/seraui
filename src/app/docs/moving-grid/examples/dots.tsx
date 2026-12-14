"use client";

import MovingGrid from "../moving-grid";

export default function DotsExample() {
  return (
    <div className="w-full p-4">
      <MovingGrid className="h-56 rounded-xl border" variant="dots" cellSize={24} thickness={1.5} duration={6} direction="left" glow="#a855f7" parallax={0}>
        <p className="rounded-md border bg-background/80 px-4 py-2 text-sm font-medium">Dots, moving left</p>
      </MovingGrid>
    </div>
  );
}
