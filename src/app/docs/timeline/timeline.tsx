"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

// A vertical timeline with status markers, optional expandable details and an
// alternating (center axis) layout. Theme-aware, no extra packages.

export type TimelineStatus = "completed" | "current" | "upcoming";

export type TimelineItem = {
  id?: string;
  title: string;
  /** Secondary line, such as a company or type. */
  subtitle?: string;
  /** Date or range shown next to the title. */
  date?: string;
  description?: string;
  /** Bullet list shown in the expandable panel (or always, if not expandable). */
  details?: string[];
  /** Chips shown under the details. */
  tags?: string[];
  /** Icon inside the marker. Defaults to a check (completed) or a dot. */
  icon?: React.ReactNode;
  /** Marker and line state. */
  status?: TimelineStatus;
  /** Extra custom content rendered at the end of the card. */
  content?: React.ReactNode;
};

export type TimelineProps = Omit<React.ComponentProps<"ol">, "children"> & {
  items: TimelineItem[];
  /** "card" (default) puts each item in a soft card; "minimal" is a borderless feed with small markers. */
  variant?: "card" | "minimal";
  /** "left" keeps the axis on the left; "alternate" uses a center axis from md up. */
  layout?: "left" | "alternate";
  /** Make items with details/tags collapsible. Default false. */
  expandable?: boolean;
  /** "multi" lets several items stay open, "single" behaves like an accordion. */
  expandMode?: "multi" | "single";
  /** Ids (or titles) open at first, or "all". Default "all" when expandable. */
  defaultExpanded?: string[] | "all";
};

const checkIcon = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden className="size-4">
    <path d="M20 6 9 17l-5-5" />
  </svg>
);

const statusLabel: Record<TimelineStatus, string> = {
  completed: "Completed",
  current: "In progress",
  upcoming: "Upcoming",
};

function Marker({ item, minimal }: { item: TimelineItem; minimal: boolean }) {
  const { status, icon } = item;
  return (
    <span
      className={cn(
        "ring-background relative flex shrink-0 items-center justify-center rounded-full ring-4 transition-colors",
        minimal ? "mt-1 size-4" : "size-9 [&_svg]:size-4",
        status === "completed" && "bg-primary text-primary-foreground",
        status === "current" && (minimal ? "bg-background border-primary text-primary ring-primary/20 border-2 ring-4" : "bg-primary/15 text-primary"),
        status === "upcoming" && "bg-muted text-muted-foreground",
        !status && "bg-muted text-foreground",
      )}
    >
      {!minimal && status === "current" && (
        <span
          aria-hidden
          className="bg-primary/25 absolute inset-0 animate-ping rounded-full motion-reduce:animate-none"
        />
      )}
      {minimal ? null : (
        icon ?? (status === "completed" ? checkIcon : <span className="bg-current size-2 rounded-full" />)
      )}
    </span>
  );
}

function StatusPill({ status }: { status: TimelineStatus }) {
  return (
    <span
      aria-hidden
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-[11px] font-medium",
        status === "completed" && "bg-primary/10 text-primary",
        status === "current" && "bg-primary text-primary-foreground",
        status === "upcoming" && "bg-muted text-muted-foreground",
      )}
    >
      {statusLabel[status]}
    </span>
  );
}

