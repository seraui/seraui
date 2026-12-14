"use client";

import * as React from "react";
import { createPortal } from "react-dom";

import { cn } from "@/lib/utils";

// A dependency-free drawer with the shadcn/ui Drawer API.
// Plain React + CSS: portal, slide transition, ESC / overlay to close,
// focus trap, focus restore and scroll lock.

type DrawerDirection = "top" | "bottom" | "left" | "right";

type DrawerContextValue = {
  open: boolean;
  setOpen: (open: boolean) => void;
  direction: DrawerDirection;
  dismissible: boolean;
  contentId: string;
  titleId: string;
  descriptionId: string;
};

const DrawerContext = React.createContext<DrawerContextValue | null>(null);

function useDrawer() {
  const ctx = React.useContext(DrawerContext);
  if (!ctx) throw new Error("Drawer components must be used inside <Drawer>.");
  return ctx;
}

const DURATION = 300;

type DrawerProps = {
  children: React.ReactNode;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  direction?: DrawerDirection;
  /** Sera UI alias for `direction`. */
  side?: DrawerDirection;
  /** Allow closing with ESC and overlay click. Default true. */
  dismissible?: boolean;
};

function Drawer({
  children,
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  direction,
  side,
  dismissible = true,
}: DrawerProps) {
  const [uncontrolled, setUncontrolled] = React.useState(defaultOpen);
  const open = openProp ?? uncontrolled;
  const setOpen = React.useCallback(
    (next: boolean) => {
      if (openProp === undefined) setUncontrolled(next);
      onOpenChange?.(next);
    },
    [openProp, onOpenChange]
  );
  const id = React.useId();

  return (
    <DrawerContext.Provider
      value={{
        open,
        setOpen,
        direction: direction ?? side ?? "bottom",
        dismissible,
        contentId: `${id}-content`,
        titleId: `${id}-title`,
        descriptionId: `${id}-description`,
      }}
    >
      {children}
    </DrawerContext.Provider>
  );
}

type AsChildProps = { asChild?: boolean };

// Minimal asChild: merges props into the single child element.
function renderAsChild(
  asChild: boolean | undefined,
  children: React.ReactNode,
  props: React.ComponentProps<"button">
) {
  if (asChild && React.isValidElement<React.ComponentProps<"button">>(children)) {
    const child = children;
    return React.cloneElement(child, {
      ...props,
      ...child.props,
      className: cn(props.className, child.props.className),
      onClick: (event: React.MouseEvent<HTMLButtonElement>) => {
        child.props.onClick?.(event);
        if (!event.defaultPrevented) props.onClick?.(event);
      },
    });
  }
  return <button type="button" {...props}>{children}</button>;
}

function DrawerTrigger({
  asChild,
  children,
  onClick,
  ...props
}: React.ComponentProps<"button"> & AsChildProps) {
  const { open, setOpen, contentId } = useDrawer();
  return renderAsChild(asChild, children, {
    ...props,
    "data-slot": "drawer-trigger",
    "data-state": open ? "open" : "closed",
    "aria-haspopup": "dialog",
    "aria-expanded": open,
    "aria-controls": contentId,
    onClick: (event) => {
      onClick?.(event);
      if (!event.defaultPrevented) setOpen(true);
    },
  } as React.ComponentProps<"button">);
}

function DrawerClose({
  asChild,
  children,
  onClick,
  ...props
}: React.ComponentProps<"button"> & AsChildProps) {
  const { setOpen } = useDrawer();
  return renderAsChild(asChild, children, {
    ...props,
    "data-slot": "drawer-close",
    onClick: (event) => {
      onClick?.(event);
      if (!event.defaultPrevented) setOpen(false);
    },
  } as React.ComponentProps<"button">);
}

function DrawerPortal({ children }: { children: React.ReactNode }) {
  const [mounted, setMounted] = React.useState(false);
  React.useEffect(() => setMounted(true), []);
  return mounted ? createPortal(children, document.body) : null;
}

// Keeps the drawer mounted while it animates out, and adds one frame
// before "visible" so it animates in.
function usePresence(open: boolean) {
  const [present, setPresent] = React.useState(open);
  const [visible, setVisible] = React.useState(false);

  React.useEffect(() => {
    if (open) {
      setPresent(true);
      const frame = requestAnimationFrame(() =>
        requestAnimationFrame(() => setVisible(true))
      );
      return () => cancelAnimationFrame(frame);
    }
    setVisible(false);
    const timer = setTimeout(() => setPresent(false), DURATION);
    return () => clearTimeout(timer);
  }, [open]);

  return { present, visible };
}

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

// z-[9999] keeps the drawer above sticky site headers (the Sera UI header uses z-[9998]).
function DrawerOverlay({ className, ...props }: React.ComponentProps<"div">) {
  const { open, setOpen, dismissible } = useDrawer();
  return (
    <div
      data-slot="drawer-overlay"
      data-state={open ? "open" : "closed"}
      aria-hidden
      className={cn(
        "fixed inset-0 z-[9999] bg-black/50 transition-opacity duration-300 motion-reduce:transition-none",
        className
      )}
      {...props}
      onClick={(event) => {
        props.onClick?.(event);
        if (!event.defaultPrevented && dismissible) setOpen(false);
      }}
    />
  );
}

