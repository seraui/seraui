"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

type Direction = "n" | "s" | "e" | "w" | "ne" | "nw" | "se" | "sw";

const HANDLES: { dir: Direction; className: string; cursor: string; corner: boolean }[] = [
  { dir: "nw", className: "-left-1.5 -top-1.5", cursor: "cursor-nwse-resize", corner: true },
  { dir: "n", className: "left-1/2 -top-1.5 -translate-x-1/2", cursor: "cursor-ns-resize", corner: false },
  { dir: "ne", className: "-right-1.5 -top-1.5", cursor: "cursor-nesw-resize", corner: true },
  { dir: "e", className: "-right-1.5 top-1/2 -translate-y-1/2", cursor: "cursor-ew-resize", corner: false },
  { dir: "se", className: "-bottom-1.5 -right-1.5", cursor: "cursor-nwse-resize", corner: true },
  { dir: "s", className: "-bottom-1.5 left-1/2 -translate-x-1/2", cursor: "cursor-ns-resize", corner: false },
  { dir: "sw", className: "-bottom-1.5 -left-1.5", cursor: "cursor-nesw-resize", corner: true },
  { dir: "w", className: "-left-1.5 top-1/2 -translate-y-1/2", cursor: "cursor-ew-resize", corner: false },
];

export interface ResizeHandleProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onResize"> {
  defaultWidth?: number;
  defaultHeight?: number;
  minWidth?: number;
  minHeight?: number;
  maxWidth?: number;
  maxHeight?: number;
  /** `corners` shows four handles, `all` shows eight. */
  handles?: "corners" | "all";
  /** `always` keeps the handles visible, `active` shows them on hover and focus. */
  showHandles?: "always" | "active";
  /** Keyboard step in pixels. Hold Shift for four times as much. */
  step?: number;
  onResize?: (size: { width: number; height: number }) => void;
}

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

function ResizeHandle({
  defaultWidth = 360,
  defaultHeight = 140,
  minWidth = 80,
  minHeight = 48,
  maxWidth = 1200,
  maxHeight = 800,
  handles = "all",
  showHandles = "always",
  step = 8,
  onResize,
  onKeyDown: onKeyDownProp,
  className,
  style,
  children,
  ...props
}: ResizeHandleProps) {
  const [box, setBox] = React.useState({ x: 0, y: 0, width: defaultWidth, height: defaultHeight });
  const [dragging, setDragging] = React.useState(false);
  const drag = React.useRef<{ dir: Direction; px: number; py: number; box: typeof box } | null>(null);
  const onResizeRef = React.useRef(onResize);
  onResizeRef.current = onResize;

  const update = (next: typeof box) => {
    setBox(next);
    onResizeRef.current?.({ width: Math.round(next.width), height: Math.round(next.height) });
  };

  const onPointerDown = (dir: Direction) => (event: React.PointerEvent<HTMLSpanElement>) => {
    if (event.button !== 0) return;
    event.preventDefault();
    try {
      event.currentTarget.setPointerCapture(event.pointerId);
    } catch {
      // Some pointer sources cannot be captured. Dragging still works while the pointer stays over the handle.
    }
    drag.current = { dir, px: event.clientX, py: event.clientY, box };
    setDragging(true);
  };

  const onPointerMove = (event: React.PointerEvent<HTMLSpanElement>) => {
    const d = drag.current;
    if (!d) return;
    const dx = event.clientX - d.px;
    const dy = event.clientY - d.py;
    let { x, y, width, height } = d.box;

    // The edge opposite the dragged one stays where it is.
    if (d.dir.includes("e")) width = clamp(d.box.width + dx, minWidth, maxWidth);
    if (d.dir.includes("s")) height = clamp(d.box.height + dy, minHeight, maxHeight);
    if (d.dir.includes("w")) {
      width = clamp(d.box.width - dx, minWidth, maxWidth);
      x = d.box.x + (d.box.width - width);
    }
    if (d.dir.includes("n")) {
      height = clamp(d.box.height - dy, minHeight, maxHeight);
      y = d.box.y + (d.box.height - height);
    }
    update({ x, y, width, height });
  };

  const endDrag = (event: React.PointerEvent<HTMLSpanElement>) => {
    if (!drag.current) return;
    drag.current = null;
    setDragging(false);
    try {
      event.currentTarget.releasePointerCapture(event.pointerId);
    } catch {
      // Nothing to release.
    }
  };

  const onKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    onKeyDownProp?.(event);
    if (event.defaultPrevented) return;
    const amount = event.shiftKey ? step * 4 : step;
    let { width, height } = box;
    if (event.key === "ArrowRight") width += amount;
    else if (event.key === "ArrowLeft") width -= amount;
    else if (event.key === "ArrowDown") height += amount;
    else if (event.key === "ArrowUp") height -= amount;
    else return;
    event.preventDefault();
    update({
      ...box,
      width: clamp(width, minWidth, maxWidth),
      height: clamp(height, minHeight, maxHeight),
    });
  };

  const visible = HANDLES.filter((h) => handles === "all" || h.corner);

  return (
    // The outer box keeps the starting size, so resizing never shifts the layout around it and
    // the edge opposite the one you drag stays exactly where it is.
    <div className="relative max-w-full" style={{ width: defaultWidth, height: defaultHeight }}>
      <div
        role="group"
        tabIndex={0}
        aria-label={`Resizable frame, ${Math.round(box.width)} by ${Math.round(box.height)} pixels. Use the arrow keys to resize.`}
        data-slot="resize-handle"
        data-dragging={dragging || undefined}
        onKeyDown={onKeyDown}
        className={cn(
          "group/resize @container absolute left-0 top-0 rounded-sm outline-none [container-type:size] focus-visible:ring-2 focus-visible:ring-ring/50",
          className
        )}
        style={{
          width: box.width,
          height: box.height,
          transform: `translate(${box.x}px, ${box.y}px)`,
          ...style,
        }}
        {...props}
      >
        {/* Content is clipped to the frame's corners, and the border is drawn on top of it. */}
        <div className="flex size-full items-center justify-center overflow-hidden rounded-[inherit]">
          {children}
        </div>
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[inherit] border-2 border-primary"
        />
        {visible.map(({ dir, className: position, cursor }) => (
          <span
            key={dir}
            aria-hidden="true"
            onPointerDown={onPointerDown(dir)}
            onPointerMove={onPointerMove}
            onPointerUp={endDrag}
            onPointerCancel={endDrag}
            onLostPointerCapture={endDrag}
            className={cn(
              "absolute size-3 touch-none rounded-[2px] border-2 border-primary bg-background transition-[opacity,scale] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:scale-100",
              position,
              cursor,
              showHandles === "active" &&
                !dragging &&
                "[@media(hover:hover)]:opacity-0 [@media(hover:hover)]:scale-90 [@media(hover:hover)]:group-hover/resize:opacity-100 [@media(hover:hover)]:group-hover/resize:scale-100 group-focus-visible/resize:opacity-100 group-focus-visible/resize:scale-100"
            )}
          />
        ))}
      </div>
    </div>
  );
}

export { ResizeHandle };
export default ResizeHandle;
