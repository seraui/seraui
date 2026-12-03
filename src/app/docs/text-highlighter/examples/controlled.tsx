"use client";

import * as React from "react";
import { TextHighlighter, type TextHighlighterRef } from "../text-highlighter";

export default function ControlledExample() {
  const ref = React.useRef<TextHighlighterRef>(null);
  const btn =
    "cursor-pointer rounded-md border border-border bg-background px-3 py-1.5 text-sm font-medium text-foreground transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50";
  return (
    <div className="flex flex-col items-center gap-5 p-8">
      <p className="text-xl text-foreground">
        <TextHighlighter ref={ref} trigger="ref" highlightClassName="rounded px-1">
          Controlled from code
        </TextHighlighter>
      </p>
      <div className="flex gap-2">
        <button type="button" className={btn} onClick={() => ref.current?.animate()}>Animate</button>
        <button type="button" className={btn} onClick={() => ref.current?.animate("rtl")}>Animate from right</button>
        <button type="button" className={btn} onClick={() => ref.current?.reset()}>Reset</button>
      </div>
    </div>
  );
}
