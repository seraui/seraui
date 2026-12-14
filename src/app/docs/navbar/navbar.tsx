"use client";

import * as React from "react";
import { createPortal } from "react-dom";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

/* -------------------------------- Context ---------------------------------- */

interface NavbarContextValue {
  open: boolean;
  setOpen: (open: boolean) => void;
  menuId: string;
  toggleRef: React.RefObject<HTMLButtonElement | null>;
}

function setRef<T>(ref: React.Ref<T> | undefined, value: T | null) {
  if (typeof ref === "function") ref(value);
  else if (ref) (ref as React.MutableRefObject<T | null>).current = value;
}

const NavbarContext = React.createContext<NavbarContextValue | null>(null);

function useNavbar() {
  const ctx = React.useContext(NavbarContext);
  if (!ctx) throw new Error("Navbar parts must be used inside <Navbar>.");
  return ctx;
}

/* --------------------------------- Navbar ---------------------------------- */

const navbarVariants = cva("w-full transition-[background-color,border-color,box-shadow] duration-300", {
  variants: {
    variant: {
      default: "border-b bg-background",
      glass: "border-b bg-background/70 backdrop-blur-lg supports-[backdrop-filter]:bg-background/60",
      floating: "rounded-2xl border bg-background/80 shadow-lg shadow-black/5 backdrop-blur-lg",
      transparent: "border-b border-transparent bg-transparent data-[scrolled=true]:border-border data-[scrolled=true]:bg-background/80 data-[scrolled=true]:backdrop-blur-lg",
    },
  },
  defaultVariants: { variant: "default" },
});

export interface NavbarProps extends React.HTMLAttributes<HTMLElement>, VariantProps<typeof navbarVariants> {
  /** Keep the navbar at the top of the screen while the page scrolls. */
  sticky?: boolean;
  /** With `sticky`, slide the bar away when scrolling down and bring it back when scrolling up. */
  hideOnScroll?: boolean;
  /** Extra classes for the bar itself (the part with the background and border), for example to change its colour. */
  barClassName?: string;
  /** Controlled state of the mobile menu. */
  open?: boolean;
  /** Called when the mobile menu opens or closes. */
  onOpenChange?: (open: boolean) => void;
}

/**
 * The header. Put `NavbarContent` and `NavbarMobileMenu` inside it. The links switch to the
 * mobile menu when the navbar itself is narrower than 576px, so it works inside a narrow column too.
 */
export const Navbar = React.forwardRef<HTMLElement, NavbarProps>(
  ({ variant, sticky = false, hideOnScroll = false, barClassName, open: openProp, onOpenChange, className, children, ...props }, ref) => {
    const [inner, setInner] = React.useState(false);
    const [scrolled, setScrolled] = React.useState(false);
    const [hidden, setHidden] = React.useState(false);
    const menuId = React.useId();
    const headerRef = React.useRef<HTMLElement | null>(null);
    const toggleRef = React.useRef<HTMLButtonElement | null>(null);
    const open = openProp ?? inner;
    const openRef = React.useRef(open);
    openRef.current = open;
    const setOpen = React.useCallback(
      (next: boolean) => {
        if (openProp === undefined) setInner(next);
        onOpenChange?.(next);
      },
      [openProp, onOpenChange]
    );

    // scrolled shadow, and hide on scroll down
    React.useEffect(() => {
      if (!sticky && variant !== "transparent") return;
      let last = window.scrollY;
      const onScroll = () => {
        const y = window.scrollY;
        setScrolled(y > 8);
        if (hideOnScroll && sticky) {
          if (y > last && y > 80 && !openRef.current) setHidden(true);
          else if (y < last) setHidden(false);
        }
        last = y;
      };
      onScroll();
      window.addEventListener("scroll", onScroll, { passive: true });
      return () => window.removeEventListener("scroll", onScroll);
    }, [sticky, variant, hideOnScroll]);

    // close the mobile menu when the bar becomes wide
    React.useEffect(() => {
      const el = headerRef.current;
      if (!el || typeof ResizeObserver === "undefined") return;
      const ro = new ResizeObserver(([entry]) => {
        if (entry.contentRect.width >= 576 && openRef.current) setOpen(false);
      });
      ro.observe(el);
      return () => ro.disconnect();
    }, [setOpen]);

    React.useEffect(() => {
      if (!open) return;
      const onKey = (e: KeyboardEvent) => {
        if (e.key === "Escape") {
          setOpen(false);
          toggleRef.current?.focus();
        }
      };
      document.addEventListener("keydown", onKey);
      return () => document.removeEventListener("keydown", onKey);
    }, [open, setOpen]);

    return (
      <NavbarContext.Provider value={{ open, setOpen, menuId, toggleRef }}>
        <header
          ref={(node) => {
            headerRef.current = node;
            setRef(ref, node);
          }}
          data-slot="navbar"
          data-hidden={hidden}
          className={cn(
            "@container/navbar z-40 w-full text-foreground",
            sticky && "sticky top-0",
            hideOnScroll && "transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none data-[hidden=true]:-translate-y-full",
            variant === "floating" && "px-3 pt-3",
            className
          )}
          {...props}
        >
          <div
            data-slot="navbar-bar"
            data-variant={variant ?? "default"}
            data-scrolled={scrolled}
            className={cn(navbarVariants({ variant }), scrolled && variant === "default" && "shadow-sm", barClassName)}
          >
            {children}
          </div>
        </header>
      </NavbarContext.Provider>
    );
  }
);
Navbar.displayName = "Navbar";

