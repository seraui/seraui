"use client";

import * as React from "react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

type ButtonProps = React.ComponentProps<typeof Button>;

const icon = {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

const CheckIcon = () => (
  <svg {...icon}>
    <path d="M20 6 9 17l-5-5" />
  </svg>
);

const CopyIcon = () => (
  <svg
    {...icon}
    className="transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] [@media(hover:hover)]:group-hover/copy:scale-110 [@media(hover:hover)]:group-hover/copy:rotate-6 motion-reduce:transition-none motion-reduce:[@media(hover:hover)]:group-hover/copy:transform-none"
  >
    <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
    <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
  </svg>
);

const XIcon = () => (
  <svg {...icon}>
    <path d="M18 6 6 18" />
    <path d="m6 6 12 12" />
  </svg>
);

const DownloadIcon = ({ className }: { className?: string }) => (
  <svg {...icon} className={className}>
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
    <polyline points="7 10 12 15 17 10" />
    <line x1="12" x2="12" y1="15" y2="3" />
  </svg>
);

async function writeClipboard(text: string) {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(text);
    return true;
  }
  // Fallback for older browsers and non-secure pages.
  const textArea = document.createElement("textarea");
  textArea.value = text;
  textArea.setAttribute("readonly", "");
  textArea.setAttribute("aria-hidden", "true");
  textArea.style.position = "fixed";
  textArea.style.opacity = "0";
  document.body.appendChild(textArea);
  textArea.select();
  const ok = document.execCommand("copy");
  document.body.removeChild(textArea);
  return ok;
}

export interface CopyButtonProps extends Omit<ButtonProps, "children"> {
  /** Text to copy. Defaults to the current page URL. */
  textToCopy?: string;
  /** How long the "Copied!" state stays, in ms. */
  successDuration?: number;
  label?: string;
  copiedLabel?: string;
}

export function CopyButton({
  className,
  textToCopy,
  successDuration = 2000,
  label = "Copy code",
  copiedLabel = "Copied!",
  onClick,
  ...props
}: CopyButtonProps) {
  const [isCopied, setIsCopied] = React.useState(false);
  // Bumped on every successful copy so repeat clicks restart the reset timer.
  const [copyCount, setCopyCount] = React.useState(0);

  React.useEffect(() => {
    if (!isCopied) return;
    const timer = setTimeout(() => setIsCopied(false), successDuration);
    return () => clearTimeout(timer);
  }, [isCopied, copyCount, successDuration]);

  const handleClick = async (event: React.MouseEvent<HTMLButtonElement>) => {
    onClick?.(event);
    try {
      const ok = await writeClipboard(textToCopy ?? window.location.href);
      if (ok) {
        setIsCopied(true);
        setCopyCount((n) => n + 1);
      }
    } catch (err) {
      console.error("Failed to copy text:", err);
    }
  };

  return (
    <>
      <Button
        variant="outline"
        size="lg"
        className={cn(
          "group/copy min-w-44 border-success/30 bg-success/10 text-success hover:bg-success/15 hover:text-success dark:bg-success/15 dark:hover:bg-success/20 motion-reduce:active:scale-100",
          isCopied && "animate-jiggle bg-success/15 motion-reduce:animate-none",
          className
        )}
        onClick={handleClick}
        {...props}
      >
        <span className={cn("inline-flex items-center gap-2", isCopied && "font-semibold")}>
          {isCopied ? <CheckIcon /> : <CopyIcon />}
          {isCopied ? copiedLabel : label}
        </span>
      </Button>
      {/* Announces the result to screen readers (kept outside the button). */}
      <span role="status" aria-live="polite" className="sr-only">
        {isCopied ? "Copied to clipboard" : ""}
      </span>
    </>
  );
}

type State = "idle" | "processing" | "success" | "error";

const stateClasses: Record<State, string> = {
  idle: "border-primary/30 bg-primary/10 text-primary hover:bg-primary/15 hover:text-primary",
  processing: "border-primary/30 bg-primary/10 text-primary cursor-wait",
  success:
    "border-success/30 bg-success/10 text-success hover:bg-success/10 hover:text-success",
  error:
    "border-destructive/30 bg-destructive/10 text-destructive hover:bg-destructive/10 hover:text-destructive",
};

export interface ProcessingButtonProps extends Omit<ButtonProps, "onClick"> {
  /** Runs the task. Resolve to true for success, false (or throw) for failure. */
  onProcess: () => Promise<boolean>;
  processingLabel?: string;
  successLabel?: string;
  errorLabel?: string;
  /** How long the result stays before the button resets, in ms. */
  resetAfter?: number;
}

export function ProcessingButton({
  className,
  onProcess,
  children,
  processingLabel = "Processing...",
  successLabel = "Complete!",
  errorLabel = "Failed",
  resetAfter = 2000,
  ...props
}: ProcessingButtonProps) {
  const [state, setState] = React.useState<State>("idle");
  const mountedRef = React.useRef(true);

  React.useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
    };
  }, []);

  React.useEffect(() => {
    if (state !== "success" && state !== "error") return;
    const timer = setTimeout(() => setState("idle"), resetAfter);
    return () => clearTimeout(timer);
  }, [state, resetAfter]);

  const handleClick = async () => {
    if (state !== "idle") return;
    setState("processing");
    try {
      const ok = await onProcess();
      if (mountedRef.current) setState(ok ? "success" : "error");
    } catch (error) {
      console.error("The task failed:", error);
      if (mountedRef.current) setState("error");
    }
  };

  const content = {
    idle: {
      icon: (
        <DownloadIcon className="transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] [@media(hover:hover)]:group-hover/process:scale-110 motion-reduce:transition-none motion-reduce:[@media(hover:hover)]:group-hover/process:transform-none" />
      ),
      label: children,
    },
    processing: {
      icon: <DownloadIcon className="animate-bounce motion-reduce:animate-none" />,
      label: processingLabel,
    },
    success: { icon: <CheckIcon />, label: successLabel },
    error: { icon: <XIcon />, label: errorLabel },
  }[state];

  return (
    <>
      <Button
        variant="outline"
        size="lg"
        className={cn(
          "group/process min-w-48 motion-reduce:active:scale-100",
          stateClasses[state],
          (state === "success" || state === "error") &&
            "animate-pop motion-reduce:animate-none",
          className
        )}
        aria-busy={state === "processing" || undefined}
        onClick={handleClick}
        {...props}
      >
        <span className={cn("inline-flex items-center gap-2", state !== "idle" && "font-semibold")}>
          {content.icon}
          {content.label}
        </span>
      </Button>
      <span role="status" aria-live="polite" className="sr-only">
        {state === "idle" ? "" : String(content.label)}
      </span>
    </>
  );
}
