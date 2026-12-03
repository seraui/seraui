"use client";

import * as React from "react";
import { DecryptingText } from "./decrypting";

export default function DecryptingView() {
  const [run, setRun] = React.useState(0);

  return (
    <div className="flex w-full flex-col items-center gap-6 p-6">
      <div key={run} className="w-full max-w-3xl space-y-2 text-center text-xl font-bold text-foreground md:text-3xl">
        <DecryptingText text="In silence wakes the sleeping code" trigger="mount" />
        <DecryptingText text="A whisper through the circuit flowed" trigger="mount" delay={900} />
      </div>
      <button
        type="button"
        onClick={() => setRun((r) => r + 1)}
        className="cursor-pointer rounded-full border border-border bg-card px-4 py-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
      >
        Replay
      </button>
    </div>
  );
}