/* ------------------------------ NavbarContent ------------------------------ */

/** The row that holds the brand, links and actions. */
export const NavbarContent = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      data-slot="navbar-content"
      className={cn("relative mx-auto flex h-16 w-full max-w-7xl items-center gap-4 px-4 @2xl/navbar:px-6", className)}
      {...props}
    />
  )
);
NavbarContent.displayName = "NavbarContent";

/* ------------------------------- shared link -------------------------------- */

type AsChildProps = { asChild?: boolean };

function renderLink(
  asChild: boolean,
  classes: string,
  slot: string,
  props: React.AnchorHTMLAttributes<HTMLAnchorElement>,
  children: React.ReactNode,
  ref?: React.Ref<HTMLAnchorElement>
) {
  if (asChild && React.isValidElement<{ className?: string }>(children)) {
    return React.cloneElement(children, {
      ...props,
      "data-slot": slot,
      className: cn(classes, children.props.className),
    } as React.HTMLAttributes<HTMLElement>);
  }
  return (
    <a ref={ref} data-slot={slot} className={classes} {...props}>
      {children}
    </a>
  );
}

/* ------------------------------- NavbarBrand -------------------------------- */

export interface NavbarBrandProps extends React.AnchorHTMLAttributes<HTMLAnchorElement>, AsChildProps {}

export const NavbarBrand = React.forwardRef<HTMLAnchorElement, NavbarBrandProps>(
  ({ asChild = false, className, children, ...props }, ref) =>
    renderLink(
      asChild,
      cn(
        "flex shrink-0 items-center gap-2 rounded-md text-lg font-semibold tracking-tight outline-none",
        "focus-visible:ring-[3px] focus-visible:ring-ring/50",
        className
      ),
      "navbar-brand",
      props,
      children,
      ref
    )
);
NavbarBrand.displayName = "NavbarBrand";

/* -------------------------------- NavbarNav --------------------------------- */

/** The desktop links. Hidden when the navbar is narrow, where `NavbarMobileMenu` takes over. */
export const NavbarNav = React.forwardRef<HTMLElement, React.HTMLAttributes<HTMLElement>>(
  ({ className, "aria-label": label = "Main", ...props }, ref) => (
    <nav
      ref={ref}
      aria-label={label}
      data-slot="navbar-nav"
      className={cn("hidden items-center gap-1 @xl/navbar:flex", className)}
      {...props}
    />
  )
);
NavbarNav.displayName = "NavbarNav";

