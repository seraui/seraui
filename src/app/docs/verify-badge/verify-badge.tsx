"use client";

import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

// Verification marks in three tiers: basic, gold and premium.
// - VerifyIcon: the seal on its own, sized to the text around it (next to a name).
// - VerifyBadge: the seal with a label, in a pill.

export type VerifyType = "basic" | "gold" | "premium";

const defaultLabels: Record<VerifyType, string> = {
  basic: "Verified",
  gold: "Gold verified",
  premium: "Premium verified",
};

const seal =
  "M12 1.5l2.36 1.73 2.9-.24.94 2.76 2.47 1.53-.6 2.85L21.5 12l-1.43 2.37.6 2.85-2.47 1.53-.94 2.76-2.9-.24L12 22.5l-2.36-1.73-2.9.24-.94-2.76-2.47-1.53.6-2.85L2.5 12l1.43-2.37-.6-2.85 2.47-1.53.94-2.76 2.9.24z";

const fills: Record<VerifyType, [string, string]> = {
  basic: ["var(--primary)", "var(--primary)"],
  gold: ["#fbbf24", "#d97706"],
  premium: ["#a78bfa", "#db2777"],
};

export type VerifyIconProps = Omit<React.ComponentProps<"svg">, "type"> & {
  type?: VerifyType;
  /** Accessible name. Defaults to the tier name; pass "" if a visible label already says it. */
  label?: string;
};

export function VerifyIcon({ type = "basic", label, className, ...props }: VerifyIconProps) {
  const id = React.useId();
  const [from, to] = fills[type];
  const name = label ?? defaultLabels[type];

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="1 1 22 22"
      data-slot="verify-icon"
      data-type={type}
      role={name ? "img" : undefined}
      aria-label={name || undefined}
      aria-hidden={name ? undefined : true}
      className={cn("inline-block size-[1.1em] shrink-0 align-[-0.15em]", className)}
      {...props}
    >
      {name && <title>{name}</title>}
      <defs>
        <linearGradient id={`${id}-fill`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={from} />
          <stop offset="100%" stopColor={to} />
        </linearGradient>
      </defs>
      {/* The seal path is 19 wide and 21 tall; stretching it sideways makes it a true square. */}
      <path d={seal} transform="translate(12 12) scale(1.105 1) translate(-12 -12)" fill={`url(#${id}-fill)`} />
      <path
        d="m8.5 12.2 2.4 2.4 4.6-4.8"
        fill="none"
        stroke="white"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export const verifyBadgeVariants = cva(
  "inline-flex w-fit shrink-0 items-center gap-1.5 rounded-full border font-medium whitespace-nowrap transition-colors duration-150 ease-[cubic-bezier(0.23,1,0.32,1)]",
  {
    variants: {
      type: {
        basic: "border-primary/20 bg-primary/10 text-primary dark:bg-primary/15",
        gold: "border-amber-500/25 bg-amber-500/10 text-amber-700 dark:text-amber-400",
        premium: "border-violet-500/25 bg-violet-500/10 text-violet-700 dark:text-violet-300",
      },
      size: {
        sm: "py-0.5 pr-2 pl-1 text-xs [&_[data-slot=verify-icon]]:size-3.5",
        md: "py-0.5 pr-2.5 pl-1.5 text-sm [&_[data-slot=verify-icon]]:size-4",
        lg: "py-1 pr-3 pl-2 text-sm [&_[data-slot=verify-icon]]:size-5",
      },
      iconOnly: {
        true: "border-transparent bg-transparent p-0 pr-0 pl-0 dark:bg-transparent",
        false: "",
      },
    },
    defaultVariants: { type: "basic", size: "md", iconOnly: false },
  }
);

export type VerifyBadgeProps = Omit<React.ComponentProps<"span">, "type"> &
  Omit<VariantProps<typeof verifyBadgeVariants>, "iconOnly"> & {
    type?: VerifyType;
    /** Text next to the seal. Defaults to the tier name. */
    label?: React.ReactNode;
    /** Hide the text and show only the seal (it keeps an accessible name). */
    showLabel?: boolean;
    /** Render as a button, for example to open details about the verification. */
    onClick?: React.MouseEventHandler<HTMLElement>;
  };

export function VerifyBadge({
  type = "basic",
  size,
  label,
  showLabel = true,
  className,
  onClick,
  ...props
}: VerifyBadgeProps) {
  const text = label ?? defaultLabels[type];
  const classes = cn(
    verifyBadgeVariants({ type, size, iconOnly: !showLabel }),
    onClick &&
      "cursor-pointer outline-none transition-[color,background-color,border-color,filter,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] [@media(hover:hover)]:hover:brightness-95 dark:[@media(hover:hover)]:hover:brightness-110 active:scale-[0.97] focus-visible:ring-[3px] focus-visible:ring-ring/50 motion-reduce:transition-colors motion-reduce:active:scale-100",
    className
  );
  const content = (
    <>
      <VerifyIcon
        type={type}
        label={showLabel ? "" : typeof text === "string" ? text : defaultLabels[type]}
      />
      {showLabel && text}
    </>
  );

  if (onClick) {
    return (
      <button
        type="button"
        data-slot="verify-badge"
        data-type={type}
        className={classes}
        onClick={onClick}
        {...(props as React.ComponentProps<"button">)}
      >
        {content}
      </button>
    );
  }

  return (
    <span data-slot="verify-badge" data-type={type} className={classes} {...props}>
      {content}
    </span>
  );
}

/** Kept for older code: a seal pinned to a corner of a `relative` parent. */
export function FloatingVerifyBadge({
  position = "top-right",
  className,
  ...props
}: VerifyBadgeProps & {
  position?: "top-right" | "top-left" | "bottom-right" | "bottom-left";
}) {
  const positions = {
    "top-right": "-top-1 -right-1",
    "top-left": "-top-1 -left-1",
    "bottom-right": "-right-1 -bottom-1",
    "bottom-left": "-bottom-1 -left-1",
  };
  return (
    <VerifyBadge
      showLabel={false}
      {...props}
      className={cn("absolute z-10 rounded-full bg-background p-0.5", positions[position], className)}
    />
  );
}

export default VerifyBadge;
