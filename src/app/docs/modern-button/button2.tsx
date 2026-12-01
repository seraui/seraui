"use client";

import * as React from "react";

import { cn } from "@/lib/utils";
import { Button, type ButtonProps } from "@/components/ui/button";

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

type State = "idle" | "processing" | "success" | "error";

const stateClasses: Record<State, string> = {
  idle: "border-primary/30 bg-primary/10 text-primary hover:bg-primary/15 hover:text-primary",
  processing: "border-primary/30 bg-primary/10 text-primary cursor-wait",
  success: "border-success/30 bg-success/10 text-success hover:bg-success/10 hover:text-success",
  error: "border-destructive/30 bg-destructive/10 text-destructive hover:bg-destructive/10 hover:text-destructive",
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

  React.useEffect(() => {
    if (state !== "success" && state !== "error") return;
    const timer = setTimeout(() => setState("idle"), resetAfter);
    return () => clearTimeout(timer);
  }, [state, resetAfter]);

  const handleClick = async () => {
    if (state !== "idle") return;
    setState("processing");
    try {
      setState((await onProcess()) ? "success" : "error");
    } catch (error) {
      console.error("The task failed:", error);
      setState("error");
    }
  };

  const content = {
    idle: { icon: <DownloadIcon className="transition-transform duration-200 group-hover/process:scale-110" />, label: children },
    processing: { icon: <DownloadIcon className="animate-bounce" />, label: processingLabel },
    success: { icon: <CheckIcon />, label: successLabel },
    error: { icon: <XIcon />, label: errorLabel },
  }[state];

  return (
    <Button
      variant="outline"
      className={cn(
        "group/process min-w-40",
        stateClasses[state],
        (state === "success" || state === "error") && "animate-pop",
        className
      )}
      aria-busy={state === "processing" || undefined}
      iconLeft={content.icon}
      onClick={handleClick}
      {...props}
    >
      <span className={cn(state !== "idle" && "font-semibold")}>{content.label}</span>
      <span role="status" aria-live="polite" className="sr-only">
        {state === "idle" ? "" : String(content.label)}
      </span>
    </Button>
  );
}

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export default function ProcessingButtonView() {
  return (
    <div className="flex flex-col items-center gap-6 p-4">
      <div className="text-center">
        <h3 className="text-2xl font-semibold text-title">Processing Button</h3>
        <p className="mt-1 text-sm text-muted-foreground">
          Shows progress while a task runs, then its result.
        </p>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-3">
        <ProcessingButton onProcess={async () => (await wait(1500), true)}>
          Download file
        </ProcessingButton>
        <ProcessingButton onProcess={async () => (await wait(1500), false)}>
          Download (fails)
        </ProcessingButton>
      </div>
    </div>
  );
}
