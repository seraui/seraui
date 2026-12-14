"use client";

import * as React from "react";
import { createPortal } from "react-dom";
import { cn } from "@/lib/utils";

export interface ModalProps {
  /** Controlled open state. `isOpen` is the older name. */
  open?: boolean;
  isOpen?: boolean;
  /** Called with `false` when the modal asks to close. */
  onOpenChange?: (open: boolean) => void;
  /** Called when the modal asks to close. */
  onClose?: () => void;
  title?: React.ReactNode;
  description?: React.ReactNode;
  children?: React.ReactNode;
  /** Buttons shown in a bar below the content. */
  footer?: React.ReactNode;
  size?: "xs" | "sm" | "md" | "lg" | "xl" | "full";
  animation?: "scale" | "slide" | "slide-up" | "fade" | "bounce" | "flip";
  /** Where the panel sits: the middle, near the top, or at the bottom (a sheet on phones). */
  position?: "center" | "top" | "bottom";
  /** `centered` stacks and centers the header and buttons. `glass` is a frosted panel. */
  variant?: "default" | "centered" | "glass";
  /** An icon shown above (centered) or before the title. */
  icon?: React.ReactNode;
  /** Color of the icon circle. */
  tone?: "neutral" | "success" | "info" | "warning" | "danger";
  /** Allow closing with ESC and a click on the backdrop. */
  dismissible?: boolean;
  /** Hide the X button in the header. */
  hideClose?: boolean;
  /** Accessible name when there is no `title`. */
  label?: string;
  /** Classes for the content area. Default is `p-4`. */
  bodyClassName?: string;
  className?: string;
}

const DURATION = 250;

const SIZES = {
  xs: "max-w-xs",
  sm: "max-w-md",
  md: "max-w-lg",
  lg: "max-w-2xl",
  xl: "max-w-4xl",
  full: "h-[calc(100dvh-2rem)] max-h-none max-w-[calc(100vw-2rem)]",
} as const;

const POSITIONS = {
  center: "items-center",
  top: "items-start pt-[8vh]",
  bottom: "items-end p-0 sm:p-4",
} as const;

const TONES = {
  neutral: "var(--muted-foreground)",
  success: "var(--success)",
  info: "var(--info)",
  warning: "var(--warning)",
  danger: "var(--destructive)",
} as const;

// Hidden state of the panel for each animation. Visible is always the neutral state.
const HIDDEN = {
  scale: "scale-75 translate-y-5 opacity-0",
  slide: "-translate-y-12 scale-95 opacity-0",
  "slide-up": "translate-y-16 opacity-0",
  fade: "opacity-0",
  bounce: "scale-50 -rotate-6 opacity-0",
  flip: "[transform:perspective(800px)_rotateX(-60deg)] opacity-0",
} as const;

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

// Open modals, topmost last: only the top one handles Escape.
const stack: string[] = [];
// Shared scroll lock so nested modals do not clobber each other's restore.
let locks = 0;
let saved = { overflow: "", paddingRight: "" };

function lockScroll() {
  if (locks++ === 0) {
    const { overflow, paddingRight } = document.body.style;
    saved = { overflow, paddingRight };
    const gap = window.innerWidth - document.documentElement.clientWidth;
    document.body.style.overflow = "hidden";
    if (gap > 0) document.body.style.paddingRight = `${gap}px`;
  }
}

function unlockScroll() {
  if (--locks === 0) {
    document.body.style.overflow = saved.overflow;
    document.body.style.paddingRight = saved.paddingRight;
  }
}