/* -------------------------------- NavbarLink -------------------------------- */

export interface NavbarLinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement>, AsChildProps {
  /** Marks the link of the current page. */
  active?: boolean;
  /** `pill` shows a soft background. `underline` draws a line under the link. */
  variant?: "pill" | "underline";
}

export const NavbarLink = React.forwardRef<HTMLAnchorElement, NavbarLinkProps>(
  ({ asChild = false, active = false, variant = "pill", className, children, ...props }, ref) =>
    renderLink(
      asChild,
      cn(
        "relative text-sm font-medium text-muted-foreground outline-none transition-colors",
        "hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50 aria-[current=page]:text-foreground",
        variant === "pill" && "rounded-md px-3 py-2 hover:bg-muted aria-[current=page]:bg-muted",
        variant === "underline" &&
          cn(
            "rounded-sm px-2 py-2",
            "after:absolute after:inset-x-2 after:-bottom-px after:h-0.5 after:origin-left after:scale-x-0 after:rounded-full after:bg-current",
            "after:transition-transform after:duration-300 after:ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:after:transition-none hover:after:scale-x-100 aria-[current=page]:after:scale-x-100"
          ),
        className
      ),
      "navbar-link",
      { ...props, "aria-current": active ? "page" : undefined },
      children,
      ref
    )
);
NavbarLink.displayName = "NavbarLink";

/* ------------------------------ NavbarDropdown ------------------------------ */

export interface NavbarDropdownProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  /** What the button shows. Text, or any element such as an avatar or an icon. */
  label: React.ReactNode;
  /** Accessible name when `label` is not text, such as "Account". */
  "aria-label"?: string;
  /** Which side of the button the list lines up with. */
  align?: "start" | "end";
  /** Show the small arrow in the button. Turn it off for icon or avatar buttons. */
  chevron?: boolean;
  /** Also open when the mouse is over it. Click and keyboard still work. */
  hover?: boolean;
  /** Classes for the button. */
  triggerClassName?: string;
  /** Classes for the list, for example a width. */
  panelClassName?: string;
  children: React.ReactNode;
}

/** A button that opens a small list. Closes on Escape, outside click, when focus leaves and when a link inside is chosen. */
export function NavbarDropdown({
  label,
  "aria-label": ariaLabel,
  align = "start",
  chevron = true,
  hover = false,
  triggerClassName,
  panelClassName,
  className,
  children,
  ...props
}: NavbarDropdownProps) {
  const [open, setOpen] = React.useState(false);
  const ref = React.useRef<HTMLDivElement>(null);
  const btn = React.useRef<HTMLButtonElement>(null);
  const timer = React.useRef<ReturnType<typeof setTimeout> | null>(null);
  const id = React.useId();

  React.useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        btn.current?.focus();
      }
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  React.useEffect(() => () => void (timer.current && clearTimeout(timer.current)), []);

  const hoverProps = hover
    ? {
        onPointerEnter: (e: React.PointerEvent) => {
          if (e.pointerType !== "mouse") return;
          if (timer.current) clearTimeout(timer.current);
          setOpen(true);
        },
        onPointerLeave: (e: React.PointerEvent) => {
          if (e.pointerType !== "mouse") return;
          timer.current = setTimeout(() => setOpen(false), 150);
        },
      }
    : {};

  return (
    <div
      ref={ref}
      data-slot="navbar-dropdown"
      className={cn("relative", className)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setOpen(false);
      }}
      {...hoverProps}
      {...props}
    >
      <button
        ref={btn}
        type="button"
        aria-expanded={open}
        aria-controls={id}
        aria-label={ariaLabel}
        onClick={() => setOpen((o) => !o)}
        onKeyDown={(e) => {
          if (e.key !== "ArrowDown") return;
          e.preventDefault();
          setOpen(true);
          requestAnimationFrame(() => ref.current?.querySelector<HTMLElement>("#" + CSS.escape(id) + " a[href]")?.focus());
        }}
        className={cn(
          "inline-flex items-center gap-1 rounded-md px-3 py-2 text-sm font-medium text-muted-foreground outline-none transition-colors",
          "hover:bg-muted hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50",
          open && "bg-muted text-foreground",
          triggerClassName
        )}
      >
        {label}
        {chevron && (
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={cn("size-4 transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none", open && "rotate-180")}
          >
            <path d="m6 9 6 6 6-6" />
          </svg>
        )}
      </button>
      <div
        id={id}
        inert={!open}
        className={cn(
          "absolute top-full z-50 mt-2 w-72 rounded-xl border bg-popover p-2 text-popover-foreground shadow-xl",
          align === "end" ? "right-0 origin-top-right" : "left-0 origin-top-left",
          "transition-[opacity,scale] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none",
          open ? "scale-100 opacity-100" : "pointer-events-none scale-95 opacity-0",
          panelClassName
        )}
        onClick={(e) => {
          if ((e.target as HTMLElement).closest("a")) {
            if (timer.current) clearTimeout(timer.current);
            setOpen(false);
          }
        }}
      >
        {children}
      </div>
    </div>
  );
}

