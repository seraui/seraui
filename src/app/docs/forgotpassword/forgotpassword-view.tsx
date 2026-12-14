"use client";

import { ForgotPasswordForm } from "./forgotpassword";

export default function ForgotPasswordView() {
  return (
    <div className="flex w-full justify-center p-4">
      <ForgotPasswordForm
        onSubmit={async (email) => {
          // Replace with your own request. Throw an error to show it under the field.
          await new Promise((r) => setTimeout(r, 900));
          if (email.endsWith("@fail.test")) throw new Error("We could not find an account with that email.");
        }}
      />
    </div>
  );
}
