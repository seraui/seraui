"use client";

import { Network, type NetworkNode } from "../network";

const hub: NetworkNode = { name: "Sera UI" };

const team: NetworkNode[] = [
  { name: "Ava Chen", role: "Design" },
  { name: "Liam Ortiz", role: "Frontend" },
  { name: "Noor Rahman", role: "Backend" },
  { name: "Ethan Cole", role: "Product" },
  { name: "Mia Stone", role: "Docs" },
  { name: "Leo Park", role: "QA" },
  { name: "Iris Kaya", role: "Support" },
];

export default function NetworkInitialsExample() {
  return (
    <div className="w-full p-4 sm:p-8">
      <Network
        center={hub}
        rings={[team]}
        radii={[34]}
        autoPlay={1800}
        className="max-w-[460px]"
        label="Team without photos"
      />
    </div>
  );
}
