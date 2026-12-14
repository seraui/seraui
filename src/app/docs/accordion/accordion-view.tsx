"use client";

import { Accordion, type AccordionItemData } from "./accordion";

const icon = (children: React.ReactNode) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round">
    {children}
  </svg>
);

const items: AccordionItemData[] = [
  { id: "account", icon: icon(<><rect x="2" y="7" width="20" height="14" rx="2" /><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" /></>), title: "How do I create an account?", content: 'To create an account, simply click the "Sign Up" button at the top-right corner of the page and fill in your details. It only takes a minute!' },
  { id: "plan", icon: icon(<><path d="M16 3h5v5" /><path d="M4 20 21 3" /><path d="M21 16v5h-5" /><path d="m15 15 6 6" /><path d="M4 4l5 5" /></>), title: "Can I change my subscription plan?", content: "Yes, you can upgrade or downgrade your subscription plan at any time from your account settings. Changes will be prorated." },
  { id: "password", icon: icon(<><circle cx="12" cy="12" r="10" /><path d="M12 8v4M12 16h.01" /></>), title: "What happens if I forget my password?", content: "Don't worry! You can reset your password with the 'Forgot Password' link on the login page. We'll send a reset link to your email." },
  { id: "guides", icon: icon(<><path d="M12 7v14" /><path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z" /></>), title: "Where can I find the user guides?", content: 'All our guides are in the "Help" section of our website. You can also search for specific topics.' },
  { id: "payment", icon: icon(<><path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2" /><path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4" /></>), title: "What payment methods do you accept?", content: "We accept all major credit cards, including Visa, MasterCard and American Express. We also support payments via PayPal." },
  { id: "support", icon: icon(<><rect x="2" y="4" width="20" height="16" rx="2" /><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" /></>), title: "How can I contact customer support?", content: "Our support team is available 24/7. Reach us through the contact form, by email at support@example.com, or through live chat." },
];

export default function AccordionView() {
  return (
    <div className="mx-auto w-full max-w-2xl p-4">
      <h2 className="mb-6 text-center text-2xl font-bold tracking-tight">General Questions</h2>
      <Accordion items={items} defaultValue={["password"]} />
    </div>
  );
}
