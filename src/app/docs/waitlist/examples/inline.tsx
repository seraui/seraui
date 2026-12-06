"use client";

import { NewsletterSignup } from "../waitlist";

export default function InlineExample() {
  return (
    <div className="flex w-full justify-center p-6">
      <NewsletterSignup
        variant="inline"
        title="Stay in the loop"
        description={null}
        buttonLabel="Join"
        note="One email a week. Unsubscribe at any time."
        onSubmit={() => new Promise((r) => setTimeout(r, 800))}
      />
    </div>
  );
}
