"use client";

import * as React from "react";
import { Accordion } from "../accordion";
import { Button } from "@/components/ui/button";

const items = [
  { id: "a", title: "First step", content: "Install the component with the CLI." },
  { id: "b", title: "Second step", content: "Import it and pass your items." },
  { id: "c", title: "Third step", content: "Style it with the variant, size and className props." },
];

export default function ControlledExample() {
  const [value, setValue] = React.useState<string[]>(["a"]);
  return (
    <div className="mx-auto w-full max-w-xl space-y-4 p-4">
      <div className="flex flex-wrap items-center gap-2">
        <Button size="sm" variant="outline" onClick={() => setValue(["a", "b", "c"])}>Open all</Button>
        <Button size="sm" variant="outline" onClick={() => setValue([])}>Close all</Button>
        <span className="text-sm text-muted-foreground">Open: {value.join(", ") || "none"}</span>
      </div>
      <Accordion type="multiple" value={value} onValueChange={setValue} items={items} />
    </div>
  );
}