function Chevron({ open }: { open: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className={cn(
        "text-muted-foreground size-5 shrink-0 transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none",
        open && "rotate-180",
      )}
    >
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

function Timeline({
  items,
  variant = "card",
  layout = "left",
  expandable = false,
  expandMode = "multi",
  defaultExpanded = "all",
  className,
  ...props
}: TimelineProps) {
  const uid = React.useId();
  const keyOf = (item: TimelineItem) => item.id ?? item.title;
  const [open, setOpen] = React.useState<Set<string>>(() => {
    if (expandMode === "single") {
      if (defaultExpanded === "all") {
        const firstCollapsible = items.find((item) =>
          Boolean(item.details?.length || item.tags?.length || item.content),
        );
        return firstCollapsible ? new Set([keyOf(firstCollapsible)]) : new Set();
      }
      return new Set(defaultExpanded.slice(0, 1));
    }
    return new Set(defaultExpanded === "all" ? items.map(keyOf) : defaultExpanded);
  });

  const toggle = (key: string) =>
    setOpen((prev) => {
      if (expandMode === "single") return prev.has(key) ? new Set() : new Set([key]);
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });

  const alternate = layout === "alternate";
  const minimal = variant === "minimal";

  return (
    <ol data-slot="timeline" data-variant={variant} className={cn("w-full", className)} {...props}>
      {items.map((item, i) => {
        const key = keyOf(item);
        const last = i === items.length - 1;
        const hasBody = Boolean(item.details?.length || item.tags?.length || item.content);
        const collapsible = expandable && hasBody;
        const isOpen = !collapsible || open.has(key);
        const panelId = `${uid}-${i}-panel`;
        const triggerId = `${uid}-${i}-trigger`;
        const right = alternate && i % 2 === 1;

        const header = (
          <div className="flex w-full items-start justify-between gap-3">
            <div className={cn("min-w-0 flex-1", alternate && !right && "md:text-right")}>
              {item.date && (
                <p className="text-muted-foreground mb-1 text-xs font-medium tracking-wide tabular-nums">{item.date}</p>
              )}
              <div className={cn("flex flex-wrap items-center gap-x-2 gap-y-1", alternate && !right && "md:justify-end")}>
                <p className="text-foreground text-base font-semibold tracking-tight">{item.title}</p>
                {!minimal && item.status && <StatusPill status={item.status} />}
              </div>
              {item.subtitle && <p className="text-muted-foreground mt-0.5 text-sm">{item.subtitle}</p>}
              {item.status && <span className="sr-only">Status: {statusLabel[item.status]}</span>}
            </div>
            {collapsible && <Chevron open={isOpen} />}
          </div>
        );

        return (
          <li
            key={`${key}-${i}`}
            data-slot="timeline-item"
            data-status={item.status}
            className={cn(
              "grid gap-x-4",
              minimal ? "gap-x-3" : "gap-x-4",
              alternate ? "grid-cols-[2.25rem_1fr] md:grid-cols-[1fr_2.25rem_1fr]" : "grid-cols-[2.25rem_1fr]",
            )}
          >
            <div
              className={cn(
                "col-start-1 row-start-1 flex flex-col items-center",
                alternate && "md:col-start-2",
              )}
            >
              <Marker item={item} minimal={minimal} />
              {!last && (
                <span
                  aria-hidden
                  className={cn(
                    "my-1 w-0.5 flex-1 rounded-full",
                    item.status === "completed" ? "bg-primary/50" : "bg-border",
                  )}
                />
              )}
            </div>

            <div
              className={cn(
                "col-start-2 row-start-1 min-w-0",
                minimal ? "pb-7" : "pb-5",
                alternate && (right ? "md:col-start-3" : "md:col-start-1"),
              )}
            >
              <div
                className={cn(
                  "text-card-foreground transition-colors",
                  !minimal && "bg-card border-border/60 rounded-2xl border p-4 shadow-xs",
                  !minimal && collapsible && "[@media(hover:hover)_and_(pointer:fine)]:hover:bg-accent/40",
                  !minimal && item.status === "current" && "border-primary/30",
                  item.status === "upcoming" && "opacity-70",
                )}
              >
                {collapsible ? (
                  <button
                    id={triggerId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggle(key)}
                    className="focus-visible:ring-ring/50 -m-1 w-[calc(100%+0.5rem)] cursor-pointer rounded-lg p-1 text-left outline-none transition-transform duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.99] focus-visible:ring-[3px] motion-reduce:transition-none motion-reduce:active:scale-100"
                  >
                    {header}
                  </button>
                ) : (
                  header
                )}

                {item.description && (
                  <p className={cn("text-muted-foreground mt-2 text-sm leading-relaxed", alternate && !right && "md:text-right")}>
                    {item.description}
                  </p>
                )}

                {hasBody && (
                  <div
                    id={panelId}
                    role={collapsible ? "region" : undefined}
                    aria-labelledby={collapsible ? triggerId : undefined}
                    inert={!isOpen}
                    className={cn(
                      "grid transition-[grid-template-rows] duration-[250ms] ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none",
                      isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
                    )}
                  >
                    <div
                      className={cn(
                        "overflow-hidden transition-opacity duration-200 ease-[cubic-bezier(0.23,1,0.32,1)]",
                        isOpen ? "opacity-100" : "opacity-0",
                      )}
                    >
                      <div className="space-y-3 pt-3">
                        {item.details && (
                          <ul className="space-y-2">
                            {item.details.map((d, j) => (
                              <li key={j} className="text-muted-foreground flex items-start gap-3 text-sm">
                                <span aria-hidden className="bg-primary mt-2 size-1.5 shrink-0 rounded-full" />
                                <span className="leading-relaxed">{d}</span>
                              </li>
                            ))}
                          </ul>
                        )}
                        {item.tags && (
                          <ul className={cn("flex flex-wrap gap-2", alternate && !right && "md:justify-end")}>
                            {item.tags.map((t) => (
                              <li
                                key={t}
                                className="bg-muted text-muted-foreground rounded-full px-2.5 py-0.5 text-xs font-medium"
                              >
                                {t}
                              </li>
                            ))}
                          </ul>
                        )}
                        {item.content}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </li>
        );
      })}
    </ol>
  );
}

export { Timeline };
export default Timeline;
