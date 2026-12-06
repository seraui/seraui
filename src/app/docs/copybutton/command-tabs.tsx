"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { CopyButton } from "./copybutton";
import { NpmIcon, PnpmIcon, YarnIcon, BunIcon, DenoIcon } from "./copybutton-icons";

export type PackageManager = "npm" | "pnpm" | "yarn" | "bun" | "deno";

const MANAGERS: { id: PackageManager; label: string; icon: React.ComponentType<{ active?: boolean }> }[] = [
  { id: "npm", label: "npm", icon: NpmIcon },
  { id: "pnpm", label: "pnpm", icon: PnpmIcon },
  { id: "yarn", label: "yarn", icon: YarnIcon },
  { id: "bun", label: "bun", icon: BunIcon },
  { id: "deno", label: "deno", icon: DenoIcon },
];

export interface CommandTabsProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  /** One command for each package manager you want to show. */
  commands: Partial<Record<PackageManager, string>>;
  value?: PackageManager;
  defaultValue?: PackageManager;
  onValueChange?: (value: PackageManager) => void;
}

/** Install commands with a tab for each package manager and a copy button. */
function CommandTabs({ commands, value, defaultValue, onValueChange, className, ...props }: CommandTabsProps) {
  const tabs = MANAGERS.filter((m) => commands[m.id]);
  const [inner, setInner] = React.useState<PackageManager>(defaultValue ?? tabs[0]?.id ?? "npm");
  const active = value ?? inner;
  const current = tabs.find((t) => t.id === active) ?? tabs[0];
  const uid = React.useId();
  const refs = React.useRef<(HTMLButtonElement | null)[]>([]);

  const select = (id: PackageManager) => {
    if (value === undefined) setInner(id);
    onValueChange?.(id);
  };

  const onKeyDown = (e: React.KeyboardEvent, i: number) => {
    const last = tabs.length - 1;
    const to = e.key === "ArrowRight" ? (i === last ? 0 : i + 1) : e.key === "ArrowLeft" ? (i === 0 ? last : i - 1) : e.key === "Home" ? 0 : e.key === "End" ? last : -1;
    if (to < 0) return;
    e.preventDefault();
    select(tabs[to].id);
    refs.current[to]?.focus();
  };

  if (!current) return null;
  const text = commands[current.id]!;
  const [bin, ...rest] = text.split(" ");

  return (
    <div
      data-slot="command-tabs"
      className={cn("w-full overflow-hidden rounded-xl border border-border bg-card text-card-foreground", className)}
      {...props}
    >
      <div className="flex items-center justify-between gap-2 border-b border-border bg-muted/40 pr-1.5">
        <div role="tablist" aria-label="Package manager" className="flex overflow-x-auto px-1.5 pt-1.5 [scrollbar-width:none]">
          {tabs.map((t, i) => {
            const on = t.id === current.id;
            return (
              <button
                key={t.id}
                ref={(el) => {
                  refs.current[i] = el;
                }}
                role="tab"
                id={`${uid}-tab-${t.id}`}
                aria-selected={on}
                aria-controls={`${uid}-panel`}
                tabIndex={on ? 0 : -1}
                onClick={() => select(t.id)}
                onKeyDown={(e) => onKeyDown(e, i)}
                className={cn(
                  "relative flex cursor-pointer items-center gap-1.5 rounded-t-md px-3 py-2 text-sm outline-none transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-ring/50 motion-reduce:transition-none",
                  on
                    ? "bg-card font-medium text-foreground after:absolute after:inset-x-2 after:-bottom-px after:h-0.5 after:rounded-full after:bg-primary"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                <t.icon active={on} />
                {t.label}
              </button>
            );
          })}
        </div>
        <CopyButton text={text} size="sm" aria-label={`Copy ${current.label} command`} />
      </div>
      <div
        role="tabpanel"
        id={`${uid}-panel`}
        aria-labelledby={`${uid}-tab-${current.id}`}
        tabIndex={0}
        className="overflow-x-auto px-4 py-4 font-mono text-sm outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring/50 [scrollbar-width:none]"
      >
        <code className="whitespace-nowrap">
          <span className="text-amber-500">{bin}</span> <span className="text-foreground">{rest.join(" ")}</span>
        </code>
      </div>
    </div>
  );
}

export { CommandTabs };
export default CommandTabs;
