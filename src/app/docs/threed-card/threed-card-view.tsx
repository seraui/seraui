"use client";

import { ThreeDCard, ThreeDCardLayer } from "./threed-card";

export default function ThreeDCardView() {
  return (
    <div className="flex justify-center p-6">
      <ThreeDCard className="w-80" parallaxOffset={50}>
        <div className="p-3">
          <div className="relative">
            <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-muted">
            </div>
            <ThreeDCardLayer depth={0.6} className="absolute inset-x-0 bottom-3 flex justify-center">
              <span className="rounded-full border bg-background/90 px-3 py-1 text-xs font-medium shadow-sm backdrop-blur">
                New · Limited
              </span>
            </ThreeDCardLayer>
          </div>
          <div className="px-2 pb-2 pt-4">
            <ThreeDCardLayer depth={1}>
              <p className="text-xl font-semibold tracking-tight">Aurora Series</p>
            </ThreeDCardLayer>
            <ThreeDCardLayer depth={0.7}>
              <p className="mt-1 text-sm text-muted-foreground">
                Move your pointer over the card. The title, badge and button float above it.
              </p>
            </ThreeDCardLayer>
            <ThreeDCardLayer depth={1.4} className="mt-4">
              <button type="button" className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground shadow-sm outline-none transition-[color,background-color,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] [@media(hover:hover)]:hover:bg-primary/90 focus-visible:ring-[3px] focus-visible:ring-ring/50 motion-reduce:transition-none">
                Explore
              </button>
            </ThreeDCardLayer>
          </div>
        </div>
      </ThreeDCard>
    </div>
  );
}
