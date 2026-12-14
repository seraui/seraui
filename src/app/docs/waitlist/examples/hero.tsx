"use client";

import { NewsletterSignup } from "../waitlist";

export default function HeroExample() {
  return (
    <div className="flex w-full justify-center p-4">
      <NewsletterSignup
        variant="hero"
        title="Every success starts with a dream. Yours begins here."
        description="A platform where founders, indie hackers and investors connect, collaborate and fund the next big thing."
        buttonLabel="Get notified"
        socialProof={{ count: "10k+", label: "joined already" }}
        onSubmit={() => new Promise((r) => setTimeout(r, 1000))}
      />
    </div>
  );
}
