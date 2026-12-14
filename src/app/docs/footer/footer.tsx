"use client";

import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

/* --------------------------------- Footer ---------------------------------- */

const footerVariants = cva("@container/footer w-full text-foreground", {
  variants: {
    tone: {
      default: "border-t bg-background",
      muted: "border-t bg-muted/40",
      /** Dark in light mode, light in dark mode. */
      inverted: "bg-(--inv-bg) text-(--inv-fg) [--inv-bg:#0a0a0a] [--inv-fg:#ffffff] dark:[--inv-bg:#ffffff] dark:[--inv-fg:#0a0a0a] [--muted-foreground:color-mix(in_oklab,var(--inv-fg)_62%,transparent)] [--border:color-mix(in_oklab,var(--inv-fg)_16%,transparent)] [--primary:var(--inv-fg)] [--primary-foreground:var(--inv-bg)] [--ring:var(--inv-fg)]",
    },
  },
  defaultVariants: { tone: "default" },
});

export interface FooterProps extends React.HTMLAttributes<HTMLElement>, VariantProps<typeof footerVariants> {}

/** The page footer (`<footer>`). It measures its own width, so the layout also fits a narrow column. */
export const Footer = React.forwardRef<HTMLElement, FooterProps>(({ tone, className, children, ...props }, ref) => (
  <footer ref={ref} data-slot="footer" className={cn(footerVariants({ tone }), className)} {...props}>
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-4 py-10 @2xl/footer:px-6 @2xl/footer:py-14">{children}</div>
  </footer>
));
Footer.displayName = "Footer";

/* ------------------------------- FooterGrid -------------------------------- */

/** The top row: the brand, then the link columns. One column when narrow, then the brand beside the columns. */
export function FooterGrid({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div data-slot="footer-grid" className={cn("grid gap-10 @3xl/footer:grid-cols-[minmax(0,1.4fr)_minmax(0,2.6fr)] @3xl/footer:gap-12", className)} {...props} />;
}

/** Holds the link columns and wraps them: two per row when narrow, then as many as fit. */
export function FooterColumns({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div data-slot="footer-columns" className={cn("grid grid-cols-2 gap-8 @xl/footer:grid-cols-3 @4xl/footer:grid-cols-4", className)} {...props} />;
}

/* ------------------------------- FooterBrand ------------------------------- */

export interface FooterBrandProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Logo and name, usually a link to the home page. */
  logo: React.ReactNode;
  description?: React.ReactNode;
}

export function FooterBrand({ logo, description, className, children, ...props }: FooterBrandProps) {
  return (
    <div data-slot="footer-brand" className={cn("flex max-w-sm flex-col items-start gap-4", className)} {...props}>
      <div className="flex items-center gap-2 text-lg font-bold tracking-tight">{logo}</div>
      {description && <p className="text-pretty text-sm leading-relaxed text-muted-foreground">{description}</p>}
      {children}
    </div>
  );
}

/* ------------------------------ FooterColumn ------------------------------- */

export interface FooterColumnProps extends React.HTMLAttributes<HTMLElement> {
  title: string;
}

/** A titled list of links. It is a `nav` named by its title, so screen readers list it as a landmark. */
export function FooterColumn({ title, className, children, ...props }: FooterColumnProps) {
  const id = React.useId();
  return (
    <nav data-slot="footer-column" aria-labelledby={id} className={cn("flex flex-col gap-4", className)} {...props}>
      <div id={id} className="text-sm font-semibold">
        {title}
      </div>
      <ul className="flex flex-col gap-2.5">{children}</ul>
    </nav>
  );
}

export interface FooterLinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  /** A small tag after the text, such as "New". */
  badge?: string;
  /** Use your router's `Link` as the only child to keep client navigation. */
  asChild?: boolean;
}

const linkClass =
  "inline-flex items-center gap-2 rounded-sm text-sm text-muted-foreground outline-none transition-colors hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50 motion-reduce:transition-none";

