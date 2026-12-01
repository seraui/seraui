"use client";

import * as React from "react";
import { PromptInput, type PromptSubmit } from "../prompt";

const GlobeIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <circle cx="12" cy="12" r="10" />
    <path d="M2 12h20M12 2a15.3 15.3 0 0 1 0 20 15.3 15.3 0 0 1 0-20" />
  </svg>
);
const ImageIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <rect width="18" height="18" x="3" y="3" rx="2" />
    <circle cx="9" cy="9" r="2" />
    <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />
  </svg>
);

export default function PromptTools() {
  const [last, setLast] = React.useState<PromptSubmit | null>(null);

  return (
    <div className="flex w-full max-w-xl flex-col gap-3">
      <PromptInput
        placeholder="Attach files, pick tools and a model"
        tools={[
          { id: "web", label: "Web search", icon: <GlobeIcon /> },
          { id: "image", label: "Create image", icon: <ImageIcon /> },
        ]}
        defaultTools={["web"]}
        models={["Sera Pro", "Sera Fast", "Sera Mini"]}
        onSubmit={setLast}
      />
      <p role="status" className="text-sm text-muted-foreground">
        {last
          ? `Sent with model ${last.model}, tools: ${last.tools.join(", ") || "none"}, files: ${last.files.length}`
          : "Use + to attach files or turn tools on; remove a tool with its ×."}
      </p>
    </div>
  );
}
