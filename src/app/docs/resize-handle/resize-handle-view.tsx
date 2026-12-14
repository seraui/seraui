"use client";

import * as React from "react";
import { ResizeHandle } from "./resize-handle";

export default function ResizeHandleView() {
  const [size, setSize] = React.useState({ width: 420, height: 160 });
  const [run, setRun] = React.useState(0);

  return (
    <div className="flex w-full flex-col items-center gap-6 px-6 py-10">
      <div className="flex min-h-[260px] w-full items-center justify-center overflow-hidden">
        <ResizeHandle
          key={run}
          defaultWidth={420}
          defaultHeight={160}
          minWidth={120}
          minHeight={60}
          onResize={setSize}
        >
          {/* Container query units: the text follows the size of the frame. */}
          <span className="whitespace-nowrap px-4 font-black uppercase leading-none tracking-tight text-foreground [font-size:min(14cqw,60cqh)]">
            Resize me
          </span>
        </ResizeHandle>
      </div>
      <div className="flex items-center gap-4 text-sm text-muted-foreground">
        <span className="tabular-nums">
          {size.width} × {size.height}
        </span>
        <button
          type="button"
          onClick={() => {
            setSize({ width: 420, height: 160 });
            setRun((r) => r + 1);
          }}
          className="cursor-pointer rounded-full border border-border bg-card px-3 py-1 font-medium transition-[color,scale] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] hover:text-foreground active:scale-[0.97] motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
        >
          Reset
        </button>
      </div>
    </div>
  );
}
