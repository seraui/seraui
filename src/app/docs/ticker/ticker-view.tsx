"use client";

import * as React from "react";
import { NumberTicker } from "./ticker";

export default function Tickerview() {
  const [value, setValue] = React.useState(1280.5);

  return (
    <div className="flex w-full flex-col items-center gap-6 p-8">
      <NumberTicker
        value={value}
        prefix="$"
        decimalPlaces={2}
        duration={1800}
        trigger="mount"
        className="text-6xl font-bold text-foreground md:text-8xl"
      />
      <button
        type="button"
        onClick={() => setValue(Math.round(Math.random() * 900000) / 100)}
        className="cursor-pointer rounded-full border border-border bg-card px-4 py-1.5 text-sm font-medium text-muted-foreground transition-[color,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] [@media(hover:hover)]:hover:text-foreground motion-reduce:transition-none motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
      >
        New value
      </button>
    </div>
  );
}
