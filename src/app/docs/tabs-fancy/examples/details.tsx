"use client";

import { FancyTabs } from "../tabs-fancy";

const items = [
  { id: "inbox", name: "Inbox", icon: "📥", description: "New messages", badge: 12, content: "Twelve messages are waiting for you." },
  { id: "starred", name: "Starred", icon: "⭐", description: "Saved for later", badge: 3, content: "Three messages you saved." },
  { id: "sent", name: "Sent", icon: "📤", description: "Your replies", content: "Everything you have sent." },
  { id: "spam", name: "Spam", icon: "🚫", description: "Filtered out", disabled: true, content: "Filtered messages." },
];

export default function DetailsExample() {
  return (
    <div className="flex w-full justify-center p-4">
      <FancyTabs items={items} orientation="vertical" gradient="from-orange-500 to-pink-500" />
    </div>
  );
}
