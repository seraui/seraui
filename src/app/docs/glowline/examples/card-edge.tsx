"use client";

import { GlowLine } from "../glowline";

export default function CardEdge() {
  return (
    <div className="flex w-full justify-center p-4">
      <div className="w-full max-w-sm overflow-hidden rounded-xl border bg-card text-card-foreground shadow-sm">
        <GlowLine animation="pulse" thickness={2} className="-mt-px" />
        <div className="p-6">
          <p className="font-semibold">Live status</p>
          <p className="mt-1 text-sm text-muted-foreground">
            With no <code>position</code>, the line sits in the flow and uses your
            theme&apos;s primary color.
          </p>
        </div>
      </div>
    </div>
  );
}
