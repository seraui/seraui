"use client";

import { Faq, FaqHeader, FaqList, type FaqItem } from "./faq";

const items: FaqItem[] = [
  { category: "Getting started", question: "How do I add a component to my project?", answer: "Run the add command from the Installation tab. It copies the file into your project, so the code is yours and you can edit it." },
  { category: "Getting started", question: "Do I need any extra packages?", answer: "No. The components use only React, Tailwind CSS and the small helpers that shadcn already adds, such as class-variance-authority." },
  { category: "Design", question: "Can I change the colours?", answer: "Yes. Colours come from your theme variables, such as primary and muted, so a new theme or dark mode changes every component without extra classes." },
  { category: "Design", question: "Does it work in dark mode?", answer: "Yes. All parts follow your light and dark theme and keep enough contrast in both." },
  { category: "Accessibility", question: "Can I use it with a keyboard and a screen reader?", answer: "Yes. Each question is a button with an expanded state, the answer is a labelled region, and the arrow keys, Home and End move between questions." },
  { category: "Accessibility", question: "What happens when the user prefers reduced motion?", answer: "The answers open at once, without the sliding animation, and the arrow turns without moving." },
];

export default function FaqView() {
  return (
    <Faq>
      <FaqHeader as="div" title="Frequently asked questions" description="Search, or pick a topic. Can't find it? Ask us." />
      <FaqList items={items} as="div" searchable categories defaultValue={["1"]} />
    </Faq>
  );
}
