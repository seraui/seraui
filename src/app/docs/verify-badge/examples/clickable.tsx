"use client";

import * as React from "react";
import { VerifyBadge, type VerifyType } from "../verify-badge";

const details: Record<VerifyType, string> = {
  basic: "Identity confirmed with a government ID.",
  gold: "Verified business with 1,000+ completed orders.",
  premium: "Official Sera UI partner since 2024.",
};

export default function VerifyBadgeClickable() {
  const [open, setOpen] = React.useState<VerifyType | null>(null);

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="flex flex-wrap items-center justify-center gap-3">
        {(["basic", "gold", "premium"] as const).map((type) => (
          <VerifyBadge
            key={type}
            type={type}
            aria-pressed={open === type}
            onClick={() => setOpen(open === type ? null : type)}
          />
        ))}
      </div>
      <p role="status" className="min-h-5 text-sm text-muted-foreground">
        {open ? details[open] : "Click a badge to see what it means."}
      </p>
    </div>
  );
}
