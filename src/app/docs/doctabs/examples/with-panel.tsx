"use client";

import * as React from "react";
import { DockTabs } from "../doctabs";
import { items } from "../doctabs-view";

const copy: Record<string, string> = {
  home: "Your latest activity and shortcuts.",
  profile: "Your name, photo and public details.",
  messages: "Three unread conversations.",
  settings: "Preferences, privacy and notifications.",
};

export default function WithPanelExample() {
  const [value, setValue] = React.useState<string | null>("home");
  return (
    <div className="flex w-full flex-col items-center gap-5 p-8">
      <DockTabs items={items} value={value} onValueChange={setValue} idPrefix="panel-demo" aria-label="Sections" />
      <div
        role="tabpanel"
        id={value ? `panel-demo-panel-${value}` : undefined}
        aria-labelledby={value ? `panel-demo-tab-${value}` : undefined}
        className="w-full max-w-sm rounded-xl border border-border bg-card p-5 text-center text-sm text-card-foreground"
      >
        {value ? copy[value] : "Nothing selected."}
      </div>
    </div>
  );
}
