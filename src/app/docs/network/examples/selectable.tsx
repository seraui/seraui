"use client";

import * as React from "react";

import { Network, type NetworkNode } from "../network";

const hub: NetworkNode = { name: "Core API", role: "Hub" };

const services: NetworkNode[] = [
  { name: "Auth", role: "Sign-in and tokens" },
  { name: "Billing", role: "Plans and invoices" },
  { name: "Search", role: "Full-text index" },
  { name: "Storage", role: "Files and media" },
  { name: "Email", role: "Transactional mail" },
  { name: "Events", role: "Webhooks and queues" },
];

const clients: NetworkNode[] = [
  { name: "Web app", role: "Next.js" },
  { name: "iOS", role: "Swift" },
  { name: "Android", role: "Kotlin" },
  { name: "CLI", role: "Node" },
  { name: "Admin", role: "Internal" },
  { name: "Partner", role: "Public API" },
  { name: "Docs", role: "Static site" },
  { name: "Jobs", role: "Workers" },
];

export default function NetworkSelectableExample() {
  const [selected, setSelected] = React.useState<NetworkNode | null>(null);

  return (
    <div className="w-full p-4 sm:p-8">
      <Network
        center={hub}
        rings={[services, clients]}
        autoPlay={false}
        onSelect={setSelected}
        className="max-w-[520px]"
        label="Services and clients"
      />
      <p
        aria-live="polite"
        className="text-muted-foreground mt-4 text-center text-sm"
      >
        {selected
          ? `Selected: ${selected.name}${selected.role ? ` · ${selected.role}` : ""}`
          : "Click a node to select it."}
      </p>
    </div>
  );
}
