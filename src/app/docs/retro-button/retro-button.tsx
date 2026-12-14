"use client";

import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

export const retroButtonVariants = cva(
  [
    // `after` grows the clickable area by 4px, so the button never slides out from under the pointer
    "relative inline-flex shrink-0 cursor-pointer select-none items-center justify-center gap-2 whitespace-nowrap font-semibold outline-none",
    "border-2 border-(--retro) [--retro:#000] dark:[--retro:#fff] transition-[translate,box-shadow,background-color,color] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)]",
    "after:absolute after:-inset-1 after:content-['']",
    "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
    "focus-visible:ring-[3px] focus-visible:ring-ring/60 focus-visible:ring-offset-2 focus-visible:ring-offset-background",
    "disabled:pointer-events-none disabled:opacity-60 aria-disabled:pointer-events-none aria-disabled:opacity-60",
    "motion-reduce:transition-[background-color,color,box-shadow]",
  ],
  {
    variants: {
      variant: {
        default: "bg-[#00ff84] text-black",
        secondary: "bg-secondary text-secondary-foreground",
        outline: "bg-background text-foreground [@media(hover:hover)]:hover:bg-[#00ff84] [@media(hover:hover)]:hover:text-black",
        destructive: "bg-destructive text-white",
        link: "border-transparent bg-transparent text-foreground underline-offset-4 shadow-none [@media(hover:hover)]:hover:underline active:opacity-75 after:hidden focus-visible:border-(--retro)",
      },
      size: {
        sm: "h-9 px-4 text-sm",
        default: "h-11 px-6 text-base",
        md: "h-11 px-6 text-base",
        lg: "h-14 px-8 text-lg",
        icon: "size-11",
      },
    },
    compoundVariants: [
      {
        variant: ["default", "secondary", "outline", "destructive"],
        class: [
          "shadow-[4px_4px_0_0_var(--retro)]",
          "motion-safe:[@media(hover:hover)]:hover:translate-x-0.5 motion-safe:[@media(hover:hover)]:hover:translate-y-0.5 [@media(hover:hover)]:hover:shadow-[2px_2px_0_0_var(--retro)]",
          "motion-safe:active:translate-x-1 motion-safe:active:translate-y-1 active:shadow-none",
          "disabled:translate-x-0 disabled:translate-y-0 disabled:shadow-[4px_4px_0_0_var(--retro)]",
          "aria-disabled:translate-x-0 aria-disabled:translate-y-0 aria-disabled:shadow-[4px_4px_0_0_var(--retro)]",
        ],
      },
    ],
    defaultVariants: { variant: "default", size: "default" },
  }
);

const Spinner = () => (
  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="size-5 animate-spin motion-reduce:animate-none">
    <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" className="opacity-25" />
    <path fill="currentColor" className="opacity-75" d="M4 12a8 8 0 0 1 8-8V0C5.37 0 0 5.37 0 12h4zm2 5.29A7.96 7.96 0 0 1 4 12H0c0 3.04 1.14 5.82 3 7.94l3-2.65z" />
  </svg>
);

export interface RetroButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof retroButtonVariants> {
  /** Show a spinner and block clicks. The button keeps its width. */
  loading?: boolean;
  /** Render the single child, for example a link, with the button's styles instead of a `button`. */
  asChild?: boolean;
}

export const RetroButton = React.forwardRef<HTMLButtonElement, RetroButtonProps>(
  ({ className, variant, size, loading = false, asChild = false, disabled, children, type, onClick, ...props }, ref) => {
    const classes = cn(retroButtonVariants({ variant, size }), className);
    const isDisabled = Boolean(disabled || loading);

    if (asChild && React.isValidElement<React.HTMLAttributes<HTMLElement>>(children)) {
      const childOnClick = children.props.onClick;
      return React.cloneElement(children, {
        ...props,
        ...(ref ? { ref } : {}),
        "data-slot": "retro-button",
        "aria-disabled": isDisabled || undefined,
        "aria-busy": loading || undefined,
        className: cn(classes, children.props.className),
        onClick: (event: React.MouseEvent<HTMLElement>) => {
          if (isDisabled) {
            event.preventDefault();
            return;
          }
          onClick?.(event as React.MouseEvent<HTMLButtonElement>);
          childOnClick?.(event);
        },
      } as React.HTMLAttributes<HTMLElement> & { ref?: React.Ref<HTMLButtonElement> });
    }

    return (
      <button
        ref={ref}
        data-slot="retro-button"
        type={type ?? "button"}
        disabled={isDisabled}
        aria-busy={loading || undefined}
        className={classes}
        onClick={onClick}
        {...props}
      >
        {/* the label stays in place (invisible) while loading, so the width does not jump */}
        <span className={cn("inline-flex items-center justify-center gap-2", loading && "invisible")}>{children}</span>
        {loading && (
          <span className="absolute inset-0 flex items-center justify-center">
            <Spinner />
            <span className="sr-only">Loading</span>
          </span>
        )}
      </button>
    );
  }
);
RetroButton.displayName = "RetroButton";

export default RetroButton;
