"use client";

import * as React from "react";
import { FancyTabs } from "../tabs-fancy";

const items = [
  { id: "a", name: "Account", icon: "👤", content: "Your name, email and password." },
  { id: "b", name: "Alerts", icon: "🔔", content: "Choose which alerts you get." },
  { id: "c", name: "Billing", icon: "💳", content: "Your plan and payment details." },
];

export default function ControlledExample() {
  const [value, setValue] = React.useState<string | number>("a");
  const btn =
    "cursor-pointer rounded-md border border-border bg-background px-3 py-1.5 text-sm font-medium text-foreground transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50";
  return (
    <div className="flex w-full flex-col items-center gap-4 p-4">
      <FancyTabs items={items} value={value} onValueChange={setValue} />
      <div className="flex gap-2">
        {items.map((t) => (
          <button key={t.id} type="button" className={btn} onClick={() => setValue(t.id)}>
            Go to {t.name}
          </button>
        ))}
      </div>
    </div>
  );
}
