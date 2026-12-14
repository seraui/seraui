import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

// A pill badge with a light that travels along its border.
// A soft light moves along the border path (CSS offset-path), so it keeps the
// same speed all the way around. It shows only through a thin ring around the
// pill. The `animate-badge-orbit` utility comes from your global CSS, and the
// light is hidden for users who prefer reduced motion.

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
  "relative z-10 inline-flex w-fit shrink-0 items-center gap-1.5 rounded-full bg-background font-medium whitespace-nowrap text-title [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-3.5",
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
    /** Seconds for the light to go once around the border. Default 3. */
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
  speed = 3,
  leadingIcon,
  trailingIcon,
  asChild = false,
  children,
  style,
  ...props
}: AnimatedBadgeProps) {
  const glow = glowColors[color as keyof typeof glowColors] ?? color;

  const duration = Number.isFinite(speed) && speed > 0 ? speed : 3;
  const inner = cn(animatedBadgeVariants({ size }));

  return (
    <span
      data-slot="animated-badge"
      data-color={color}
      className={cn(
        "relative inline-flex w-fit shrink-0 overflow-hidden rounded-full bg-border p-[2px]",
        className
      )}
      style={{ "--badge-glow": glow, ...style } as React.CSSProperties}
      {...props}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 size-14 animate-badge-orbit bg-[radial-gradient(closest-side,var(--badge-glow),transparent)] [offset-anchor:50%_50%] [offset-path:inset(0_round_9999px)] [offset-rotate:0deg] motion-reduce:hidden"
        style={{ animationDuration: `${duration}s` }}
      />
      {asChild && React.isValidElement<{ className?: string; children?: React.ReactNode }>(children) ? (
        React.cloneElement(children, {
          className: cn(inner, "outline-none transition-colors hover:bg-[color-mix(in_oklab,var(--background),var(--foreground)_8%)] focus-visible:ring-2 focus-visible:ring-ring/50", children.props.className),
          children: (
            <>
              {leadingIcon}
              {children.props.children}
              {trailingIcon}
            </>
          ),
        })
      ) : (
        <span className={inner}>
          {leadingIcon}
          {children}
          {trailingIcon}
        </span>
      )}
    </span>
  );
}

export default AnimatedBadge;
