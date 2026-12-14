"use client";

import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

/* -------------------------------- Context ---------------------------------- */

type Period = "monthly" | "yearly";

interface PricingContextValue {
  period: Period;
  setPeriod: (period: Period) => void;
}

const PricingContext = React.createContext<PricingContextValue | null>(null);

function usePricing() {
  const ctx = React.useContext(PricingContext);
  if (!ctx) throw new Error("Pricing parts must be used inside <Pricing>.");
  return ctx;
}

const CardContext = React.createContext<{ featured: boolean; inverted: boolean }>({ featured: false, inverted: false });

/* --------------------------------- Pricing --------------------------------- */

export interface PricingProps extends React.HTMLAttributes<HTMLElement> {
  /** Starting billing period when you do not control it. */
  defaultPeriod?: Period;
  /** Controlled billing period. */
  period?: Period;
  /** Called when the person switches between monthly and yearly. */
  onPeriodChange?: (period: Period) => void;
}

/** The section. It holds the billing period that the toggle and every `PricingPrice` share. */
export const Pricing = React.forwardRef<HTMLElement, PricingProps>(
  ({ defaultPeriod = "monthly", period: periodProp, onPeriodChange, className, children, ...props }, ref) => {
    const [inner, setInner] = React.useState<Period>(defaultPeriod);
    const period = periodProp ?? inner;
    const setPeriod = React.useCallback(
      (next: Period) => {
        if (periodProp === undefined) setInner(next);
        onPeriodChange?.(next);
      },
      [periodProp, onPeriodChange]
    );
    const ctx = React.useMemo(() => ({ period, setPeriod }), [period, setPeriod]);
    return (
      <PricingContext.Provider value={ctx}>
        <section
          ref={ref}
          data-slot="pricing"
          className={cn("@container/pricing w-full bg-background text-foreground", className)}
          {...props}
        >
          <div className="mx-auto w-full max-w-6xl px-4 py-12 @2xl/pricing:px-6 @2xl/pricing:py-16">{children}</div>
        </section>
      </PricingContext.Provider>
    );
  }
);
Pricing.displayName = "Pricing";

/* ------------------------------- PricingHeader ------------------------------ */

export interface PricingHeaderProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  title: React.ReactNode;
  description?: React.ReactNode;
  /** The element for the title. Use `div` when the page already has the headings it needs. */
  as?: "h1" | "h2" | "h3" | "div";
}

export function PricingHeader({ title, description, as: Tag = "h2", className, children, ...props }: PricingHeaderProps) {
  return (
    <div data-slot="pricing-header" className={cn("mx-auto mb-10 flex max-w-2xl flex-col items-center gap-4 text-center", className)} {...props}>
      <Tag
        className="text-balance text-3xl font-bold tracking-tight @2xl/pricing:text-4xl"
        {...(Tag === "div" ? { role: "heading", "aria-level": 2 } : {})}
      >
        {title}
      </Tag>
      {description && <p className="text-pretty text-base text-muted-foreground @2xl/pricing:text-lg">{description}</p>}
      {children}
    </div>
  );
}

/* ------------------------------- PricingToggle ------------------------------ */

export interface PricingToggleProps extends React.HTMLAttributes<HTMLDivElement> {
  monthlyLabel?: string;
  yearlyLabel?: string;
  /** A small tag next to the yearly option, such as "Save 20%". */
  yearlyBadge?: string;
}

