"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

// An orbiting circles showcase with pure CSS ring rotation, counter-rotating
// nodes, and optional hub/web/mesh SVG connections.

export type OrbitItem = {
  id?: string;
  /** Accessible name and hover label. */
  label: string;
  /** Icon or badge rendered inside the tile. */
  icon: React.ReactNode;
  /** Optional link URL; turns the node into an anchor. */
  href?: string;
  /** Optional click handler; turns the node into a button. */
  onClick?: () => void;
};

export type OrbitConnection = "none" | "spokes" | "web" | "mesh";
export type OrbitTrack = "solid" | "dashed" | "none";
export type OrbitMotion = "orbit" | "float" | "none";
export type OrbitNodeSize = "sm" | "default" | "lg";

export type OrbitRingProps = {
  /** Nodes placed evenly around this ring. */
  items: OrbitItem[];
  /** Ring radius in the normalized 400x400 coordinate space. Default 148. */
  radius?: number;
  /** Seconds for one full orbit revolution. Lower is faster. Default 24. */
  duration?: number;
  /** Orbit counter-clockwise when motion is "orbit". Default false. */
  reverse?: boolean;
  /** Starting angle in degrees (-90 is 12 o'clock). Default -90. */
  startAngle?: number;
  /** Animation style for the ring: "orbit", "float", or "none". Default "orbit". */
  motion?: OrbitMotion;
  /** Guide circle style. Defaults to "solid" when connections="none", else "none". */
  track?: OrbitTrack;
  /** Connecting lines between the center hub and nodes. Default "none". */
  connections?: OrbitConnection;
  /** Size of each orbiting tile. Default "default". */
  nodeSize?: OrbitNodeSize;
  /** Show the node label pill on hover or focus. Default true. */
  showLabels?: boolean;
  /** Step active highlight automatically (true = 2500ms, or custom ms). Default false. */
  autoCycle?: boolean | number;
  /** Pause CSS orbit animation on hover or focus-within. Inherits from Orbit. */
  pauseOnHover?: boolean;
  className?: string;
};

export type OrbitProps = Omit<React.ComponentProps<"figure">, "children"> & {
  /** Accessible label for the figure. Default "Orbiting circles". */
  label?: string;
  /** Content rendered inside the central hub. */
  center?: React.ReactNode;
  /** Accessible name for the center hub when it is an icon/logo. */
  centerLabel?: string;
  /** Size of the central hub tile. Default "default". */
  centerSize?: OrbitNodeSize;
  /** Subtle breathing pulse on the center hub. Default true. */
  centerGlow?: boolean;
  /** Maximum square width of the orbit container. Default 400. */
  size?: number | string;
  /** Pause orbiting rings on hover or keyboard focus. Default true. */
  pauseOnHover?: boolean;
  /** Composable OrbitRing children for multi-ring layouts. */
  children?: React.ReactNode;
  /** Shorthand single-ring items when children are omitted. */
  items?: OrbitItem[];
  radius?: number;
  duration?: number;
  reverse?: boolean;
  startAngle?: number;
  motion?: OrbitMotion;
  track?: OrbitTrack;
  connections?: OrbitConnection;
  nodeSize?: OrbitNodeSize;
  showLabels?: boolean;
  autoCycle?: boolean | number;
};

const VIEWBOX = 400;
const CENTER = VIEWBOX / 2;
const round = (n: number) => Math.round(n * 100) / 100;

const OrbitContext = React.createContext<{ pauseOnHover: boolean }>({
  pauseOnHover: true,
});

const nodeSizeClasses: Record<OrbitNodeSize, string> = {
  sm: "size-10 @[340px]:size-12 rounded-xl p-2 [&_svg]:size-5 @[340px]:[&_svg]:size-6 [&_img]:size-5 @[340px]:[&_img]:size-6",
  default: "size-12 @[340px]:size-14 rounded-2xl p-2.5 [&_svg]:size-6 @[340px]:[&_svg]:size-7 [&_img]:size-6 @[340px]:[&_img]:size-7",
  lg: "size-14 @[340px]:size-16 rounded-2xl p-3 [&_svg]:size-7 @[340px]:[&_svg]:size-8 [&_img]:size-7 @[340px]:[&_img]:size-8",
};

