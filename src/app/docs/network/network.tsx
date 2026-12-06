"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

export type NetworkNode = {
  /** Unique key. Falls back to the name. */
  id?: string;
  /** Shown in the label and used as the accessible name. */
  name: string;
  /** Optional photo. Initials are shown when it is missing or fails to load. */
  image?: string;
  /** Optional second line in the label, for example a job title. */
  role?: string;
  /** Optional link. Renders the node as an `a` element. */
  href?: string;
};

export type NetworkProps = {
  /** The hub in the middle. */
  center?: NetworkNode;
  /** Rings of nodes, innermost first. */
  rings: NetworkNode[][];
  /** Draw the faint lines that join every node to its parent. */
  links?: boolean;
  /** Step a highlighted connection through the network. `true` = 2400ms, or pass milliseconds. */
  autoPlay?: boolean | number;
  /** Radii of each ring as a percentage of the box width. Defaults are spread evenly. */
  radii?: number[];
  /** Called when a node (or the hub) is clicked. */
  onSelect?: (node: NetworkNode) => void;
  /** Accessible name for the whole network. */
  label?: string;
  className?: string;
};

type Placed = {
  key: string;
  node: NetworkNode;
  ring: number; // -1 = hub
  x: number;
  y: number;
  size: number;
  parent: string | null;
};

const HUB = "__hub__";

function initials(name: string) {
  const words = name.split(/\s+/).filter(Boolean);
  if (words.length === 0) return "";
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return (words[0][0] + words[words.length - 1][0]).toUpperCase();
}

function defaultRadii(count: number) {
  if (count <= 1) return [38];
  const start = 24;
  const end = 40;
  return Array.from({ length: count }, (_, i) =>
    Math.round(start + ((end - start) * i) / (count - 1))
  );
}

function layout(
  center: NetworkNode | undefined,
  rings: NetworkNode[][],
  radii: number[]
): Placed[] {
  const placed: Placed[] = [];
  if (center) {
    placed.push({
      key: HUB,
      node: center,
      ring: -1,
      x: 50,
      y: 50,
      size: 22,
      parent: null,
    });
  }
  rings.forEach((ring, ringIndex) => {
    const radius = radii[ringIndex] ?? defaultRadii(rings.length)[ringIndex];
    const step = (Math.PI * 2) / Math.max(ring.length, 1);
    // Stagger alternate rings by half a step so nodes never line up in a row.
    const offset = -Math.PI / 2 + (ringIndex % 2 === 1 ? step / 2 : 0);
    const size = ringIndex === rings.length - 1 ? 11 : 9.5;
    ring.forEach((node, i) => {
      const angle = offset + step * i;
      const x = 50 + radius * Math.cos(angle);
      const y = 50 + radius * Math.sin(angle);
      const key = `${ringIndex}:${node.id ?? node.name}`;
      let parent: string | null = center ? HUB : null;
      if (ringIndex > 0) {
        // Join to the closest node on the ring inside this one.
        let best = Infinity;
        placed.forEach((candidate) => {
          if (candidate.ring !== ringIndex - 1) return;
          const dist = Math.hypot(candidate.x - x, candidate.y - y);
          if (dist < best) {
            best = dist;
            parent = candidate.key;
          }
        });
      }
      placed.push({ key, node, ring: ringIndex, x, y, size, parent });
    });
  });
  return placed;
}