/** A switch between monthly and yearly. It is a radio group, so arrow keys move between the two. */
export function PricingToggle({ monthlyLabel = "Monthly", yearlyLabel = "Yearly", yearlyBadge, className, ...props }: PricingToggleProps) {
  const { period, setPeriod } = usePricing();
  const refs = React.useRef<Record<Period, HTMLButtonElement | null>>({ monthly: null, yearly: null });

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(e.key)) return;
    e.preventDefault();
    const next: Period = period === "monthly" ? "yearly" : "monthly";
    setPeriod(next);
    refs.current[next]?.focus();
  };

  const option = (value: Period, label: string, badge?: string) => {
    const checked = period === value;
    return (
      <button
        key={value}
        ref={(el) => {
          refs.current[value] = el;
        }}
        type="button"
        role="radio"
        aria-checked={checked}
        tabIndex={checked ? 0 : -1}
        onClick={() => setPeriod(value)}
        className={cn(
          "relative inline-flex h-9 items-center gap-2 rounded-full px-4 text-sm font-medium outline-none transition-[background-color,color,box-shadow] duration-200 motion-reduce:transition-none",
          "focus-visible:ring-[3px] focus-visible:ring-ring/50",
          checked ? "bg-background text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"
        )}
      >
        {label}
        {badge && (
          <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[11px] font-semibold text-primary">{badge}</span>
        )}
      </button>
    );
  };

  return (
    <div
      role="radiogroup"
      aria-label="Billing period"
      data-slot="pricing-toggle"
      onKeyDown={onKeyDown}
      className={cn("inline-flex items-center gap-1 rounded-full border bg-muted p-1", className)}
      {...props}
    >
      {option("monthly", monthlyLabel)}
      {option("yearly", yearlyLabel, yearlyBadge)}
    </div>
  );
}

/* -------------------------------- PricingGrid ------------------------------- */

const gridVariants = cva("mx-auto grid items-stretch gap-4 @4xl/pricing:gap-6", {
  variants: {
    columns: {
      1: "max-w-md",
      2: "max-w-4xl @xl/pricing:grid-cols-2",
      3: "max-w-md @[36rem]/pricing:max-w-none @[36rem]/pricing:grid-cols-3",
      4: "max-w-md @xl/pricing:max-w-none @xl/pricing:grid-cols-2 @5xl/pricing:grid-cols-4",
    },
  },
  defaultVariants: { columns: 3 },
});

export interface PricingGridProps extends React.HTMLAttributes<HTMLDivElement>, VariantProps<typeof gridVariants> {}

/**
 * Lays the cards out by the width of the section, not the screen, so it also works in a narrow column.
 * `3` is one column under 576px and three columns above. `4` is one, then two (from 576px), then four (from 1024px).
 */
export function PricingGrid({ columns, className, ...props }: PricingGridProps) {
  return <div data-slot="pricing-grid" className={cn(gridVariants({ columns }), className)} {...props} />;
}

/* -------------------------------- PricingCard ------------------------------- */

export interface PricingCardProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Highlight this plan with a coloured border. */
  featured?: boolean;
  /** A tag on the top edge, such as "Most popular". Shown on a featured card. */
  badge?: string;
  /** `inverted` swaps the colours: a dark card in light mode and a light card in dark mode. */
  tone?: "default" | "inverted";
}

export const PricingCard = React.forwardRef<HTMLDivElement, PricingCardProps>(
  ({ featured = false, badge, tone = "default", className, children, ...props }, ref) => (
    <CardContext.Provider value={{ featured, inverted: tone === "inverted" }}>
      <div
        ref={ref}
        data-slot="pricing-card"
        data-featured={featured}
        className={cn(
          "relative flex flex-col gap-6 rounded-2xl border bg-card p-5 text-card-foreground @4xl/pricing:p-8",
          "transition-shadow duration-300 motion-reduce:transition-none hover:shadow-lg",
          featured && "border-primary shadow-lg shadow-primary/10 ring-1 ring-primary",
          // inverted: re-point the theme colours inside the card, so text, checks, borders and the button all adapt
          tone === "inverted" &&
            "border-(--inv-bg) bg-(--inv-bg) text-(--inv-fg) shadow-xl ring-0 [--inv-bg:#0a0a0a] [--inv-fg:#ffffff] dark:[--inv-bg:#ffffff] dark:[--inv-fg:#0a0a0a] [--border:color-mix(in_oklab,var(--inv-fg)_22%,transparent)] [--muted-foreground:color-mix(in_oklab,var(--inv-fg)_68%,transparent)] [--primary-foreground:var(--inv-bg)] [--primary:var(--inv-fg)]",
          className
        )}
        {...props}
      >
        {featured && badge && (
          <span className="absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground shadow-sm">
            {badge}
          </span>
        )}
        {children}
      </div>
    </CardContext.Provider>
  )
);
PricingCard.displayName = "PricingCard";

