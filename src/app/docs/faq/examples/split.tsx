"use client";

import { Faq, FaqContact, FaqHeader, FaqList, FaqSplit } from "../faq";

const items = [
  { question: "How do I install a component?", answer: "Copy the add command from the page of the component and run it in your project folder." },
  {
    question: "Where do I report a problem?",
    answer: (
      <>
        Open an issue on our{" "}
        <a href="#" className="font-medium text-foreground underline underline-offset-4 hover:text-primary">
          GitHub page
        </a>{" "}
        with the steps to repeat it and a screenshot.
      </>
    ),
    keywords: "bug github issue",
  },
  { question: "Can I use the components in a paid product?", answer: "Yes. The code is yours, with no extra licence fee and no need to credit us." },
  { question: "Do the components work with Next.js?", answer: "Yes. They work with Next.js, Vite and any other React setup that has Tailwind CSS." },
];

export default function FaqSplitDemo() {
  return (
    <Faq>
      <FaqSplit
        aside={
          <div className="flex flex-col gap-6">
            <FaqHeader align="left" as="div" title="Questions, answered" description="Everything you need to know to get started." />
            <FaqContact href="#" title="Need more help?" description="Talk to a real person." label="Get in touch" className="@xl/faq:flex-col @xl/faq:items-start" />
          </div>
        }
      >
        <FaqList items={items} as="div" />
      </FaqSplit>
    </Faq>
  );
}
