"use client";

import {
  Pricing,
  PricingButton,
  PricingCard,
  PricingCardHeader,
  PricingFeature,
  PricingFeatures,
  PricingGrid,
  PricingHeader,
  PricingPrice,
  PricingTable,
  PricingToggle,
} from "../pricing";

/** Four compact plans, and a table under them that compares every feature. */
export default function PricingCompare() {
  return (
    <Pricing defaultPeriod="yearly">
      <PricingHeader as="div" title="Pick a plan" description="Prices are per month. Yearly billing saves two months.">
        <PricingToggle yearlyBadge="2 months free" />
      </PricingHeader>

      <PricingGrid columns={4}>
        {[
          { name: "Free", m: 0, y: undefined, d: "Hobby projects" },
          { name: "Basic", m: 12, y: 10, d: "Side projects" },
          { name: "Pro", m: 32, y: 27, d: "Small teams", featured: true },
          { name: "Max", m: 79, y: 66, d: "Large teams" },
        ].map((p) => (
          <PricingCard key={p.name} featured={p.featured} badge="Popular">
            <PricingCardHeader as="div" name={p.name} description={p.d} />
            <PricingPrice monthly={p.m} yearly={p.y} yearlyNote="billed yearly" />
            <PricingFeatures>
              <PricingFeature>{p.name === "Free" ? "1 user" : "Unlimited users"}</PricingFeature>
            </PricingFeatures>
            <PricingButton href="#">Choose {p.name}</PricingButton>
          </PricingCard>
        ))}
      </PricingGrid>

      <PricingTable
        className="mt-12"
        plans={["Free", "Basic", "Pro", "Max"]}
        featured={2}
        caption="Compare Free, Basic, Pro and Max"
        rows={[
          { label: "Projects", values: ["1", "5", "Unlimited", "Unlimited"] },
          { label: "Storage", values: ["1 GB", "20 GB", "200 GB", "1 TB"] },
          { label: "Custom domain", values: [false, true, true, true] },
          { label: "Analytics", values: [false, false, true, true] },
          { label: "Single sign-on", values: [false, false, false, true] },
          { label: "Support", values: ["Community", "Email", "Priority", "Dedicated"] },
        ]}
      />
    </Pricing>
  );
}
