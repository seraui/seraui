"use client";

import { TextAnimation, type TextAnimationEffect } from "../text";

const items: { effect: TextAnimationEffect; text: string }[] = [
  { effect: "slide-in", text: "Slide in" },
  { effect: "scale-in", text: "Scale in" },
  { effect: "blur-in", text: "Blur in" },
  { effect: "bounce", text: "Bouncy" },
  { effect: "pop-in", text: "Pop!" },
  { effect: "wave", text: "Wavy motion" },
];

export default function AllEffectsExample() {
  return (
    <div className="grid w-full grid-cols-2 gap-6 p-6 md:grid-cols-3">
      {items.map((item) => (
        <div key={item.effect} className="flex flex-col items-center gap-2 rounded-lg border border-border bg-card p-4">
          <TextAnimation effect={item.effect} text={item.text} className="text-2xl font-bold" />
          <span className="text-xs text-muted-foreground">{item.effect}</span>
        </div>
      ))}
    </div>
  );
}
