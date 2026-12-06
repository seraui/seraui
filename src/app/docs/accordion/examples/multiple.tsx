"use client";

import { Accordion } from "../accordion";

const items = [
  { title: "What is included?", content: "Every component, all the examples and the full source code, free to use in your own projects." },
  { title: "Can I open several at once?", content: "Yes. In multiple mode, each item opens and closes on its own." },
  { title: "Is it accessible?", content: "Each header is a real button, linked to its panel with aria attributes and fully usable with the keyboard." },
  { title: "Disabled item", content: "You can not open this one.", disabled: true },
];

export default function MultipleExample() {
  return (
    <div className="mx-auto w-full max-w-xl p-4">
      <Accordion type="multiple" defaultValue={["0", "1"]} indicator="plus" items={items} />
    </div>
  );
}
