"use client";

import MultiSelect from "../multiselector";

const options = ["Design", "Code", "Write", "Test", "Ship", "Support", "Plan"].map((l) => ({ value: l.toLowerCase(), label: l }));

export default function LimitExample() {
  return (
    <div className="flex w-full justify-center p-6">
      <div className="w-full max-w-sm space-y-2">
        <label htmlFor="ms-limit" className="text-sm font-medium">Pick up to 3</label>
        <MultiSelect id="ms-limit" options={options} maxSelected={3} maxCount={2} defaultValue={["design", "code", "ship"]} />
      </div>
    </div>
  );
}
