"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export interface DockTab {
  value: string;
  label: string;
  icon: React.ReactNode;
  /** A small count shown on the icon. */
  badge?: number;
  disabled?: boolean;
}
export interface DockSeparator {
  type: "separator";
}
export type DockItem = DockTab | DockSeparator;

export interface DockTabsProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  items: DockItem[];
  value?: string | null;
  defaultValue?: string | null;
  onValueChange?: (value: string | null) => void;
  /** `active` shows the label only on the selected tab. `always` shows every label. */
  labels?: "active" | "always";
  /** Clicking outside clears the selection, so every tab collapses. */
  clearOnOutsideClick?: boolean;
  /** Prefix for tab and panel ids, used to connect panels with `aria-controls`. */
  idPrefix?: string;
}

const isSeparator = (item: DockItem): item is DockSeparator =>
  (item as DockSeparator).type === "separator";

function DockTabs({
  items,
  value: valueProp,
  defaultValue,
  onValueChange,
  labels = "active",
  clearOnOutsideClick = false,
  idPrefix,
  className,
  ...props
}: DockTabsProps) {
  const tabs = items.filter((i): i is DockTab => !isSeparator(i));
  const [inner, setInner] = React.useState<string | null>(
    defaultValue === undefined ? (tabs[0]?.value ?? null) : defaultValue
  );
  const controlled = valueProp !== undefined;
  const selected = controlled ? valueProp : inner;
  const listRef = React.useRef<HTMLDivElement>(null);
  const autoId = React.useId();
  const prefix = idPrefix ?? autoId;

  const select = React.useCallback(
    (next: string | null) => {
      if (!controlled) setInner(next);
      onValueChange?.(next);
    },
    [controlled, onValueChange]
  );

  React.useEffect(() => {
    if (!clearOnOutsideClick) return;
    const onDown = (e: PointerEvent) => {
      if (listRef.current && !listRef.current.contains(e.target as Node)) select(null);
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, [clearOnOutsideClick, select]);

  const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const keys = ["ArrowLeft", "ArrowRight", "Home", "End"];
    if (!keys.includes(e.key)) return;
    const buttons = Array.from(
      listRef.current?.querySelectorAll<HTMLButtonElement>('[role="tab"]:not(:disabled)') ?? []
    );
    if (!buttons.length) return;
    e.preventDefault();
    const current = buttons.indexOf(document.activeElement as HTMLButtonElement);
    let next = current;
    if (e.key === "ArrowRight") next = (current + 1) % buttons.length;
    if (e.key === "ArrowLeft") next = (current - 1 + buttons.length) % buttons.length;
    if (e.key === "Home") next = 0;
    if (e.key === "End") next = buttons.length - 1;
    buttons[next].focus();
    buttons[next].click();
  };

  // With nothing selected, the first enabled tab stays reachable with the Tab key.
  const tabStop = selected ?? tabs.find((t) => !t.disabled)?.value;

  return (
    <div
      ref={listRef}
      role="tablist"
      aria-orientation="horizontal"
      data-slot="dock-tabs"
      onKeyDown={onKeyDown}
      className={cn(
        "inline-flex items-center gap-1 rounded-full border border-border bg-muted/60 p-1 shadow-sm backdrop-blur-sm",
        className
      )}
      {...props}
    >
      {items.map((item, i) => {
        if (isSeparator(item)) {
          return <div key={`sep-${i}`} role="separator" aria-orientation="vertical" className="mx-0.5 h-6 w-px bg-border" />;
        }
        const active = selected === item.value;
        const showLabel = labels === "always" || active;
        return (
          <button
            key={item.value}
            type="button"
            role="tab"
            id={`${prefix}-tab-${item.value}`}
            aria-selected={active}
            aria-controls={`${prefix}-panel-${item.value}`}
            aria-label={item.label}
            tabIndex={tabStop === item.value ? 0 : -1}
            disabled={item.disabled}
            data-state={active ? "active" : "inactive"}
            onClick={() => select(item.value)}
            className={cn(
              "relative flex cursor-pointer items-center rounded-full px-3 py-2 text-sm font-medium outline-none transition-colors duration-200",
              "focus-visible:ring-2 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50",
              active
                ? "bg-background text-foreground shadow-sm ring-1 ring-border"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            <span className="relative flex size-5 shrink-0 items-center justify-center [&_svg]:size-5">
              {item.icon}
              {item.badge !== undefined && item.badge > 0 && (
                <span
                  aria-hidden="true"
                  className="absolute -right-2 -top-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-primary px-1 text-[10px] font-semibold leading-none text-primary-foreground"
                >
                  {item.badge > 99 ? "99+" : item.badge}
                </span>
              )}
            </span>
            {item.badge !== undefined && item.badge > 0 && <span className="sr-only">{item.badge}</span>}
            {/* The label slides open with a grid track, so no width is measured. */}
            <span
              aria-hidden="true"
              className={cn(
                "grid transition-[grid-template-columns,opacity] duration-300 ease-out motion-reduce:transition-none",
                showLabel ? "grid-cols-[1fr] opacity-100" : "grid-cols-[0fr] opacity-0"
              )}
            >
              <span className="overflow-hidden whitespace-nowrap">
                <span className="block pl-2">{item.label}</span>
              </span>
            </span>
          </button>
        );
      })}
    </div>
  );
}

export { DockTabs };
export default DockTabs;
