"use client";

import { FancyAccordion } from "../accordion-last";

const items = [
  { title: "Fast setup", content: "Add the component with one command and pass your items." },
  { title: "Your colors", content: "Pick an accent, or keep the theme's primary color." },
];

const accents = ["blue", "violet", "emerald", "rose"] as const;

export default function AccentsExample() {
  return (
    <div className="mx-auto grid w-full max-w-4xl gap-6 p-4 md:grid-cols-2">
      {accents.map((accent) => (
        <div key={accent}>
          <p className="mb-2 text-sm font-medium capitalize text-muted-foreground">{accent}</p>
          <FancyAccordion accent={accent} defaultValue={["0"]} items={items} />
        </div>
      ))}
    </div>
  );
}
