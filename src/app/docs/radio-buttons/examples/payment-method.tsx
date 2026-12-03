"use client";

import { RadioGroup, RadioGroupItem } from "../radio-buttons";

const icon = (d: string, extra?: string) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden>
    <path d={d} />
    {extra && <path d={extra} />}
  </svg>
);

const methods = [
  {
    value: "card",
    label: "Credit card",
    description: "Visa, Mastercard, Amex",
    icon: icon("M2 4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h20c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2H2zm0 2h20v2H2V6zm0 4h20v8H2v-8zm2 2v1h4v-1H4z"),
  },
  {
    value: "apple",
    label: "Apple Pay",
    description: "Pay with Face ID or Touch ID",
    icon: icon("M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"),
  },
  {
    value: "paypal",
    label: "PayPal",
    description: "Use your PayPal balance",
    icon: icon("M7.076 21.337H2.47a.641.641 0 0 1-.633-.74L4.944.901C5.026.382 5.474 0 5.998 0h7.46c2.57 0 4.578.543 5.69 1.81 1.01 1.15 1.304 2.42 1.012 4.287-.983 5.05-4.349 6.797-8.647 6.797h-2.19c-.524 0-.968.382-1.05.9l-1.12 7.106z"),
  },
];

export default function PaymentMethodExample() {
  return (
    <div className="w-full max-w-md p-6">
      <p className="mb-3 text-base font-semibold">Payment method</p>
      <RadioGroup variant="card" defaultValue="card" aria-label="Payment method">
        {methods.map((m) => (
          <RadioGroupItem key={m.value} value={m.value} label={m.label} description={m.description} icon={m.icon} />
        ))}
      </RadioGroup>
    </div>
  );
}
