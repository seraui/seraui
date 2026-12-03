"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export interface CurvedTextProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  text: string;
  /** Scroll speed in pixels per second. */
  speed?: number;
  /** How far the middle of the curve rises, in pixels. Use a negative number for a smile. */
  curveHeight?: number;
  direction?: "left" | "right";
  /** Let people drag the text, then it keeps drifting the way they threw it. */
  interactive?: boolean;
  fontSize?: number;
  fontWeight?: React.CSSProperties["fontWeight"];
  /** Height of the area in pixels. */
  height?: number;
  /** Text placed between each repeat of `text`. */
  separator?: string;
  onDirectionChange?: (direction: "left" | "right") => void;
}

function CurvedText({
  text,
  speed = 60,
  curveHeight = 50,
  direction = "left",
  interactive = true,
  fontSize = 64,
  fontWeight = 700,
  height = 200,
  separator = "   ",
  onDirectionChange,
  className,
  ...props
}: CurvedTextProps) {
  const wrapRef = React.useRef<HTMLDivElement>(null);
  const measureRef = React.useRef<SVGTextElement>(null);
  const pathRef = React.useRef<SVGPathElement>(null);
  const textPathRef = React.useRef<SVGTextPathElement>(null);

  const [width, setWidth] = React.useState(0);
  const [tile, setTile] = React.useState(0);
  const [pathLength, setPathLength] = React.useState(0);

  const offset = React.useRef(0);
  const dir = React.useRef(direction);
  const dragging = React.useRef(false);
  const lastX = React.useRef(0);
  const velocity = React.useRef(0);
  const onDirectionChangeRef = React.useRef(onDirectionChange);
  onDirectionChangeRef.current = onDirectionChange;

  const unit = React.useMemo(() => `${text.trim()}${separator}`.replace(/ /g, " "), [text, separator]);
  const id = React.useId().replace(/[^a-zA-Z0-9]/g, "");

  React.useEffect(() => {
    dir.current = direction;
  }, [direction]);

  React.useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const update = () => setWidth(el.clientWidth);
    update();
    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // The arc runs over the visible width. Straight lines on both ends follow its tangent,
  // so text slides in and out smoothly.
  const ext = fontSize * 2;
  const base = height / 2 + curveHeight / 2 + fontSize * 0.3;
  const slope = width ? (4 * curveHeight * ext) / width : 0;
  const d = width
    ? `M ${-ext} ${base + slope} L 0 ${base} Q ${width / 2} ${base - 2 * curveHeight} ${width} ${base} L ${width + ext} ${base + slope}`
    : "";

  React.useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        await document.fonts.ready;
      } catch {}
      if (cancelled) return;
      const measure = measureRef.current;
      const path = pathRef.current;
      if (measure) setTile(measure.getComputedTextLength());
      if (path) setPathLength(path.getTotalLength());
    })();
    return () => {
      cancelled = true;
    };
  }, [unit, fontSize, fontWeight, d]);

  const repeats = tile ? Math.ceil(pathLength / tile) + 2 : 1;

  const apply = React.useCallback(() => {
    if (!tile || !textPathRef.current) return;
    const wrapped = ((offset.current % tile) + tile) % tile;
    textPathRef.current.setAttribute("startOffset", String(wrapped - tile));
  }, [tile]);

  React.useEffect(() => {
    apply();
    if (!tile || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    let last = performance.now();
    let visible = true;
    const observer = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    if (wrapRef.current) observer.observe(wrapRef.current);

    const tick = (now: number) => {
      const dt = Math.min(now - last, 50) / 1000;
      last = now;
      if (visible && !dragging.current) {
        if (Math.abs(velocity.current) > 5) {
          offset.current += velocity.current * dt;
          velocity.current *= 0.95;
        } else {
          velocity.current = 0;
          offset.current += (dir.current === "right" ? speed : -speed) * dt;
        }
        apply();
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [apply, tile, speed]);

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!interactive) return;
    dragging.current = true;
    lastX.current = e.clientX;
    velocity.current = 0;
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {}
  };
  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging.current) return;
    const dx = e.clientX - lastX.current;
    lastX.current = e.clientX;
    offset.current += dx;
    velocity.current = dx * 30;
    if (dx !== 0) {
      const next = dx > 0 ? "right" : "left";
      if (next !== dir.current) {
        dir.current = next;
        onDirectionChangeRef.current?.(next);
      }
    }
    apply();
  };
  const onPointerUp = () => {
    dragging.current = false;
  };

  return (
    <div
      ref={wrapRef}
      data-slot="curved-text"
      className={cn(
        "relative w-full select-none overflow-hidden text-foreground",
        interactive && "cursor-grab active:cursor-grabbing",
        className
      )}
      style={{ height, touchAction: interactive ? "pan-y" : undefined }}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      {...props}
    >
      <span className="sr-only">{text}</span>
      {width > 0 && (
        <svg aria-hidden="true" width={width} height={height} viewBox={`0 0 ${width} ${height}`} className="block">
          <defs>
            <path ref={pathRef} id={`curve-${id}`} d={d} fill="none" />
          </defs>
          <text
            ref={measureRef}
            visibility="hidden"
            fontSize={fontSize}
            fontWeight={fontWeight}
            style={{ fontFamily: "inherit" }}
          >
            {unit}
          </text>
          <text
            fill="currentColor"
            fontSize={fontSize}
            fontWeight={fontWeight}
            style={{ fontFamily: "inherit" }}
          >
            <textPath ref={textPathRef} href={`#curve-${id}`} startOffset={-tile}>
              {unit.repeat(repeats)}
            </textPath>
          </text>
        </svg>
      )}
    </div>
  );
}

export { CurvedText };
export default CurvedText;
