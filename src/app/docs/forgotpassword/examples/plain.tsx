"use client";

import { ForgotPasswordForm } from "../forgotpassword";

export default function ForgotPasswordPlain() {
  return (
    <div className="flex w-full justify-center p-4 py-10">
      <ForgotPasswordForm
        variant="plain"
        icon={null}
        title="Reset your password"
        description="We will email you a link. It works for one hour."
        submitLabel="Email me the link"
        backLabel="Return to sign in"
        resendSeconds={15}
        onSubmit={() => new Promise((r) => setTimeout(r, 700))}
      />
    </div>
  );
}
