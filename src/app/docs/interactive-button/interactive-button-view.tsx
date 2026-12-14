"use client";

import { CopyButton, ProcessingButton } from "./interactive-button";

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export function CopyButtonView() {
  return (
    <div className="flex items-center justify-center p-10">
      <CopyButton textToCopy="npx shadcn@latest add button" />
    </div>
  );
}

export function ProcessingButtonView() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-4 p-10">
      <ProcessingButton onProcess={async () => (await wait(1500), true)}>
        Download file
      </ProcessingButton>
      <ProcessingButton onProcess={async () => (await wait(1500), false)}>
        Download (fails)
      </ProcessingButton>
    </div>
  );
}

export default function InteractiveButtonView() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-4 p-10">
      <CopyButton textToCopy="npx shadcn@latest add button" />
      <ProcessingButton onProcess={async () => (await wait(1500), true)}>
        Download file
      </ProcessingButton>
    </div>
  );
}
