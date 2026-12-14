"use client";

import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "./retro-style-accordion";

const items = [
  { value: "style", title: "Is it styled like the button?", content: "Yes. It uses the same bright accent, black borders and hard shadow, so the two look like a set." },
  { value: "a11y", title: "Is it accessible?", content: "Triggers are real buttons with aria-expanded and aria-controls. Arrow keys, Home and End move between them, and closed panels cannot be focused." },
  { value: "custom", title: "Can I customize the content?", content: "Yes. Put any JSX inside AccordionContent." },
];

export default function RetroAccordionView() {
  return (
    <div className="flex w-full justify-center p-6">
      <Accordion defaultValue="style" className="max-w-lg">
        {items.map((it) => (
          <AccordionItem key={it.value} value={it.value}>
            <AccordionTrigger>{it.title}</AccordionTrigger>
            <AccordionContent>{it.content}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
}
