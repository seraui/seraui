import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

// Badge with the Tailgrids / shadcn API: semantic variants, three sizes,
// leading and trailing icons. Sera extras: a status dot and a remove button.
export const badgeVariants = cva(
  "inline-flex w-fit shrink-0 items-center gap-1.5 rounded-full font-medium whitespace-nowrap transition-colors [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-3",
  {
    variants: {
      variant: {
        default: "bg-primary/10 text-primary dark:bg-primary/15",
        secondary: "bg-muted text-title dark:bg-secondary [&_svg]:text-muted-foreground",
        destructive: "bg-destructive/10 text-destructive dark:bg-destructive/15",
        success: "bg-success/10 text-success dark:bg-success/15",
        warning: "bg-warning/10 text-warning dark:bg-warning/15",
        info: "bg-info/10 text-info dark:bg-info/15",
        outline: "border border-border text-title",
        ghost: "text-muted-foreground",
        link: "text-primary underline-offset-4 hover:underline",
      },
      size: {
        sm: "py-0.5 text-xs",
        md: "py-0.5 text-sm",
        lg: "py-1 text-sm",
      },
      leadingIcon: { true: "", false: "" },
      trailingIcon: { true: "", false: "" },
    },
    compoundVariants: [
      // Less padding on the side that has an icon, like the button.
      { leadingIcon: false, trailingIcon: false, size: "sm", className: "px-2" },
      { leadingIcon: false, trailingIcon: false, size: "md", className: "px-2.5" },
      { leadingIcon: false, trailingIcon: false, size: "lg", className: "px-3" },
      { leadingIcon: true, trailingIcon: false, size: "sm", className: "pr-2 pl-1.5" },
      { leadingIcon: true, trailingIcon: false, size: "md", className: "pr-2.5 pl-2" },
      { leadingIcon: true, trailingIcon: false, size: "lg", className: "pr-3 pl-2.5" },
      { leadingIcon: false, trailingIcon: true, size: "sm", className: "pr-1.5 pl-2" },
      { leadingIcon: false, trailingIcon: true, size: "md", className: "pr-2 pl-2.5" },
      { leadingIcon: false, trailingIcon: true, size: "lg", className: "pr-2.5 pl-3" },
      { leadingIcon: true, trailingIcon: true, size: "sm", className: "px-1.5" },
      { leadingIcon: true, trailingIcon: true, size: "md", className: "px-2" },
      { leadingIcon: true, trailingIcon: true, size: "lg", className: "px-2.5" },
    ],
    defaultVariants: {
      variant: "default",
      size: "sm",
      leadingIcon: false,
      trailingIcon: false,
    },
  }
);

export type BadgeProps = React.ComponentProps<"span"> &
  Omit<VariantProps<typeof badgeVariants>, "leadingIcon" | "trailingIcon"> & {
    leadingIcon?: React.ReactNode;
    trailingIcon?: React.ReactNode;
    /** Shows a small status dot before the text. `pulse` animates it for live states. */
    dot?: boolean | "pulse";
    /** Shows a remove button after the text and calls this when it is clicked. */
    onRemove?: (event: React.MouseEvent<HTMLButtonElement>) => void;
    /** Accessible name for the remove button. */
    removeLabel?: string;
  };

const XIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden
  >
    <path d="M18 6 6 18" />
    <path d="m6 6 12 12" />
  </svg>
);

export function Badge({
  variant,
  size,
  className,
  leadingIcon,
  trailingIcon,
  dot,
  onRemove,
  removeLabel = "Remove",
  children,
  ...props
}: BadgeProps) {
  const leading = dot ? (
    <span data-slot="badge-dot" className="relative flex size-1.5" aria-hidden>
      {dot === "pulse" && (
        <span className="absolute inline-flex size-full animate-ping rounded-full bg-current opacity-60 motion-reduce:hidden" />
      )}
      <span className="relative inline-flex size-1.5 rounded-full bg-current" />
    </span>
  ) : (
    leadingIcon
  );

  const trailing = onRemove ? (
    <button
      type="button"
      data-slot="badge-remove"
      aria-label={removeLabel}
      onClick={onRemove}
      className="-my-0.5 -mr-0.5 inline-flex cursor-pointer items-center justify-center rounded-full p-0.5 opacity-70 outline-none transition-[opacity,transform,background-color] duration-150 ease-out before:absolute before:-inset-1.5 before:content-[''] relative hover:bg-current/10 hover:opacity-100 focus-visible:opacity-100 focus-visible:ring-2 focus-visible:ring-ring/50 active:scale-90 motion-reduce:transition-none motion-reduce:active:scale-100"
    >
      <XIcon />
    </button>
  ) : (
    trailingIcon
  );

  return (
    <span
      data-slot="badge"
      data-variant={variant ?? "default"}
      data-size={size ?? "sm"}
      className={cn(
        badgeVariants({
          variant,
          size,
          leadingIcon: Boolean(leading),
          trailingIcon: Boolean(trailing),
        }),
        className
      )}
      {...props}
    >
      {leading}
      {children}
      {trailing}
    </span>
  );
}

export default Badge;
