"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

// A portfolio hero section. Pass your details as props and pick a layout:
// "split" puts the text beside a slot (a code card, image, stats...), and
// "centered" stacks an avatar above the text.

const icon = {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 24 24",
  "aria-hidden": true,
};
const socialIcons = {
  github: (
    <svg {...icon} fill="currentColor">
      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.91 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
    </svg>
  ),
  linkedin: (
    <svg {...icon} fill="currentColor">
      <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
    </svg>
  ),
  x: (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" aria-hidden fill="currentColor">
      <path d="M9.352,6.913L14.72,0h-1.32L9.014,6.082L5.432,0H0l5.626,8.125L0,15.1h1.32l4.634-5.594L10.01,15.1h5.432L9.352,6.913z M7.91,8.455l-0.64-0.908L2.26,1.077h2.05l3.87,5.52l0.64,0.908l5.24,7.47h-2.05L7.91,8.455z" />
    </svg>
  ),
  mail: (
    <svg {...icon} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect width="20" height="16" x="2" y="4" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  ),
};

export type PortfolioSocial = {
  /** Accessible name, e.g. "GitHub". */
  label: string;
  href: string;
  /** A built-in icon name, or your own icon. */
  icon: keyof typeof socialIcons | React.ReactNode;
};

export type PortfolioAction = { label: string; href: string };

export type PortfolioAvatar = {
  src?: string;
  alt?: string;
  /** Shown when there is no image or it fails to load. */
  initials?: string;
};

export type PortfolioHeroProps = {
  name: string;
  /** Your job title, shown above the headline. */
  role?: string;
  /** Replaces the default "Hi, I'm {name}" headline. */
  headline?: React.ReactNode;
  description?: React.ReactNode;
  /** Small pill above the headline, e.g. "Open to work". */
  badge?: React.ReactNode;
  /** Short skill or interest chips. */
  tags?: string[];
  avatar?: PortfolioAvatar;
  socials?: PortfolioSocial[];
  primaryAction?: PortfolioAction;
  secondaryAction?: PortfolioAction;
  /** "split": text beside the aside slot. "centered": avatar on top. Default "split". */
  layout?: "split" | "centered";
  /** Content on the other side in the split layout: a code card, an image, stats... */
  aside?: React.ReactNode;
  /** Fade the content in on load. Default true. */
  animate?: boolean;
  /** Element for the headline. Keep "h1" if this is the main heading of the page. Default "h1". */
  headingAs?: "h1" | "h2" | "h3" | "div";
  className?: string;
};

function Avatar({ avatar, name, className }: { avatar?: PortfolioAvatar; name: string; className?: string }) {
  const [failed, setFailed] = React.useState(false);
  const initials =
    avatar?.initials ??
    name
      .split(" ")
      .map((w) => w[0])
      .slice(0, 2)
      .join("")
      .toUpperCase();

  return (
    <span
      className={cn(
        "relative flex size-28 shrink-0 items-center justify-center overflow-hidden rounded-full bg-linear-to-b from-brand-400 to-brand-500 text-3xl font-semibold text-white ring-4 ring-background",
        className
      )}
    >
      {avatar?.src && !failed ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={avatar.src}
          alt={avatar.alt ?? name}
          onError={() => setFailed(true)}
          className="size-full object-cover"
        />
      ) : (
        <span aria-hidden>{initials}</span>
      )}
    </span>
  );
}