export interface PricingCardHeaderProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  name: string;
  description?: string;
  /** The element for the name. Use `div` in demos so they do not add headings to the page. */
  as?: "h2" | "h3" | "h4" | "div";
}

export function PricingCardHeader({ name, description, as: Tag = "h3", className, ...props }: PricingCardHeaderProps) {
  return (
    <div data-slot="pricing-card-header" className={cn("flex flex-col gap-1.5", className)} {...props}>
      <Tag className="text-lg font-semibold" {...(Tag === "div" ? { role: "heading", "aria-level": 3 } : {})}>
        {name}
      </Tag>
      {description && <p className="text-sm text-muted-foreground">{description}</p>}
    </div>
  );
}

/* -------------------------------- PricingPrice ------------------------------ */

export interface PricingPriceProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Price when billed monthly. Use a string such as "Custom" for a plan without a number. */
  monthly: number | string;
  /** Price per month when billed yearly. Leave out for a price that does not change. */
  yearly?: number | string;
  currency?: string;
  /** Text after the price, such as "/month". Use "" for none. */
  suffix?: string;
  /** Small line under the price when billed yearly, such as "billed yearly". */
  yearlyNote?: string;
  /** Let screen readers announce the price when it changes. Turn it off for a price that changes while sliding. */
  announce?: boolean;
}

/** The price. It changes with the billing period and fades in when it does. */
export function PricingPrice({ monthly, yearly, currency = "$", suffix = "/month", yearlyNote = "billed yearly", announce = true, className, ...props }: PricingPriceProps) {
  const { period } = usePricing();
  const value = period === "yearly" && yearly !== undefined ? yearly : monthly;
  const isNumber = typeof value === "number";
  const reduce = useReducedMotion();
  const mounted = React.useRef(false);
  React.useEffect(() => {
    mounted.current = true;
  }, []);

  return (
    <div data-slot="pricing-price" className={cn("flex flex-col gap-1", className)} {...props}>
      <div aria-live={announce ? "polite" : "off"} aria-atomic="true">
        <motion.div
          // remounting on a new value restarts the fade; the first render stays still
          key={`${period}-${String(value)}`}
          initial={mounted.current && !reduce ? { opacity: 0, y: 6 } : false}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
          className="flex items-baseline gap-1"
        >
          {isNumber && <span className="text-xl font-semibold text-muted-foreground @4xl/pricing:text-2xl">{currency}</span>}
          <span className="text-4xl font-bold tracking-tight @4xl/pricing:text-5xl">{value}</span>
          {isNumber && suffix && <span className="text-sm text-muted-foreground">{suffix}</span>}
        </motion.div>
      </div>
      <p className="min-h-5 text-xs text-muted-foreground">{period === "yearly" && yearly !== undefined ? yearlyNote : ""}</p>
    </div>
  );
}

/* ------------------------------- PricingFeatures ---------------------------- */

export function PricingFeatures({ className, ...props }: React.HTMLAttributes<HTMLUListElement>) {
  return <ul data-slot="pricing-features" className={cn("flex flex-1 flex-col gap-3 text-sm", className)} {...props} />;
}

export interface PricingFeatureProps extends React.HTMLAttributes<HTMLLIElement> {
  /** Set to `false` to show the feature as not included. */
  included?: boolean;
}

export function PricingFeature({ included = true, className, children, ...props }: PricingFeatureProps) {
  return (
    <li data-slot="pricing-feature" data-included={included} className={cn("flex items-start gap-3", !included && "text-muted-foreground", className)} {...props}>
      {included ? (
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="mt-0.5 size-4 shrink-0 text-primary">
          <path d="m5 12 5 5L20 7" />
        </svg>
      ) : (
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" className="mt-0.5 size-4 shrink-0 opacity-60">
          <path d="M6 12h12" />
        </svg>
      )}
      <span className={cn(!included && "line-through decoration-muted-foreground/50")}>
        {children}
        <span className="sr-only">{included ? " (included)" : " (not included)"}</span>
      </span>
    </li>
  );
}

