"use client";

import * as React from "react";
import { ForgotPasswordCode } from "../forgotpassword";

export default function ForgotPasswordCodeDemo() {
  const [verified, setVerified] = React.useState(false);

  if (verified) {
    return (
      <div className="flex w-full justify-center p-4">
        <div role="status" className="w-full max-w-[380px] rounded-xl border bg-card p-6 text-center shadow-lg">
          <p className="font-semibold">Code accepted</p>
          <p className="mt-1 text-sm text-muted-foreground">Now show the new password form.</p>
          <button type="button" onClick={() => setVerified(false)} className="mt-4 cursor-pointer text-sm underline underline-offset-4">
            Try again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex w-full justify-center p-4">
      <ForgotPasswordCode
        email="you@example.com"
        onVerify={async (code) => {
          await new Promise((r) => setTimeout(r, 800));
          // Demo only: the right code is 123456.
          if (code !== "123456") throw new Error("That code is not right. Try 123456.");
          setVerified(true);
        }}
        onResend={() => new Promise((r) => setTimeout(r, 300))}
        resendSeconds={10}
      />
    </div>
  );
}
