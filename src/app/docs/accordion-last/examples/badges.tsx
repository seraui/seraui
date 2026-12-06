"use client";

import { FancyAccordion } from "../accordion-last";

const icon = (children: React.ReactNode) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
    {children}
  </svg>
);

const items = [
  { title: "Is my data secure?", badge: icon(<><rect x="3" y="11" width="18" height="11" rx="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" /></>), content: "Yes. Data is encrypted in transit and at rest." },
  { title: "Do you offer refunds?", badge: icon(<><path d="M3 12a9 9 0 1 0 3-6.7L3 8" /><path d="M3 3v5h5" /></>), content: "Within 30 days of purchase, no questions asked." },
  { title: "Can I cancel any time?", badge: icon(<><circle cx="12" cy="12" r="10" /><path d="m15 9-6 6M9 9l6 6" /></>), content: "Yes, from your account settings. You keep access until the period ends." },
  { title: "Paused question", content: "You can not open this one.", disabled: true },
];

export default function BadgesExample() {
  return (
    <div className="mx-auto w-full max-w-xl p-4">
      <FancyAccordion type="multiple" accent="emerald" defaultValue={["0", "1"]} items={items} />
    </div>
  );
}
