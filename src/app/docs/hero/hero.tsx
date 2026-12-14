"use client";

import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

/* ----------------------------- Hero (section) ----------------------------- */

const heroVariants = cva("@container/hero group/hero relative isolate w-full overflow-hidden bg-background text-foreground", {
  variants: {
    size: {
      sm: "py-12 sm:py-16",
      md: "py-16 sm:py-24",
      lg: "py-20 sm:py-32",
    },
  },
  defaultVariants: { size: "md" },
});

export interface HeroProps extends React.HTMLAttributes<HTMLElement>, VariantProps<typeof heroVariants> {
  /**
   * `center` stacks everything in the middle. `left` aligns it to the left. `split` puts
   * `HeroContent` and `HeroMedia` side by side when the hero is wide enough (stacked when narrow).
   */
  layout?: "center" | "left" | "split";
  /** Fade the parts in one after another when the hero appears. Off by default, so the text is always in the server HTML. */
  animate?: boolean;
}

export const Hero = React.forwardRef<HTMLElement, HeroProps>(
  ({ layout = "center", size, animate = false, className, children, ...props }, ref) => {
    const [mounted, setMounted] = React.useState(!animate);
    React.useEffect(() => {
      if (!animate) return;
      const id = setTimeout(() => setMounted(true), 30);
      return () => clearTimeout(id);
    }, [animate]);

    return (
      <section
        ref={ref}
        data-slot="hero"
        data-layout={layout}
        data-mounted={!animate || mounted}
        className={cn(heroVariants({ size }), className)}
        {...props}
      >
        <div
          className={cn(
            "mx-auto w-full max-w-7xl px-4 @2xl/hero:px-6",
            layout === "split" && "grid items-center gap-12 @3xl/hero:grid-cols-2 @3xl/hero:gap-14"
          )}
        >
          {children}
        </div>
      </section>
    );
  }
);
Hero.displayName = "Hero";

/* Each text part fades up in turn. Only active when `animate` is set on `Hero`. */
const reveal = (step: number) => ({ transitionDelay: `${step * 90}ms` });
const revealClass =
  "motion-safe:transition-[opacity,translate] motion-safe:duration-500 motion-safe:ease-[cubic-bezier(0.23,1,0.32,1)] group-data-[mounted=false]/hero:opacity-0 motion-safe:group-data-[mounted=false]/hero:translate-y-3";

/* ------------------------------ HeroBackground ------------------------------ */

export interface HeroBackgroundProps extends React.HTMLAttributes<HTMLDivElement> {
  /** `grid` and `dots` draw a faded pattern. `glow`, `aurora` and `spotlight` draw soft colour from the theme. `rings` draws circles around the content. */
  variant?: "grid" | "dots" | "glow" | "aurora" | "spotlight" | "rings";
}

