"use client";

import { SignUpForm } from "../signin";

export default function MinimalExample() {
  return (
    <div className="flex w-full justify-center p-6">
      <SignUpForm
        variant="minimal"
        title="Create an account"
        description="No card, only underlined fields."
        showStrength={false}
        signinHref=""
      />
    </div>
  );
}
