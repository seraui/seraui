"use client";

import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

/* ---------------------------------- Team ----------------------------------- */

/** The section. It measures its own width, so the grid also fits a narrow column. */
export const Team = React.forwardRef<HTMLElement, React.HTMLAttributes<HTMLElement>>(({ className, children, ...props }, ref) => (
  <section ref={ref} data-slot="team" className={cn("@container/team w-full bg-background text-foreground", className)} {...props}>
    <div className="mx-auto w-full max-w-6xl px-4 py-12 @2xl/team:px-6 @2xl/team:py-16">{children}</div>
  </section>
));
Team.displayName = "Team";

export interface TeamHeaderProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  title: React.ReactNode;
  description?: React.ReactNode;
  /** The element for the title. Use `div` when the page already has the headings it needs. */
  as?: "h1" | "h2" | "h3" | "div";
}

export function TeamHeader({ title, description, as: Tag = "h2", className, children, ...props }: TeamHeaderProps) {
  return (
    <div data-slot="team-header" className={cn("mx-auto mb-10 flex max-w-2xl flex-col items-center gap-4 text-center", className)} {...props}>
      <Tag className="text-balance text-3xl font-bold tracking-tight @2xl/team:text-4xl" {...(Tag === "div" ? { role: "heading", "aria-level": 2 } : {})}>
        {title}
      </Tag>
      {description && <p className="text-pretty text-base text-muted-foreground @2xl/team:text-lg">{description}</p>}
      {children}
    </div>
  );
}

/* -------------------------------- TeamGrid --------------------------------- */

const gridVariants = cva("grid gap-4 @4xl/team:gap-6", {
  variants: {
    columns: {
      2: "@xl/team:grid-cols-2",
      3: "@xl/team:grid-cols-2 @4xl/team:grid-cols-3",
      4: "grid-cols-2 @3xl/team:grid-cols-3 @5xl/team:grid-cols-4",
    },
  },
  defaultVariants: { columns: 3 },
});

export interface TeamGridProps extends React.HTMLAttributes<HTMLUListElement>, VariantProps<typeof gridVariants> {}

/** A list of members laid out by the width of the section. Put `TeamMember` inside. */
export function TeamGrid({ columns, className, ...props }: TeamGridProps) {
  return <ul data-slot="team-grid" role="list" className={cn("m-0 list-none p-0", gridVariants({ columns }), className)} {...props} />;
}

/* ------------------------------- TeamMember -------------------------------- */

const icons = {
  github: "M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.19 1.76 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.42-2.69 5.39-5.25 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5z",
  x: "M18.9 2h3.4l-7.4 8.5L23.6 22h-6.8l-5.3-7-6.1 7H2l7.9-9.1L1.5 2h7l4.8 6.4L18.9 2zm-1.2 18h1.9L7.4 3.9H5.4L17.7 20z",
  linkedin: "M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.75h4V21H3V9.75zm6.5 0h3.8v1.54h.05c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.78 2.65 4.78 6.1V21h-4v-4.95c0-1.18-.02-2.7-1.65-2.7-1.65 0-1.9 1.29-1.9 2.62V21h-4V9.75z",
  instagram: "M12 2.2c3.2 0 3.6 0 4.8.1 3.3.1 4.8 1.7 4.9 4.9.1 1.3.1 1.6.1 4.8s0 3.6-.1 4.8c-.1 3.2-1.7 4.8-4.9 4.9-1.3.1-1.6.1-4.8.1s-3.6 0-4.8-.1c-3.3-.1-4.8-1.7-4.9-4.9C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.8C2.4 3.9 4 2.4 7.2 2.3 8.4 2.2 8.8 2.2 12 2.2zM12 0C8.7 0 8.3 0 7.1.1 2.7.3.3 2.7.1 7.1 0 8.3 0 8.7 0 12s0 3.7.1 4.9c.2 4.4 2.6 6.8 7 7C8.3 24 8.7 24 12 24s3.7 0 4.9-.1c4.4-.2 6.8-2.6 7-7 .1-1.2.1-1.6.1-4.9s0-3.7-.1-4.9c-.2-4.4-2.6-6.8-7-7C15.7 0 15.3 0 12 0zm0 5.8a6.2 6.2 0 1 0 0 12.4 6.2 6.2 0 0 0 0-12.4zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.4-11.8a1.4 1.4 0 1 0 0 2.9 1.4 1.4 0 0 0 0-2.9z",
  website: "M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm0 0c2.800 2.600 4.300 6.200 4.300 10S14.800 19.400 12 22M12 2C9.200 4.600 7.700 8.200 7.700 12s1.500 7.400 4.300 10M2.500 9h19M2.500 15h19",
};

