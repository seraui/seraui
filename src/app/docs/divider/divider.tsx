import * as React from "react";
import { cva } from "class-variance-authority";
import { cn } from "@/lib/utils";

const lineVariants = cva("border-border", {
  variants: {
    variant: {
      solid: "border-solid",
      dashed: "border-dashed",
      dotted: "border-dotted",
      gradient: "border-0",
    },
    orientation: {
      horizontal: "",
      vertical: "",
    },
  },
  compoundVariants: [
    // Border-drawn variants: one edge only. Gradient uses a background instead,
    // so it must not receive an edge border (it would draw an extra 1px line).
    ...(["solid", "dashed", "dotted"] as const).flatMap((variant) => [
      { variant, orientation: "horizontal" as const, className: "border-t" },
      { variant, orientation: "vertical" as const, className: "border-l" },
    ]),
    {
      variant: "gradient",
      orientation: "horizontal",
      className:
        "bg-linear-to-r from-transparent via-border to-transparent",
    },
    {
      variant: "gradient",
      orientation: "vertical",
      className:
        "bg-linear-to-b from-transparent via-border to-transparent",
    },
  ],
  defaultVariants: { variant: "solid", orientation: "horizontal" },
});

export interface DividerProps extends React.HTMLAttributes<HTMLDivElement> {
  orientation?: "horizontal" | "vertical";
  variant?: "solid" | "dashed" | "dotted" | "gradient";
  /** Line thickness in px. */
  thickness?: number;
  /** Any CSS color. Defaults to the theme border color. */
  color?: string;
  /** Where the label sits when there are children. */
  align?: "start" | "center" | "end";
  /** Hide from screen readers. Set to false for a real separator. */
  decorative?: boolean;
}

function Divider({
  orientation = "horizontal",
  variant = "solid",
  thickness = 1,
  color,
  align = "center",
  decorative = true,
  className,
  children,
  ...props
}: DividerProps) {
  const vertical = orientation === "vertical";
  const hasLabel = React.Children.count(children) > 0;

  const lineStyle = (): React.CSSProperties => {
    if (variant === "gradient") {
      const size = vertical ? { width: thickness } : { height: thickness };
      return color
        ? {
            ...size,
            backgroundImage: `linear-gradient(${
              vertical ? "to bottom" : "to right"
            }, transparent, ${color}, transparent)`,
          }
        : size;
    }
    return {
      ...(vertical ? { borderLeftWidth: thickness } : { borderTopWidth: thickness }),
      ...(color ? { borderColor: color } : {}),
    };
  };

  const line = (extra?: string) => (
    <span
      aria-hidden="true"
      className={cn(
        lineVariants({ variant, orientation }),
        vertical ? "w-0 min-h-0 flex-1" : "h-0 min-w-0 flex-1",
        extra
      )}
      style={lineStyle()}
    />
  );

  return (
    <div
      data-slot="divider"
      data-orientation={orientation}
      role={decorative ? "none" : "separator"}
      aria-orientation={decorative ? undefined : orientation}
      className={cn(
        "flex items-center",
        vertical ? "h-full min-h-4 w-fit flex-col self-stretch" : "w-full",
        className
      )}
      {...props}
    >
      {hasLabel ? (
        <>
          {line(align === "start" ? (vertical ? "h-6 flex-none" : "w-6 flex-none") : undefined)}
          <span
            className={cn(
              "text-sm font-medium text-muted-foreground",
              vertical ? "py-3" : "px-4"
            )}
          >
            {children}
          </span>
          {line(align === "end" ? (vertical ? "h-6 flex-none" : "w-6 flex-none") : undefined)}
        </>
      ) : (
        line()
      )}
    </div>
  );
}

export { Divider, lineVariants as dividerVariants };
export default Divider;
