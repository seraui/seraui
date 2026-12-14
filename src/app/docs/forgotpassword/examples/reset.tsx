"use client";

import { ResetPasswordForm } from "../forgotpassword";

export default function ResetPasswordDemo() {
  return (
    <div className="flex w-full justify-center p-4">
      <ResetPasswordForm onSubmit={() => new Promise((r) => setTimeout(r, 900))} />
    </div>
  );
}
