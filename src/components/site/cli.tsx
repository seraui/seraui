"use client";

import React, { useId, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";
import { PackageManagerIcon } from "@/components/site/package-manager-icon";
import { Copy, Check } from "lucide-react";
import {
  usePackageManager,
  type PackageManager,
  PM_COMMANDS,
} from "@/contexts/package-manager-context";

type CliProps = {
  command: string;
};

export const Cli = ({ command }: CliProps) => {
  const { packageManager: pm, setPackageManager: setPm } = usePackageManager();
  const [copied, setCopied] = useState(false);
  const pillLayoutId = useId();
  const shouldReduceMotion = useReducedMotion();

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(fullCommand);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy text: ", err);
    }
  };

  // Dynamically build the registry URL if command looks like 'add *.json'
  let finalCommand = command;
  if (typeof window !== "undefined") {
    // Match 'add something.json' optionally with quotes
    const match = command.match(/^add\s+"?([\w-]+\.json)"?$/);
    if (match) {
      const file = match[1];
      finalCommand = `add \"${window.location.origin}/registry/${file}\"`;
    }
  }

  const fullCommand = `${PM_COMMANDS[pm]} shadcn@latest ${finalCommand}`;

  return (
    <div className="relative w-full overflow-hidden rounded-lg border border-border bg-card">
      {/* PM Selector */}
      <div className="flex items-center justify-between border-b border-border bg-muted/50 px-3 py-2">
        <div
          role="tablist"
          aria-label="Package manager"
          className="inline-flex items-center gap-0.5 rounded-full border border-zinc-200 bg-zinc-100 p-0.5 dark:border-zinc-800 dark:bg-zinc-900"
        >
          {(Object.keys(PM_COMMANDS) as PackageManager[]).map((name) => {
            const isActive = name === pm;
            return (
              <button
                key={name}
                type="button"
                onClick={() => setPm(name)}
                className={cn(
                  "relative isolate inline-flex h-7 cursor-pointer items-center gap-1.5 rounded-full px-2.5 sm:px-3 text-xs sm:text-sm font-medium whitespace-nowrap transition-colors",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400 focus-visible:ring-offset-2",
                  isActive
                    ? "text-zinc-900 dark:text-white"
                    : "text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-200"
                )}
                aria-selected={isActive}
                role="tab"
                tabIndex={isActive ? 0 : -1}
              >
                {isActive && (
                  <motion.span
                    layoutId={pillLayoutId}
                    aria-hidden="true"
                    transition={
                      shouldReduceMotion
                        ? { duration: 0 }
                        : { type: "spring", duration: 0.28, bounce: 0.15 }
                    }
                    className="absolute inset-0 -z-10 rounded-full bg-white ring-1 ring-zinc-200 dark:bg-zinc-700 dark:ring-0"
                  />
                )}
                <PackageManagerIcon packageManager={name} size={16} />
                {name}
              </button>
            );
          })}
        </div>
        <button
          type="button"
          onClick={handleCopy}
          className="flex h-[1lh] w-[1lh] cursor-pointer items-center justify-center rounded-md text-muted-foreground transition-colors duration-200 hover:bg-muted hover:text-foreground focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          title={copied ? "Copied!" : "Copy command"}
          aria-label={copied ? "Copied command" : "Copy command"}
        >
          {copied ? (
            <Check size={16} className="text-green-500" />
          ) : (
            <Copy size={16} />
          )}
        </button>
      </div>

      <div className="bg-background px-4 py-4 font-mono text-sm font-medium text-nowrap text-left overflow-x-auto max-w-full min-w-0">
        <div
          key={pm}
          className="motion-safe:animate-[tabs-fade-in_150ms_ease-out_both]"
        >
          <span className="text-brand-500">{PM_COMMANDS[pm]}</span>{" "}
          <span className="text-teal-500">shadcn@latest</span>{" "}
          <span className="text-foreground/90">{finalCommand}</span>
        </div>
      </div>
    </div>
  );
};
