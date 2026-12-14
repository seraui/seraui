"use client";

import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

/* -------------------------------------------------------------------------- */
/* The magnification is done with two numbers per item (a scale and a shift),   */
/* written straight to the element while the pointer moves. React does not      */
/* render again for every move, and no animation library is needed.            */
/* -------------------------------------------------------------------------- */

const dockVariants = cva("relative inline-flex w-fit max-w-full", {
  variants: {
    variant: {
      glass: "rounded-2xl bg-background/70 shadow-lg shadow-black/10 backdrop-blur-lg dark:shadow-black/40",
      solid: "rounded-xl bg-muted shadow-md shadow-black/10 dark:bg-white/10",
      minimal: "rounded-full",
      floating: "rounded-3xl bg-background/60 shadow-2xl backdrop-blur-xl",
      colorful: "rounded-2xl bg-gradient-to-r from-violet-500/15 via-fuchsia-500/15 to-rose-500/15 shadow-xl backdrop-blur-lg",
    },
  },
  defaultVariants: { variant: "glass" },
});

const itemVariants = cva("flex size-full items-center justify-center text-foreground outline-none transition-[background-color,box-shadow] focus-visible:ring-[3px] focus-visible:ring-ring/60 [&_svg]:size-[58%]", {
  variants: {
    variant: {
      glass: "rounded-xl",
      solid: "rounded-lg",
      minimal: "rounded-full",
      floating: "rounded-2xl bg-background/90 shadow-md hover:shadow-lg",
      colorful: "rounded-full text-white shadow-lg",
    },
  },
  defaultVariants: { variant: "glass" },
});

interface DockContext {
  variant: NonNullable<VariantProps<typeof dockVariants>["variant"]>;
  size: number;
}
const Ctx = React.createContext<DockContext>({ variant: "glass", size: 48 });

/* ---------------------------------- Dock ----------------------------------- */

export interface DockProps extends React.HTMLAttributes<HTMLElement>, VariantProps<typeof dockVariants> {
  /** Width and height of one item at rest, in pixels. */
  size?: number;
  /** How much the item under the pointer grows. 1 means no growth. */
  magnification?: number;
  /** How far from the pointer, in pixels, the growth reaches. */
  distance?: number;
  /** Space between the items, in pixels. */
  gap?: number;
}

/**
 * A row of items that grows toward the pointer, like the macOS dock. It also grows around the item that has
 * keyboard focus. It does not grow on touch screens, or when the user prefers reduced motion.
 */
export function Dock({ variant = "glass", size = 48, magnification = 1.6, distance = 130, gap = 8, className, children, "aria-label": label = "Dock", onPointerEnter, onPointerMove, onPointerLeave, onPointerCancel, onFocus, onBlur, ...props }: DockProps) {
  const list = React.useRef<HTMLUListElement>(null);
  const centers = React.useRef<{ el: HTMLElement; x: number; w: number }[]>([]);
  const grown = React.useRef(0); // extra padding on each side right now, in pixels
  const restLeft = React.useRef(0); // where the dock starts when it is at rest

  // Positions are measured without the extra padding, so they stay the same while the dock grows.
  const measure = () => {
    const ul = list.current;
    if (!ul) return;
    if (grown.current === 0) restLeft.current = ul.getBoundingClientRect().left;
    centers.current = [...ul.querySelectorAll<HTMLElement>("[data-dock-item]")].map((el) => ({ el, x: el.offsetLeft - grown.current + el.offsetWidth / 2, w: el.offsetWidth }));
  };

  const reset = React.useCallback(() => {
    grown.current = 0;
    list.current?.style.setProperty("--dock-grow", "0px");
    for (const { el } of centers.current) {
      el.style.setProperty("--dock-s", "1");
      el.style.setProperty("--dock-x", "0px");
    }
  }, []);

  const apply = (x: number) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const items = centers.current;
    // 1. How strongly each item is pulled by the pointer: 1 right under it, 0 at `distance` or more.
    const growth = items.map((it) => {
      const t = Math.min(1, Math.abs(x - it.x) / distance);
      return 0.5 * (1 + Math.cos(Math.PI * t));
    });
    // 2. Each item grows around its centre. Neighbours are pushed aside so they do not overlap.
    const extra = items.map((it, i) => it.w * (magnification - 1) * growth[i]);
    const total = extra.reduce((a, b) => a + b, 0);
    // The dock itself gets wider by the same amount, half on each side, so no item leaves it.
    grown.current = total / 2;
    list.current?.style.setProperty("--dock-grow", `${total / 2}px`);
    let before = 0;
    items.forEach((it, i) => {
      const shift = -total / 2 + before + extra[i] / 2;
      it.el.style.setProperty("--dock-s", String(1 + (magnification - 1) * growth[i]));
      it.el.style.setProperty("--dock-x", `${shift}px`);
      before += extra[i];
    });
  };

  React.useEffect(() => {
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [children, size, gap]);

  const ctx = React.useMemo(() => ({ variant: variant ?? "glass", size }), [variant, size]);

  return (
    <Ctx.Provider value={ctx}>
      <nav
        data-slot="dock"
        aria-label={label}
        className={cn(dockVariants({ variant }), className)}
        {...props}
        onPointerEnter={(e) => {
          onPointerEnter?.(e);
          if (e.pointerType !== "touch") measure();
        }}
        onPointerMove={(e) => {
          onPointerMove?.(e);
          if (e.pointerType === "touch") return;
          apply(e.clientX - restLeft.current);
        }}
        onPointerLeave={(e) => {
          onPointerLeave?.(e);
          reset();
        }}
        onPointerCancel={(e) => {
          onPointerCancel?.(e);
          reset();
        }}
        onFocus={(e) => {
          onFocus?.(e);
          const li = (e.target as HTMLElement).closest<HTMLElement>("[data-dock-item]");
          if (!li || !(e.target as HTMLElement).matches(":focus-visible")) return;
          measure();
          const hit = centers.current.find((c) => c.el === li);
          if (hit) apply(hit.x);
        }}
        onBlur={(e) => {
          onBlur?.(e);
          if (!e.currentTarget.contains(e.relatedTarget as Node | null)) reset();
        }}
      >
        <ul ref={list} role="list" className="relative m-0 flex list-none items-end py-2 pl-[calc(0.5rem+var(--dock-grow,0px))] pr-[calc(0.5rem+var(--dock-grow,0px))] transition-[padding] duration-150 ease-out motion-reduce:transition-none" style={{ gap, minHeight: size + 16 }}>
          {children}
        </ul>
      </nav>
    </Ctx.Provider>
  );
}