export interface NavbarDropdownItemProps extends React.AnchorHTMLAttributes<HTMLAnchorElement>, AsChildProps {
  /** A short line under the title. */
  description?: string;
  /** An icon shown before the text. */
  icon?: React.ReactNode;
}

export const NavbarDropdownItem = React.forwardRef<HTMLAnchorElement, NavbarDropdownItemProps>(
  ({ asChild = false, description, icon, className, children, ...props }, ref) => {
    const body = (text: React.ReactNode) => (
      <>
        {icon && (
          <span
            aria-hidden="true"
            className={cn(
              "flex shrink-0 items-center justify-center [&_svg]:size-4",
              description ? "mt-0.5 size-8 rounded-lg border bg-muted" : "size-4 text-muted-foreground"
            )}
          >
            {icon}
          </span>
        )}
        <span className="flex flex-col">
          <span className="text-sm font-medium">{text}</span>
          {description && <span className="text-xs text-muted-foreground">{description}</span>}
        </span>
      </>
    );
    const classes = cn(
      "flex items-start gap-3 rounded-lg p-2 outline-none transition-colors hover:bg-muted focus-visible:bg-muted focus-visible:ring-[3px] focus-visible:ring-ring/50",
      !description && "items-center",
      className
    );
    if (asChild && React.isValidElement<{ className?: string; children?: React.ReactNode }>(children)) {
      return React.cloneElement(children, {
        ...props,
        "data-slot": "navbar-dropdown-item",
        className: cn(classes, children.props.className),
        children: body(children.props.children),
      } as React.HTMLAttributes<HTMLElement>);
    }
    return (
      <a ref={ref} data-slot="navbar-dropdown-item" className={classes} {...props}>
        {body(children)}
      </a>
    );
  }
);
NavbarDropdownItem.displayName = "NavbarDropdownItem";

