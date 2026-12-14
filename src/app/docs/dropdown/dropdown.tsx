"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

// A dependency-free dropdown menu with the shadcn/ui DropdownMenu API.
// Plain React + Tailwind: click or keyboard to open, arrow keys / Home / End
// to move, Enter or Space to choose, ESC / Tab / outside click to close.

type Align = "start" | "center" | "end";
type Side = "top" | "bottom";

type DropdownContextValue = {
  open: boolean;
  setOpen: (open: boolean) => void;
  triggerRef: React.RefObject<HTMLElement | null>;
  contentRef: React.RefObject<HTMLDivElement | null>;
  contentId: string;
  triggerId: string;
  /** Which item to focus when the menu opens. */
  focusOnOpen: React.RefObject<"first" | "last" | null>;
};

const DropdownContext = React.createContext<DropdownContextValue | null>(null);

function useDropdown() {
  const ctx = React.useContext(DropdownContext);
  if (!ctx) {
    throw new Error("DropdownMenu components must be used inside <DropdownMenu>.");
  }
  return ctx;
}

const ITEM_SELECTOR = '[role="menuitem"]:not([data-disabled])';

function getItems(content: HTMLElement | null) {
  return content ? [...content.querySelectorAll<HTMLElement>(ITEM_SELECTOR)] : [];
}

type DropdownMenuProps = {
  children: React.ReactNode;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
};

function DropdownMenu({
  children,
  open: openProp,
  defaultOpen = false,
  onOpenChange,
}: DropdownMenuProps) {
  const [uncontrolled, setUncontrolled] = React.useState(defaultOpen);
  const open = openProp ?? uncontrolled;
  const setOpen = React.useCallback(
    (next: boolean) => {
      if (openProp === undefined) setUncontrolled(next);
      onOpenChange?.(next);
    },
    [openProp, onOpenChange]
  );
  const triggerRef = React.useRef<HTMLElement | null>(null);
  const contentRef = React.useRef<HTMLDivElement | null>(null);
  const focusOnOpen = React.useRef<"first" | "last" | null>(null);
  const id = React.useId();

  return (
    <DropdownContext.Provider
      value={{
        open,
        setOpen,
        triggerRef,
        contentRef,
        focusOnOpen,
        contentId: `${id}-content`,
        triggerId: `${id}-trigger`,
      }}
    >
      <span data-slot="dropdown-menu" className="relative inline-block text-left">
        {children}
      </span>
    </DropdownContext.Provider>
  );
}

function DropdownMenuTrigger({
  asChild,
  children,
  className,
  onClick,
  onKeyDown,
  ...props
}: React.ComponentProps<"button"> & { asChild?: boolean }) {
  const { open, setOpen, triggerRef, contentId, triggerId, focusOnOpen } = useDropdown();

  const triggerProps = {
    ...props,
    id: triggerId,
    "data-slot": "dropdown-menu-trigger",
    "data-state": open ? "open" : "closed",
    "aria-haspopup": "menu" as const,
    "aria-expanded": open,
    "aria-controls": open ? contentId : undefined,
    ref: (node: HTMLElement | null) => {
      triggerRef.current = node;
    },
    onClick: (event: React.MouseEvent<HTMLButtonElement>) => {
      onClick?.(event);
      if (event.defaultPrevented) return;
      focusOnOpen.current = null;
      setOpen(!open);
    },
    onKeyDown: (event: React.KeyboardEvent<HTMLButtonElement>) => {
      onKeyDown?.(event);
      if (event.defaultPrevented) return;
      if (["Enter", " ", "ArrowDown"].includes(event.key)) {
        event.preventDefault();
        focusOnOpen.current = "first";
        setOpen(true);
      } else if (event.key === "ArrowUp") {
        event.preventDefault();
        focusOnOpen.current = "last";
        setOpen(true);
      }
    },
  };

  if (asChild && React.isValidElement<React.ComponentProps<"button">>(children)) {
    const child = children;
    return React.cloneElement(child, {
      ...triggerProps,
      className: cn(className, child.props.className),
      onClick: (event: React.MouseEvent<HTMLButtonElement>) => {
        child.props.onClick?.(event);
        triggerProps.onClick(event);
      },
      onKeyDown: (event: React.KeyboardEvent<HTMLButtonElement>) => {
        child.props.onKeyDown?.(event);
        triggerProps.onKeyDown(event);
      },
    } as React.ComponentProps<"button">);
  }

  return (
    <button type="button" className={className} {...triggerProps}>
      {children}
    </button>
  );
}

