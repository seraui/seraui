"use client";

import * as React from "react";

import { Orbit, type OrbitItem } from "../orbits";

const svgProps = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.75,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

const integrations = [
  {
    id: "webhooks",
    label: "Webhooks",
    detail: "Receive signed real-time events on every commit or deploy.",
    icon: (
      <svg {...svgProps}>
        <path d="M18 16.98h-5.99c-1.1 0-1.95.94-2.48 1.9A4 4 0 0 1 2 17c.01-.7.2-1.4.57-2" />
        <path d="m6 17 3.13-5.78c.53-.97.1-2.18-.5-3.1a4 4 0 1 1 6.89-4.06" />
        <path d="m12 6 3.13 5.73C15.66 12.7 16.9 13 18 13a4 4 0 0 1 0 8" />
      </svg>
    ),
  },
  {
    id: "auth",
    label: "Authentication",
    detail: "SSO, OAuth, and session tokens synced across workspaces.",
    icon: (
      <svg {...svgProps}>
        <path d="m15.5 7.5 2.3 2.3a1 1 0 0 0 1.4 0l2.1-2.1a1 1 0 0 0 0-1.4L19 4" />
        <path d="m21 2-9.6 9.6" />
        <circle cx="7.5" cy="15.5" r="5.5" />
      </svg>
    ),
  },
  {
    id: "analytics",
    label: "Analytics",
    detail: "Privacy-first usage metrics and core web vitals out of the box.",
    icon: (
      <svg {...svgProps}>
        <path d="M3 3v16a2 2 0 0 0 2 2h16" />
        <path d="m19 9-5 5-4-4-3 3" />
      </svg>
    ),
  },
  {
    id: "storage",
    label: "Object Storage",
    detail: "Streamed uploads and edge-cached media assets with zero config.",
    icon: (
      <svg {...svgProps}>
        <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
        <path d="m3.3 7 8.7 5 8.7-5" />
        <path d="M12 22V12" />
      </svg>
    ),
  },
  {
    id: "queues",
    label: "Job Queues",
    detail: "Automatic retries and scheduled background workflows.",
    icon: (
      <svg {...svgProps}>
        <path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8" />
        <path d="M21 3v5h-5" />
      </svg>
    ),
  },
];

export default function OrbitInteractiveExample() {
  const [selected, setSelected] = React.useState(integrations[0]);

  const items: OrbitItem[] = integrations.map((item) => ({
    id: item.id,
    label: item.label,
    icon: item.icon,
    onClick: () => setSelected(item),
  }));

  return (
    <div className="flex w-full flex-col items-center gap-4 py-4">
      <Orbit
        label="Interactive platform modules"
        size={340}
        centerLabel="Selected module"
        centerSize="sm"
        center={<span className="text-primary">{selected.icon}</span>}
        items={items}
        radius={128}
        duration={16}
        reverse
        track="dashed"
        pauseOnHover
      />
      <div className="max-w-sm text-center" aria-live="polite">
        <p className="text-sm font-semibold text-title">{selected.label}</p>
        <p className="mt-0.5 text-sm text-muted-foreground">{selected.detail}</p>
      </div>
    </div>
  );
}
