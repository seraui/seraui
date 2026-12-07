"use client";

import * as React from "react";
import { BentoGrid, BentoCard } from "./bento-grid";

type IconProps = React.SVGProps<SVGSVGElement>;
const base = { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.75, strokeLinecap: "round", strokeLinejoin: "round" } as const;
const FileText = (p: IconProps) => (<svg {...base} {...p}><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" /><path d="M14 2v6h6M16 13H8M16 17H8M10 9H8" /></svg>);
const Layers = (p: IconProps) => (<svg {...base} {...p}><path d="M12 2 2 7l10 5 10-5-10-5z" /><path d="m2 17 10 5 10-5M2 12l10 5 10-5" /></svg>);
const Share = (p: IconProps) => (<svg {...base} {...p}><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8M16 6l-4-4-4 4M12 2v13" /></svg>);
const Globe = (p: IconProps) => (<svg {...base} {...p}><circle cx="12" cy="12" r="10" /><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20M2 12h20" /></svg>);

const tint = (c: string) => (
  <div
    className="absolute inset-0"
    style={{ background: `radial-gradient(120% 90% at 100% 0%, color-mix(in oklab, ${c} 22%, transparent), transparent 60%)` }}
  />
);

const features = [
  { Icon: FileText, name: "Automated Reporting", description: "Generate and export detailed reports with a single click.", href: "#", cta: "Learn more", className: "lg:col-span-1", color: "#f59e0b" },
  { Icon: Layers, name: "Seamless Integration", description: "Connect with your favorite tools and services effortlessly.", href: "#", cta: "View integrations", className: "lg:col-span-2", color: "#a855f7" },
  { Icon: Share, name: "Real-Time Collaboration", description: "Work together with your team in real time on any project.", href: "#", cta: "Try it now", className: "lg:col-span-2", color: "#3b82f6" },
  { Icon: Globe, name: "Global Reach", description: "Deploy your applications anywhere with our robust infrastructure.", href: "#", cta: "Explore regions", className: "lg:col-span-1", color: "#10b981" },
];

export default function BentoGridView() {
  return (
    <div className="w-full p-4">
      <BentoGrid rowHeight="16rem" className="mx-auto max-w-5xl">
        {features.map((f) => (
          <BentoCard key={f.name} {...f} background={tint(f.color)} />
        ))}
      </BentoGrid>
    </div>
  );
}