const alignClasses: Record<Side, Record<Align, string>> = {
  bottom: {
    start: "left-0 origin-top-left",
    center: "left-1/2 -translate-x-1/2 origin-top",
    end: "right-0 origin-top-right",
  },
  top: {
    start: "left-0 origin-bottom-left",
    center: "left-1/2 -translate-x-1/2 origin-bottom",
    end: "right-0 origin-bottom-right",
  },
};

function DropdownMenuContent({
  className,
  children,
  align = "start",
  side = "bottom",
  sideOffset = 4,
  style,
  ...props
}: React.ComponentProps<"div"> & {
  align?: Align;
  side?: Side;
  sideOffset?: number;
}) {
  const { open, setOpen, triggerRef, contentRef, contentId, triggerId, focusOnOpen } =
    useDropdown();

  // Keep the latest setOpen in a ref so an unstable `onOpenChange` from the parent
  // doesn't re-run the effect below (which would re-focus and steal focus from items).
  const setOpenRef = React.useRef(setOpen);
  React.useEffect(() => {
    setOpenRef.current = setOpen;
  });

  // Close on outside pointer down; focus the first/last item when opened by keyboard.
  React.useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      const target = event.target as Node;
      if (contentRef.current?.contains(target) || triggerRef.current?.contains(target)) return;
      setOpenRef.current(false);
    };
    document.addEventListener("pointerdown", onPointerDown);

    const frame = requestAnimationFrame(() => {
      const items = getItems(contentRef.current);
      if (focusOnOpen.current === "first") items[0]?.focus();
      else if (focusOnOpen.current === "last") items[items.length - 1]?.focus();
      else contentRef.current?.focus();
      focusOnOpen.current = null;
    });

    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      cancelAnimationFrame(frame);
    };
  }, [open, triggerRef, contentRef, focusOnOpen]);

  if (!open) return null;

  const onKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    props.onKeyDown?.(event);
    if (event.defaultPrevented) return;
    const items = getItems(contentRef.current);
    const index = items.indexOf(document.activeElement as HTMLElement);
    const focusAt = (i: number) => items[(i + items.length) % items.length]?.focus();

    switch (event.key) {
      case "ArrowDown":
        event.preventDefault();
        focusAt(index + 1);
        break;
      case "ArrowUp":
        event.preventDefault();
        focusAt(index === -1 ? items.length - 1 : index - 1);
        break;
      case "Home":
        event.preventDefault();
        focusAt(0);
        break;
      case "End":
        event.preventDefault();
        focusAt(items.length - 1);
        break;
      case "Escape":
        event.preventDefault();
        setOpen(false);
        triggerRef.current?.focus();
        break;
      case "Tab":
        setOpen(false);
        break;
      default:
        // Typeahead: jump to the next item starting with the typed letter.
        if (event.key.length === 1 && /\S/.test(event.key)) {
          const letter = event.key.toLowerCase();
          const ordered = [...items.slice(index + 1), ...items.slice(0, index + 1)];
          ordered.find((el) => el.textContent?.trim().toLowerCase().startsWith(letter))?.focus();
        }
    }
  };

  return (
    <div
      ref={contentRef}
      id={contentId}
      role="menu"
      aria-orientation="vertical"
      aria-labelledby={triggerId}
      tabIndex={-1}
      data-slot="dropdown-menu-content"
      data-state="open"
      data-side={side}
      data-align={align}
      className={cn(
        "absolute z-50 max-h-96 min-w-[8rem] overflow-x-hidden overflow-y-auto rounded-md border bg-popover p-1 text-popover-foreground shadow-md outline-none",
        "animate-in fade-in-0 zoom-in-95 duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] data-[side=bottom]:slide-in-from-top-2 data-[side=top]:slide-in-from-bottom-2",
        // Reduced motion: keep the fade, drop scale and slide.
        "motion-reduce:zoom-in-100 motion-reduce:data-[side=bottom]:slide-in-from-top-0 motion-reduce:data-[side=top]:slide-in-from-bottom-0",
        side === "bottom" ? "top-full" : "bottom-full",
        alignClasses[side][align],
        className
      )}
      style={{
        ...(side === "bottom" ? { marginTop: sideOffset } : { marginBottom: sideOffset }),
        ...style,
      }}
      {...props}
      onKeyDown={onKeyDown}
    >
      {children}
    </div>
  );
}