const hiddenTransform: Record<DrawerDirection, string> = {
  top: "-translate-y-full",
  bottom: "translate-y-full",
  left: "-translate-x-full",
  right: "translate-x-full",
};

const directionClasses: Record<DrawerDirection, string> = {
  top: "inset-x-0 top-0 mb-24 max-h-[80vh] rounded-b-lg border-b",
  bottom: "inset-x-0 bottom-0 mt-24 max-h-[80vh] rounded-t-lg border-t",
  right: "inset-y-0 right-0 w-3/4 border-l sm:max-w-sm",
  left: "inset-y-0 left-0 w-3/4 border-r sm:max-w-sm",
};

function DrawerContent({
  className,
  children,
  showCloseButton = true,
  ...props
}: React.ComponentProps<"div"> & { showCloseButton?: boolean }) {
  const { open, setOpen, direction, dismissible, contentId, titleId, descriptionId } =
    useDrawer();
  const { present, visible } = usePresence(open);
  const contentRef = React.useRef<HTMLDivElement>(null);
  // Latest values in refs so an inline `onOpenChange` does not re-run the
  // effect below (which would restore/steal focus on every parent render).
  const setOpenRef = React.useRef(setOpen);
  const dismissibleRef = React.useRef(dismissible);
  React.useEffect(() => {
    setOpenRef.current = setOpen;
    dismissibleRef.current = dismissible;
  });

  // ESC to close, focus trap, focus restore, scroll lock.
  React.useEffect(() => {
    if (!open) return;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";

    const frame = requestAnimationFrame(() => {
      const node = contentRef.current;
      const first = node?.querySelector<HTMLElement>(FOCUSABLE);
      (first ?? node)?.focus();
    });

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && dismissibleRef.current) {
        event.stopPropagation();
        setOpenRef.current(false);
      }
      if (event.key === "Tab" && contentRef.current) {
        const items = [...contentRef.current.querySelectorAll<HTMLElement>(FOCUSABLE)];
        if (items.length === 0) return event.preventDefault();
        const first = items[0];
        const last = items[items.length - 1];
        if (
          event.shiftKey &&
          (document.activeElement === first || document.activeElement === contentRef.current)
        ) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKeyDown);

    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = overflow;
      previouslyFocused?.focus?.();
    };
  }, [open]);

  if (!present) return null;

  return (
    <DrawerPortal>
      <DrawerOverlay className={visible ? "opacity-100" : "opacity-0"} />
      <div
        ref={contentRef}
        id={contentId}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={descriptionId}
        tabIndex={-1}
        data-slot="drawer-content"
        data-state={open ? "open" : "closed"}
        data-direction={direction}
        className={cn(
          "group/drawer-content fixed z-[9999] flex h-auto flex-col bg-background text-foreground outline-none",
          "transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none",
          directionClasses[direction],
          visible ? "translate-x-0 translate-y-0" : hiddenTransform[direction],
          className
        )}
        {...props}
      >
        <div className="mx-auto mt-4 hidden h-2 w-[100px] shrink-0 rounded-full bg-muted group-data-[direction=bottom]/drawer-content:block" />
        {children}
        {showCloseButton && (
          <button
            type="button"
            data-slot="drawer-close"
            onClick={() => setOpen(false)}
            className="absolute top-4 right-4 cursor-pointer rounded-xs opacity-70 transition-opacity outline-none hover:opacity-100 focus-visible:ring-[3px] focus-visible:ring-ring/50 group-data-[direction=bottom]/drawer-content:hidden"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="size-4"
              aria-hidden
            >
              <path d="M18 6 6 18" />
              <path d="m6 6 12 12" />
            </svg>
            <span className="sr-only">Close</span>
          </button>
        )}
      </div>
    </DrawerPortal>
  );
}

function DrawerHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="drawer-header"
      className={cn(
        "flex flex-col gap-0.5 p-4 group-data-[direction=bottom]/drawer-content:text-center group-data-[direction=top]/drawer-content:text-center md:gap-1.5 md:text-left",
        className
      )}
      {...props}
    />
  );
}

function DrawerFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="drawer-footer"
      className={cn("mt-auto flex flex-col gap-2 p-4", className)}
      {...props}
    />
  );
}

function DrawerTitle({ className, ...props }: React.ComponentProps<"h2">) {
  const { titleId } = useDrawer();
  return (
    <h2
      id={titleId}
      data-slot="drawer-title"
      className={cn("font-semibold text-title", className)}
      {...props}
    />
  );
}

function DrawerDescription({ className, ...props }: React.ComponentProps<"p">) {
  const { descriptionId } = useDrawer();
  return (
    <p
      id={descriptionId}
      data-slot="drawer-description"
      className={cn("text-sm text-muted-foreground", className)}
      {...props}
    />
  );
}

export {
  Drawer,
  DrawerPortal,
  DrawerOverlay,
  DrawerTrigger,
  DrawerClose,
  DrawerContent,
  DrawerHeader,
  DrawerFooter,
  DrawerTitle,
  DrawerDescription,
};
