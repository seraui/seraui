"use client";

import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

// Uses the `shimmer` utility from globals.css (same API as shadcn/ui):
// shimmer, shimmer-color-*, shimmer-duration-*, shimmer-spread-*,
// shimmer-angle-*, shimmer-reverse, shimmer-once, shimmer-none.
const shimmerButtonVariants = cva(
  "inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-medium outline-none transition-[transform,color,background-color,box-shadow,filter] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] disabled:pointer-events-none disabled:opacity-50 disabled:active:scale-100 motion-reduce:active:scale-100 focus-visible:ring-[3px] focus-visible:ring-ring/50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default:
          "bg-linear-to-b from-brand-400 to-brand-500 text-primary-foreground shadow-[0_1px_2px_0_rgb(0_0_0/0.05),inset_0_1px_0_0_rgb(255_255_255/0.2)] [@media(hover:hover)]:hover:brightness-105",
        outline:
          "border border-input bg-background text-title shadow-xs [@media(hover:hover)]:hover:bg-accent dark:bg-input/30 [@media(hover:hover)]:dark:hover:bg-input/50",
        ghost:
          "text-muted-foreground [@media(hover:hover)]:hover:bg-accent [@media(hover:hover)]:hover:text-accent-foreground",
      },
      size: {
        default: "h-[38px] px-5",
        sm: "h-8 px-3.5 text-xs",
        lg: "h-11 px-7 text-base",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ShimmerButtonProps
  extends React.ComponentProps<"button">,
    VariantProps<typeof shimmerButtonVariants> {
  asChild?: boolean;
  /** Extra shimmer utilities for the label, e.g. "shimmer-duration-1000". */
  shimmerClassName?: string;
}

function ShimmerButton({
  className,
  variant,
  size,
  asChild = false,
  shimmerClassName,
  children,
  ...props
}: ShimmerButtonProps) {
  const Comp = asChild ? Slot : "button";
  return (
    <Comp
      data-slot="shimmer-button"
      className={cn(shimmerButtonVariants({ variant, size, className }))}
      {...props}
    >
      {asChild ? (
        children
      ) : (
        <span
          className={cn(
            "shimmer",
            !shimmerClassName?.includes("shimmer-color") &&
              labelHighlight[variant ?? "default"],
            shimmerClassName
          )}
        >
          {children}
        </span>
      )}
    </Comp>
  );
}

// Light text (white / near-white) can't get a brighter highlight in dark mode,
// so those variants use a faded band instead, the same look as light mode.
const labelHighlight: Record<string, string> = {
  default: "shimmer-color-white/20",
  outline: "dark:shimmer-color-white/20",
  ghost: "",
};

export { ShimmerButton, shimmerButtonVariants };

export default function ShimmerButtonDemo() {
  return (
    <div className="flex flex-col items-center gap-6">
      <div className="flex flex-wrap items-center justify-center gap-4">
        <ShimmerButton>Shimmer Button</ShimmerButton>
        <ShimmerButton variant="outline">Shimmer Button</ShimmerButton>
        <ShimmerButton variant="ghost">Shimmer Button</ShimmerButton>
      </div>
      <p className="shimmer text-sm text-muted-foreground">
        Generating response&hellip;
      </p>
    </div>
  );
}
