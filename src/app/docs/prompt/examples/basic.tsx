"use client";

import * as React from "react";
import { PromptInput } from "../prompt";

export default function PromptBasic() {
  const [sent, setSent] = React.useState<string | null>(null);

  return (
    <div className="flex w-full max-w-xl flex-col gap-3">
      <PromptInput
        allowAttachments={false}
        placeholder="Ask anything..."
        onSubmit={({ text }) => setSent(text)}
      />
      <p role="status" className="text-sm text-muted-foreground">
        {sent ? <>Sent: &ldquo;{sent}&rdquo;</> : "Enter sends, Shift+Enter adds a new line."}
      </p>
    </div>
  );
}
