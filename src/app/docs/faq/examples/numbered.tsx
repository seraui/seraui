"use client";

import { Faq, FaqHeader, FaqList } from "../faq";

const items = [
  { question: "What is included in the free plan?", answer: "Up to three projects, community support and every component in the library." },
  { question: "Is there a limit on team members?", answer: "No. Add as many people as you like on any plan." },
  { question: "Where is my data stored?", answer: "In the region you pick when you create your workspace. You can export it at any time." },
  { question: "Do you offer discounts?", answer: "Yes, for students, open source projects and non profit groups. Write to us with a short description." },
  { question: "How fast is support?", answer: "Most questions get an answer within one working day." },
];

export default function FaqNumbered() {
  return (
    <Faq>
      <FaqHeader as="div" title="Good to know" description="Several answers can be open together." />
      <div className="mx-auto max-w-3xl">
        <FaqList items={items} as="div" variant="numbered" type="multiple" defaultValue={["1", "2"]} />
      </div>
    </Faq>
  );
}
