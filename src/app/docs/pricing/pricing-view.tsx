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
  PricingToggle,
} from "./pricing";

export default function PricingView() {
  return (
    <Pricing defaultPeriod="monthly">
      <PricingHeader
        as="div"
        title="Simple pricing, no surprises"
        description="Start free and upgrade when you need more. Change or cancel any time."
      >
        <PricingToggle yearlyBadge="Save 20%" />
      </PricingHeader>

      <PricingGrid columns={3}>
        <PricingCard>
          <PricingCardHeader as="div" name="Starter" description="For trying things out." />
          <PricingPrice monthly={0} />
          <PricingFeatures>
            <PricingFeature>1 project</PricingFeature>
            <PricingFeature>Community support</PricingFeature>
            <PricingFeature included={false}>Custom domain</PricingFeature>
            <PricingFeature included={false}>Analytics</PricingFeature>
          </PricingFeatures>
          <PricingButton href="#">Get started</PricingButton>
        </PricingCard>

        <PricingCard featured badge="Most popular">
          <PricingCardHeader as="div" name="Pro" description="For growing teams and products." />
          <PricingPrice monthly={29} yearly={23} />
          <PricingFeatures>
            <PricingFeature>Unlimited projects</PricingFeature>
            <PricingFeature>Priority support</PricingFeature>
            <PricingFeature>Custom domain</PricingFeature>
            <PricingFeature>Analytics</PricingFeature>
          </PricingFeatures>
          <PricingButton href="#">Start free trial</PricingButton>
        </PricingCard>

        <PricingCard>
          <PricingCardHeader as="div" name="Enterprise" description="For large companies." />
          <PricingPrice monthly="Custom" />
          <PricingFeatures>
            <PricingFeature>Everything in Pro</PricingFeature>
            <PricingFeature>Single sign-on</PricingFeature>
            <PricingFeature>Dedicated manager</PricingFeature>
            <PricingFeature>Service agreement</PricingFeature>
          </PricingFeatures>
          <PricingButton href="#">Contact sales</PricingButton>
        </PricingCard>
      </PricingGrid>
    </Pricing>
  );
}