/* -------------------------------- DockItem --------------------------------- */

export interface DockItemProps extends Omit<React.HTMLAttributes<HTMLElement>, "children"> {
  /** The name of the item. It is the accessible name and the tooltip. */
  label: string;
  /** The icon. It fills about half of the item. */
  children: React.ReactNode;
  /** Makes the item a link. Without it, the item is a button. */
  href?: string;
  /** Marks the current item with a small dot. */
  active?: boolean;
  /** Classes for the colourful variant, for example `from-sky-400 to-blue-600`. */
  tone?: string;
  disabled?: boolean;
}

/** One item in the dock: a link or a button with an icon, a tooltip and an optional dot. */
export function DockItem({ label, children, href, active, tone, disabled, className, onClick, ...props }: DockItemProps) {
  const { variant, size } = React.useContext(Ctx);
  const cls = cn(itemVariants({ variant }), variant === "colorful" && cn("bg-gradient-to-br", tone ?? "from-violet-400 to-fuchsia-600"), "cursor-pointer disabled:cursor-not-allowed disabled:opacity-50", className);
  const shared = { "aria-label": label, "aria-current": active ? ("true" as const) : undefined, className: cls, onClick, ...props };

  return (
    <li
      data-dock-item
      className="group/dock relative origin-bottom will-change-transform [transform:translateX(var(--dock-x,0px))_scale(var(--dock-s,1))] [transition:transform_160ms_cubic-bezier(0.2,0.8,0.3,1)] motion-reduce:transition-none"
      style={{ width: size, height: size }}
    >
      {href ? (
        <a href={href} {...(shared as React.AnchorHTMLAttributes<HTMLAnchorElement>)}>
          {children}
        </a>
      ) : (
        <button type="button" disabled={disabled} {...(shared as React.ButtonHTMLAttributes<HTMLButtonElement>)}>
          {children}
        </button>
      )}
      <span
        role="presentation"
        aria-hidden="true"
        className="pointer-events-none absolute bottom-full left-1/2 mb-1.5 origin-bottom whitespace-nowrap rounded-lg bg-foreground px-2.5 py-1 text-xs font-medium text-background opacity-0 shadow-md transition-opacity duration-150 [transform:translateX(-50%)_scale(calc(1/var(--dock-s,1)))] group-hover/dock:opacity-100 group-has-[:focus-visible]/dock:opacity-100"
      >
        {label}
        <span className="absolute left-1/2 top-full -mt-1 size-2 -translate-x-1/2 rotate-45 rounded-[2px] bg-foreground" />
      </span>
      {active && <span aria-hidden="true" className="absolute -bottom-1 left-1/2 size-1 origin-center rounded-full bg-foreground/70 [transform:translateX(-50%)_scale(calc(1/var(--dock-s,1)))]" />}
    </li>
  );
}

/** A thin line between two groups of items. */
export function DockSeparator({ className }: { className?: string }) {
  const { size } = React.useContext(Ctx);
  return <li role="separator" aria-orientation="vertical" data-slot="dock-separator" className={cn("mx-1 w-px self-center bg-foreground/15", className)} style={{ height: size * 0.6 }} />;
}

export { dockVariants };
export default Dock;
