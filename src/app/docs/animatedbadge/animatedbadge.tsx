"use client";

import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

// A pill badge with a light that travels along its border.
// The color comes from your theme; the animation is the `animate-border-travel`
// utility from globals.css and stops for users who prefer reduced motion.

const glowColors = {
  default: "var(--primary)",
  brand: "var(--brand-400)",
  success: "var(--success)",
  warning: "var(--warning)",
  destructive: "var(--destructive)",
  info: "var(--info)",
  neutral: "var(--foreground)",
} as const;

export const animatedBadgeVariants = cva(
  "inline-flex w-fit shrink-0 items-center gap-1.5 rounded-full bg-background font-medium whitespace-nowrap text-title [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-3.5",
  {
    variants: {
      size: {
        sm: "px-2.5 py-0.5 text-xs",
        md: "px-3 py-1 text-sm",
        lg: "px-4 py-1.5 text-sm",
      },
    },
    defaultVariants: { size: "md" },
  }
);

export type AnimatedBadgeProps = Omit<React.ComponentProps<"span">, "color"> &
  VariantProps<typeof animatedBadgeVariants> & {
    /** Color of the traveling light. Any CSS color also works, e.g. "#f43f5e". */
    color?: keyof typeof glowColors | (string & {});
    /** Seconds for one full pass of the light. Default 8. */
    speed?: number;
    leadingIcon?: React.ReactNode;
    trailingIcon?: React.ReactNode;
    /** Render the badge styles on your own element, such as a link. */
    asChild?: boolean;
  };

export function AnimatedBadge({
  className,
  size,
  color = "default",
  speed = 8,
  leadingIcon,
  trailingIcon,
  asChild = false,
  children,
  style,
  ...props
}: AnimatedBadgeProps) {
  const glow = glowColors[color as keyof typeof glowColors] ?? color;

  const content = (
    <>
      {leadingIcon}
      {children}
      {trailingIcon}
    </>
  );

  const inner = cn(animatedBadgeVariants({ size }));

  return (
    <span
      data-slot="animated-badge"
      data-color={color}
      className={cn(
        "inline-flex w-fit rounded-full p-px",
        // The ring: a faint border all around, plus the traveling light.
        "bg-[linear-gradient(90deg,transparent,var(--badge-glow),transparent),linear-gradient(var(--border),var(--border))]",
        "bg-[length:400%_100%,100%_100%] animate-border-travel motion-reduce:animate-none",
        className
      )}
      style={
        {
          "--badge-glow": glow,
          animationDuration: `${speed}s`,
          ...style,
        } as React.CSSProperties
      }
      {...props}
    >
      {asChild && React.isValidElement<{ className?: string; children?: React.ReactNode }>(children) ? (
        React.cloneElement(children, {
          className: cn(inner, "outline-none transition-colors hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring/50", children.props.className),
          children: (
            <>
              {leadingIcon}
              {children.props.children}
              {trailingIcon}
            </>
          ),
        })
      ) : (
        <span className={inner}>{content}</span>
      )}
    </span>
  );
}

export default AnimatedBadge;
