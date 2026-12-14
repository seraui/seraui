"use client";

import * as React from "react";
import { FancyAccordion } from "../accordion-last";
import { Button } from "@/components/ui/button";

const items = [
  { id: "a", title: "First question", content: "The first answer." },
  { id: "b", title: "Second question", content: "The second answer." },
  { id: "c", title: "Third question", content: "The third answer." },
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
      <FancyAccordion type="multiple" accent="violet" value={value} onValueChange={setValue} items={items} />
    </div>
  );
}
