"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

/** Copies text to the clipboard. Falls back to a hidden textarea where the Clipboard API is not allowed. */
export async function copyText(text: string): Promise<void> {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return;
    }
  } catch {
    // Fall through to the textarea method, for example on a page without permission.
  }
  const area = document.createElement("textarea");
  area.value = text;
  area.setAttribute("readonly", "");
  area.style.cssText = "position:fixed;top:0;left:0;opacity:0;pointer-events:none";
  document.body.appendChild(area);
  area.select();
  try {
    if (!document.execCommand("copy")) throw new Error("Copy was blocked by the browser.");
  } finally {
    document.body.removeChild(area);
  }
}

export type CopyStatus = "idle" | "copied" | "error";

/** State and a `copy` function. The status returns to `idle` after `timeout` milliseconds. */
export function useCopy(timeout = 2000) {
  const [status, setStatus] = React.useState<CopyStatus>("idle");
  const timer = React.useRef(0);
  React.useEffect(() => () => window.clearTimeout(timer.current), []);

  const copy = React.useCallback(
    async (text: string) => {
      window.clearTimeout(timer.current);
      try {
        await copyText(text);
        setStatus("copied");
      } catch (error) {
        setStatus("error");
        timer.current = window.setTimeout(() => setStatus("idle"), timeout);
        throw error;
      }
      timer.current = window.setTimeout(() => setStatus("idle"), timeout);
    },
    [timeout]
  );
  return { status, copied: status === "copied", copy };
}

const icon = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

// The three icons sit on top of each other and swap with a small scale and fade.
function StatusIcon({ status }: { status: CopyStatus }) {
  const base = "absolute inset-0 size-full transition-[opacity,scale] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none";
  const show = "scale-100 opacity-100";
  const hide = "scale-50 opacity-0";
  return (
    <span className="relative inline-block size-4 shrink-0" aria-hidden="true">
      <svg viewBox="0 0 24 24" className={cn(base, status === "idle" ? show : hide)} {...icon}>
        <rect x="9" y="9" width="12" height="12" rx="2" />
        <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
      </svg>
      <svg viewBox="0 0 24 24" className={cn(base, status === "copied" ? show : hide)} {...icon}>
        <path d="M20 6 9 17l-5-5" />
      </svg>
      <svg viewBox="0 0 24 24" className={cn(base, status === "error" ? show : hide)} {...icon}>
        <path d="M18 6 6 18M6 6l12 12" />
      </svg>
    </span>
  );
}

export interface CopyButtonProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "onCopy" | "children"> {
  /** The text to copy. Pass a function to read it at the moment of the click. */
  text: string | (() => string);
  variant?: "ghost" | "outline" | "solid";
  size?: "sm" | "md" | "lg";
  /** Shows a text next to the icon, such as "Copy". Without it the button is icon only. */
  label?: string;
  /** Text shown after copying. Defaults to "Copied". */
  copiedLabel?: string;
  /** Milliseconds before the button goes back to normal. */
  timeout?: number;
  onCopy?: (text: string) => void;
  onError?: (error: unknown) => void;
}

const VARIANT = {
  ghost: "text-muted-foreground hover:bg-accent hover:text-accent-foreground",
  outline: "border border-border bg-background text-foreground shadow-xs hover:bg-accent",
  solid: "bg-primary text-primary-foreground hover:bg-primary/90",
};

const SIZE = {
  sm: { icon: "size-7 rounded-md", text: "h-7 gap-1.5 rounded-md px-2.5 text-xs" },
  md: { icon: "size-9 rounded-md", text: "h-9 gap-2 rounded-md px-3 text-sm" },
  lg: { icon: "size-11 rounded-lg", text: "h-11 gap-2 rounded-lg px-4 text-base" },
};

function CopyButton({
  text,
  variant = "ghost",
  size = "md",
  label,
  copiedLabel = "Copied",
  timeout = 2000,
  onCopy,
  onError,
  onClick,
  className,
  disabled,
  "aria-label": ariaLabel,
  ...props
}: CopyButtonProps) {
  const { status, copy } = useCopy(timeout);

  const handleClick = async (e: React.MouseEvent<HTMLButtonElement>) => {
    onClick?.(e);
    if (e.defaultPrevented) return;
    try {
      const value = typeof text === "function" ? text() : text;
      await copy(value);
      onCopy?.(value);
    } catch (error) {
      onError?.(error);
    }
  };

  const shown = status === "copied" ? copiedLabel : status === "error" ? "Failed" : label;

  return (
    <button
      type="button"
      data-slot="copy-button"
      data-status={status}
      disabled={disabled}
      onClick={handleClick}
      aria-label={label ? undefined : (ariaLabel ?? "Copy to clipboard")}
      className={cn(
        "relative inline-flex shrink-0 cursor-pointer select-none items-center justify-center font-medium outline-none transition-[color,background-color,scale] duration-150 ease-out active:scale-[0.97] disabled:pointer-events-none disabled:opacity-50 focus-visible:ring-2 focus-visible:ring-ring/50 motion-reduce:transition-none motion-reduce:active:scale-100",
        label ? SIZE[size].text : SIZE[size].icon,
        VARIANT[variant],
        className
      )}
      {...props}
    >
      <StatusIcon status={status} />
      {label && <span>{shown}</span>}
      <span role="status" aria-live="polite" className="sr-only">
        {status === "copied" ? copiedLabel : status === "error" ? "Copy failed" : ""}
      </span>
    </button>
  );
}

export interface CopyFieldProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onCopy"> {
  /** The text shown and copied. */
  value: string;
  /** A small hint before the text, such as `$`. */
  prefix?: string;
  onCopy?: (text: string) => void;
}

/** A single line of text with a copy button, for commands, links and keys. */
function CopyField({ value, prefix, onCopy, className, ...props }: CopyFieldProps) {
  return (
    <div
      data-slot="copy-field"
      className={cn(
        "flex w-full items-center gap-1 rounded-lg border border-border bg-muted/50 py-1 pl-3 pr-1 font-mono text-sm text-foreground",
        className
      )}
      {...props}
    >
      {prefix && (
        <span aria-hidden="true" className="select-none text-muted-foreground">
          {prefix}
        </span>
      )}
      <code className="min-w-0 flex-1 overflow-x-auto whitespace-nowrap py-1.5 [scrollbar-width:none]">{value}</code>
      <CopyButton text={value} size="sm" onCopy={onCopy} aria-label={`Copy ${value}`} />
    </div>
  );
}

export { CopyButton, CopyField };
export default CopyButton;
