"use client";

import * as React from "react";
import { PromptInput, type PromptCommand } from "../prompt";

const commands: PromptCommand[] = [
  { id: "image", label: "Image", description: "Create an image" },
  { id: "translate", label: "Translate", description: "Translate text" },
  { id: "summarize", label: "Summarize", description: "Shorten long text" },
  { id: "explain", label: "Explain", description: "Explain code or an idea" },
];

export default function PromptCommands() {
  const [sent, setSent] = React.useState<string | null>(null);

  return (
    <div className="flex w-full max-w-xl flex-col gap-3">
      <PromptInput
        allowAttachments={false}
        placeholder="Type / to see commands"
        commands={commands}
        onSubmit={({ command, text }) => setSent(`${command ? `/${command.id} ` : ""}${text}`)}
      />
      <p role="status" className="text-sm text-muted-foreground">
        {sent ? <>Sent: &ldquo;{sent}&rdquo;</> : "Use ↑ ↓ and Enter or Tab to pick a command."}
      </p>
    </div>
  );
}
