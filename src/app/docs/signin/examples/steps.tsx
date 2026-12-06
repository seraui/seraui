"use client";

import { SignUpForm } from "../signin";

export default function StepsExample() {
  return (
    <div className="flex w-full justify-center p-6">
      <SignUpForm
        flow="steps"
        title="Let's get you started"
        description="One question at a time."
        onSubmit={() => new Promise((r) => setTimeout(r, 1000))}
      />
    </div>
  );
}