export function FooterLink({ badge, asChild, className, children, ...props }: FooterLinkProps) {
  const badgeEl = badge ? <span className="rounded-full bg-primary px-1.5 py-px text-[10px] font-semibold leading-4 text-primary-foreground">{badge}</span> : null;
  if (asChild && React.isValidElement<{ className?: string; children?: React.ReactNode }>(children)) {
    return (
      <li data-slot="footer-link">
        {React.cloneElement(children, {
          ...props,
          className: cn(linkClass, className, children.props.className),
          children: (
            <>
              {children.props.children}
              {badgeEl}
            </>
          ),
        })}
      </li>
    );
  }
  return (
    <li data-slot="footer-link">
      <a className={cn(linkClass, className)} {...props}>
        {children}
        {badgeEl}
      </a>
    </li>
  );
}

/* ------------------------------ FooterSocial ------------------------------- */

const icons = {
  github: "M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.19 1.76 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.42-2.69 5.39-5.25 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5z",
  x: "M18.9 2h3.4l-7.4 8.5L23.6 22h-6.8l-5.3-7-6.1 7H2l7.9-9.1L1.5 2h7l4.8 6.4L18.9 2zm-1.2 18h1.9L7.4 3.9H5.4L17.7 20z",
  linkedin: "M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.75h4V21H3V9.75zm6.5 0h3.8v1.54h.05c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.78 2.65 4.78 6.1V21h-4v-4.95c0-1.18-.02-2.7-1.65-2.7-1.65 0-1.9 1.29-1.9 2.62V21h-4V9.75z",
  youtube: "M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2C.5 9.1.5 12 .5 12s0 2.9.5 4.8a3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1c.5-1.9.5-4.8.5-4.8s0-2.9-.5-4.8zM9.7 15.5v-7l6 3.5-6 3.5z",
  instagram: "M12 2.2c3.2 0 3.6 0 4.8.1 3.3.1 4.8 1.7 4.9 4.9.1 1.3.1 1.6.1 4.8s0 3.6-.1 4.8c-.1 3.2-1.7 4.8-4.9 4.9-1.3.1-1.6.1-4.8.1s-3.6 0-4.8-.1c-3.3-.1-4.8-1.7-4.9-4.9C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.8C2.4 3.9 4 2.4 7.2 2.3 8.4 2.2 8.8 2.2 12 2.2zM12 0C8.7 0 8.3 0 7.1.1 2.7.3.3 2.7.1 7.1 0 8.3 0 8.7 0 12s0 3.7.1 4.9c.2 4.4 2.6 6.8 7 7C8.3 24 8.7 24 12 24s3.7 0 4.9-.1c4.4-.2 6.8-2.6 7-7 .1-1.2.1-1.6.1-4.9s0-3.7-.1-4.9c-.2-4.4-2.6-6.8-7-7C15.7 0 15.3 0 12 0zm0 5.8a6.2 6.2 0 1 0 0 12.4 6.2 6.2 0 0 0 0-12.4zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.4-11.8a1.4 1.4 0 1 0 0 2.9 1.4 1.4 0 0 0 0-2.9z",
};

export type FooterSocialNetwork = keyof typeof icons;

export interface FooterSocialProps extends React.HTMLAttributes<HTMLUListElement> {
  /** Name of the group for screen readers. */
  label?: string;
  links: { network: FooterSocialNetwork; href: string; label?: string }[];
}

/** A row of icon links. Every icon has a text label, and it opens in the same tab. */
export function FooterSocial({ links, label = "Social media", className, ...props }: FooterSocialProps) {
  const names: Record<FooterSocialNetwork, string> = { github: "GitHub", x: "X", linkedin: "LinkedIn", youtube: "YouTube", instagram: "Instagram" };
  return (
    <ul aria-label={label} data-slot="footer-social" className={cn("flex flex-wrap items-center gap-1.5", className)} {...props}>
      {links.map((l) => (
        <li key={l.network}>
          <a
            href={l.href}
            aria-label={l.label ?? names[l.network]}
            className="inline-flex size-9 items-center justify-center rounded-full border text-muted-foreground outline-none transition-colors hover:bg-muted hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50 motion-reduce:transition-none"
          >
            <svg aria-hidden="true" viewBox="0 0 24 24" className="size-4 fill-current">
              <path d={icons[l.network]} />
            </svg>
          </a>
        </li>
      ))}
    </ul>
  );
}