export type TeamSocialNetwork = keyof typeof icons;
const networkNames: Record<TeamSocialNetwork, string> = { github: "GitHub", x: "X", linkedin: "LinkedIn", instagram: "Instagram", website: "Website" };

export interface TeamSocialLink {
  network: TeamSocialNetwork;
  href: string;
  /** Overrides the default name, such as "Ada on GitHub". */
  label?: string;
}

const initialsOf = (name: string) => {
  const p = name.trim().split(/\s+/).filter(Boolean);
  return ((p[0]?.[0] ?? "") + (p.length > 1 ? p[p.length - 1][0] : "")).toUpperCase();
};
const tints = ["bg-sky-500", "bg-fuchsia-500", "bg-amber-500", "bg-emerald-500", "bg-rose-500", "bg-violet-500", "bg-teal-500", "bg-orange-500"];
const tintOf = (name: string) => {
  let h = 0;
  for (let i = 0; i < name.length; i++) h = (h * 31 + name.charCodeAt(i)) >>> 0;
  return tints[h % tints.length];
};

const memberVariants = cva("group/member relative", {
  variants: {
    variant: {
      /** A card with a square photo on top, then name, role, text and links. */
      card: "flex h-full flex-col overflow-hidden rounded-2xl border bg-card text-card-foreground transition-shadow duration-200 ease-out [@media(hover:hover)]:hover:shadow-lg motion-reduce:transition-none",
      /** A round photo with the text under it. No box. */
      centered: "flex flex-col items-center gap-3 p-2 text-center",
      /** A full photo with the text on top of a dark gradient. */
      overlay: "overflow-hidden rounded-2xl bg-muted text-white",
      /** A small photo beside the text, in a bordered row. */
      horizontal: "flex items-start gap-4 rounded-2xl border bg-card p-4 text-card-foreground transition-shadow duration-200 ease-out [@media(hover:hover)]:hover:shadow-md motion-reduce:transition-none",
    },
  },
  defaultVariants: { variant: "card" },
});

export interface TeamMemberProps extends Omit<React.HTMLAttributes<HTMLLIElement>, "children">, VariantProps<typeof memberVariants> {
  name: string;
  role?: string;
  /** A short text about the person. */
  bio?: string;
  /** A photo. When it is missing or fails to load, coloured initials are shown. */
  image?: string;
  links?: TeamSocialLink[];
  /** The element for the name. Use `div` when the page already has the headings it needs. */
  as?: "h2" | "h3" | "h4" | "div";
}