const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function Modal({
  open: openProp,
  isOpen,
  onOpenChange,
  onClose,
  title,
  description,
  children,
  footer,
  size = "md",
  animation = "scale",
  position = "center",
  variant = "default",
  icon,
  tone = "neutral",
  dismissible = true,
  hideClose = false,
  label,
  bodyClassName,
  className,
}: ModalProps) {
  const open = openProp ?? isOpen ?? false;
  const centered = variant === "centered";
  const id = React.useId();
  const titleId = `${id}-title`;
  const descId = `${id}-desc`;
  const panelRef = React.useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = React.useState(false);
  const [present, setPresent] = React.useState(open);
  const [visible, setVisible] = React.useState(false);

  const close = React.useCallback(() => {
    onOpenChange?.(false);
    onClose?.();
  }, [onOpenChange, onClose]);

  React.useEffect(() => setMounted(true), []);

  // Keep it mounted while it animates out, and wait a frame so it animates in.
  React.useEffect(() => {
    if (open) {
      setPresent(true);
      let raf2 = 0;
      const raf1 = requestAnimationFrame(() => {
        raf2 = requestAnimationFrame(() => setVisible(true));
      });
      return () => {
        cancelAnimationFrame(raf1);
        cancelAnimationFrame(raf2);
      };
    }
    setVisible(false);
    const t = setTimeout(() => setPresent(false), prefersReducedMotion() ? 0 : DURATION);
    return () => clearTimeout(t);
  }, [open]);

  // Scroll lock, focus in, focus restore.
  React.useEffect(() => {
    if (!open) return;
    const previous = document.activeElement as HTMLElement | null;
    lockScroll();

    const f = setTimeout(() => {
      const panel = panelRef.current;
      if (!panel) return;
      const first =
        panel.querySelector<HTMLElement>("[data-autofocus]") ??
        Array.from(panel.querySelectorAll<HTMLElement>(FOCUSABLE)).find(
          (el) => !el.hasAttribute("data-modal-close")
        ) ??
        panel;
      first.focus({ preventScroll: true });
    }, 30);

    return () => {
      clearTimeout(f);
      unlockScroll();
      previous?.focus?.();
    };
  }, [open]);

  // Escape works even when focus has drifted out of the panel; only the top modal reacts.
  const closeRef = React.useRef(close);
  closeRef.current = close;
  React.useEffect(() => {
    if (!open) return;
    stack.push(id);
    const onEsc = (e: KeyboardEvent) => {
      if (e.key !== "Escape" || !dismissible || stack[stack.length - 1] !== id) return;
      e.stopPropagation();
      closeRef.current();
    };
    document.addEventListener("keydown", onEsc);
    return () => {
      document.removeEventListener("keydown", onEsc);
      const i = stack.lastIndexOf(id);
      if (i >= 0) stack.splice(i, 1);
    };
  }, [open, dismissible, id]);

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key !== "Tab") return;
    const panel = panelRef.current;
    if (!panel) return;
    const items = Array.from(panel.querySelectorAll<HTMLElement>(FOCUSABLE));
    if (!items.length) {
      e.preventDefault();
      return;
    }
    const first = items[0];
    const last = items[items.length - 1];
    const active = document.activeElement;
    if (e.shiftKey && (active === first || active === panel)) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && active === last) {
      e.preventDefault();
      first.focus();
    }
  };

  if (!mounted || !present) return null;

  // z-[9999] keeps the modal above sticky headers.
  return createPortal(
    <div
      data-slot="modal"
      data-state={visible ? "open" : "closed"}
      className={cn("fixed inset-0 z-[9999] flex justify-center p-4", POSITIONS[position])}
      onKeyDown={onKeyDown}
    >
      <div
        aria-hidden="true"
        data-slot="modal-overlay"
        onClick={() => dismissible && close()}
        className={cn(
          "absolute inset-0 bg-black/50 backdrop-blur-sm transition-opacity duration-[250ms] ease-out motion-reduce:transition-none",
          visible ? "opacity-100" : "opacity-0"
        )}
      />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label={title ? undefined : label}
        aria-labelledby={title ? titleId : undefined}
        aria-describedby={description ? descId : undefined}
        tabIndex={-1}
        data-slot="modal-content"
        className={cn(
          "relative flex max-h-[90vh] w-full flex-col overflow-hidden rounded-2xl border text-foreground outline-none",
          variant === "glass"
            ? "border-white/30 bg-background/60 shadow-2xl backdrop-blur-xl"
            : "bg-background shadow-xl",
          position === "bottom" && "rounded-b-none sm:rounded-b-2xl",
          "transition-[transform,opacity] duration-[250ms] motion-reduce:transition-none",
          animation === "bounce"
            ? "ease-[cubic-bezier(0.34,1.56,0.64,1)]"
            : "ease-[cubic-bezier(0.23,1,0.32,1)]",
          SIZES[size],
          visible
            ? cn(
                "translate-y-0 scale-100 rotate-0 opacity-100",
                animation === "flip" && "[transform:perspective(800px)_rotateX(0deg)]"
              )
            : HIDDEN[animation],
          className
        )}
      >
        {(title || description || icon || !hideClose) && (
          <div
            className={cn(
              "relative flex gap-4",
              centered
                ? "flex-col items-center px-6 pb-2 pt-8 text-center"
                : cn("items-start justify-between px-5 pt-5", children || footer ? "pb-3" : "pb-5")
            )}
          >
            {icon && (
              <div
                aria-hidden="true"
                className={cn(
                  "flex shrink-0 items-center justify-center rounded-full bg-[color-mix(in_oklab,var(--tone)_14%,transparent)] text-[var(--tone)] [&_svg]:size-6",
                  centered ? "size-12" : "size-10"
                )}
                style={{ "--tone": TONES[tone] } as React.CSSProperties}
              >
                {icon}
              </div>
            )}
            <div className="min-w-0 flex-1">
              {title && (
                <h2 id={titleId} className="text-[17px] font-semibold leading-snug tracking-tight">
                  {title}
                </h2>
              )}
              {description && (
                <p id={descId} className="mt-1 text-sm leading-relaxed text-muted-foreground">
                  {description}
                </p>
              )}
            </div>
            {!hideClose && (
              <button
                type="button"
                data-modal-close
                aria-label="Close"
                onClick={close}
                className={cn(
                  "inline-flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-accent hover:text-foreground focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50",
                  centered ? "absolute right-3 top-3" : "-mr-2 -mt-1.5"
                )}
              >
                <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M18 6 6 18M6 6l12 12" />
                </svg>
              </button>
            )}
          </div>
        )}
        {children && (
          <div
            className={cn(
              "overflow-y-auto text-sm leading-relaxed",
              centered
                ? "px-6 pb-6 text-center"
                : cn("px-5", title || description || icon ? "pb-5 pt-2" : "py-5"),
              bodyClassName
            )}
          >
            {children}
          </div>
        )}
        {footer && (
          <div
            className={cn(
              "flex flex-col-reverse gap-2 sm:flex-row sm:justify-end",
              centered
                ? "px-6 pb-6 sm:justify-center"
                : cn(
                    "border-t px-5 py-3.5",
                    variant === "glass" ? "border-white/20 bg-white/5" : "bg-muted/40"
                  )
            )}
          >
            {footer}
          </div>
        )}
      </div>
    </div>,
    document.body
  );
}

export { Modal };
export default Modal;
