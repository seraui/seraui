"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export const retroAccents = {
  green: "#00ff84",
  pink: "#ff7ac6",
  yellow: "#ffe14d",
  blue: "#5cc8ff",
  purple: "#b794ff",
  orange: "#ff9f43",
} as const;

export interface RetroCardProps extends React.HTMLAttributes<HTMLDivElement> {
  /** A preset name, or any CSS colour. Colours the frame around the card. */
  accent?: keyof typeof retroAccents | (string & {});
  /** Lift the card on hover and show a focus ring. Use for cards that are clickable. */
  interactive?: boolean;
  /** Render the single child, for example a link, as the card instead of a `div`. */
  asChild?: boolean;
}

function mergeRefs<T>(...refs: Array<React.Ref<T> | undefined>) {
  return (node: T | null) => {
    for (const r of refs) {
      if (typeof r === "function") r(node);
      else if (r && typeof r === "object") (r as React.MutableRefObject<T | null>).current = node;
    }
  };
}

export const RetroCard = React.forwardRef<HTMLDivElement, RetroCardProps>(
  ({ accent = "green", interactive = false, asChild = false, className, style, children, ...props }, ref) => {
    const color = accent in retroAccents ? retroAccents[accent as keyof typeof retroAccents] : accent;
    const classes = cn(
      "relative block border-2 border-(--retro) bg-(--accent) p-2 text-left text-black [--retro:#000] dark:[--retro:#fff]",
      "shadow-[4px_4px_0_0_var(--retro)]",
      interactive && [
        "cursor-pointer outline-none",
        "transition-[translate,box-shadow] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-[box-shadow]",
        // `after` grows the hover area, so the card never moves out from under the pointer
        "after:absolute after:-inset-1.5 after:-z-10 after:content-['']",
        "motion-safe:[@media(hover:hover)]:hover:-translate-x-0.5 motion-safe:[@media(hover:hover)]:hover:-translate-y-0.5 [@media(hover:hover)]:hover:shadow-[6px_6px_0_0_var(--retro)]",
        "motion-safe:active:translate-x-0.5 motion-safe:active:translate-y-0.5 active:shadow-[2px_2px_0_0_var(--retro)]",
        "focus-visible:ring-[3px] focus-visible:ring-ring/60 focus-visible:ring-offset-2 focus-visible:ring-offset-background",
      ],
      className
    );
    const inner = (
      <div data-slot="retro-card-panel" className="border-2 border-(--retro) bg-white text-black dark:bg-neutral-900 dark:text-white">
        {(asChild && React.isValidElement<{ children?: React.ReactNode }>(children)) ? children.props.children : children}
      </div>
    );
    const common = { "data-slot": "retro-card", style: { "--accent": color, ...style } as React.CSSProperties };

    if (asChild && React.isValidElement<{ className?: string; style?: React.CSSProperties; children?: React.ReactNode; ref?: React.Ref<HTMLDivElement> }>(children)) {
      const childRef = children.props.ref;
      return React.cloneElement(children, {
        ...props,
        ...common,
        ...(ref || childRef ? { ref: mergeRefs(ref, childRef) } : {}),
        style: { "--accent": color, ...children.props.style, ...style } as React.CSSProperties,
        className: cn(classes, children.props.className),
        children: inner,
      } as React.HTMLAttributes<HTMLElement> & { ref?: React.Ref<HTMLDivElement> });
    }
    return (
      <div ref={ref} {...common} className={classes} {...props}>
        {inner}
      </div>
    );
  }
);
RetroCard.displayName = "RetroCard";

export function RetroCardHeader({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div data-slot="retro-card-header" className={cn("flex flex-col gap-1 px-5 pt-5", className)} {...props} />;
}

export function RetroCardTitle({
  className,
  as: Tag = "div",
  ...props
}: React.HTMLAttributes<HTMLElement> & { as?: "div" | "h2" | "h3" | "h4" }) {
  return <Tag data-slot="retro-card-title" className={cn("font-mono text-lg font-bold uppercase leading-tight tracking-tight", className)} {...props} />;
}

export function RetroCardDescription({ className, ...props }: React.HTMLAttributes<HTMLParagraphElement>) {
  return <p data-slot="retro-card-description" className={cn("font-mono text-sm text-neutral-600 dark:text-neutral-400", className)} {...props} />;
}

export function RetroCardContent({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div data-slot="retro-card-content" className={cn("px-5 py-4", className)} {...props} />;
}

export function RetroCardFooter({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div data-slot="retro-card-footer" className={cn("flex items-center gap-3 border-t-2 border-(--retro) px-5 py-3", className)} {...props} />;
}

export default RetroCard;
