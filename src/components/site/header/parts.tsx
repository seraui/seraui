"use client";

import type { ComponentProps, ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { getActiveTopLink, topNavigation } from "@/constants/navigation";
import { useGitHubStats } from "@/hooks/use-github-stats";

/** What the header hands to a look. Spread each one on a `<button>`. */
export type HeaderLookProps = {
  menuButton: ComponentProps<"button">;
  searchButton: ComponentProps<"button">;
};

/** The main links, with the one for the current page marked. */
export const TopLinks = ({
  className,
  linkClassName,
  onNavigate,
}: {
  className?: string;
  linkClassName: (isActive: boolean) => string;
  onNavigate?: () => void;
}) => {
  const pathname = usePathname().replace(/\/$/, "");
  const activeTopLink = getActiveTopLink(pathname);

  return (
    <nav aria-label="Main" className={className}>
      {topNavigation.map((item) => {
        const isActive = item.href === activeTopLink;
        return (
          <Link
            key={item.label}
            href={item.href}
            onClick={onNavigate}
            aria-current={
              isActive ? (item.href === pathname ? "page" : true) : undefined
            }
            className={linkClassName(isActive)}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
};

/** Link to the repository. The look renders the formatted star count. */
export const GitHubStarsLink = ({
  className,
  children,
}: {
  className: string;
  children: (stars: string) => ReactNode;
}) => {
  const { stars } = useGitHubStats();

  return (
    <Link
      href="https://github.com/seraui/seraui"
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      aria-label={`Sera UI on GitHub, ${stars} stars`}
    >
      {children(stars >= 1000 ? `${(stars / 1000).toFixed(1)}k` : `${stars}`)}
    </Link>
  );
};
