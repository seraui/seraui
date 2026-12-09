"use client";

import { ResizeHandle } from "../resize-handle";

export default function CornersExample() {
  return (
    <div className="flex min-h-[260px] w-full items-center justify-center p-8">
      <ResizeHandle
        handles="corners"
        showHandles="active"
        defaultWidth={300}
        defaultHeight={160}
        minWidth={160}
        minHeight={100}
        className="rounded-none"
      >
        <div className="flex size-full flex-col justify-center gap-1 bg-card p-4 text-left">
          <p className="text-sm font-semibold text-foreground">Hover or focus to see the handles</p>
          <p className="text-xs text-muted-foreground">
            Drag a corner, or focus the frame and use the arrow keys.
          </p>
        </div>
      </ResizeHandle>
    </div>
  );
}
