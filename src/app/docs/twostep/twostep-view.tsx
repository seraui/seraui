"use client";

import { TwoStepVerification } from "./twostep";

export default function TwoStepView() {
  return (
    <div className="flex w-full justify-center p-4">
      <TwoStepVerification
        autoFocus={false}
        destination="+1 ••• ••• 0604"
        resendSeconds={20}
        onVerify={async (code) => {
          await new Promise((r) => setTimeout(r, 1000));
          if (code !== "123456") throw new Error("That code is not correct. Try 123456.");
        }}
        onResend={() => new Promise((r) => setTimeout(r, 500))}
      />
    </div>
  );
}
