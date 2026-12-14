import * as React from "react";
import { cn } from "@/lib/utils";

const columnClasses = {
  2: "md:grid-cols-2",
  3: "md:grid-cols-2 lg:grid-cols-3",
  4: "md:grid-cols-2 lg:grid-cols-4",
} as const;

export interface BentoGridProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Number of columns on large screens. Medium screens always get 2. */
  columns?: keyof typeof columnClasses;
  /** Height of one row. Any CSS length, such as "18rem". */
  rowHeight?: string;
}

export function BentoGrid({ children, className, columns = 3, rowHeight = "22rem", style, ...props }: BentoGridProps) {
  return (
    <div
      data-slot="bento-grid"
      className={cn(
        "grid w-full auto-rows-(--bento-row) grid-cols-1 gap-4",
        columnClasses[columns],
        className
      )}
      style={{ "--bento-row": rowHeight, ...style } as React.CSSProperties}
      {...props}
    >
      {children}
    </div>
  );
}

export interface BentoCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  name: string;
  description?: string;
  /** An icon component, such as one from lucide-react or your own SVG. */
  Icon?: React.ElementType;
  /** A layer that fills the card behind the text. */
  background?: React.ReactNode;
  /** Link for the whole card. */
  href?: string;
  /** Text of the link that appears on hover and focus. */
  cta?: string;
}

const ArrowRight = (p: React.SVGProps<SVGSVGElement>) => (
  <svg width={16} height={16} viewBox="0 0 16 16" fill="currentColor" aria-hidden="true" {...p}>
    <path fillRule="evenodd" d="M8.22 2.72a.75.75 0 0 1 1.06 0l4.25 4.25a.75.75 0 0 1 0 1.06l-4.25 4.25a.75.75 0 0 1-1.06-1.06L11.94 8.5H3.75a.75.75 0 0 1 0-1.5h8.19L8.22 3.78a.75.75 0 0 1 0-1.06Z" clipRule="evenodd" />
  </svg>
);

export function BentoCard({
  name,
  description,
  Icon,
  background,
  href,
  cta = "Learn more",
  className,
  children,
  ...props
}: BentoCardProps) {
  return (
    <div
      data-slot="bento-card"
      className={cn(
        "group/bento relative flex flex-col justify-between overflow-hidden rounded-xl border bg-card text-card-foreground shadow-sm",
        href &&
          "transition-[transform,box-shadow,border-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.99] active:duration-150 motion-reduce:transition-none [@media(hover:hover)_and_(pointer:fine)]:hover:-translate-y-0.5 [@media(hover:hover)_and_(pointer:fine)]:hover:border-foreground/15 [@media(hover:hover)_and_(pointer:fine)]:hover:shadow-md",
        className
      )}
      {...props}
    >
      {background && <div aria-hidden="true" className="pointer-events-none absolute inset-0">{background}</div>}
      {children && <div className="relative min-h-0 flex-1">{children}</div>}

      <div
        className={cn(
          // With a link, space is reserved at the bottom, so nothing has to move on hover.
          "relative z-10 flex flex-col gap-1.5 p-6",
          href && "pb-14"
        )}
      >
        {Icon && (
          <div className="mb-1 flex size-9 items-center justify-center rounded-lg border bg-background/80 text-foreground">
            <Icon className="size-4" />
          </div>
        )}
        <div role="heading" aria-level={3} className="text-lg font-semibold tracking-tight text-(--title,var(--card-foreground))">
          {name}
        </div>
        {description && <p className="max-w-lg text-sm leading-relaxed text-muted-foreground">{description}</p>}
      </div>

      {href && (
        // Static (not absolute) so the link's ::after stretches over the whole card, not just this strip.
        // Only opacity is animated here: a transform would make this wrapper the containing block.
        <div className="pointer-events-none z-10 -mt-14 flex h-14 items-end p-6 pt-0 opacity-0 transition-opacity duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-focus-within/bento:opacity-100 motion-reduce:transition-none [@media(hover:hover)_and_(pointer:fine)]:group-hover/bento:opacity-100 [@media(hover:none)]:opacity-100">
          <a
            href={href}
            className="group/cta pointer-events-auto inline-flex items-center text-sm font-medium text-(--title,var(--card-foreground)) outline-none after:absolute after:inset-0 after:content-[''] focus-visible:after:rounded-xl focus-visible:after:ring-[3px] focus-visible:after:ring-ring/50"
          >
            <span className="inline-flex translate-y-1.5 items-center transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-focus-within/bento:translate-y-0 motion-reduce:translate-y-0 motion-reduce:transition-none [@media(hover:hover)_and_(pointer:fine)]:group-hover/bento:translate-y-0 [@media(hover:none)]:translate-y-0">
              {cta}
              <ArrowRight className="ml-1.5 size-3.5 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none [@media(hover:hover)_and_(pointer:fine)]:group-hover/bento:translate-x-1" />
            </span>
          </a>
        </div>
      )}

      {href && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-foreground/0 transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] [@media(hover:hover)_and_(pointer:fine)]:group-hover/bento:bg-foreground/[.02]"
        />
      )}
    </div>
  );
}

export default BentoGrid;
