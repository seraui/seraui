"use client";

import { FancyTabs } from "../tabs-fancy";

const items = [
  { id: 1, name: "Day", icon: "☀️", content: "Sunny with a light breeze. High of 24 degrees." },
  { id: 2, name: "Week", icon: "📅", content: "Mostly clear, with rain expected on Thursday." },
  { id: 3, name: "Month", icon: "🌙", content: "Cooler weather later in the month." },
];

export default function HorizontalExample() {
  return (
    <div className="flex w-full justify-center p-4">
      <FancyTabs items={items} orientation="horizontal" gradient="from-sky-500 to-blue-600" glow={false} />
    </div>
  );
}