/** Put it as the first child of `Hero`. It sits behind the content and ignores the pointer. */
export function HeroBackground({ variant = "grid", className, ...props }: HeroBackgroundProps) {
  const fade = "[mask-image:radial-gradient(ellipse_70%_60%_at_50%_30%,#000_40%,transparent_100%)]";
  return (
    <div
      aria-hidden="true"
      data-slot="hero-background"
      data-variant={variant}
      className={cn("pointer-events-none absolute inset-0 -z-10", className)}
      {...props}
    >
      {variant === "grid" && (
        <div
          className={cn(
            "absolute inset-0 bg-[linear-gradient(to_right,var(--border)_1px,transparent_1px),linear-gradient(to_bottom,var(--border)_1px,transparent_1px)] bg-[size:3rem_3rem]",
            fade
          )}
        />
      )}
      {variant === "dots" && (
        <div
          className={cn(
            "absolute inset-0 bg-[radial-gradient(var(--border)_1.5px,transparent_1.5px)] bg-[size:1.5rem_1.5rem]",
            fade
          )}
        />
      )}
      {variant === "glow" && (
        <div className="absolute left-1/2 top-0 h-[28rem] w-[56rem] max-w-full -translate-x-1/2 rounded-full bg-primary/20 blur-3xl" />
      )}
      {variant === "spotlight" && (
        <>
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_55%_at_50%_0%,color-mix(in_oklab,var(--primary)_30%,transparent),transparent)]" />
          <div className="absolute left-1/2 top-0 h-px w-1/2 -translate-x-1/2 bg-linear-to-r from-transparent via-primary/60 to-transparent" />
        </>
      )}
      {variant === "rings" && (
        <div className="absolute left-1/2 top-1/3 -translate-x-1/2 -translate-y-1/2">
          {[16, 28, 40, 54].map((r) => (
            <div
              key={r}
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border"
              style={{ width: `${r}rem`, height: `${r}rem`, opacity: 1 - r / 70 }}
            />
          ))}
        </div>
      )}
      {variant === "aurora" && (
        <>
          <div className="absolute -top-24 left-1/4 h-80 w-80 rounded-full bg-primary/25 blur-3xl" />
          <div className="absolute -top-10 right-1/4 h-72 w-72 rounded-full bg-fuchsia-500/20 blur-3xl" />
          <div className="absolute top-40 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-sky-500/20 blur-3xl" />
        </>
      )}
    </div>
  );
}

/* ------------------------------- HeroContent -------------------------------- */

/** Wraps the text parts. In a `center` hero it centres them, otherwise it aligns them left. */
export const HeroContent = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      data-slot="hero-content"
      className={cn(
        "flex flex-col items-start gap-6 text-left",
        "group-data-[layout=center]/hero:items-center group-data-[layout=center]/hero:text-center",
        className
      )}
      {...props}
    />
  )
);
HeroContent.displayName = "HeroContent";

/* -------------------------------- HeroBadge --------------------------------- */

export interface HeroBadgeProps extends React.HTMLAttributes<HTMLElement> {
  /** Render the child, for example a link, as the badge. */
  asChild?: boolean;
  /** Show a small pulsing dot before the text. */
  dot?: boolean;
}

export function HeroBadge({ asChild = false, dot = false, className, children, style, ...props }: HeroBadgeProps) {
  const classes = cn(
    "inline-flex items-center gap-2 rounded-full border bg-muted/60 px-3 py-1 text-xs font-medium text-muted-foreground",
    "outline-none transition-colors focus-visible:ring-[3px] focus-visible:ring-ring/50 [a&]:hover:bg-muted [a&]:hover:text-foreground",
    revealClass,
    className
  );
  const dotEl = dot ? (
    <span aria-hidden="true" className="relative flex size-2">
      <span className="absolute inline-flex size-full rounded-full bg-primary opacity-60 motion-safe:animate-ping" />
      <span className="relative inline-flex size-2 rounded-full bg-primary" />
    </span>
  ) : null;

  if (asChild && React.isValidElement<{ className?: string; children?: React.ReactNode }>(children)) {
    return React.cloneElement(children, {
      ...props,
      "data-slot": "hero-badge",
      style: { ...reveal(0), ...style },
      className: cn(classes, children.props.className),
      children: (
        <>
          {dotEl}
          {children.props.children}
        </>
      ),
    } as React.HTMLAttributes<HTMLElement>);
  }
  return (
    <span data-slot="hero-badge" className={classes} style={{ ...reveal(0), ...style }} {...props}>
      {dotEl}
      {children}
    </span>
  );
}

/* -------------------------------- HeroTitle --------------------------------- */

export interface HeroTitleProps extends React.HTMLAttributes<HTMLHeadingElement> {
  /** The element to use. Keep one `h1` per page, and use `div` when the hero is only a demo. */
  as?: "h1" | "h2" | "div";
}

export function HeroTitle({ as: Tag = "h1", className, style, ...props }: HeroTitleProps) {
  return (
    <Tag
      data-slot="hero-title"
      className={cn(
        "max-w-5xl text-balance text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl",
        revealClass,
        className
      )}
      style={{ ...reveal(1), ...style }}
      {...(Tag === "div" ? { role: "heading", "aria-level": 1 } : {})}
      {...props}
    />
  );
}

