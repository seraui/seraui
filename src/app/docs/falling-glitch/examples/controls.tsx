"use client";

import * as React from "react";
import FallingGlitch from "../falling-glitch";

export default function ControlsExample() {
  const [paused, setPaused] = React.useState(false);
  return (
    <div className="w-full space-y-3 p-4">
      <FallingGlitch className="h-56 rounded-xl border" background={null} paused={paused} colors={["#7c3aed", "#0ea5e9", "#ec4899"]} fontSize={16}>
        <p className="rounded-md border bg-background/80 px-4 py-2 text-sm font-medium">A see-through background</p>
      </FallingGlitch>
      <button
        type="button"
        aria-pressed={paused}
        onClick={() => setPaused((p) => !p)}
        className="inline-flex h-9 items-center rounded-md border px-4 text-sm font-medium outline-none transition-colors hover:bg-accent focus-visible:ring-[3px] focus-visible:ring-ring/50"
      >
        {paused ? "Play" : "Pause"}
      </button>
    </div>
  );
}
