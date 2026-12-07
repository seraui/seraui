"use client";

import * as React from "react";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "../retro-style-accordion";

const steps = [
  { value: "one", title: "1. Install", content: "Add the component with the CLI." },
  { value: "two", title: "2. Import", content: "Import the parts you need." },
  { value: "three", title: "3. Use", content: "Wrap each question and answer in an item." },
];

export default function ControlledExample() {
  const [value, setValue] = React.useState<string | null>("one");
  const index = steps.findIndex((s) => s.value === value);
  return (
    <div className="flex w-full flex-col items-center gap-4 p-6">
      <Accordion type="single" collapsible={false} accent="yellow" value={value} onValueChange={setValue} className="max-w-lg">
        {steps.map((s) => (
          <AccordionItem key={s.value} value={s.value}>
            <AccordionTrigger>{s.title}</AccordionTrigger>
            <AccordionContent>{s.content}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
      <button
        type="button"
        onClick={() => setValue(steps[(index + 1) % steps.length].value)}
        className="h-9 border-2 border-black bg-white px-4 font-mono text-sm font-bold text-black outline-none hover:bg-neutral-100 focus-visible:ring-[3px] focus-visible:ring-black/30 dark:border-white dark:bg-neutral-900 dark:text-white dark:hover:bg-neutral-800 dark:focus-visible:ring-white/40"
      >
        Next step
      </button>
    </div>
  );
}