/* -------------------------------- PricingButton ----------------------------- */

const pricingButtonVariants = cva(
  [
    "inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg px-5 text-sm font-semibold outline-none",
    "transition-[background-color,color,box-shadow,translate] duration-200 motion-reduce:transition-none",
    "focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:ring-offset-2 focus-visible:ring-offset-background",
    "motion-safe:active:translate-y-px",
  ],
  {
    variants: {
      variant: {
        primary: "bg-primary text-primary-foreground shadow-sm hover:bg-primary/90",
        outline: "border bg-background hover:bg-muted",
      },
    },
  }
);

export interface PricingButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Makes it a link. */
  href?: string;
  /** Render the child, for example a framework link, as the button. */
  asChild?: boolean;
  /** Defaults to `primary` on a featured or inverted card and `outline` on the others. */
  variant?: "primary" | "outline";
}

export const PricingButton = React.forwardRef<HTMLButtonElement, PricingButtonProps>(
  ({ href, asChild = false, variant, className, children, type, ...props }, ref) => {
    const { featured, inverted } = React.useContext(CardContext);
    const classes = cn(
      pricingButtonVariants({ variant: variant ?? (featured || inverted ? "primary" : "outline") }),
      // an outline button on an inverted card must not use the page background
      inverted && variant === "outline" && "border-(--inv-fg)/30 bg-transparent text-(--inv-fg) hover:bg-(--inv-fg)/10",
      className
    );
    if (asChild && React.isValidElement<{ className?: string }>(children)) {
      return React.cloneElement(children, {
        ...props,
        "data-slot": "pricing-button",
        className: cn(classes, children.props.className),
      } as React.HTMLAttributes<HTMLElement>);
    }
    if (href !== undefined) {
      return (
        <a data-slot="pricing-button" href={href} className={classes} {...(props as React.HTMLAttributes<HTMLAnchorElement>)}>
          {children}
        </a>
      );
    }
    return (
      <button ref={ref} data-slot="pricing-button" type={type ?? "button"} className={classes} {...props}>
        {children}
      </button>
    );
  }
);
PricingButton.displayName = "PricingButton";

/* -------------------------------- PricingTable ------------------------------ */

export interface PricingTableProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Names of the plans, one per column. */
  plans: string[];
  /** Index of the plan to highlight. */
  featured?: number;
  /** Each row has a label and one value per plan: `true` and `false` show a check or a dash, text is shown as is. */
  rows: { label: string; values: (boolean | string)[] }[];
  /** Describes the table for screen readers. */
  caption?: string;
}

/** A table that compares plans feature by feature. It scrolls sideways when it does not fit. */
export function PricingTable({ plans, featured, rows, caption = "Compare plans", className, ...props }: PricingTableProps) {
  return (
    <div data-slot="pricing-table" className={cn("w-full overflow-x-auto rounded-2xl border", className)} tabIndex={0} role="region" aria-label={caption} {...props}>
      <table className="w-full min-w-[32rem] border-collapse text-sm">
        <caption className="sr-only">{caption}</caption>
        <thead>
          <tr className="border-b bg-muted/50">
            <th scope="col" className="p-4 text-left font-medium text-muted-foreground">
              Features
            </th>
            {plans.map((p, i) => (
              <th key={p} scope="col" className={cn("p-4 text-center font-semibold", featured === i && "text-primary")}>
                {p}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.label} className="border-b last:border-0">
              <th scope="row" className="p-4 text-left font-normal">
                {row.label}
              </th>
              {row.values.map((v, i) => (
                <td key={i} className={cn("p-4 text-center", featured === i && "bg-primary/5")}>
                  {v === true ? (
                    <>
                      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="mx-auto size-4 text-primary">
                        <path d="m5 12 5 5L20 7" />
                      </svg>
                      <span className="sr-only">Included</span>
                    </>
                  ) : v === false ? (
                    <>
                      <span aria-hidden="true" className="text-muted-foreground">
                        —
                      </span>
                      <span className="sr-only">Not included</span>
                    </>
                  ) : (
                    v
                  )}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export { pricingButtonVariants };
export default Pricing;
