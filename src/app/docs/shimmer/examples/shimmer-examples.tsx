"use client";

import * as React from "react";
import { ShimmerButton } from "../shimmer";

function Labeled({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col items-center gap-2">
      {children}
      <code className="text-xs text-muted-foreground">{label}</code>
    </div>
  );
}

export function ShimmerColor() {
  return (
    <div className="flex flex-col items-center gap-3 text-sm text-muted-foreground">
      <p className="shimmer shimmer-color-blue-500/60">Generating response&hellip;</p>
      <p className="shimmer shimmer-color-[#378ADD]">Generating response&hellip;</p>
    </div>
  );
}

export function ShimmerDuration() {
  return (
    <div className="grid w-full max-w-lg gap-6 text-center text-sm text-muted-foreground sm:grid-cols-2">
      <Labeled label="shimmer">
        <p className="shimmer">Generating response&hellip;</p>
      </Labeled>
      <Labeled label="shimmer-duration-1000">
        <p className="shimmer shimmer-duration-1000">Generating response&hellip;</p>
      </Labeled>
    </div>
  );
}

export function ShimmerSpread() {
  return (
    <div className="grid w-full max-w-lg gap-6 text-center text-sm text-muted-foreground sm:grid-cols-2">
      <Labeled label="shimmer-spread-4">
        <p className="shimmer shimmer-spread-4">Generating response&hellip;</p>
      </Labeled>
      <Labeled label="shimmer-spread-24">
        <p className="shimmer shimmer-spread-24">Generating response&hellip;</p>
      </Labeled>
    </div>
  );
}

export function ShimmerAngle() {
  return (
    <div className="grid w-full max-w-lg gap-6 text-center text-sm text-muted-foreground sm:grid-cols-2">
      <Labeled label="shimmer">
        <p className="shimmer">Generating response&hellip;</p>
      </Labeled>
      <Labeled label="shimmer-angle-45">
        <p className="shimmer shimmer-angle-45">Generating response&hellip;</p>
      </Labeled>
    </div>
  );
}

export function ShimmerReverse() {
  return (
    <p className="shimmer shimmer-reverse text-sm text-muted-foreground">
      Generating response&hellip;
    </p>
  );
}

export function ShimmerOnce() {
  const [key, setKey] = React.useState(0);
  return (
    <div className="flex flex-col items-center gap-4">
      <p key={key} className="shimmer shimmer-duration-1100 shimmer-once text-sm text-muted-foreground">
        Response generated.
      </p>
      <ShimmerButton variant="outline" size="sm" onClick={() => setKey((k) => k + 1)}>
        Replay
      </ShimmerButton>
    </div>
  );
}

export function ShimmerNone() {
  return (
    <Labeled label="shimmer md:shimmer-none">
      <p className="shimmer md:shimmer-none text-sm text-muted-foreground">
        Generating response&hellip;
      </p>
    </Labeled>
  );
}

export function ShimmerButtonOptions() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-4">
      <ShimmerButton size="sm">Small</ShimmerButton>
      <ShimmerButton shimmerClassName="shimmer-duration-1000">Fast</ShimmerButton>
      <ShimmerButton variant="outline" size="lg" shimmerClassName="shimmer-color-brand-500">
        Brand highlight
      </ShimmerButton>
      <ShimmerButton disabled>Disabled</ShimmerButton>
    </div>
  );
}