/** One person, as a list item. The photo is decoration: the name is always written as text. */
export function TeamMember({ name, role, bio, image, links, variant = "card", as: Tag = "h3", className, ...props }: TeamMemberProps) {
  const [failed, setFailed] = React.useState(false);
  const [prevImage, setPrevImage] = React.useState(image);
  if (image !== prevImage) {
    setPrevImage(image);
    setFailed(false);
  }
  const hasImage = !!image && !failed;
  const v = variant ?? "card";

  const photo = (
    <span
      aria-hidden="true"
      className={cn(
        "relative block shrink-0 overflow-hidden bg-muted",
        v === "card" && "aspect-square w-full",
        v === "overlay" && "aspect-[4/5] w-full",
        v === "centered" && "size-28 rounded-full @4xl/team:size-32",
        v === "horizontal" && "size-16 rounded-full"
      )}
    >
      {hasImage ? (
        <img
          src={image}
          alt=""
          loading="lazy"
          onError={() => setFailed(true)}
          className="size-full object-cover transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] [@media(hover:hover)]:group-hover/member:scale-105 motion-reduce:transform-none motion-reduce:transition-none"
        />
      ) : (
        <span className={cn("flex size-full items-center justify-center font-semibold text-white", tintOf(name), v === "card" || v === "overlay" ? "text-5xl" : v === "centered" ? "text-3xl" : "text-lg")}>{initialsOf(name)}</span>
      )}
    </span>
  );

  const socials = links && links.length > 0 && (
    <ul aria-label={`${name} on the web`} className={cn("m-0 flex list-none flex-wrap gap-1.5 p-0", v === "centered" && "justify-center")}>
      {links.map((l, i) => (
        <li key={`${l.network}-${l.href}-${i}`}>
          <a
            href={l.href}
            aria-label={l.label ?? `${name} on ${networkNames[l.network]}`}
            className={cn(
              "inline-flex size-8 items-center justify-center rounded-full border outline-none transition-[color,background-color,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.95] focus-visible:ring-[3px] focus-visible:ring-ring/50 motion-reduce:transition-colors motion-reduce:active:scale-100",
              v === "overlay"
                ? "border-white/30 bg-white/10 text-white backdrop-blur [@media(hover:hover)]:hover:bg-white/25 focus-visible:ring-white/60"
                : "text-muted-foreground [@media(hover:hover)]:hover:bg-muted [@media(hover:hover)]:hover:text-foreground"
            )}
          >
            <svg aria-hidden="true" viewBox="0 0 24 24" className={cn("size-3.5", l.network === "website" ? "fill-none stroke-current stroke-2" : "fill-current")} strokeLinecap="round">
              <path d={icons[l.network]} />
            </svg>
          </a>
        </li>
      ))}
    </ul>
  );

  const text = (
    <>
      <Tag className={cn("font-semibold leading-tight", v === "horizontal" ? "text-base" : "text-lg")} {...(Tag === "div" ? { role: "heading", "aria-level": 3 } : {})}>
        {name}
      </Tag>
      {role && <p className={cn("text-sm", v === "overlay" ? "text-white/80" : "text-muted-foreground")}>{role}</p>}
      {bio && <p className={cn("text-pretty text-sm leading-relaxed", v === "overlay" ? "text-white/80" : "text-muted-foreground")}>{bio}</p>}
    </>
  );

  return (
    <li data-slot="team-member" data-variant={v} className={cn(memberVariants({ variant }), className)} {...props}>
      {v === "overlay" ? (
        <>
          {photo}
          <div className="absolute inset-x-0 bottom-0 flex flex-col gap-1 bg-gradient-to-t from-black/85 via-black/55 to-transparent p-4 pt-16">
            {text}
            {socials && <div className="mt-2">{socials}</div>}
          </div>
        </>
      ) : v === "card" ? (
        <>
          {photo}
          <div className="flex flex-1 flex-col gap-1.5 p-4 @4xl/team:p-5">
            {text}
            {socials && <div className="mt-auto pt-3">{socials}</div>}
          </div>
        </>
      ) : v === "centered" ? (
        <>
          {photo}
          <div className="flex flex-col items-center gap-1">{text}</div>
          {socials}
        </>
      ) : (
        <>
          {photo}
          <div className="flex min-w-0 flex-1 flex-col gap-1">
            {text}
            {socials && <div className="pt-2">{socials}</div>}
          </div>
        </>
      )}
    </li>
  );
}

export { gridVariants, memberVariants };
export default Team;
