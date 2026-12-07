"use client";

import MovingGrid from "./moving-grid";

export default function MovingGridView() {
  return (
    <div className="w-full p-4">
      <MovingGrid className="h-80 rounded-xl border">
        <div className="px-4 text-center">
          <div role="heading" aria-level={2} className="text-4xl font-bold tracking-tight sm:text-6xl">
            Smooth Moving Grid
          </div>
          <p className="mt-3 text-muted-foreground">Move your pointer, and the grid follows a little.</p>
        </div>
      </MovingGrid>
    </div>
  );
}
