"use client";

import { BentoGrid, BentoCard } from "../bento-grid";

const bars = [38, 62, 45, 80, 55, 92, 70];

export default function DashboardExample() {
  return (
    <div className="w-full p-4">
      <BentoGrid columns={4} rowHeight="11rem" className="mx-auto max-w-5xl">
        <BentoCard name="Revenue" description="Last 7 days" className="lg:col-span-2 lg:row-span-2">
          <div className="flex h-full items-end gap-2 px-6 pt-6">
            {bars.map((h, i) => (
              <div key={i} className="flex-1 rounded-t-md bg-primary/80" style={{ height: `${h}%` }} />
            ))}
          </div>
        </BentoCard>
        <BentoCard name="Users" description="12,480 active">
          <div className="px-6 pt-6 text-4xl font-bold tracking-tight">+8%</div>
        </BentoCard>
        <BentoCard name="Orders" description="1,204 this week">
          <div className="px-6 pt-6 text-4xl font-bold tracking-tight">+14%</div>
        </BentoCard>
        <BentoCard name="Uptime" description="Past 30 days" className="lg:col-span-2">
          <div className="px-6 pt-6 text-4xl font-bold tracking-tight">99.98%</div>
        </BentoCard>
      </BentoGrid>
    </div>
  );
}
