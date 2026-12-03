"use client";

import * as React from "react";
import { FuzzyText } from "./fuzzy";

export default function FuzzyView() {
  const [text, setText] = React.useState("HOVER");
  const [base, setBase] = React.useState(4);
  const [hover, setHover] = React.useState(18);

  return (
    <div className="flex w-full flex-col items-center gap-8 p-6">
      <FuzzyText
        text={text || " "}
        fontSize={110}
        baseIntensity={base}
        hoverIntensity={hover}
        className="text-primary"
      />
      <div className="grid w-full max-w-md gap-4 text-sm">
        <label className="grid gap-1.5">
          <span className="font-medium text-foreground">Text</span>
          <input
            value={text}
            maxLength={14}
            onChange={(e) => setText(e.target.value)}
            className="rounded-md border border-border bg-card px-3 py-1.5 text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
          />
        </label>
        <label className="grid gap-1.5">
          <span className="font-medium text-foreground">Idle intensity</span>
          <input
            type="number"
            min={0}
            max={20}
            value={base}
            onChange={(e) => setBase(Math.min(20, Math.max(0, Number(e.target.value))))}
            className="rounded-md border border-border bg-card px-3 py-1.5 text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
          />
        </label>
        <label className="grid gap-1.5">
          <span className="font-medium text-foreground">Hover intensity</span>
          <input
            type="number"
            min={0}
            max={40}
            value={hover}
            onChange={(e) => setHover(Math.min(40, Math.max(0, Number(e.target.value))))}
            className="rounded-md border border-border bg-card px-3 py-1.5 text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
          />
        </label>
      </div>
    </div>
  );
}
