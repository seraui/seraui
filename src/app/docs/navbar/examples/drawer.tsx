"use client";

import {
  Navbar,
  NavbarBrand,
  NavbarButton,
  NavbarContent,
  NavbarLink,
  NavbarMobileMenu,
  NavbarNav,
  NavbarSearch,
  NavbarSpacer,
  NavbarThemeToggle,
  NavbarToggle,
} from "../navbar";

// A small logo used by the demo only. Replace it with your own.
function DemoLogo() {
  return (
    <span className="flex items-center gap-2">
      <span aria-hidden="true" className="flex size-7 items-center justify-center rounded-lg bg-primary text-primary-foreground">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="size-4">
          <path d="M4 17 10 7l4 6 2-3 4 7" />
        </svg>
      </span>
      Acme
    </span>
  );
}

const items = ["Latest", "Guides", "Podcast", "About"];

/** A blog header. Links have an animated underline, and the mobile menu is a drawer over the page. */
export default function NavbarDrawer() {
  return (
    <div className="w-full self-start">
      <Navbar variant="glass">
        <NavbarContent>
          <NavbarBrand href="#" onClick={(e) => e.preventDefault()}>
            <DemoLogo />
          </NavbarBrand>
          <NavbarNav className="ml-6 gap-2">
            {items.map((l, i) => (
              <NavbarLink key={l} href="#" variant="underline" active={i === 0}>
                {l}
              </NavbarLink>
            ))}
          </NavbarNav>
          <NavbarSpacer />
          <NavbarSearch />
          <NavbarThemeToggle />
          <NavbarToggle className="ml-0" />
        </NavbarContent>

        <NavbarMobileMenu mode="drawer" title="Browse">
          <NavbarSearch className="mb-3 block w-full" />
          {items.map((l, i) => (
            <NavbarLink key={l} href="#" active={i === 0}>
              {l}
            </NavbarLink>
          ))}
          <NavbarButton href="#" className="mt-4">Subscribe</NavbarButton>
        </NavbarMobileMenu>
      </Navbar>
    </div>
  );
}
