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
} from "../pricing";

/** The middle card uses `tone="inverted"`: dark in light mode, light in dark mode. The section has a soft colour behind it. */
export default function PricingInverted() {
  return (
    <Pricing defaultPeriod="yearly" className="bg-linear-to-b from-primary/10 via-background to-background">
      <PricingHeader as="div" title="Plans for every studio" description="Pay for what your team uses. Switch plans whenever you like.">
        <PricingToggle yearlyBadge="Save 25%" />
      </PricingHeader>

      <PricingGrid columns={3} className="items-center">
        <PricingCard>
          <PricingCardHeader as="div" name="Solo" description="One designer, unlimited ideas." />
          <PricingPrice monthly={12} yearly={9} />
          <PricingFeatures>
            <PricingFeature>3 active projects</PricingFeature>
            <PricingFeature>Export to PNG and SVG</PricingFeature>
            <PricingFeature included={false}>Shared libraries</PricingFeature>
          </PricingFeatures>
          <PricingButton href="#">Choose Solo</PricingButton>
        </PricingCard>

        <PricingCard featured tone="inverted" badge="Best choice" className="@4xl/pricing:py-10">
          <PricingCardHeader as="div" name="Studio" description="For small teams that ship every week." />
          <PricingPrice monthly={39} yearly={29} />
          <PricingFeatures>
            <PricingFeature>Unlimited projects</PricingFeature>
            <PricingFeature>Shared libraries</PricingFeature>
            <PricingFeature>Version history</PricingFeature>
            <PricingFeature>Priority support</PricingFeature>
          </PricingFeatures>
          <PricingButton href="#">Start 14-day trial</PricingButton>
        </PricingCard>

        <PricingCard>
          <PricingCardHeader as="div" name="Agency" description="Many clients, many brands." />
          <PricingPrice monthly={99} yearly={74} />
          <PricingFeatures>
            <PricingFeature>Everything in Studio</PricingFeature>
            <PricingFeature>Client sharing links</PricingFeature>
            <PricingFeature>Custom branding</PricingFeature>
          </PricingFeatures>
          <PricingButton href="#">Choose Agency</PricingButton>
        </PricingCard>
      </PricingGrid>
    </Pricing>
  );
}