export function PortfolioHero({
  name,
  role,
  headline,
  description,
  badge,
  tags = [],
  avatar,
  socials = [],
  primaryAction,
  secondaryAction,
  layout = "split",
  aside,
  animate = true,
  headingAs: Heading = "h1",
  className,
}: PortfolioHeroProps) {
  const centered = layout === "centered";
  // Each block fades in a little after the one before it.
  let step = 0;
  const reveal = (extra?: string) => ({
    className: cn(extra, animate && "animate-fade-in-up motion-reduce:animate-none"),
    style: animate ? { animationDelay: `${step++ * 90}ms` } : undefined,
  });

  const text = (
    <div className={cn("flex min-w-0 flex-col gap-5", centered ? "items-center text-center" : "items-start")}>
      {centered && (
        <div {...reveal()}>
          <Avatar avatar={avatar} name={name} />
        </div>
      )}
      {badge && (
        <p {...reveal("inline-flex items-center gap-2 rounded-full border bg-background px-3 py-1 text-sm text-muted-foreground")}>
          <span aria-hidden className="size-1.5 rounded-full bg-success" />
          {badge}
        </p>
      )}
      <Heading {...reveal("text-3xl leading-[1.15] font-bold tracking-tight text-balance text-title @xl:text-4xl @4xl:text-5xl")}>
        {headline ?? (
          <>
            Hi, I&apos;m <span className="inline-block text-primary">{name}</span>
          </>
        )}
      </Heading>
      {role && (
        <p {...reveal("text-lg font-medium text-muted-foreground")}>
          {role}
        </p>
      )}
      {description && (
        <p {...reveal("max-w-xl text-base leading-7 text-muted-foreground")}>
          {description}
        </p>
      )}
      {tags.length > 0 && (
        <ul aria-label="Skills" {...reveal(cn("flex flex-wrap gap-2", centered && "justify-center"))}>
          {tags.map((tag) => (
            <li key={tag} className="rounded-full border bg-background px-3 py-1 text-sm font-medium text-title">
              {tag}
            </li>
          ))}
        </ul>
      )}
      {(primaryAction || secondaryAction || socials.length > 0) && (
        <div {...reveal(cn("flex flex-wrap items-center gap-3", centered && "justify-center"))}>
          {primaryAction && (
            <a
              href={primaryAction.href}
              className="inline-flex h-10 items-center rounded-[10px] bg-linear-to-b from-brand-400 to-brand-500 px-5 text-sm font-medium text-white shadow-[0_1px_2px_0_rgb(0_0_0/0.05),inset_0_1px_0_0_rgb(255_255_255/0.2)] outline-none hover:brightness-105 focus-visible:ring-[3px] focus-visible:ring-ring/50"
            >
              {primaryAction.label}
            </a>
          )}
          {secondaryAction && (
            <a
              href={secondaryAction.href}
              className="inline-flex h-10 items-center rounded-[10px] border bg-background px-5 text-sm font-medium text-title shadow-xs outline-none hover:bg-accent focus-visible:ring-[3px] focus-visible:ring-ring/50"
            >
              {secondaryAction.label}
            </a>
          )}
          {socials.length > 0 && (
            <ul className="flex items-center gap-1" aria-label="Social links">
              {socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    aria-label={s.label}
                    target={s.href.startsWith("http") ? "_blank" : undefined}
                    rel={s.href.startsWith("http") ? "noreferrer" : undefined}
                    className="flex size-10 items-center justify-center rounded-[10px] text-muted-foreground outline-none transition-colors hover:bg-accent hover:text-title focus-visible:ring-[3px] focus-visible:ring-ring/50 [&_svg]:size-[18px]"
                  >
                    {typeof s.icon === "string" ? socialIcons[s.icon as keyof typeof socialIcons] : s.icon}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );

  return (
    <section
      data-slot="portfolio-hero"
      data-layout={layout}
      aria-label={`${name}, portfolio`}
      className={cn("@container relative w-full overflow-hidden rounded-2xl border bg-card px-6 py-12 @xl:px-10 @xl:py-16", className)}
    >
      <div aria-hidden className="pointer-events-none absolute -top-32 -left-24 size-80 rounded-full bg-primary/10 blur-3xl" />
      <div aria-hidden className="pointer-events-none absolute -right-24 -bottom-32 size-80 rounded-full bg-pink-500/10 blur-3xl" />

      {centered ? (
        <div className="relative mx-auto max-w-2xl">{text}</div>
      ) : (
        <div className="relative mx-auto grid max-w-5xl items-center gap-10 @2xl:grid-cols-[1.15fr_1fr]">
          {text}
          {aside && (
            <div className={cn("min-w-0", animate && "animate-fade-in-up motion-reduce:animate-none")} style={animate ? { animationDelay: "300ms" } : undefined}>
              {aside}
            </div>
          )}
        </div>
      )}
    </section>
  );
}

export default PortfolioHero;
