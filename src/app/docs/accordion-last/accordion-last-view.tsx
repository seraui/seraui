"use client";

import { FancyAccordion } from "./accordion-last";

const items = [
  { title: "What is React?", content: "React is a free and open-source front-end JavaScript library for building user interfaces from components. It is maintained by Meta and a community of developers and companies." },
  { title: "What is Tailwind CSS?", content: "Tailwind CSS is a utility-first CSS framework packed with classes like flex, pt-4 and rotate-90 that you compose to build any design, directly in your markup." },
  { title: "How do they work together?", content: "React components can be styled with Tailwind classes right in the JSX, which allows fast development and a consistent design system that is easy to maintain." },
  { title: "Is this accordion accessible?", content: "Yes. Each question is a real button linked to its answer with aria attributes, and the arrow keys, Home and End move between questions." },
];

export default function AccordionLastView() {
  return (
    <div className="mx-auto w-full max-w-2xl p-4">
      <div className="mb-6 text-center">
        <h2 className="text-2xl font-bold tracking-tight">Frequently Asked Questions</h2>
        <p className="mt-1 text-sm text-muted-foreground">Here are some of our most asked questions.</p>
      </div>
      <FancyAccordion items={items} defaultValue={["0"]} />
    </div>
  );
}
