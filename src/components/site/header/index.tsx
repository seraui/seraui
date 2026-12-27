"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { SearchModal } from "../search-modal";
import { DocsBar } from "./docs-bar";
import { LandingPill } from "./landing-pill";
import { MobileMenu } from "./mobile-menu";
import type { HeaderLookProps } from "./parts";

const looks = { docs: DocsBar, landing: LandingPill };

/**
 * The site header. Owns search and its shortcut and the phone menu; a look
 * only decides how the bar is laid out. Render it once per page.
 */
const Header = ({ look = "docs" }: { look?: keyof typeof looks }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();

  // Keyboard shortcut for search (Cmd+K on Mac, Ctrl+K on Windows/Linux)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setMenuOpen(false);
        setSearchOpen(true);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Links close the menu themselves; this covers the browser's back button.
  useEffect(() => setMenuOpen(false), [pathname]);

  // Hand focus back however the menu closes. This cleanup runs before the
  // search modal's effect, so opening search from the menu still focuses search.
  useEffect(() => {
    if (!menuOpen) return;
    const menuButton = menuButtonRef.current;
    return () => menuButton?.focus({ preventScroll: true });
  }, [menuOpen]);

  const lookProps: HeaderLookProps = {
    menuButton: {
      ref: menuButtonRef,
      type: "button",
      onClick: () => setMenuOpen(true),
      "aria-label": "Open navigation menu",
      "aria-haspopup": "dialog",
      "aria-expanded": menuOpen,
    },
    searchButton: {
      type: "button",
      onClick: () => setSearchOpen(true),
      "aria-label": "Search",
    },
  };
  const Look = looks[look];

  return (
    <>
      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
      <Look {...lookProps} />
      <SearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
};

export default Header;