/** A small heading inside a dropdown, for example the name of the signed-in user. */
export function NavbarDropdownLabel({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div data-slot="navbar-dropdown-label" className={cn("px-2 py-1.5 text-xs font-medium text-muted-foreground", className)} {...props} />;
}

/** A thin line between groups of items. */
export function NavbarDropdownSeparator({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div role="separator" data-slot="navbar-dropdown-separator" className={cn("-mx-2 my-1.5 h-px bg-border", className)} {...props} />;
}

/* ------------------------------ NavbarActions ------------------------------- */

/** Buttons on the right, such as "Sign in". Hidden when the navbar is narrow. Use `NavbarMobileMenu` for those. */
export function NavbarActions({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      data-slot="navbar-actions"
      className={cn("ml-auto hidden items-center gap-2 @xl/navbar:flex", className)}
      {...props}
    />
  );
}

/** Pushes the parts after it to the right. */
export function NavbarSpacer({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div aria-hidden="true" className={cn("flex-1", className)} {...props} />;
}

/* ------------------------------- NavbarButton ------------------------------- */

const navbarButtonVariants = cva(
  [
    "inline-flex h-9 items-center justify-center gap-2 whitespace-nowrap rounded-lg px-4 text-sm font-medium outline-none",
    "transition-colors focus-visible:ring-[3px] focus-visible:ring-ring/50 [&_svg]:size-4 [&_svg]:shrink-0",
  ],
  {
    variants: {
      variant: {
        primary: "bg-primary text-primary-foreground shadow-sm hover:bg-primary/90",
        ghost: "text-foreground hover:bg-muted",
        outline: "border bg-background hover:bg-muted",
      },
    },
    defaultVariants: { variant: "primary" },
  }
);

export interface NavbarButtonProps
  extends React.AnchorHTMLAttributes<HTMLAnchorElement>,
    VariantProps<typeof navbarButtonVariants>,
    AsChildProps {}

/** A link that looks like a button. */
export const NavbarButton = React.forwardRef<HTMLAnchorElement, NavbarButtonProps>(
  ({ asChild = false, variant, className, children, ...props }, ref) =>
    renderLink(asChild, cn(navbarButtonVariants({ variant }), className), "navbar-button", props, children, ref)
);
NavbarButton.displayName = "NavbarButton";

/* ------------------------------- NavbarToggle ------------------------------- */

/** The menu button. Shown only when the navbar is narrow. */
export const NavbarToggle = React.forwardRef<HTMLButtonElement, React.ButtonHTMLAttributes<HTMLButtonElement>>(
  ({ className, "aria-label": label, ...props }, ref) => {
    const { open, setOpen, menuId, toggleRef } = useNavbar();
    const bar = "absolute left-0 top-0 h-0.5 w-5 rounded bg-current transition-[transform,opacity] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none";
    return (
      <button
        ref={(node) => {
          toggleRef.current = node;
          setRef(ref, node);
        }}
        type="button"
        data-slot="navbar-toggle"
        aria-expanded={open}
        aria-controls={menuId}
        aria-label={label ?? (open ? "Close menu" : "Open menu")}
        onClick={() => setOpen(!open)}
        className={cn(
          "ml-auto inline-flex size-10 items-center justify-center rounded-lg outline-none transition-colors @xl/navbar:hidden",
          "hover:bg-muted focus-visible:ring-[3px] focus-visible:ring-ring/50",
          className
        )}
        {...props}
      >
        <span aria-hidden="true" className="relative block h-4 w-5">
          <span className={cn(bar, open ? "translate-y-1.5 rotate-45" : "translate-y-0")} />
          <span className={cn(bar, "translate-y-1.5", open && "opacity-0")} />
          <span className={cn(bar, open ? "translate-y-1.5 -rotate-45" : "translate-y-3")} />
        </span>
      </button>
    );
  }
);
NavbarToggle.displayName = "NavbarToggle";

/* ----------------------------- NavbarMobileMenu ----------------------------- */

export interface NavbarMobileMenuProps extends React.HTMLAttributes<HTMLDivElement> {
  /** `drop` opens under the bar. `drawer` slides in from the side over the page. */
  mode?: "drop" | "drawer";
  /** Which side the drawer comes from. */
  side?: "left" | "right";
  /** Heading of the drawer. */
  title?: string;
}

/**
 * The menu for narrow navbars. Put plain `NavbarLink` and `NavbarButton` inside, and it closes when
 * a link is chosen. In `drawer` mode it traps focus, locks the page scroll, and returns focus to the button.
 */
export function NavbarMobileMenu({ mode = "drop", side = "right", title = "Menu", className, children, ...props }: NavbarMobileMenuProps) {
  const { open, setOpen, menuId, toggleRef } = useNavbar();
  const [mounted, setMounted] = React.useState(false);
  const panelRef = React.useRef<HTMLDivElement>(null);
  const closeRef = React.useRef<HTMLButtonElement>(null);
  const wasOpen = React.useRef(false);

  React.useEffect(() => setMounted(true), []);

  React.useEffect(() => {
    if (mode !== "drawer") return;
    if (open) {
      const prev = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      closeRef.current?.focus();
      wasOpen.current = true;
      return () => {
        document.body.style.overflow = prev;
      };
    }
    if (wasOpen.current) {
      wasOpen.current = false;
      toggleRef.current?.focus();
    }
  }, [open, mode, toggleRef]);

  const onChoose = (e: React.MouseEvent) => {
    if ((e.target as HTMLElement).closest("a")) setOpen(false);
  };

  if (mode === "drawer") {
    if (!mounted) return null;
    const trap = (e: React.KeyboardEvent) => {
      if (e.key !== "Tab") return;
      const items = panelRef.current?.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), input, [tabindex]:not([tabindex="-1"])');
      if (!items?.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    return createPortal(
      <div data-slot="navbar-drawer" data-state={open ? "open" : "closed"} className={cn("fixed inset-0 z-50", !open && "pointer-events-none")}>
        <div
          aria-hidden="true"
          onClick={() => setOpen(false)}
          className={cn("absolute inset-0 bg-black/50 transition-opacity duration-300 ease-out motion-reduce:transition-none", open ? "opacity-100" : "opacity-0")}
        />
        <div
          ref={panelRef}
          id={menuId}
          role="dialog"
          aria-modal="true"
          aria-label={title}
          inert={!open}
          onKeyDown={trap}
          className={cn(
            "absolute inset-y-0 flex w-4/5 max-w-sm flex-col bg-background text-foreground shadow-2xl",
            "transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none",
            side === "right" ? "right-0 border-l" : "left-0 border-r",
            open ? "translate-x-0" : side === "right" ? "translate-x-full" : "-translate-x-full"
          )}
          {...props}
        >
          <div className="flex h-16 shrink-0 items-center justify-between border-b px-4">
            <span className="text-base font-semibold">{title}</span>
            <button
              ref={closeRef}
              type="button"
              aria-label="Close menu"
              onClick={() => setOpen(false)}
              className="inline-flex size-9 items-center justify-center rounded-lg outline-none hover:bg-muted focus-visible:ring-[3px] focus-visible:ring-ring/50"
            >
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="size-5">
                <path d="M6 6l12 12M18 6 6 18" />
              </svg>
            </button>
          </div>
          <div
            onClick={onChoose}
            className={cn("flex flex-1 flex-col gap-1 overflow-y-auto p-4 [&_[data-slot=navbar-link]]:py-3 [&_[data-slot=navbar-link]]:text-base", className)}
          >
            {children}
          </div>
        </div>
      </div>,
      document.body
    );
  }

  return (
    <div
      id={menuId}
      data-slot="navbar-mobile-menu"
      data-state={open ? "open" : "closed"}
      className={cn(
        "grid transition-[grid-template-rows] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none @xl/navbar:hidden",
        open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
      )}
      {...props}
    >
      <div className="overflow-hidden" inert={!open}>
        <div
          className={cn("flex flex-col gap-1 border-t px-4 py-3 [&_[data-slot=navbar-link]]:py-3 [&_[data-slot=navbar-link]]:text-base", className)}
          onClick={onChoose}
        >
          {children}
        </div>
      </div>
    </div>
  );
}

/* ----------------------------- NavbarIconButton ----------------------------- */

export interface NavbarIconButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** A number or short text shown as a small badge, such as the count of notifications. */
  badge?: number | string;
  /** Required: icon buttons have no text, so give them a name. */
  "aria-label": string;
}

/** A square button for an icon, such as search or notifications. */
export const NavbarIconButton = React.forwardRef<HTMLButtonElement, NavbarIconButtonProps>(
  ({ badge, className, children, ...props }, ref) => (
    <button
      ref={ref}
      type="button"
      data-slot="navbar-icon-button"
      className={cn(
        "relative inline-flex size-9 shrink-0 items-center justify-center rounded-lg text-muted-foreground outline-none transition-colors",
        "hover:bg-muted hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50 [&_svg]:size-5",
        className
      )}
      {...props}
    >
      {children}
      {badge !== undefined && badge !== 0 && (
        <span className="absolute right-0.5 top-0.5 flex min-w-4 items-center justify-center rounded-full bg-destructive px-1 text-[10px] font-semibold leading-4 text-white">
          {badge}
        </span>
      )}
    </button>
  )
);
NavbarIconButton.displayName = "NavbarIconButton";

/* ---------------------------- NavbarThemeToggle ----------------------------- */

export interface NavbarThemeToggleProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "onToggle"> {
  /** Called with `true` when dark mode was switched on. Use it to tell your own theme library. */
  onToggle?: (dark: boolean) => void;
}

/**
 * Switches between light and dark by adding or removing the `dark` class on `<html>`, and saves the
 * choice in `localStorage` under the key `theme`, which is also what `next-themes` uses.
 */
export function NavbarThemeToggle({ onToggle, className, ...props }: NavbarThemeToggleProps) {
  const [dark, setDark] = React.useState(false);

  React.useEffect(() => {
    const el = document.documentElement;
    const read = () => setDark(el.classList.contains("dark"));
    read();
    const mo = new MutationObserver(read);
    mo.observe(el, { attributes: true, attributeFilter: ["class"] });
    return () => mo.disconnect();
  }, []);

  const toggle = () => {
    const next = !dark;
    const el = document.documentElement;
    el.classList.toggle("dark", next);
    el.style.colorScheme = next ? "dark" : "light";
    try {
      localStorage.setItem("theme", next ? "dark" : "light");
    } catch {}
    setDark(next);
    onToggle?.(next);
  };

  return (
    <NavbarIconButton
      data-slot="navbar-theme-toggle"
      aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
      onClick={toggle}
      className={className}
      {...props}
    >
      {dark ? (
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
        </svg>
      ) : (
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
        </svg>
      )}
    </NavbarIconButton>
  );
}

/* ------------------------------- NavbarSearch ------------------------------- */

export interface NavbarSearchProps extends Omit<React.FormHTMLAttributes<HTMLFormElement>, "onSubmit"> {
  /** Called with the text when the person presses Enter. */
  onSearch?: (query: string) => void;
  placeholder?: string;
  /** A key that focuses the field from anywhere on the page, shown as a hint. Use `""` to turn it off. */
  shortcut?: string;
}

/** A search field. Hidden on narrow bars: place another one in the mobile menu with `className="block w-full"`. */
export function NavbarSearch({ onSearch, placeholder = "Search...", shortcut = "/", className, ...props }: NavbarSearchProps) {
  const [value, setValue] = React.useState("");
  const [focused, setFocused] = React.useState(false);
  const input = React.useRef<HTMLInputElement>(null);

  React.useEffect(() => {
    if (!shortcut) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== shortcut || e.metaKey || e.ctrlKey || e.altKey) return;
      const t = e.target as HTMLElement | null;
      if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.isContentEditable)) return;
      const el = input.current;
      if (!el || el.getClientRects().length === 0) return;
      e.preventDefault();
      el.focus();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [shortcut]);

  return (
    <form
      role="search"
      data-slot="navbar-search"
      onSubmit={(e) => {
        e.preventDefault();
        onSearch?.(value.trim());
      }}
      className={cn("relative hidden w-48 @xl/navbar:block", className)}
      {...props}
    >
      <label className="block">
        <span className="sr-only">{placeholder.replace(/\.+$/, "")}</span>
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground">
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.5-3.5" />
        </svg>
        <input
          ref={input}
          type="search"
          value={value}
          placeholder={placeholder}
          onChange={(e) => setValue(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          className="h-9 w-full rounded-lg border bg-background pl-9 pr-8 text-sm outline-none placeholder:text-muted-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50"
        />
      </label>
      {shortcut && !focused && !value && (
        <kbd aria-hidden="true" className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 rounded border bg-muted px-1.5 text-[10px] font-medium text-muted-foreground">
          {shortcut}
        </kbd>
      )}
    </form>
  );
}

export { navbarVariants, navbarButtonVariants };
export default Navbar;
