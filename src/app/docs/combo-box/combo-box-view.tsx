"use client";

import * as React from "react";
import { ComboBox } from "./combo-box";

const frameworks = [
  "React", "Next.js", "Vue", "Nuxt", "Angular", "Svelte", "SvelteKit",
  "Solid", "Astro", "Remix", "Qwik", "Ember.js",
];

export default function ComboBoxView() {
  const [value, setValue] = React.useState<string | null>(null);

  return (
    <div className="flex w-full max-w-sm flex-col gap-2">
      <label htmlFor="framework" className="text-sm font-medium text-title">
        Framework
      </label>
      <ComboBox id="framework" options={frameworks} value={value} onValueChange={setValue} placeholder="Search frameworks..." />
      <p className="text-sm text-muted-foreground">Selected: {value ?? "none"}</p>
    </div>
  );
}
