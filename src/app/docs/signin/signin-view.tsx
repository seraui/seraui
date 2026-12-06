"use client";

import * as React from "react";
import { SignUpForm, type SignUpValues } from "./signin";

export default function SignUpView() {
  const [error, setError] = React.useState<string | null>(null);

  const handleSubmit = async ({ email }: SignUpValues) => {
    setError(null);
    await new Promise((r) => setTimeout(r, 1200));
    if (email.toLowerCase() === "taken@example.com") setError("This email is already used. Try signing in instead.");
  };

  return (
    <div className="flex w-full justify-center p-4">
      <SignUpForm
        onSubmit={handleSubmit}
        error={error}
        terms="By creating an account, you agree to our Terms and Privacy Policy."
      />
    </div>
  );
}
