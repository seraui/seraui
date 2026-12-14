"use client";

import * as React from "react";
import { PatternPreview } from "../pattern";
import { gridPatterns } from "../patterns";

// Use a pattern as the background of your own content.
export default function PatternBackground() {
  const [i, setI] = React.useState(0);
  const pattern = gridPatterns[i];
  return (
    <div className="w-full p-6">
      <PatternPreview pattern={pattern} className="flex min-h-72 items-center justify-center rounded-xl border">
        <div className="mx-4 max-w-sm rounded-xl border bg-background/90 p-6 text-center shadow-lg backdrop-blur">
          <h3 className="text-lg font-semibold">Your content</h3>
          <p className="mt-1 text-sm text-muted-foreground">{pattern.name}</p>
          <button type="button" onClick={() => setI((n) => (n + 1) % gridPatterns.length)} className="mt-4 inline-flex h-9 cursor-pointer items-center rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground outline-none transition-colors hover:bg-primary/90 focus-visible:ring-[3px] focus-visible:ring-ring/50">
            Next pattern
          </button>
        </div>
      </PatternPreview>
    </div>
  );
}