const centerSizeClasses: Record<OrbitNodeSize, string> = {
  sm: "size-14 @[340px]:size-16 rounded-2xl p-2.5 [&_svg]:size-8 @[340px]:[&_svg]:size-9 [&_img]:size-8 @[340px]:[&_img]:size-9",
  default: "size-16 @[340px]:size-20 rounded-2xl p-3 [&_svg]:size-9 @[340px]:[&_svg]:size-11 [&_img]:size-9 @[340px]:[&_img]:size-11",
  lg: "size-20 @[340px]:size-24 rounded-3xl p-3.5 [&_svg]:size-11 @[340px]:[&_svg]:size-14 [&_img]:size-11 @[340px]:[&_img]:size-14",
};

type Edge = {
  key: string;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  active: boolean;
};

function buildEdges(
  points: Array<{ x: number; y: number }>,
  connections: OrbitConnection,
  activeIndex: number | null
): Edge[] {
  const n = points.length;
  const edges: Edge[] = [];

  if (connections === "spokes" || connections === "web") {
    points.forEach((p, i) => {
      edges.push({
        key: `spoke-${i}`,
        x1: CENTER,
        y1: CENTER,
        x2: p.x,
        y2: p.y,
        active: activeIndex === i,
      });
    });
  }

  if (connections === "web" && n > 1) {
    points.forEach((p, i) => {
      const next = (i + 1) % n;
      const q = points[next];
      edges.push({
        key: `web-${i}`,
        x1: p.x,
        y1: p.y,
        x2: q.x,
        y2: q.y,
        active: activeIndex === i || activeIndex === next,
      });
    });
  }

  if (connections === "mesh" && n > 1) {
    for (let i = 0; i < n; i++) {
      for (let j = i + 1; j < n; j++) {
        edges.push({
          key: `mesh-${i}-${j}`,
          x1: points[i].x,
          y1: points[i].y,
          x2: points[j].x,
          y2: points[j].y,
          active: activeIndex === i || activeIndex === j,
        });
      }
    }
  }

  return edges;
}

