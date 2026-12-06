"use client";

import { CommandTabs } from "./command-tabs";

export default function CopyButtonView() {
  return (
    <div className="mx-auto w-full max-w-xl">
      <CommandTabs
        commands={{
          npm: "npx shadcn@latest add button",
          pnpm: "pnpm dlx shadcn@latest add button",
          yarn: "yarn dlx shadcn@latest add button",
          bun: "bunx --bun shadcn@latest add button",
        }}
      />
    </div>
  );
}
