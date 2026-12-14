"use client";

import { RadioGroup, RadioGroupItem } from "./radio-buttons";

export default function RadioButtonsView() {
  return (
    <div className="flex w-full flex-col items-start gap-8 p-6 sm:p-10">
      <div className="space-y-3">
        <p className="text-sm font-semibold">Notifications</p>
        <RadioGroup defaultValue="mentions" aria-label="Notifications">
          <RadioGroupItem value="all" label="All activity" description="Every comment, mention and update." />
          <RadioGroupItem value="mentions" label="Mentions only" description="Only when someone mentions you." />
          <RadioGroupItem value="none" label="Nothing" description="Turn notifications off." />
          <RadioGroupItem value="digest" label="Weekly digest" description="Coming soon." disabled />
        </RadioGroup>
      </div>

      <div className="space-y-3">
        <p className="text-sm font-semibold">Billing</p>
        <RadioGroup variant="segmented" defaultValue="monthly" aria-label="Billing period">
          <RadioGroupItem value="monthly" label="Monthly" />
          <RadioGroupItem value="yearly" label="Yearly" />
        </RadioGroup>
      </div>
    </div>
  );
}
