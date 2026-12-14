"use client";

import * as React from "react";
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

const PER_SEAT = 8;
const YEARLY_DISCOUNT = 0.8;

/** The price depends on a slider. The slider is a native range input, so it works with the keyboard and screen readers. */
export default function PricingSeats() {
  const [seats, setSeats] = React.useState(12);
  const id = React.useId();
  const monthly = seats * PER_SEAT;
  const yearly = Math.round(monthly * YEARLY_DISCOUNT);

  return (
    <Pricing>
      <PricingHeader as="div" title="Pay per seat" description={`$${PER_SEAT} per person each month. Drag to see your price.`}>
        <PricingToggle yearlyBadge="Save 20%" />
      </PricingHeader>

      <PricingGrid columns={2}>
        <PricingCard featured badge="Flexible">
          <PricingCardHeader as="div" name="Team" description="Grows as your team grows." />

          <div className="flex flex-col gap-3">
            <div className="flex items-baseline justify-between text-sm">
              <label htmlFor={id} className="font-medium">
                Team size
              </label>
              <output htmlFor={id} className="font-semibold tabular-nums">
                {seats} {seats === 1 ? "seat" : "seats"}
              </output>
            </div>
            <input
              id={id}
              type="range"
              min={1}
              max={50}
              value={seats}
              onChange={(e) => setSeats(Number(e.target.value))}
              aria-valuetext={`${seats} ${seats === 1 ? "seat" : "seats"}`}
              style={{ "--pct": `${((seats - 1) / 49) * 100}%` } as React.CSSProperties}
              className={[
                "h-5 w-full cursor-pointer appearance-none bg-transparent outline-none",
                "focus-visible:[&::-webkit-slider-thumb]:ring-[3px] focus-visible:[&::-webkit-slider-thumb]:ring-ring/50",
                // the track (with a filled part) and the round thumb, for WebKit and Firefox
                "[&::-webkit-slider-runnable-track]:h-2 [&::-webkit-slider-runnable-track]:rounded-full [&::-webkit-slider-runnable-track]:[background-image:linear-gradient(to_right,var(--primary)_var(--pct),var(--muted)_var(--pct))]",
                "[&::-moz-range-track]:h-2 [&::-moz-range-track]:rounded-full [&::-moz-range-track]:[background-image:linear-gradient(to_right,var(--primary)_var(--pct),var(--muted)_var(--pct))]",
                "[&::-webkit-slider-thumb]:-mt-1.5 [&::-webkit-slider-thumb]:size-5 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-background [&::-webkit-slider-thumb]:bg-primary [&::-webkit-slider-thumb]:shadow",
                "[&::-moz-range-thumb]:size-5 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-2 [&::-moz-range-thumb]:border-background [&::-moz-range-thumb]:bg-primary",
              ].join(" ")}
            />
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>1</span>
              <span>50</span>
            </div>
          </div>

          <PricingPrice monthly={monthly} yearly={yearly} suffix="/month" yearlyNote="billed yearly, 20% off" announce={false} />
          <PricingFeatures>
            <PricingFeature>Every feature included</PricingFeature>
            <PricingFeature>Shared workspaces</PricingFeature>
            <PricingFeature>Email support</PricingFeature>
          </PricingFeatures>
          <PricingButton href="#">Start with {seats} {seats === 1 ? "seat" : "seats"}</PricingButton>
        </PricingCard>

        <PricingCard tone="inverted">
          <PricingCardHeader as="div" name="Enterprise" description="More than 50 people, or special needs." />
          <PricingPrice monthly="Let's talk" />
          <PricingFeatures>
            <PricingFeature>Volume discounts</PricingFeature>
            <PricingFeature>Single sign-on and audit log</PricingFeature>
            <PricingFeature>Dedicated success manager</PricingFeature>
            <PricingFeature>Custom contract and invoicing</PricingFeature>
          </PricingFeatures>
          <PricingButton href="#">Contact sales</PricingButton>
        </PricingCard>
      </PricingGrid>
    </Pricing>
  );
}
