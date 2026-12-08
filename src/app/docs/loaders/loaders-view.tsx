"use client";

import * as React from "react";
import { Spinner, spinnerNames, type SpinnerName, type SpinnerProps } from "./loaders";

const names: Record<SpinnerName, string> = {
  spin: "Spin",
  ring: "Ring",
  "dual-ring": "Dual ring",
  orbit: "Orbit",
  dots: "Bounce dots",
  "scale-dots": "Scale dots",
  pulse: "Pulse",
  ripple: "Ripple",
  bars: "Bars",
  grid: "Grid",
  flip: "Flip",
  clock: "Clock",
  bar: "Progress bar",
  chase: "Chase",
  gradient: "Gradient ring",
  "ring-180": "180 ring",
  "ring-180-bg": "180 ring with background",
  "ring-270": "270 ring",
  "ring-270-bg": "270 ring with background",
  "tail-spin": "Tail spin",
  "dots-bounce": "3 dots bounce",
  "dots-fade": "3 dots fade",
  "dots-move": "3 dots move",
  "dots-rotate": "3 dots rotate",
  "dots-scale": "3 dots scale",
  "dots-scale-middle": "3 dots scale middle",
  "bouncing-dots": "Bouncing dots",
  "folding-cube": "Folding cube",
  "heart-beat": "Heart beat",
  "hourglass": "Hourglass",
  "gears": "Gears",
  "newtons-cradle": "Newton's cradle",
  "infinity": "Infinity",
  "flower-spin": "Flower spin",
  "dots-12": "12 dots scale rotate",
  "clockwise-fade": "Clockwise fade",
  "square-chase": "Square chase",
  "tadpole": "Tadpole",
  "tadpole-spin": "Tadpole spin",
  "blocks-wave": "Blocks wave",
  "blocks-shuffle": "Blocks shuffle",
  "line-wave": "Line wave",
  "pulsing-beacon": "Pulsing beacon",
  "pulsing-grid": "Pulsing grid",
  "wifi-signal": "Wifi signal",
  "ripple-effect": "Ripple effect",
  "bouncing-ball": "Bouncing ball",
};

const sizes: SpinnerProps["size"][] = ["sm", "md", "lg", "xl"];

export default function LoadersView() {
  const [size, setSize] = React.useState<SpinnerProps["size"]>("lg");
  const [copied, setCopied] = React.useState<string | null>(null);

  const copy = async (variant: SpinnerName) => {
    const code = `<Spinner variant="${variant}"${size === "md" ? "" : ` size="${size}"`} />`;
    try {
      await navigator.clipboard.writeText(code);
      setCopied(variant);
      setTimeout(() => setCopied((c) => (c === variant ? null : c)), 1800);
    } catch {
      /* The browser blocked the clipboard. Nothing to do. */
    }
  };

  return (
    <section className="@container/loaders w-full">
      <div className="mx-auto w-full max-w-6xl px-4 py-10 @2xl/loaders:px-6">
        <div className="mx-auto mb-8 flex max-w-2xl flex-col items-center gap-3 text-center">
          <div role="heading" aria-level={2} className="text-balance text-3xl font-bold tracking-tight @2xl/loaders:text-4xl">
            Loading spinners
          </div>
          <p className="text-pretty text-muted-foreground">{spinnerNames.length} spinners made with CSS and SVG. Pick a size, then copy the code of the one you like.</p>
          <div role="radiogroup" aria-label="Size" className="mt-2 inline-flex rounded-lg border bg-muted/40 p-1">
            {sizes.map((s) => (
              <button
                key={s}
                type="button"
                role="radio"
                aria-checked={size === s}
                onClick={() => setSize(s)}
                className={`h-8 min-w-12 cursor-pointer rounded-md px-3 text-sm font-medium uppercase outline-none transition-colors focus-visible:ring-[3px] focus-visible:ring-ring/50 motion-reduce:transition-none ${size === s ? "bg-background shadow-sm" : "text-muted-foreground hover:text-foreground"}`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        <ul role="list" className="m-0 grid list-none grid-cols-2 gap-3 p-0 @2xl/loaders:grid-cols-3 @4xl/loaders:grid-cols-4 @4xl/loaders:gap-4">
          {spinnerNames.map((v) => (
            <li key={v} className="flex flex-col items-center gap-3 rounded-xl border bg-card p-4 text-card-foreground">
              <div className="flex h-24 w-full items-center justify-center">
                <Spinner variant={v} size={size} label={`${names[v]} spinner`} />
              </div>
              <p className="text-sm font-medium">{names[v]}</p>
              <button
                type="button"
                onClick={() => copy(v)}
                className="inline-flex h-8 w-full cursor-pointer items-center justify-center rounded-md border text-sm font-medium outline-none transition-colors hover:bg-muted focus-visible:ring-[3px] focus-visible:ring-ring/50 motion-reduce:transition-none"
              >
                {copied === v ? "Copied!" : "Copy code"}
                <span className="sr-only"> for {names[v]}</span>
              </button>
            </li>
          ))}
        </ul>
        <p role="status" className="sr-only">
          {copied ? `Copied the code of ${names[copied as SpinnerName]}` : ""}
        </p>
      </div>
    </section>
  );
}
