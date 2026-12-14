"use client";

import * as React from "react";

import { RadioGroup, RadioGroupItem } from "../radio-buttons";

const svg = (children: React.ReactNode) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    {children}
  </svg>
);

const options = [
  { value: "bike", label: "Bicycle", icon: svg(<><circle cx="6" cy="17" r="3.5" /><circle cx="18" cy="17" r="3.5" /><path d="M6 17l4-8h5l3 8M10 9l2 8M14 6h3" /></>) },
  { value: "car", label: "Car", icon: svg(<><path d="M5 16V11l2-5h10l2 5v5M3 16h18v3H3z" /><circle cx="7.5" cy="16" r=".5" /><circle cx="16.5" cy="16" r=".5" /></>) },
  { value: "train", label: "Train", icon: svg(<><rect x="5" y="3" width="14" height="14" rx="3" /><path d="M5 11h14M9 21l2-4M15 21l-2-4" /></>) },
  { value: "bus", label: "Bus", icon: svg(<><rect x="4" y="4" width="16" height="13" rx="2" /><path d="M4 11h16M7 17v3M17 17v3" /></>) },
];

export default function SelectServiceExample() {
  const [value, setValue] = React.useState("car");
  return (
    <div className="p-6">
      <p className="mb-4 text-base font-semibold">Choose your vehicle</p>
      <RadioGroup variant="tile" orientation="horizontal" value={value} onValueChange={setValue} aria-label="Vehicle">
        {options.map((o) => (
          <RadioGroupItem key={o.value} value={o.value} label={o.label} icon={o.icon} />
        ))}
      </RadioGroup>
      <p className="text-muted-foreground mt-4 text-sm">
        Selected: <span className="text-foreground font-medium">{value}</span>
      </p>
    </div>
  );
}
