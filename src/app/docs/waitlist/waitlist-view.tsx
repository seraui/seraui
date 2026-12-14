"use client";

import { NewsletterSignup } from "./waitlist";

export default function NewsletterView() {
  return (
    <div className="flex w-full justify-center p-4">
      <NewsletterSignup
        onSubmit={async ({ email }) => {
          await new Promise((r) => setTimeout(r, 1200));
          if (email.toLowerCase().startsWith("fail@")) throw new Error("failed");
        }}
        note="No spam. Unsubscribe at any time."
      />
    </div>
  );
}
