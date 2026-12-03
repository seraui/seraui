"use client";

import { LoveReact } from "../love-react";

export default function LoveReactExample() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-6 p-10">
      <LoveReact />
      <LoveReact color="#ef4444" size={60} />
      <LoveReact color="#22c55e" size={55} defaultPressed />
      <LoveReact color="#3b82f6" size={45} />
      <LoveReact color="#a855f7" size={50} />
    </div>
  );
}
