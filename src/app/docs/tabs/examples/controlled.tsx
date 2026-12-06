"use client";

import * as React from "react";
import Tabs from "@/components/core/tabs";

const items = [
  { id: "one", name: "Step one", content: "Choose a plan." },
  { id: "two", name: "Step two", content: "Add your details." },
  { id: "three", name: "Step three", content: "Review and confirm." },
];

export default function ControlledExample() {
  const [value, setValue] = React.useState<string | number>("one");
  const index = items.findIndex((t) => t.id === value);
  const btn =
    "cursor-pointer rounded-md border border-border bg-background px-3 py-1.5 text-sm font-medium text-foreground transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50";
  return (
    <div className="flex w-full flex-col items-center gap-4 p-4">
      <Tabs items={items} value={value} onValueChange={setValue} />
      <div className="flex gap-2">
        <button type="button" className={btn} disabled={index === 0} onClick={() => setValue(items[index - 1].id)}>
          Back
        </button>
        <button type="button" className={btn} disabled={index === items.length - 1} onClick={() => setValue(items[index + 1].id)}>
          Next
        </button>
      </div>
    </div>
  );
}
