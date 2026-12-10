"use client";

import React, { useState } from "react";
import { cn } from "@/lib/utils";
import { FaYarn } from "react-icons/fa";
import { SiNpm, SiBun } from "react-icons/si";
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
    <div className="w-full rounded-lg bg-zinc-100 dark:bg-zinc-950 relative overflow-hidden border border-zinc-200 dark:border-zinc-800">
      {/* PM Selector */}
      <div className="flex items-center justify-between px-2 py-2 bg-zinc-100 dark:bg-zinc-950 border-b border-zinc-200 dark:border-zinc-800">
        <div className="flex items-center gap-1 sm:gap-2">
          {(Object.keys(PM_COMMANDS) as PackageManager[]).map((name) => {
            const isActive = name === pm;
            return (
              <button
                key={name}
                onClick={() => setPm(name)}
                className={cn(
                  "flex items-center gap-1 px-2 sm:px-4 py-2 text-sm font-medium border-b-2 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring00",
                  "cursor-pointer",
                  isActive
                    ? "border-brand-500 text-zinc-900 dark:text-zinc-50 font-bold bg-white dark:bg-zinc-900/80 shadow-sm rounded-t-md"
                    : "border-transparent text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200 hover:bg-zinc-200/60 dark:hover:bg-zinc-800/60 rounded-t-md"
                )}
                style={{
                  background: isActive ? undefined : "none",
                  borderRadius: "0.5rem 0.5rem 0 0", // top rounded
                  boxShadow: isActive
                    ? "0 2px 8px 0 rgba(0,0,0,0.04)"
                    : undefined,
                  outline: "none",
                  minWidth: 0,
                }}
                aria-selected={isActive}
                role="tab"
                tabIndex={isActive ? 0 : -1}
              >
                {/* Icons keep their brand colors; tabs that are not selected are grayed out. */}
                <span
                  aria-hidden="true"
                  className={cn(
                    "flex shrink-0 items-center transition-[filter,opacity] duration-200",
                    isActive ? "grayscale-0" : "opacity-60 grayscale",
                  )}
                >
                  {name === "npm" && <SiNpm size={18} color="#CB3837" />}
                  {name === "pnpm" && (
                    <>
                      {/* Official pnpm logo from svgl.app, light and dark versions */}
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src="/logos/install/pnpm-light.svg"
                        alt=""
                        width={18}
                        height={18}
                        className="m-0! size-[18px] dark:hidden"
                      />
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src="/logos/install/pnpm-dark.svg"
                        alt=""
                        width={18}
                        height={18}
                        className="m-0! hidden size-[18px] dark:block"
                      />
                    </>
                  )}
                  {name === "yarn" && <FaYarn size={18} color="#2C8EBB" />}
                  {name === "bun" && (
                    <SiBun size={18} className="text-[#14151A] dark:text-[#FBF0DF]" />
                  )}
                </span>
                {name}
              </button>
            );
          })}
        </div>
        <button
          onClick={handleCopy}
          className="relative top-0 right-0 text-zinc-900 dark:text-zinc-50 p-2 hover:bg-zinc-200 dark:hover:bg-zinc-800 rounded-md transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
          title={copied ? "Copied!" : "Copy command"}
        >
          {copied ? (
            <Check size={16} className="text-green-500" />
          ) : (
            <Copy size={16} />
          )}
        </button>
      </div>

      <div className="text-sm text-left font-mono text-nowrap font-medium bg-white dark:bg-zinc-950 px-4 py-4 overflow-x-auto max-w-full min-w-0">
        <span className="text-brand-500">{PM_COMMANDS[pm]}</span>{" "}
        <span className="text-teal-500">shadcn@latest</span>{" "}
        <span className="text-zinc-700 dark:text-zinc-300">{finalCommand}</span>
      </div>
    </div>
  );
};
