"use client";

import * as React from "react";
import { LoadingOverlay } from "../loaders";

export default function LoadersOverlay() {
  const [loading, setLoading] = React.useState(false);

  return (
    <div className="w-full max-w-md p-4">
      <LoadingOverlay loading={loading} variant="orbit" label="Loading your report…" className="rounded-xl border bg-card text-card-foreground shadow-sm">
        <div className="space-y-4 p-6">
          <div role="heading" aria-level={3} className="text-lg font-semibold">
            Monthly report
          </div>
          <p className="text-sm text-muted-foreground">Revenue is up 12% on last month. Press the button to load the numbers again.</p>
          <div className="grid grid-cols-3 gap-3 text-center">
            {[
              ["Visits", "24.5k"],
              ["Sales", "1,284"],
              ["Rate", "5.2%"],
            ].map(([k, v]) => (
              <div key={k} className="rounded-lg border p-3">
                <p className="text-xs text-muted-foreground">{k}</p>
                <p className="text-lg font-semibold">{v}</p>
              </div>
            ))}
          </div>
          <button
            type="button"
            onClick={() => {
              setLoading(true);
              setTimeout(() => setLoading(false), 2500);
            }}
            className="inline-flex h-9 w-full cursor-pointer items-center justify-center rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground outline-none transition-colors hover:bg-primary/90 focus-visible:ring-[3px] focus-visible:ring-ring/50"
          >
            Refresh
          </button>
        </div>
      </LoadingOverlay>
    </div>
  );
}
