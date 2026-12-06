"use client";

import { DockTabs } from "../doctabs";
import { items } from "../doctabs-view";

export default function AlwaysLabelsExample() {
  return (
    <div className="flex w-full justify-center p-8">
      <DockTabs items={items} labels="always" defaultValue="profile" aria-label="Sections" />
    </div>
  );
}
