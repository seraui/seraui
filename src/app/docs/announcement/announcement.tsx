"use client";

import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

// Two ways to announce something:
// - Announcement: a pill, e.g. above a hero heading. A link with `href`,
//   a button with `onClick`, or plain text otherwise.
// - AnnouncementBanner: a full-width bar at the top of a page, with an
//   optional action link and a close button that can remember being closed.

const ArrowIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden
  >
    <path d="M5 12h14" />
    <path d="m12 5 7 7-7 7" />
  </svg>
);

const XIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden
  >
    <path d="M18 6 6 18" />
    <path d="m6 6 12 12" />
  </svg>
);

// ---- Announcement (pill) ----------------------------------------------

export const announcementVariants = cva(
  "group/announcement inline-flex w-fit max-w-full items-center gap-2 rounded-full border py-1 pr-3 pl-1 text-sm font-medium transition-[color,background-color,filter,transform] duration-150 ease-out outline-none [&_svg]:size-3.5 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "border-border bg-background text-title shadow-xs",
        success: "border-success/25 bg-success/10 text-success",
        warning: "border-warning/25 bg-warning/10 text-warning",
        error: "border-destructive/25 bg-destructive/10 text-destructive",
        info: "border-info/25 bg-info/10 text-info",
        gradient:
          "border-transparent bg-linear-to-b from-brand-400 to-brand-500 text-white shadow-[0_1px_2px_0_rgb(0_0_0/0.05),inset_0_1px_0_0_rgb(255_255_255/0.2)]",
      },
      interactive: {
        true: "cursor-pointer focus-visible:ring-[3px] focus-visible:ring-ring/50 active:scale-[0.98] motion-reduce:active:scale-100",
        false: "",
      },
    },
    compoundVariants: [
      { variant: "default", interactive: true, className: "hover:bg-accent" },
      { variant: "success", interactive: true, className: "hover:bg-success/15" },
      { variant: "warning", interactive: true, className: "hover:bg-warning/15" },
      { variant: "error", interactive: true, className: "hover:bg-destructive/15" },
      { variant: "info", interactive: true, className: "hover:bg-info/15" },
      { variant: "gradient", interactive: true, className: "hover:brightness-105" },
    ],
    defaultVariants: { variant: "default", interactive: false },
  }
);

const tagVariants: Record<string, string> = {
  default: "bg-primary/10 text-primary",
  success: "bg-success/15",
  warning: "bg-warning/15",
  error: "bg-destructive/15",
  info: "bg-info/15",
  gradient: "bg-white/20",
};

export type AnnouncementProps = Omit<VariantProps<typeof announcementVariants>, "interactive"> & {
  children: React.ReactNode;
  /** Short label in a small pill at the start, e.g. "New". */
  tag?: React.ReactNode;
  /** Makes the announcement a link. */
  href?: string;
  /** Makes the announcement a button (ignored when `href` is set). */
  onClick?: React.MouseEventHandler<HTMLElement>;
  /** Show the arrow. Defaults to true for links and buttons. */
  showArrow?: boolean;
  disabled?: boolean;
  className?: string;
  /** Passed to the link, e.g. "_blank". */
  target?: string;
};

export function Announcement({
  variant = "default",
  children,
  tag,
  href,
  onClick,
  showArrow,
  disabled = false,
  className,
  target,
}: AnnouncementProps) {
  const interactive = !disabled && Boolean(href || onClick);
  const classes = cn(
    announcementVariants({ variant, interactive }),
    !tag && "pl-3",
    disabled && "pointer-events-none opacity-50",
    className
  );
  const arrow = showArrow ?? Boolean(href || onClick);

  const content = (
    <>
      {tag && (
        <span
          className={cn(
            "rounded-full px-2 py-0.5 text-xs font-semibold",
            tagVariants[variant ?? "default"]
          )}
        >
          {tag}
        </span>
      )}
      <span className="truncate">{children}</span>
      {arrow && (
        <span className="transition-transform duration-200 ease-out group-hover/announcement:translate-x-0.5 motion-reduce:transition-none">
          <ArrowIcon />
        </span>
      )}
    </>
  );

  if (href && !disabled) {
    return (
      <a
        data-slot="announcement"
        href={href}
        target={target}
        rel={target === "_blank" ? "noreferrer" : undefined}
        className={classes}
      >
        {content}
      </a>
    );
  }
  if (onClick || disabled) {
    return (
      <button
        type="button"
        data-slot="announcement"
        onClick={onClick}
        disabled={disabled}
        className={classes}
      >
        {content}
      </button>
    );
  }
  return (
    <span data-slot="announcement" className={classes}>
      {content}
    </span>
  );
}