function DropdownMenuGroup({ ...props }: React.ComponentProps<"div">) {
  return <div role="group" data-slot="dropdown-menu-group" {...props} />;
}

function DropdownMenuItem({
  className,
  inset,
  variant = "default",
  disabled,
  onSelect,
  onClick,
  onKeyDown,
  ...props
}: React.ComponentProps<"div"> & {
  inset?: boolean;
  variant?: "default" | "destructive";
  disabled?: boolean;
  /** Called when the item is chosen. Call `event.preventDefault()` to keep the menu open. */
  onSelect?: (event: Event) => void;
}) {
  const { setOpen, triggerRef } = useDropdown();

  const select = () => {
    if (disabled) return;
    const event = new Event("select", { cancelable: true });
    onSelect?.(event);
    if (!event.defaultPrevented) {
      setOpen(false);
      triggerRef.current?.focus();
    }
  };

  return (
    <div
      role="menuitem"
      tabIndex={-1}
      aria-disabled={disabled || undefined}
      data-slot="dropdown-menu-item"
      data-inset={inset || undefined}
      data-variant={variant}
      data-disabled={disabled || undefined}
      className={cn(
        "relative flex cursor-default items-center gap-2 rounded-sm px-2 py-1.5 text-sm text-title outline-hidden select-none",
        "hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground",
        "data-[variant=destructive]:text-destructive data-[variant=destructive]:hover:bg-destructive/10 data-[variant=destructive]:focus:bg-destructive/10 data-[variant=destructive]:focus:text-destructive dark:data-[variant=destructive]:focus:bg-destructive/20 data-[variant=destructive]:*:[svg]:!text-destructive",
        "data-[disabled]:pointer-events-none data-[disabled]:opacity-50 data-[inset]:pl-8",
        "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 [&_svg:not([class*='text-'])]:text-muted-foreground",
        className
      )}
      // Moving the mouse over an item focuses it, so keyboard and mouse share one highlight.
      onPointerMove={(event) => {
        if (!disabled && document.activeElement !== event.currentTarget) {
          event.currentTarget.focus();
        }
      }}
      onClick={(event) => {
        onClick?.(event);
        if (!event.defaultPrevented) select();
      }}
      onKeyDown={(event) => {
        onKeyDown?.(event);
        if (event.defaultPrevented) return;
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          select();
        }
      }}
      {...props}
    />
  );
}

function DropdownMenuLabel({
  className,
  inset,
  ...props
}: React.ComponentProps<"div"> & { inset?: boolean }) {
  return (
    <div
      data-slot="dropdown-menu-label"
      data-inset={inset || undefined}
      className={cn("px-2 py-1.5 text-sm font-medium text-title data-[inset]:pl-8", className)}
      {...props}
    />
  );
}

function DropdownMenuSeparator({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      role="separator"
      data-slot="dropdown-menu-separator"
      className={cn("-mx-1 my-1 h-px bg-border", className)}
      {...props}
    />
  );
}

function DropdownMenuShortcut({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="dropdown-menu-shortcut"
      className={cn("ml-auto text-xs tracking-widest text-muted-foreground", className)}
      {...props}
    />
  );
}

export {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
};
