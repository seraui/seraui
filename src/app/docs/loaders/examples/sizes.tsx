"use client";

import { Spinner } from "../loaders";

const sizes = ["xs", "sm", "md", "lg", "xl"] as const;
const colors = [
  ["text-primary", "Primary"],
  ["text-sky-500", "Sky"],
  ["text-emerald-500", "Green"],
  ["text-amber-500", "Amber"],
  ["text-rose-500", "Rose"],
] as const;

export default function LoadersSizes() {
  return (
    <div className="flex w-full max-w-2xl flex-col gap-8 p-6">
      <div>
        <p className="mb-4 text-sm font-medium text-muted-foreground">Sizes</p>
        <div className="flex flex-wrap items-end justify-around gap-6">
          {sizes.map((s) => (
            <div key={s} className="flex flex-col items-center gap-3">
              <Spinner variant="ring" size={s} label={`${s} spinner`} />
              <span className="text-xs uppercase text-muted-foreground">{s}</span>
            </div>
          ))}
        </div>
      </div>
      <div>
        <p className="mb-4 text-sm font-medium text-muted-foreground">Colours (any text colour class)</p>
        <div className="flex flex-wrap items-center justify-around gap-6">
          {colors.map(([cls, name]) => (
            <div key={name} className="flex flex-col items-center gap-3">
              <Spinner variant="dual-ring" size="lg" className={cls} label={`${name} spinner`} />
              <span className="text-xs text-muted-foreground">{name}</span>
            </div>
          ))}
        </div>
      </div>
      <p className="flex items-center gap-2 text-sm text-muted-foreground">
        <Spinner variant="dots" size="xs" label="" className="text-current" /> It also fits inside a line of text.
      </p>
    </div>
  );
}