// ---- AnnouncementBanner (full width) ----------------------------------

export const announcementBannerVariants = cva(
  "relative flex w-full items-center justify-center gap-x-3 gap-y-1 px-10 py-2.5 text-sm",
  {
    variants: {
      variant: {
        default: "border-b bg-muted text-title",
        primary: "bg-primary text-primary-foreground",
        gradient: "bg-linear-to-r from-brand-400 to-brand-500 text-white",
        success: "bg-success text-success-foreground",
        warning: "bg-warning text-warning-foreground",
        destructive: "bg-destructive text-destructive-foreground",
      },
    },
    defaultVariants: { variant: "default" },
  }
);

export type AnnouncementBannerProps = VariantProps<typeof announcementBannerVariants> & {
  children: React.ReactNode;
  /** Link shown after the text, e.g. "Learn more". */
  action?: { label: React.ReactNode; href: string; target?: string };
  /** Icon before the text. */
  icon?: React.ReactNode;
  /** Show a close button. Default true. */
  dismissible?: boolean;
  onDismiss?: () => void;
  /** Remember the close in localStorage under this key, so it stays closed. */
  storageKey?: string;
  className?: string;
};

export function AnnouncementBanner({
  variant = "default",
  children,
  action,
  icon,
  dismissible = true,
  onDismiss,
  storageKey,
  className,
}: AnnouncementBannerProps) {
  const [open, setOpen] = React.useState(true);

  // Read a remembered close after mount, so server and client render the same.
  React.useEffect(() => {
    if (!storageKey) return;
    try {
      if (window.localStorage.getItem(storageKey) === "dismissed") setOpen(false);
    } catch {
      // Storage can be blocked (private mode, disabled cookies); stay open.
    }
  }, [storageKey]);

  if (!open) return null;

  const close = () => {
    setOpen(false);
    if (storageKey) {
      try {
        window.localStorage.setItem(storageKey, "dismissed");
      } catch {
        // Ignore blocked storage; the banner still closes for this visit.
      }
    }
    onDismiss?.();
  };

  return (
    <div
      role="region"
      aria-label="Announcement"
      data-slot="announcement-banner"
      className={cn(announcementBannerVariants({ variant }), className)}
    >
      <p className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-center [&_svg]:size-4 [&_svg]:shrink-0">
        {icon}
        <span>{children}</span>
        {action && (
          <a
            href={action.href}
            target={action.target}
            rel={action.target === "_blank" ? "noreferrer" : undefined}
            className="group/action inline-flex items-center gap-1 font-semibold underline-offset-4 outline-none hover:underline focus-visible:rounded-sm focus-visible:ring-2 focus-visible:ring-current [&_svg]:size-3.5"
          >
            {action.label}
            <span className="transition-transform duration-200 ease-out group-hover/action:translate-x-0.5 motion-reduce:transition-none">
              <ArrowIcon />
            </span>
          </a>
        )}
      </p>
      {dismissible && (
        <button
          type="button"
          aria-label="Dismiss announcement"
          onClick={close}
          className="absolute top-1/2 right-2 -translate-y-1/2 cursor-pointer rounded-md p-1.5 opacity-70 outline-none transition-opacity hover:bg-current/10 hover:opacity-100 focus-visible:ring-2 focus-visible:ring-current [&_svg]:size-4"
        >
          <XIcon />
        </button>
      )}
    </div>
  );
}

export default Announcement;
