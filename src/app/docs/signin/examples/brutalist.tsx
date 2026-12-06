"use client";

import { SignUpForm } from "../signin";

export default function BrutalistExample() {
  return (
    <div className="flex w-full justify-center p-6">
      <SignUpForm
        variant="brutalist"
        title="Join us"
        description="Make an account. Start building."
        submitLabel="Sign up"
      />
    </div>
  );
}
