import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

export const cardVariants = cva(
  "group/card flex flex-col rounded-xl text-card-foreground transition-[box-shadow,translate,border-color,background-color] duration-200 ease-out gap-6 py-6 data-[size=sm]:gap-4 data-[size=sm]:py-4",
  {
    variants: {
      variant: {
        default: "border bg-card shadow-sm",
        outline: "border bg-transparent",
        muted: "border border-transparent bg-muted/60",
        elevated: "border bg-card shadow-lg",
      },
      interactive: {
        true: "cursor-pointer outline-none hover:-translate-y-0.5 hover:border-ring/40 hover:shadow-md active:translate-y-0 focus-visible:ring-[3px] focus-visible:ring-ring/50 motion-reduce:transition-none motion-reduce:hover:translate-y-0",
        false: "",
      },
    },
    defaultVariants: { variant: "default", interactive: false },
  }
);

export interface CardProps
  extends React.ComponentProps<"div">,
    VariantProps<typeof cardVariants> {
  /** Spacing of the card. */
  size?: "default" | "sm";
  /** Render the single child, for example a link, with the card's styles instead of a `div`. */
  asChild?: boolean;
}

function Card({ className, variant, interactive, size = "default", asChild, children, ...props }: CardProps) {
  const classes = cn(cardVariants({ variant, interactive: !!interactive }), className);
  if (asChild && React.isValidElement<{ className?: string }>(children)) {
    return React.cloneElement(children, {
      ...props,
      "data-slot": "card",
      "data-size": size,
      className: cn(classes, children.props.className),
    } as React.HTMLAttributes<HTMLElement>);
  }
  return (
    <div data-slot="card" data-size={size} className={classes} {...props}>
      {children}
    </div>
  );
}

function CardHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-header"
      className={cn(
        "@container/card-header grid auto-rows-min grid-rows-[auto_auto] items-start gap-1.5 px-6 group-data-[size=sm]/card:px-4 has-data-[slot=card-action]:grid-cols-[1fr_auto] [.border-b]:pb-6 group-data-[size=sm]/card:[.border-b]:pb-4",
        className
      )}
      {...props}
    />
  );
}

type TitleProps = React.ComponentProps<"div"> & {
  /** Heading element for the title. Default is a plain `div`. */
  as?: "div" | "h1" | "h2" | "h3" | "h4";
};

function CardTitle({ className, as: Tag = "div", ...props }: TitleProps) {
  return (
    <Tag
      data-slot="card-title"
      className={cn("leading-none font-semibold", className)}
      {...(props as React.HTMLAttributes<HTMLElement>)}
    />
  );
}

function CardDescription({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-description"
      className={cn("text-sm text-muted-foreground", className)}
      {...props}
    />
  );
}

function CardAction({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-action"
      className={cn("col-start-2 row-span-2 row-start-1 self-start justify-self-end", className)}
      {...props}
    />
  );
}

function CardContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-content"
      className={cn("px-6 group-data-[size=sm]/card:px-4", className)}
      {...props}
    />
  );
}

function CardFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-footer"
      className={cn(
        "flex items-center px-6 group-data-[size=sm]/card:px-4 [.border-t]:pt-6 group-data-[size=sm]/card:[.border-t]:pt-4",
        className
      )}
      {...props}
    />
  );
}

/** An image or other media at the top of a card. It goes edge to edge and follows the card's rounded corners. */
function CardMedia({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-media"
      className={cn(
        "-mt-6 overflow-hidden rounded-t-xl group-data-[size=sm]/card:-mt-4 [&_img]:size-full [&_img]:object-cover",
        className
      )}
      {...props}
    />
  );
}

export {
  Card,
  CardHeader,
  CardFooter,
  CardTitle,
  CardAction,
  CardDescription,
  CardContent,
  CardMedia,
};

export default Card;
