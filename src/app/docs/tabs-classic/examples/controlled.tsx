"use client";

import * as React from "react";
import { ClassicTabs, type ClassicTabItem } from "../tabs-classic";

const items: ClassicTabItem[] = [
  { id: "a", name: "Start", icon: "🚀", content: "Create your account.", cta: "Next step" },
  { id: "b", name: "Setup", icon: "🛠️", content: "Connect your tools.", cta: "Next step" },
  { id: "c", name: "Done", icon: "🎉", content: "You are all set.", cta: false },
];

export default function ControlledExample() {
  const [value, setValue] = React.useState<string | number>("a");
  const order = items.map((i) => i.id);
  const withActions = items.map((item, i) => ({
    ...item,
    onCtaClick: () => setValue(order[i + 1]),
  }));
  return (
    <div className="flex w-full justify-center p-4">
      <ClassicTabs items={withActions} value={value} onValueChange={setValue} />
    </div>
  );
}
