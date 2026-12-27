"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, Search } from "lucide-react";
import { GitHubIcon } from "@/assets/icons/github";
import { Logo } from "@/assets/icons/logo";
import { cn } from "@/lib/utils";
import { ThemeSwitcher } from "../theme";
import { GitHubStarsLink, TopLinks, type HeaderLookProps } from "./parts";

/** A wide pill floating over the page that squeezes to an island once it scrolls. */
export const LandingPill = ({ menuButton, searchButton }: HeaderLookProps) => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="pointer-events-none fixed inset-x-0 top-4 z-50 flex justify-center px-3 sm:top-6">
      {/* Animating width is on purpose: the squeeze is the approved look. */}
      <header
        style={{ width: scrolled ? "min(100%, 46rem)" : "min(100%, max(80%, 46rem))" }}
        className={cn(
          "pointer-events-auto relative z-10 flex h-14 items-center justify-between gap-2 rounded-full border px-2 backdrop-blur-xl transition-[width,background-color,border-color,box-shadow] duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none md:gap-4 md:pl-5",
          scrolled
            ? "border-foreground/10 bg-background/75 shadow-[0_10px_40px_-12px_rgb(0_0_0/0.35)]"
            : "border-foreground/[0.07] bg-background/30 shadow-none"
        )}
      >
        <div className="flex shrink-0 items-center gap-1 md:gap-6">
          <button
            {...menuButton}
            className="grid size-9 shrink-0 cursor-pointer place-items-center rounded-full outline-none transition-[background-color,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] focus-visible:ring-2 focus-visible:ring-ring active:scale-[0.97] motion-reduce:active:scale-100 md:hidden [@media(hover:hover)]:hover:bg-foreground/[0.08]"
          >
            <Menu className="size-5" aria-hidden="true" />
          </button>
          <Link
            href="/"
            aria-label="Sera UI"
            className="flex items-center gap-2 rounded-md outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <Logo className="size-6 fill-rose-500" />
            {/* The narrowest phones have no room for the name next to the menu button. */}
            <span className="whitespace-nowrap text-[17px] font-semibold tracking-tight max-[359px]:hidden">
              Sera UI
            </span>
          </Link>
          <TopLinks
            className="hidden items-center md:flex"
            linkClassName={(isActive) =>
              cn(
                "rounded-full px-3 py-1.5 text-sm outline-none transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-ring [@media(hover:hover)]:hover:text-foreground",
                isActive ? "text-foreground" : "text-muted-foreground"
              )
            }
          />
        </div>
        <div className="flex min-w-0 items-center gap-2">
          {/* The field narrows to an icon once scrolled; label and shortcut fade. */}
          <button
            {...searchButton}
            className={cn(
              "flex h-9 w-9 min-w-9 cursor-pointer items-center overflow-hidden rounded-full border border-foreground/10 bg-foreground/[0.04] text-sm text-muted-foreground outline-none transition-[width,background-color] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none [@media(hover:hover)]:hover:bg-foreground/[0.08]",
              !scrolled && "lg:w-56"
            )}
          >
            {/* 34px = the 36px button minus its border: the icon sits dead centre. */}
            <span aria-hidden="true" className="grid size-[34px] shrink-0 place-items-center">
              <Search className="size-4" />
            </span>
            <span
              aria-hidden="true"
              className={cn(
                "flex flex-1 items-center justify-between whitespace-nowrap pr-1.5 transition-opacity duration-200 ease-[cubic-bezier(0.23,1,0.32,1)]",
                scrolled ? "opacity-0" : "opacity-0 lg:opacity-100"
              )}
            >
              Search
              <kbd className="rounded-full bg-foreground/[0.08] px-2 py-0.5 font-sans text-xs">⌘K</kbd>
            </span>
          </button>
          <GitHubStarsLink className="flex h-9 items-center gap-2 rounded-full border border-foreground/10 bg-foreground/[0.04] px-3 text-sm font-medium outline-none transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-ring [@media(hover:hover)]:hover:bg-foreground/[0.08]">
            {(stars) => (
              <>
                <GitHubIcon className="size-4 fill-current" />
                <span className="min-w-[3.5ch] tabular-nums">{stars}</span>
              </>
            )}
          </GitHubStarsLink>
          <ThemeSwitcher />
        </div>
      </header>
    </div>
  );
};
