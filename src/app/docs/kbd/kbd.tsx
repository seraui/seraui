import * as React from "react";
import { cn } from "@/lib/utils";

export type KbdSize = "sm" | "md" | "lg";
export type KbdVariant = "default" | "outline" | "ghost";

export interface KbdProps extends React.HTMLAttributes<HTMLElement> {
  size?: KbdSize;
  variant?: KbdVariant;
  /** Shows the key as pressed. Useful for live keyboard demos. */
  pressed?: boolean;
}

const sizes: Record<KbdSize, string> = {
  sm: "h-5 min-w-5 px-1 text-[11px]",
  md: "h-6 min-w-6 px-1.5 text-xs",
  lg: "h-8 min-w-8 px-2 text-sm",
};

const variants: Record<KbdVariant, string> = {
  // A raised keycap: the thicker bottom edge gives it depth.
  default: "border border-b-2 border-border bg-muted text-foreground shadow-xs",
  outline: "border border-border bg-transparent text-muted-foreground",
  ghost: "bg-muted/60 text-muted-foreground",
};

const Kbd = React.forwardRef<HTMLElement, KbdProps>(function Kbd(
  { className, size = "md", variant = "default", pressed, children, ...props },
  ref
) {
  return (
    <kbd
      ref={ref}
      data-slot="kbd"
      data-pressed={pressed || undefined}
      className={cn(
        "inline-flex select-none items-center justify-center rounded-md font-mono font-medium leading-none",
        "transition-[translate,background-color,border-color,color] duration-100 ease-out motion-reduce:transition-none",
        sizes[size],
        variants[variant],
        pressed && "translate-y-px border-b bg-primary/15 border-primary/50 text-primary",
        className
      )}
      {...props}
    >
      {children}
    </kbd>
  );
});
Kbd.displayName = "Kbd";

export interface KbdGroupProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Shown between the keys. Hidden from screen readers. */
  separator?: React.ReactNode;
}

/** Several keys that are pressed together, such as Ctrl + K. */
function KbdGroup({ className, separator = "+", children, ...props }: KbdGroupProps) {
  const items = React.Children.toArray(children);
  return (
    <span data-slot="kbd-group" className={cn("inline-flex items-center gap-1", className)} {...props}>
      {items.map((child, i) => (
        <React.Fragment key={i}>
          {i > 0 && separator !== null && (
            <span aria-hidden="true" className="text-xs text-muted-foreground">
              {separator}
            </span>
          )}
          {child}
        </React.Fragment>
      ))}
    </span>
  );
}

export { Kbd, KbdGroup };
export default Kbd;
