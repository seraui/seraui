"use client";

import { GradientAccordion, type GradientPreset } from "../gradient-accordion";

const items = [
  { title: "Fast setup", content: "Add the component with one command and pass your items." },
  { title: "Your colors", content: "Pick a preset, or pass any CSS gradient." },
];

const presets: GradientPreset[] = ["sunset", "ocean", "forest", "candy"];

export default function PresetsExample() {
  return (
    <div className="mx-auto grid w-full max-w-4xl gap-6 p-4 md:grid-cols-2">
      {presets.map((p) => (
        <div key={p}>
          <p className="mb-2 text-sm font-medium capitalize text-muted-foreground">{p}</p>
          <GradientAccordion gradient={p} defaultValue={["0"]} items={items} />
        </div>
      ))}
    </div>
  );
}
