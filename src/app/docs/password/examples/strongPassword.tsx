"use client";

import { PasswordInput } from "../password";

export default function StrongPasswordInput() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-2">
      <label htmlFor="new-password-demo" className="text-sm font-medium text-title">
        Create password
      </label>
      <PasswordInput id="new-password-demo" placeholder="Create a strong password" showStrength />
    </div>
  );
}
