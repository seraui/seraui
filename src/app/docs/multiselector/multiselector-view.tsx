"use client";

import MultiSelect from "./multiselector";

const frameworks = [
  { value: "react", label: "React" },
  { value: "vue", label: "Vue" },
  { value: "angular", label: "Angular" },
  { value: "svelte", label: "Svelte" },
  { value: "solid", label: "Solid" },
  { value: "qwik", label: "Qwik" },
  { value: "preact", label: "Preact" },
  { value: "alpine", label: "Alpine.js" },
  { value: "ember", label: "Ember" },
];

export default function MultiSelectorView() {
  return (
    <div className="flex w-full justify-center p-6">
      <div className="w-full max-w-sm space-y-2">
        <label htmlFor="ms-frameworks" className="text-sm font-medium">Frameworks</label>
        <MultiSelect id="ms-frameworks" options={frameworks} defaultValue={["react", "svelte"]} placeholder="Select frameworks..." />
        <p className="text-xs text-muted-foreground">Type to filter. Use the arrow keys and Enter. Backspace removes the last one.</p>
      </div>
    </div>
  );
}