export function OrbitRing({
  items,
  radius = 148,
  duration = 24,
  reverse = false,
  startAngle = -90,
  motion = "orbit",
  track,
  connections = "none",
  nodeSize = "default",
  showLabels = true,
  autoCycle = false,
  pauseOnHover,
  className,
}: OrbitRingProps) {
  const ctx = React.useContext(OrbitContext);
  const shouldPause = pauseOnHover ?? ctx.pauseOnHover;
  const rawId = React.useId();
  const uid = rawId.replace(/[^a-zA-Z0-9_-]/g, "");

  const [hoveredIndex, setHoveredIndex] = React.useState<number | null>(null);
  const [focusedIndex, setFocusedIndex] = React.useState<number | null>(null);
  const [cycledIndex, setCycledIndex] = React.useState<number | null>(
    autoCycle ? 0 : null
  );

  const isInteracting = hoveredIndex !== null || focusedIndex !== null;

  const [reduceMotion, setReduceMotion] = React.useState(false);
  React.useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduceMotion(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  React.useEffect(() => {
    if (!autoCycle || items.length === 0) {
      setCycledIndex(null);
      return;
    }
    setCycledIndex((prev) => (prev === null ? 0 : prev % items.length));

    if (isInteracting || reduceMotion) return;

    const delay = typeof autoCycle === "number" ? autoCycle : 2500;
    if (delay <= 0) return;

    const timer = window.setInterval(() => {
      setCycledIndex((prev) => (prev === null ? 0 : (prev + 1) % items.length));
    }, delay);

    return () => window.clearInterval(timer);
  }, [autoCycle, items.length, isInteracting, reduceMotion]);

  if (items.length === 0) return null;

  const resolvedTrack: OrbitTrack =
    track ?? (connections === "none" ? "solid" : "none");

  const activeIndex =
    hoveredIndex ??
    focusedIndex ??
    (autoCycle && cycledIndex !== null ? cycledIndex % items.length : null);

  const points = items.map((_, i) => {
    const angle = (startAngle + (i * 360) / items.length) * (Math.PI / 180);
    const x = round(CENTER + radius * Math.cos(angle));
    const y = round(CENTER + radius * Math.sin(angle));
    return {
      x,
      y,
      xPct: round((x / VIEWBOX) * 100),
      yPct: round((y / VIEWBOX) * 100),
    };
  });

  const edges =
    connections !== "none" ? buildEdges(points, connections, activeIndex) : [];

  const pauseClasses =
    shouldPause &&
    "group-hover/orbit:[animation-play-state:paused] group-focus-within/orbit:[animation-play-state:paused]";

  return (
    <>
      {resolvedTrack !== "none" && (
        <svg
          viewBox={`0 0 ${VIEWBOX} ${VIEWBOX}`}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 size-full"
        >
          <circle
            cx={CENTER}
            cy={CENTER}
            r={radius}
            fill="none"
            stroke="currentColor"
            strokeWidth={1.25}
            strokeDasharray={resolvedTrack === "dashed" ? "4 6" : undefined}
            className="text-foreground/25 dark:text-foreground/30"
          />
        </svg>
      )}

      <div
        data-slot="orbit-ring"
        className={cn(
          "pointer-events-none absolute inset-0",
          isInteracting ? "z-15" : "z-10",
          motion === "orbit" && "animate-orbit-spin motion-reduce:animate-none",
          motion === "orbit" && pauseClasses,
          className
        )}
        style={
          motion === "orbit"
            ? {
                animationDuration: `${duration}s`,
                animationDirection: reverse ? "reverse" : "normal",
              }
            : undefined
        }
      >
        {connections !== "none" && (
          <svg
            viewBox={`0 0 ${VIEWBOX} ${VIEWBOX}`}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 size-full"
          >
            <defs>
              <filter
                id={`orbit-glow-${uid}`}
                filterUnits="userSpaceOnUse"
                x={0}
                y={0}
                width={VIEWBOX}
                height={VIEWBOX}
              >
                <feGaussianBlur stdDeviation="2.2" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>
            <g>
              {edges.map((edge) => (
                <line
                  key={edge.key}
                  x1={edge.x1}
                  y1={edge.y1}
                  x2={edge.x2}
                  y2={edge.y2}
                  strokeWidth={connections === "mesh" ? 1 : 1.25}
                  strokeOpacity={connections === "mesh" ? 0.45 : 0.75}
                  className="stroke-foreground/20 dark:stroke-foreground/25"
                />
              ))}
            </g>
            <g filter={`url(#orbit-glow-${uid})`}>
              {edges.map((edge) => (
                <line
                  key={edge.key}
                  x1={edge.x1}
                  y1={edge.y1}
                  x2={edge.x2}
                  y2={edge.y2}
                  strokeWidth={2}
                  className={cn(
                    "stroke-primary transition-opacity duration-500 ease-out motion-reduce:transition-none",
                    edge.active ? "opacity-100" : "opacity-0"
                  )}
                />
              ))}
            </g>
          </svg>
        )}

        <ul
          role="list"
          className="pointer-events-none absolute inset-0 m-0 list-none p-0"
        >
          {items.map((item, i) => {
            const point = points[i];
            const isActive = activeIndex === i;
            const isExternal = Boolean(item.href?.startsWith("http"));

            const tileClass = cn(
              "pointer-events-auto relative flex items-center justify-center border bg-card text-title shadow-sm outline-none transition-[scale,border-color,box-shadow] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] focus-visible:border-primary focus-visible:ring-[3px] focus-visible:ring-ring/50",
              nodeSizeClasses[nodeSize],
              isActive
                ? "scale-110 border-primary/60 shadow-lg shadow-primary/20 ring-2 ring-primary/20"
                : "hover:border-primary/40"
            );

            const innerContent = (
              <>
                <span
                  aria-hidden="true"
                  className={cn(
                    "pointer-events-none absolute -inset-2.5 -z-10 rounded-full bg-primary/15 blur-xl transition-opacity duration-500 ease-out dark:bg-primary/25",
                    isActive ? "opacity-100" : "opacity-0"
                  )}
                />
                {item.icon}
                {showLabels && item.label && (
                  <span
                    aria-hidden="true"
                    className={cn(
                      "pointer-events-none absolute top-full left-1/2 mt-2 -translate-x-1/2 whitespace-nowrap rounded-md border bg-popover px-2 py-0.5 text-xs font-medium text-popover-foreground shadow-md transition-[opacity,translate] duration-200 ease-out",
                      isActive
                        ? "translate-y-0 opacity-100"
                        : "-translate-y-1 opacity-0"
                    )}
                  >
                    {item.label}
                  </span>
                )}
              </>
            );

            const interactiveProps = {
              "aria-label": item.label,
              className: tileClass,
              onPointerEnter: (e: React.PointerEvent) => {
                if (e.pointerType === "mouse") setHoveredIndex(i);
              },
              onPointerLeave: () =>
                setHoveredIndex((prev) => (prev === i ? null : prev)),
              onFocus: (e: React.FocusEvent<HTMLElement>) => {
                if (e.currentTarget.matches(":focus-visible")) setFocusedIndex(i);
              },
              onBlur: () =>
                setFocusedIndex((prev) => (prev === i ? null : prev)),
            };

            return (
              <li
                key={item.id ?? `${item.label}-${i}`}
                className={cn(
                  "pointer-events-none absolute -translate-x-1/2 -translate-y-1/2",
                  isActive ? "z-30" : "z-10"
                )}
                style={{ left: `${point.xPct}%`, top: `${point.yPct}%` }}
              >
                <div
                  className={cn(
                    motion === "orbit" &&
                      "animate-orbit-spin motion-reduce:animate-none",
                    motion === "orbit" && pauseClasses,
                    motion === "float" &&
                      "animate-orbit-float motion-reduce:animate-none"
                  )}
                  style={
                    motion === "orbit"
                      ? {
                          animationDuration: `${duration}s`,
                          animationDirection: reverse ? "normal" : "reverse",
                        }
                      : motion === "float"
                        ? {
                            animationDelay: `${round(i * 0.25)}s`,
                            animationPlayState: isActive ? "paused" : undefined,
                          }
                        : undefined
                  }
                >
                  {item.href ? (
                    <a
                      href={item.href}
                      target={isExternal ? "_blank" : undefined}
                      rel={isExternal ? "noreferrer" : undefined}
                      {...interactiveProps}
                    >
                      {innerContent}
                    </a>
                  ) : item.onClick ? (
                    <button
                      type="button"
                      onClick={item.onClick}
                      {...interactiveProps}
                    >
                      {innerContent}
                    </button>
                  ) : (
                    <div tabIndex={0} role="group" {...interactiveProps}>
                      {innerContent}
                    </div>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </>
  );
}

export function Orbit({
  label = "Orbiting circles",
  center,
  centerLabel,
  centerSize = "default",
  centerGlow = true,
  size = 400,
  pauseOnHover = true,
  children,
  items,
  radius,
  duration,
  reverse,
  startAngle,
  motion,
  track,
  connections,
  nodeSize,
  showLabels,
  autoCycle,
  className,
  style,
  ...props
}: OrbitProps) {
  return (
    <figure
      data-slot="orbit"
      aria-label={label}
      style={{ maxWidth: size, ...style }}
      className={cn(
        "@container group/orbit relative mx-auto aspect-square w-full select-none overflow-visible",
        className
      )}
      {...props}
    >

      <OrbitContext.Provider value={{ pauseOnHover }}>
        {children ??
          (items && items.length > 0 ? (
            <OrbitRing
              items={items}
              radius={radius}
              duration={duration}
              reverse={reverse}
              startAngle={startAngle}
              motion={motion}
              track={track}
              connections={connections}
              nodeSize={nodeSize}
              showLabels={showLabels}
              autoCycle={autoCycle}
              pauseOnHover={pauseOnHover}
            />
          ) : null)}
      </OrbitContext.Provider>

      {center && (
        <div
          role={centerLabel ? "img" : undefined}
          aria-label={centerLabel}
          className={cn(
            "pointer-events-auto absolute top-1/2 left-1/2 z-20 flex -translate-x-1/2 -translate-y-1/2 items-center justify-center border border-primary/35 bg-card text-title shadow-lg shadow-primary/10 dark:shadow-primary/20",
            centerSizeClasses[centerSize],
            centerGlow && "after:pointer-events-none after:absolute after:inset-0 after:rounded-[inherit] after:border after:border-primary/40 after:animate-orbit-pulse motion-reduce:after:animate-none"
          )}
        >
          {center}
        </div>
      )}
    </figure>
  );
}

export default Orbit;