/** Colours part of the title with a gradient. */
export function HeroHighlight({ className, ...props }: React.HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      data-slot="hero-highlight"
      className={cn(
        "bg-linear-to-r from-primary via-fuchsia-500 to-sky-500 bg-clip-text text-transparent",
        className
      )}
      {...props}
    />
  );
}

/* ----------------------------- HeroDescription ------------------------------ */

export function HeroDescription({ className, style, ...props }: React.HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p
      data-slot="hero-description"
      className={cn("max-w-3xl text-pretty text-base text-muted-foreground sm:text-lg", revealClass, className)}
      style={{ ...reveal(2), ...style }}
      {...props}
    />
  );
}

/* ------------------------------- HeroActions -------------------------------- */

export function HeroActions({ className, style, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      data-slot="hero-actions"
      className={cn(
        "flex flex-wrap gap-3",
        "group-data-[layout=center]/hero:justify-center",
        revealClass,
        className
      )}
      style={{ ...reveal(3), ...style }}
      {...props}
    />
  );
}

/* -------------------------------- HeroButton -------------------------------- */

const heroButtonVariants = cva(
  [
    "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg font-medium outline-none",
    "transition-[background-color,color,box-shadow,translate] duration-200 motion-reduce:transition-none",
    "focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:ring-offset-2 focus-visible:ring-offset-background",
    "motion-safe:active:translate-y-px [&_svg]:size-4 [&_svg]:shrink-0",
  ],
  {
    variants: {
      variant: {
        primary: "bg-primary text-primary-foreground shadow-sm hover:bg-primary/90",
        secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80",
        outline: "border bg-background hover:bg-accent hover:text-accent-foreground",
      },
      size: {
        md: "h-10 px-5 text-sm",
        lg: "h-12 px-7 text-base",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  }
);

export interface HeroButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof heroButtonVariants> {
  /** Makes the button a link. */
  href?: string;
  /** Render the child, for example a framework link, as the button. */
  asChild?: boolean;
}

export const HeroButton = React.forwardRef<HTMLButtonElement, HeroButtonProps>(
  ({ variant, size, href, asChild = false, className, children, type, ...props }, ref) => {
    const classes = cn(heroButtonVariants({ variant, size }), className);
    if (asChild && React.isValidElement<{ className?: string }>(children)) {
      return React.cloneElement(children, {
        ...props,
        ref,
        "data-slot": "hero-button",
        className: cn(classes, children.props.className),
      } as React.HTMLAttributes<HTMLElement>);
    }
    if (href !== undefined) {
      return (
        <a
          ref={ref as unknown as React.Ref<HTMLAnchorElement>}
          data-slot="hero-button"
          href={href}
          className={classes}
          {...(props as React.HTMLAttributes<HTMLAnchorElement>)}
        >
          {children}
        </a>
      );
    }
    return (
      <button ref={ref} data-slot="hero-button" type={type ?? "button"} className={classes} {...props}>
        {children}
      </button>
    );
  }
);
HeroButton.displayName = "HeroButton";

/* -------------------------------- HeroStats --------------------------------- */

export interface HeroStatsProps extends React.HTMLAttributes<HTMLDListElement> {
  items: { value: string; label: string }[];
}

/** A row of numbers with labels, such as users or uptime. */
export function HeroStats({ items, className, style, ...props }: HeroStatsProps) {
  return (
    <dl
      data-slot="hero-stats"
      className={cn(
        "grid w-full max-w-2xl grid-cols-3 gap-6 border-t pt-6",
        "group-data-[layout=center]/hero:mx-auto",
        revealClass,
        className
      )}
      style={{ ...reveal(4), ...style }}
      {...props}
    >
      {items.map((item) => (
        <div key={item.label} className="flex flex-col gap-1">
          <dt className="order-2 text-xs text-muted-foreground sm:text-sm">{item.label}</dt>
          <dd className="order-1 text-2xl font-bold tracking-tight sm:text-3xl">{item.value}</dd>
        </div>
      ))}
    </dl>
  );
}

/* -------------------------------- HeroMedia --------------------------------- */

export interface HeroMediaProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Add a window bar with three dots on top, so the content looks like an app. */
  chrome?: boolean;
  /** Text shown in the window bar, such as a web address. Needs `chrome`. */
  url?: string;
}

/** A framed area for a screenshot, a video or a live preview. */
export function HeroMedia({ chrome = false, url, className, style, children, ...props }: HeroMediaProps) {
  return (
    <div
      data-slot="hero-media"
      className={cn(
        "relative w-full overflow-hidden rounded-xl border bg-card text-card-foreground shadow-2xl shadow-primary/10",
        "group-data-[layout=center]/hero:mx-auto group-data-[layout=center]/hero:mt-14 group-data-[layout=center]/hero:max-w-6xl",
        revealClass,
        className
      )}
      style={{ ...reveal(5), ...style }}
      {...props}
    >
      {chrome && (
        <div aria-hidden="true" className="flex items-center gap-1.5 border-b bg-muted/50 px-4 py-3">
          <span className="size-2.5 rounded-full bg-red-400/80" />
          <span className="size-2.5 rounded-full bg-yellow-400/80" />
          <span className="size-2.5 rounded-full bg-green-400/80" />
          {url && (
            <span className="mx-auto max-w-[60%] flex-1 truncate rounded-md bg-background px-3 py-0.5 text-center text-xs text-muted-foreground">
              {url}
            </span>
          )}
        </div>
      )}
      {children}
    </div>
  );
}

/* -------------------------------- HeroForm ---------------------------------- */

export interface HeroFormProps extends Omit<React.FormHTMLAttributes<HTMLFormElement>, "onSubmit"> {
  /** Called with the email when it is valid. May return a promise, during which the button is busy. */
  onSubmit?: (email: string) => void | Promise<void>;
  placeholder?: string;
  /** Text of the button. */
  buttonLabel?: string;
  /** Message shown after a successful submit. */
  successMessage?: string;
  /** Small text under the form, such as "No credit card needed". */
  note?: React.ReactNode;
}

/** An email field with a button, for a waitlist or newsletter. It checks the address and shows the result. */
export function HeroForm({
  onSubmit,
  placeholder = "you@example.com",
  buttonLabel = "Join the waitlist",
  successMessage = "Thanks! You are on the list.",
  note,
  className,
  style,
  ...props
}: HeroFormProps) {
  const id = React.useId();
  const [email, setEmail] = React.useState("");
  const [error, setError] = React.useState("");
  const [busy, setBusy] = React.useState(false);
  const [done, setDone] = React.useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (busy) return;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError(email.trim() ? "Enter a valid email address." : "Enter your email address.");
      return;
    }
    setError("");
    setBusy(true);
    try {
      await onSubmit?.(email.trim());
      setDone(true);
    } catch (err) {
      setError(err instanceof Error && err.message ? err.message : "Something went wrong. Please try again.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div
      data-slot="hero-form"
      className={cn("w-full max-w-md", "group-data-[layout=center]/hero:mx-auto", revealClass, className)}
      style={{ ...reveal(3), ...style }}
    >
      {/* Kept mounted so screen readers announce the message when it appears. */}
      <div role="status" aria-live="polite">
        {done && <p className="rounded-lg border bg-muted/60 px-4 py-3 text-sm font-medium">{successMessage}</p>}
      </div>
      {!done && (
        <form noValidate onSubmit={submit} aria-busy={busy} className="flex flex-col gap-2 sm:flex-row" {...props}>
          <div className="flex-1 text-left">
            <label htmlFor={id} className="sr-only">
              Email address
            </label>
            <input
              id={id}
              type="email"
              name="email"
              autoComplete="email"
              value={email}
              placeholder={placeholder}
              disabled={busy}
              onChange={(e) => {
                setEmail(e.target.value);
                if (error) setError("");
              }}
              aria-invalid={error ? true : undefined}
              aria-describedby={error ? `${id}-error` : undefined}
              className={cn(
                "h-12 w-full rounded-lg border bg-background px-4 text-sm outline-none transition-shadow placeholder:text-muted-foreground",
                "focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:opacity-60",
                error && "border-destructive focus-visible:ring-destructive/30"
              )}
            />
            {error && (
              <p id={`${id}-error`} role="alert" className="mt-1.5 text-xs text-destructive">
                {error}
              </p>
            )}
          </div>
          <button
            type="submit"
            disabled={busy}
            className={cn(heroButtonVariants({ size: "lg" }), "h-12 self-start disabled:pointer-events-none disabled:opacity-60 sm:self-auto")}
          >
            {busy ? "Sending..." : buttonLabel}
          </button>
        </form>
      )}
      {note && !done && <p className="mt-3 text-xs text-muted-foreground">{note}</p>}
    </div>
  );
}

/* ------------------------------- HeroAvatars -------------------------------- */

export interface HeroAvatarsProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Names or initials. Each one becomes a coloured circle. */
  people: string[];
  /** Text next to the circles, such as "Loved by 2,000+ makers". */
  children?: React.ReactNode;
}

