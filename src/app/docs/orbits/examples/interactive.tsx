"use client";

import * as React from "react";

import { Orbit, type OrbitItem } from "../orbits";

// Brand logos from svgl.app, stored in /public/logos/orbits.
const Logo = ({ name, themed }: { name: string; themed?: boolean }) =>
  themed ? (
    <>
      <img src={`/logos/orbits/${name}-light.svg`} alt="" aria-hidden draggable={false} className="dark:hidden" />
      <img src={`/logos/orbits/${name}-dark.svg`} alt="" aria-hidden draggable={false} className="hidden dark:block" />
    </>
  ) : (
    <img src={`/logos/orbits/${name}.svg`} alt="" aria-hidden draggable={false} />
  );

const integrations = [
  {
    id: "stripe",
    label: "Stripe",
    detail: "Payments and signed webhook events for every charge and refund.",
    icon: <Logo name="stripe" />,
  },
  {
    id: "clerk",
    label: "Clerk",
    detail: "SSO, OAuth, and session tokens synced across workspaces.",
    icon: <Logo name="clerk" themed />,
  },
  {
    id: "posthog",
    label: "PostHog",
    detail: "Privacy-first product analytics and session replays out of the box.",
    icon: <Logo name="posthog" />,
  },
  {
    id: "supabase",
    label: "Supabase",
    detail: "Postgres, streamed uploads and edge-cached storage with zero config.",
    icon: <Logo name="supabase" />,
  },
  {
    id: "slack",
    label: "Slack",
    detail: "Deploy and incident alerts delivered to the channels you choose.",
    icon: <Logo name="slack" />,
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
        center={selected.icon}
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
