"use client";

import { PasswordInput } from "./password";

export default function PasswordView() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-2">
      <label htmlFor="password-demo" className="text-sm font-medium text-title">
        Password
      </label>
      <PasswordInput id="password-demo" placeholder="Enter your password" />
    </div>
  );
}
