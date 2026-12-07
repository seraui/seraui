"use client";

import { BentoGrid, BentoCard } from "../bento-grid";

const Spark = (p: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" {...p}>
    <path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M18 6l-2.5 2.5M8.5 15.5 6 18" />
  </svg>
);

export default function LinkExample() {
  return (
    <div className="w-full p-4">
      <BentoGrid columns={2} rowHeight="12rem" className="mx-auto max-w-2xl">
        <BentoCard Icon={Spark} name="Docs" description="Read the guides." href="#docs" cta="Open docs" />
        <BentoCard Icon={Spark} name="Changelog" description="See what is new." href="#changelog" cta="See changes" />
      </BentoGrid>
    </div>
  );
}
