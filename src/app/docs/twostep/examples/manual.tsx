"use client";

import { TwoStepVerification } from "../twostep";

export default function ManualExample() {
  return (
    <div className="flex w-full justify-center p-4">
      <TwoStepVerification
        autoFocus={false}
        variant="plain"
        length={4}
        autoSubmit={false}
        icon={null}
        title="Enter your PIN"
        description="Type the 4 digits and press Verify."
        resendSeconds={0}
        onVerify={() => new Promise((r) => setTimeout(r, 800))}
      />
    </div>
  );
}
