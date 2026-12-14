"use client";

import * as React from "react";
import MultiSelect from "../multiselector";

const options = [
  { value: "news", label: "Product news" },
  { value: "tips", label: "Tips and guides" },
  { value: "events", label: "Events" },
  { value: "offers", label: "Offers" },
];

export default function FormExample() {
  const [value, setValue] = React.useState<string[]>([]);
  const [sent, setSent] = React.useState<string | null>(null);
  const invalid = sent !== null && value.length === 0;

  return (
    <form
      className="mx-auto w-full max-w-sm space-y-3 p-6"
      onSubmit={(e) => {
        e.preventDefault();
        setSent(value.join(", ") || "");
      }}
    >
      <label htmlFor="ms-topics" className="text-sm font-medium">Email topics</label>
      <MultiSelect id="ms-topics" name="topics" options={options} value={value} onValueChange={setValue} invalid={invalid} aria-label="Email topics" />
      {invalid && <p role="alert" className="text-xs text-destructive">Choose at least one topic.</p>}
      {sent ? <p role="status" className="text-xs text-muted-foreground">Saved: {sent}</p> : null}
      <button type="submit" className="inline-flex h-9 items-center rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground outline-none hover:bg-primary/90 focus-visible:ring-[3px] focus-visible:ring-ring/50">
        Save
      </button>
    </form>
  );
}