/* ----------------------------- FooterNewsletter ---------------------------- */

export interface FooterNewsletterProps extends Omit<React.FormHTMLAttributes<HTMLFormElement>, "onSubmit"> {
  title?: string;
  description?: string;
  buttonLabel?: string;
  /** Called with the email. Return a promise to show a waiting state; throw to show an error. */
  onSubscribe?: (email: string) => void | Promise<void>;
}

/** An email field with a button. The result is announced to screen readers. */
export function FooterNewsletter({ title = "Stay in the loop", description = "One short email a month. No spam.", buttonLabel = "Subscribe", onSubscribe, className, ...props }: FooterNewsletterProps) {
  const id = React.useId();
  const [state, setState] = React.useState<"idle" | "busy" | "done" | "error">("idle");
  const mounted = React.useRef(true);
  React.useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
    };
  }, []);
  return (
    <form
      data-slot="footer-newsletter"
      className={cn("flex w-full max-w-sm flex-col gap-3", className)}
      onSubmit={async (e) => {
        e.preventDefault();
        const form = e.currentTarget;
        const email = String(new FormData(form).get("email") ?? "");
        setState("busy");
        try {
          await onSubscribe?.(email);
          if (!mounted.current) return;
          setState("done");
          form.reset();
        } catch {
          if (mounted.current) setState("error");
        }
      }}
      {...props}
    >
      <div>
        <label htmlFor={id} className="text-sm font-semibold">
          {title}
        </label>
        <p className="mt-1 text-sm text-muted-foreground">{description}</p>
      </div>
      <div className="flex gap-2">
        <input
          id={id}
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder="you@example.com"
          className="h-9 min-w-0 flex-1 rounded-md border bg-transparent px-3 text-sm outline-none transition-colors motion-reduce:transition-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50"
        />
        <button
          type="submit"
          disabled={state === "busy"}
          className="inline-flex h-9 shrink-0 cursor-pointer items-center rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground outline-none transition-opacity hover:opacity-90 motion-reduce:transition-none focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {state === "busy" ? "Sending…" : buttonLabel}
        </button>
      </div>
      <p role="status" className={cn("min-h-5 text-xs", state === "error" ? "text-destructive" : "text-muted-foreground")}>
        {state === "done" && "Thanks! Check your inbox to confirm."}
        {state === "error" && "Something went wrong. Please try again."}
      </p>
    </form>
  );
}

/* ------------------------------ FooterBottom ------------------------------- */

/** The bottom row, under a line: copyright on one side, legal links or anything else on the other. */
export function FooterBottom({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div data-slot="footer-bottom" className={cn("flex flex-col gap-4 border-t pt-6 text-sm text-muted-foreground @xl/footer:flex-row @xl/footer:items-center @xl/footer:justify-between", className)} {...props} />;
}

export interface FooterCopyrightProps extends React.HTMLAttributes<HTMLParagraphElement> {
  /** Who owns it, such as "Sera UI". */
  owner: string;
  /** Defaults to the current year. */
  year?: number | string;
}

export function FooterCopyright({ owner, year, className, children, ...props }: FooterCopyrightProps) {
  return (
    <p data-slot="footer-copyright" className={cn("text-sm", className)} {...props}>
      © <span suppressHydrationWarning>{year ?? new Date().getFullYear()}</span> {owner}. {children ?? "All rights reserved."}
    </p>
  );
}

/** A short row of links, such as Privacy and Terms. Use `FooterLink` inside. */
export function FooterLegal({ label = "Legal", className, ...props }: React.HTMLAttributes<HTMLElement> & { label?: string }) {
  return <nav aria-label={label} className={className}><ul data-slot="footer-legal" className="flex flex-wrap items-center gap-x-5 gap-y-2" {...props} /></nav>;
}

export { footerVariants };
export default Footer;