function Avatar({ node }: { node: NetworkNode }) {
  const [failed, setFailed] = React.useState(false);

  React.useEffect(() => setFailed(false), [node.image]);

  if (!node.image || failed) {
    return (
      <span
        aria-hidden
        className="bg-muted text-muted-foreground flex size-full items-center justify-center rounded-full font-semibold select-none"
        style={{ fontSize: "clamp(10px, 3cqw, 22px)" }}
      >
        {initials(node.name)}
      </span>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={node.image}
      alt=""
      draggable={false}
      loading="lazy"
      onError={() => setFailed(true)}
      className="size-full rounded-full object-cover"
    />
  );
}

export function Network({
  center,
  rings,
  links = true,
  autoPlay = true,
  radii,
  onSelect,
  label = "Network of connected people",
  className,
}: NetworkProps) {
  const ringKey = JSON.stringify(rings);
  const ringRadii = radii ?? defaultRadii(rings.length);
  const points = React.useMemo(
    () => layout(center, rings, ringRadii),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [center, ringKey, ringRadii.join(",")]
  );
  const byKey = React.useMemo(
    () => new Map(points.map((p) => [p.key, p])),
    [points]
  );
  const edges = React.useMemo(
    () => points.filter((p) => p.parent && byKey.has(p.parent)),
    [points, byKey]
  );

  const [cursor, setCursor] = React.useState(0);
  const [hovered, setHovered] = React.useState<string | null>(null);
  const [reduced, setReduced] = React.useState(false);

  React.useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(query.matches);
    const onChange = () => setReduced(query.matches);
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  const interval = typeof autoPlay === "number" ? autoPlay : 2400;
  const playing = Boolean(autoPlay) && !reduced && hovered === null;

  React.useEffect(() => {
    if (!playing || edges.length === 0) return;
    const id = window.setInterval(
      () => setCursor((value) => (value + 1) % edges.length),
      interval
    );
    return () => window.clearInterval(id);
  }, [playing, edges.length, interval]);

  // The highlighted edge: the hovered node's own edge, or the playing one.
  let activeEdge: Placed | null = null;
  if (hovered && hovered !== HUB) activeEdge = byKey.get(hovered) ?? null;
  else if (!hovered && autoPlay)
    activeEdge = edges[cursor % Math.max(edges.length, 1)] ?? null;

  const activeKeys = new Set<string>();
  if (activeEdge) {
    activeKeys.add(activeEdge.key);
    if (activeEdge.parent) activeKeys.add(activeEdge.parent);
  }
  if (hovered === HUB) activeKeys.add(HUB);

  const activeParent =
    activeEdge && activeEdge.parent ? byKey.get(activeEdge.parent) : undefined;

  return (
    <figure
      aria-label={label}
      className={cn("@container m-0 mx-auto w-full max-w-[640px]", className)}
    >
      <div className="relative aspect-square w-full">
        <svg
          viewBox="0 0 100 100"
          aria-hidden
          className="text-border pointer-events-none absolute inset-0 size-full"
        >
          {rings.map((_, i) => (
            <circle
              key={i}
              cx={50}
              cy={50}
              r={ringRadii[i]}
              fill="none"
              stroke="currentColor"
              strokeWidth={0.25}
              strokeDasharray="1 1.4"
            />
          ))}
          {links &&
            edges.map((edge) => {
              const parent = byKey.get(edge.parent as string)!;
              return (
                <line
                  key={edge.key}
                  x1={parent.x}
                  y1={parent.y}
                  x2={edge.x}
                  y2={edge.y}
                  stroke="currentColor"
                  strokeWidth={0.2}
                  opacity={0.7}
                />
              );
            })}
          {activeEdge && activeParent && (
            <line
              key={`${activeEdge.key}-${hovered ? "h" : cursor}`}
              x1={activeParent.x}
              y1={activeParent.y}
              x2={activeEdge.x}
              y2={activeEdge.y}
              pathLength={1}
              strokeDasharray={1}
              stroke="var(--primary)"
              strokeWidth={0.6}
              strokeLinecap="round"
              className="animate-network-draw motion-reduce:animate-none"
            />
          )}
        </svg>

        <ul className="absolute inset-0 m-0 list-none p-0">
          {points.map((point) => {
            const isHub = point.ring === -1;
            const active = activeKeys.has(point.key);
            const content = (
              <>
                <Avatar node={point.node} />
                <span
                  role="presentation"
                  className={cn(
                    "bg-popover text-popover-foreground border-border pointer-events-none absolute bottom-full left-1/2 mb-[0.8cqw] -translate-x-1/2 rounded-full border px-[1.6cqw] py-[0.5cqw] text-center leading-tight font-medium whitespace-nowrap shadow-md transition-opacity duration-200",
                    "opacity-0 group-hover/node:opacity-100 group-focus-visible/node:opacity-100",
                    active && "opacity-100"
                  )}
                  style={{ fontSize: "clamp(10px, 2.1cqw, 14px)" }}
                >
                  {point.node.name}
                  {point.node.role && (
                    <span className="text-muted-foreground block font-normal">
                      {point.node.role}
                    </span>
                  )}
                </span>
              </>
            );
            const common = {
              style: {
                left: `${point.x}%`,
                top: `${point.y}%`,
                width: `${point.size}cqw`,
                height: `${point.size}cqw`,
                padding: "0.7cqw",
                zIndex: active ? 20 : 10,
              } as React.CSSProperties,
              className: cn(
                "bg-card ring-border group/node absolute flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full shadow-sm ring-1 transition-[transform,translate,scale,rotate,box-shadow] duration-200 outline-none",
                "hover:scale-105 focus-visible:scale-105 focus-visible:ring-2 focus-visible:ring-[var(--primary)]",
                active && "shadow-md ring-2 ring-[var(--primary)]",
                isHub && "animate-orbit-pulse motion-reduce:animate-none",
                (onSelect || point.node.href) && "cursor-pointer"
              ),
              "aria-label": point.node.role
                ? `${point.node.name}, ${point.node.role}`
                : point.node.name,
              onMouseEnter: () => setHovered(point.key),
              onMouseLeave: () => setHovered(null),
              onFocus: () => setHovered(point.key),
              onBlur: () => setHovered(null),
            };
            return (
              <li key={point.key}>
                {point.node.href ? (
                  <a href={point.node.href} {...common}>
                    {content}
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => onSelect?.(point.node)}
                    {...common}
                  >
                    {content}
                  </button>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </figure>
  );
}

export default Network;
