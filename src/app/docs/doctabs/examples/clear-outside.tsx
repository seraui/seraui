"use client";

import { DockTabs } from "../doctabs";
import { items } from "../doctabs-view";

export default function ClearOutsideExample() {
  return (
    <div className="flex w-full flex-col items-center gap-3 p-8">
      <DockTabs items={items} clearOnOutsideClick aria-label="Sections" />
      <p className="text-sm text-muted-foreground">Click anywhere else to collapse it.</p>
    </div>
  );
}
