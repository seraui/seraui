"use client";

import { GradientAccordion } from "../gradient-accordion";

const items = [
  { title: "Open several at once", content: "In multiple mode each item opens and closes on its own." },
  { title: "No glow", content: "Set glow to false for a flat border." },
  { title: "Disabled question", content: "You can not open this one.", disabled: true },
];

export default function CustomExample() {
  return (
    <div className="mx-auto w-full max-w-xl p-4">
      <GradientAccordion
        type="multiple"
        glow={false}
        gradient="linear-gradient(90deg, #fb7185, #f59e0b, #fb7185)"
        defaultValue={["0", "1"]}
        items={items}
      />
    </div>
  );
}
