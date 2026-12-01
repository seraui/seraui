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

const CopyIcon = () => (
  <svg {...icon} className="transition-transform duration-200 group-hover/copy:scale-110 group-hover/copy:rotate-6">
    <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
    <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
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

  React.useEffect(() => {
    if (!isCopied) return;
    const timer = setTimeout(() => setIsCopied(false), successDuration);
    return () => clearTimeout(timer);
  }, [isCopied, successDuration]);

  const handleClick = async (event: React.MouseEvent<HTMLButtonElement>) => {
    onClick?.(event);
    try {
      const ok = await writeClipboard(textToCopy ?? window.location.href);
      if (ok) setIsCopied(true);
    } catch (err) {
      console.error("Failed to copy text:", err);
    }
  };

  return (
    <Button
      variant="outline"
      className={cn(
        "group/copy min-w-36 border-success/30 bg-success/10 text-success hover:bg-success/15 hover:text-success dark:bg-success/15 dark:hover:bg-success/20",
        isCopied && "animate-jiggle bg-success/15",
        className
      )}
      iconLeft={isCopied ? <CheckIcon /> : <CopyIcon />}
      onClick={handleClick}
      {...props}
    >
      <span className={cn(isCopied && "font-semibold")}>{isCopied ? copiedLabel : label}</span>
      {/* Announces the result to screen readers. */}
      <span role="status" aria-live="polite" className="sr-only">
        {isCopied ? "Copied to clipboard" : ""}
      </span>
    </Button>
  );
}

export default function CopyButtonView() {
  return (
    <div className="flex flex-col items-center gap-6 p-4">
      <div className="text-center">
        <h3 className="text-2xl font-semibold text-title">Copy Button</h3>
        <p className="mt-1 text-sm text-muted-foreground">
          Click the button to copy the install command to your clipboard.
        </p>
      </div>
      <CopyButton textToCopy="npx shadcn@latest add button" />
    </div>
  );
}
