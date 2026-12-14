"use client";

import { NewsletterSignup } from "../waitlist";

const topics = [
  { id: "product", label: "Product updates" },
  { id: "engineering", label: "Engineering" },
  { id: "design", label: "Design" },
  { id: "community", label: "Community" },
];

export default function TopicsExample() {
  return (
    <div className="flex w-full justify-center p-4">
      <NewsletterSignup
        title="Choose what you read"
        description="Pick the topics you care about and we will only send those."
        collectName
        topics={topics}
        consent="I agree to receive emails and can unsubscribe at any time."
        onSubmit={async (values) => {
          console.log("Subscribed", values);
          await new Promise((r) => setTimeout(r, 900));
        }}
      />
    </div>
  );
}