const avatarColors = ["bg-sky-500", "bg-fuchsia-500", "bg-amber-500", "bg-emerald-500", "bg-rose-500", "bg-violet-500"];

/** Overlapping circles with initials and a line of text. A quick way to show social proof. */
export function HeroAvatars({ people, className, style, children, ...props }: HeroAvatarsProps) {
  return (
    <div
      data-slot="hero-avatars"
      className={cn("flex items-center gap-3", revealClass, className)}
      style={{ ...reveal(4), ...style }}
      {...props}
    >
      <ul className="flex -space-x-2" aria-label="Some of our users">
        {people.map((name, i) => (
          <li
            key={name}
            title={name}
            className={cn(
              "flex size-8 items-center justify-center rounded-full border-2 border-background text-[11px] font-semibold text-white",
              avatarColors[i % avatarColors.length]
            )}
          >
            <span aria-hidden="true">{name.trim().charAt(0).toUpperCase()}</span>
            <span className="sr-only">{name}</span>
          </li>
        ))}
      </ul>
      <span className="text-sm text-muted-foreground">{children}</span>
    </div>
  );
}

/* -------------------------------- HeroLogos --------------------------------- */

export interface HeroLogosProps extends React.HTMLAttributes<HTMLDivElement> {
  /** A short line above the logos, such as "Trusted by teams at". */
  label?: string;
  /** Each item is one logo. Use SVGs with `currentColor` so they follow the theme. */
  children: React.ReactNode;
}

/** A row of logos in muted colour. Put it at the bottom of the hero. */
export function HeroLogos({ label, className, style, children, ...props }: HeroLogosProps) {
  return (
    <div
      data-slot="hero-logos"
      className={cn(
        "flex flex-col gap-4",
        "group-data-[layout=center]/hero:items-center",
        revealClass,
        className
      )}
      style={{ ...reveal(6), ...style }}
      {...props}
    >
      {label && <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">{label}</p>}
      <ul className="flex flex-wrap items-center gap-x-10 gap-y-4 text-muted-foreground/70 group-data-[layout=center]/hero:justify-center">
        {React.Children.map(children, (child) => (
          <li className="flex items-center gap-2 text-lg font-semibold transition-colors hover:text-foreground">{child}</li>
        ))}
      </ul>
    </div>
  );
}

/* ---------------------------------- Icons ----------------------------------- */

/** Small arrow for buttons and badges. */
export function HeroArrow({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={cn("size-4", className)}>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

/** Small play triangle for a "Watch demo" button. */
export function HeroPlay({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className={cn("size-4", className)}>
      <path d="M8 5v14l11-7z" />
    </svg>
  );
}

export { heroVariants, heroButtonVariants };
export default Hero;
