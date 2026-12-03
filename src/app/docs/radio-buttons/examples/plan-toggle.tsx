"use client";

import * as React from "react";

import { RadioGroup, RadioGroupItem } from "../radio-buttons";

export default function PlanToggleExample() {
  const [plan, setPlan] = React.useState("solo");
  return (
    <div className="flex flex-col items-center gap-5 p-6">
      <RadioGroup variant="segmented" value={plan} onValueChange={setPlan} aria-label="Plan">
        <RadioGroupItem value="free" label="Free" />
        <RadioGroupItem value="solo" label="Solo" />
        <RadioGroupItem value="team" label="Team" />
      </RadioGroup>
      <RadioGroup variant="segmented" size="sm" defaultValue="b" aria-label="Small segmented">
        <RadioGroupItem value="a" label="Small" />
        <RadioGroupItem value="b" label="Segmented" />
        <RadioGroupItem value="c" label="Control" />
      </RadioGroup>
      <p className="text-muted-foreground text-sm">
        Current plan: <span className="text-foreground font-medium capitalize">{plan}</span>
      </p>
    </div>
  );
}
