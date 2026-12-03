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

function Marker({ item }: { item: TimelineItem }) {
  const { status, icon } = item;
  return (
    <span
      className={cn(
        "relative flex size-8 shrink-0 items-center justify-center rounded-full border-2 [&_svg]:size-4",
        status === "completed" && "border-primary bg-primary text-primary-foreground",
        status === "current" && "border-primary bg-background text-primary",
        status === "upcoming" && "border-border bg-background text-muted-foreground",
        !status && "border-border bg-muted text-foreground",
      )}
    >
      {status === "current" && (
        <span
          aria-hidden
          className="bg-primary/30 absolute inset-0 -z-10 animate-ping rounded-full motion-reduce:animate-none"
        />
      )}
      {icon ?? (status === "completed" ? checkIcon : <span className="bg-current size-2 rounded-full" />)}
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
      className={cn("text-muted-foreground size-5 shrink-0 transition-transform duration-200", open && "rotate-180")}
    >
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

function Timeline({
  items,
  layout = "left",
  expandable = false,
  expandMode = "multi",
  defaultExpanded = "all",
  className,
  ...props
}: TimelineProps) {
  const uid = React.useId();
  const keyOf = (item: TimelineItem) => item.id ?? item.title;
  const [open, setOpen] = React.useState<Set<string>>(
    () => new Set(defaultExpanded === "all" ? items.map(keyOf) : defaultExpanded),
  );

  const toggle = (key: string) =>
    setOpen((prev) => {
      if (expandMode === "single") return prev.has(key) ? new Set() : new Set([key]);
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });

  const alternate = layout === "alternate";

  return (
    <ol data-slot="timeline" className={cn("w-full", className)} {...props}>
      {items.map((item, i) => {
        const key = keyOf(item);
        const last = i === items.length - 1;
        const hasBody = Boolean(item.details?.length || item.tags?.length || item.content);
        const collapsible = expandable && hasBody;
        const isOpen = !collapsible || open.has(key);
        const panelId = `${uid}-${i}-panel`;
        const right = alternate && i % 2 === 1;

        const header = (
          <div className="flex w-full items-start justify-between gap-3">
            <div className={cn("min-w-0 flex-1", alternate && !right && "md:text-right")}>
              <p className="text-foreground text-base font-semibold">{item.title}</p>
              <p className="text-muted-foreground mt-0.5 text-sm">
                {[item.subtitle, item.date].filter(Boolean).join(" • ")}
                {item.status && <span className="sr-only"> ({statusLabel[item.status]})</span>}
              </p>
            </div>
            {collapsible && <Chevron open={isOpen} />}
          </div>
        );

        return (
          <li
            key={key}
            data-slot="timeline-item"
            data-status={item.status}
            className={cn(
              "grid gap-x-4",
              alternate ? "grid-cols-[2rem_1fr] md:grid-cols-[1fr_2rem_1fr]" : "grid-cols-[2rem_1fr]",
            )}
          >
            <div
              className={cn(
                "col-start-1 row-start-1 flex flex-col items-center",
                alternate && "md:col-start-2",
              )}
            >
              <Marker item={item} />
              {!last && (
                <span
                  aria-hidden
                  className={cn(
                    "my-1 w-px flex-1",
                    item.status === "completed" ? "bg-primary/60" : "bg-border",
                  )}
                />
              )}
            </div>

            <div
              className={cn(
                "col-start-2 row-start-1 min-w-0 pb-8",
                alternate && (right ? "md:col-start-3" : "md:col-start-1"),
              )}
            >
              <div
                className={cn(
                  "bg-card text-card-foreground border-border rounded-lg border p-4 transition-colors",
                  collapsible && "hover:bg-accent/40",
                  item.status === "upcoming" && "opacity-80",
                )}
              >
                {collapsible ? (
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggle(key)}
                    className="focus-visible:ring-ring/50 -m-1 w-[calc(100%+0.5rem)] cursor-pointer rounded-md p-1 text-left outline-none focus-visible:ring-[3px]"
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
                    role="region"
                    inert={!isOpen}
                    className={cn(
                      "grid transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none",
                      isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
                    )}
                  >
                    <div className="overflow-hidden">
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
                                className="bg-secondary text-secondary-foreground rounded-md px-2.5 py-0.5 text-xs font-medium"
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
