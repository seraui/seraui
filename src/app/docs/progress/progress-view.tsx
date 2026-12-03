"use client";

import * as React from "react";
import { Progress } from "./progress";

export default function ProgressView() {
  const [value, setValue] = React.useState(35);

  React.useEffect(() => {
    const id = setInterval(() => setValue((v) => (v >= 100 ? 0 : v + 5)), 1200);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="mx-auto flex w-full max-w-md flex-col gap-7 p-8">
      <Progress label="Uploading photos" value={value} showValue />
      <Progress label="Gradient" value={value} variant="gradient" size="lg" />
      <Progress label="Striped" value={72} striped variant="success" size="lg" showValue />
      <Progress label="Indeterminate" value={null} />
      <div className="flex gap-2">
        {[-10, 10].map((step) => (
          <button
            key={step}
            type="button"
            onClick={() => setValue((v) => Math.min(100, Math.max(0, v + step)))}
            className="rounded-md border border-border bg-card px-3 py-1.5 text-sm font-medium transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
          >
            {step > 0 ? `+${step}` : step}
          </button>
        ))}
      </div>
    </div>
  );
}
