"use client";

import { Faq, FaqContact, FaqHeader, FaqList } from "../faq";

const items = [
  { question: "Can I try it before I pay?", answer: "Yes. Every plan has a 14 day free trial and it does not ask for a card." },
  { question: "Can I change my plan later?", answer: "Yes. You can upgrade or downgrade at any time, and the change applies at the next billing date." },
  { question: "What payment methods do you accept?", answer: "All major credit cards and bank transfer on yearly plans." },
  { question: "How do I cancel?", answer: "Open Settings, then Billing, then Cancel plan. You keep access until the end of the period you paid for." },
];

export default function FaqCards() {
  return (
    <Faq>
      <FaqHeader as="div" title="Billing questions" description="One answer is open at a time." />
      <div className="mx-auto max-w-2xl space-y-8">
        <FaqList items={items} as="div" variant="cards" type="single" defaultValue={["1"]} />
        <FaqContact href="#" description="Our team can help with invoices and plans." />
      </div>
    </Faq>
  );
}
