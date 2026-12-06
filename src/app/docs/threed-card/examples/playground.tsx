"use client";

import * as React from "react";
import { ThreeDCard, ThreeDCardLayer } from "../threed-card";

function Slider({ label, value, min, max, step, onChange }: { label: string; value: number; min: number; max: number; step: number; onChange: (v: number) => void }) {
  return (
    <label className="flex items-center gap-3 text-sm">
      <span className="w-28 text-muted-foreground">{label}</span>
      <input type="range" min={min} max={max} step={step} value={value} onChange={(e) => onChange(Number(e.target.value))} className="flex-1 accent-primary" />
      <span className="w-10 text-right tabular-nums">{value}</span>
    </label>
  );
}

export default function PlaygroundExample() {
  const [rotation, setRotation] = React.useState(12);
  const [scale, setScale] = React.useState(1.05);
  const [parallax, setParallax] = React.useState(40);
  const [reverse, setReverse] = React.useState(false);

  return (
    <div className="mx-auto grid w-full max-w-3xl items-center gap-8 p-6 md:grid-cols-2">
      <div className="space-y-3">
        <Slider label="maxRotation" value={rotation} min={0} max={30} step={1} onChange={setRotation} />
        <Slider label="hoverScale" value={scale} min={1} max={1.15} step={0.01} onChange={setScale} />
        <Slider label="parallaxOffset" value={parallax} min={0} max={100} step={5} onChange={setParallax} />
        <label className="flex items-center gap-3 text-sm">
          <input type="checkbox" checked={reverse} onChange={(e) => setReverse(e.target.checked)} className="accent-primary" />
          <span className="text-muted-foreground">reverse</span>
        </label>
      </div>
      <ThreeDCard className="mx-auto w-64" maxRotation={rotation} hoverScale={scale} parallaxOffset={parallax} reverse={reverse}>
        <div className="space-y-2 p-6">
          <ThreeDCardLayer depth={1}>
            <div className="size-12 rounded-xl bg-gradient-to-br from-emerald-400 to-sky-500" />
          </ThreeDCardLayer>
          <ThreeDCardLayer depth={0.8}>
            <p className="pt-2 text-lg font-semibold">Playground</p>
          </ThreeDCardLayer>
          <ThreeDCardLayer depth={0.5}>
            <p className="text-sm text-muted-foreground">Change the sliders and hover the card.</p>
          </ThreeDCardLayer>
        </div>
      </ThreeDCard>
    </div>
  );
}
