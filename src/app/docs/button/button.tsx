"use client";

import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { Loader2Icon } from "lucide-react";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "relative inline-flex shrink-0 cursor-pointer items-center justify-center gap-1 overflow-hidden whitespace-nowrap rounded-[10px] text-sm font-medium outline-none transition-[color,background-color,box-shadow,filter,transform,translate,scale,rotate] duration-150 active:scale-[0.97] disabled:pointer-events-none disabled:opacity-50 focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        // Figma: Colors/Brand/400 (#6A9EFF) -> Colors/Brand/500 (#2A7CFF), shadow 0 1px 2px #0000000D
        default:
          "bg-linear-to-b from-brand-400 to-brand-500 text-primary-foreground shadow-[0_1px_2px_0_rgb(0_0_0/0.05),inset_0_1px_0_0_rgb(255_255_255/0.2)] hover:brightness-105 active:brightness-95",
        destructive:
          "bg-destructive text-destructive-foreground shadow-xs hover:bg-destructive/90 focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40",
        success:
          "bg-success text-success-foreground shadow-xs hover:bg-success/90 focus-visible:ring-success/20 dark:focus-visible:ring-success/40",
        outline:
          "border border-input bg-background text-title shadow-xs hover:bg-accent hover:text-accent-foreground dark:bg-input/30 dark:hover:bg-input/50",
        secondary: "bg-secondary text-title hover:bg-accent",
        ghost: "text-title hover:bg-accent hover:text-accent-foreground",
        link: "text-primary underline-offset-4 hover:underline",
      },
      size: {
        default: "h-[38px] px-3 py-2.5 has-[>svg]:px-2.5 has-data-[icon=inline-start]:pl-2.5",
        sm: "h-8 rounded-lg px-2.5 text-xs has-[>svg]:px-2 has-data-[icon=inline-start]:pl-2",
        lg: "h-11 rounded-xl px-6 text-base has-[>svg]:px-4 has-data-[icon=inline-start]:pl-5.5",
        icon: "size-[38px]",
        "icon-sm": "size-8 rounded-lg",
        "icon-lg": "size-11 rounded-xl",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

type Ripple = { x: number; y: number; size: number; id: number };

const rippleColor: Record<string, string> = {
  default: "bg-white/30",
  destructive: "bg-white/30",
  success: "bg-white/30",
};

export interface ButtonProps
  extends React.ComponentProps<"button">,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
  loading?: boolean;
  iconLeft?: React.ReactNode;
  iconRight?: React.ReactNode;
}

function Button({
  className,
  variant = "default",
  size = "default",
  asChild = false,
  loading = false,
  iconLeft,
  iconRight,
  disabled,
  onClick,
  children,
  ...props
}: ButtonProps) {
  const [ripples, setRipples] = React.useState<Ripple[]>([]);
  const rippleId = React.useRef(0);

  // Icon-only buttons become square in the matching size.
  const iconOnly = !children && Boolean(iconLeft || iconRight);
  const resolvedSize =
    iconOnly && (size === "default" || size === "sm" || size === "lg")
      ? size === "default"
        ? "icon"
        : (`icon-${size}` as const)
      : size;

  const classes = cn(
    buttonVariants({ variant, size: resolvedSize, className })
  );

  if (asChild) {
    return (
      <Slot data-slot="button" className={classes} {...props}>
        {children}
      </Slot>
    );
  }

  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const rippleSize = Math.max(rect.width, rect.height);
    const ripple: Ripple = {
      x: event.clientX - rect.left - rippleSize / 2,
      y: event.clientY - rect.top - rippleSize / 2,
      size: rippleSize,
      id: rippleId.current++,
    };
    setRipples((current) => [...current, ripple]);
    onClick?.(event);
  };

  return (
    <button
      data-slot="button"
      data-variant={variant}
      data-size={resolvedSize}
      className={classes}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      onClick={handleClick}
      {...props}
    >
      {loading ? (
        <Loader2Icon className="relative z-10 animate-spin" />
      ) : (
        iconLeft && (
          <span data-icon="inline-start" className="relative z-10 inline-flex">
            {iconLeft}
          </span>
        )
      )}
      {children != null && <span className="relative z-10">{children}</span>}
      {!loading && iconRight && (
        <span className="relative z-10 inline-flex">{iconRight}</span>
      )}

      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 motion-reduce:hidden"
      >
        {ripples.map((ripple) => (
          <span
            key={ripple.id}
            className={cn(
              "absolute animate-ripple rounded-full",
              rippleColor[variant ?? "default"] ?? "bg-foreground/10"
            )}
            onAnimationEnd={() =>
              setRipples((current) => current.filter((r) => r.id !== ripple.id))
            }
            style={{
              left: ripple.x,
              top: ripple.y,
              width: ripple.size,
              height: ripple.size,
            }}
          />
        ))}
      </span>
    </button>
  );
}

export { Button, buttonVariants };
export default Button;
