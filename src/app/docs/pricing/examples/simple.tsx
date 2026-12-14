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
} from "../pricing";

/** Two plans with a fixed price. There is no toggle, and `suffix` says how the price is charged. */
export default function PricingSimple() {
  return (
    <Pricing>
      <PricingHeader as="div" title="Pay once, use forever" description="No subscription. Updates for one year are included." />
      <PricingGrid columns={2}>
        <PricingCard>
          <PricingCardHeader as="div" name="Personal" description="For one person on one project." />
          <PricingPrice monthly={49} suffix="one time" />
          <PricingFeatures>
            <PricingFeature>All components</PricingFeature>
            <PricingFeature>1 project</PricingFeature>
            <PricingFeature>1 year of updates</PricingFeature>
          </PricingFeatures>
          <PricingButton href="#">Buy Personal</PricingButton>
        </PricingCard>
        <PricingCard featured badge="Best value">
          <PricingCardHeader as="div" name="Team" description="For teams that ship many projects." />
          <PricingPrice monthly={149} suffix="one time" />
          <PricingFeatures>
            <PricingFeature>All components</PricingFeature>
            <PricingFeature>Unlimited projects</PricingFeature>
            <PricingFeature>Lifetime updates</PricingFeature>
            <PricingFeature>Private chat support</PricingFeature>
          </PricingFeatures>
          <PricingButton href="#">Buy Team</PricingButton>
        </PricingCard>
      </PricingGrid>
    </Pricing>
  );
}
