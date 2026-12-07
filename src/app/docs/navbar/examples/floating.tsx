"use client";

import {
  Navbar,
  NavbarActions,
  NavbarBrand,
  NavbarButton,
  NavbarContent,
  NavbarLink,
  NavbarMobileMenu,
  NavbarNav,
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

export default function NavbarFloating() {
  return (
    <div className="relative w-full self-start overflow-hidden rounded-lg bg-linear-to-br from-primary/10 via-fuchsia-500/10 to-sky-500/10 pb-24">
      <Navbar variant="floating" sticky>
        <NavbarContent className="h-14 max-w-5xl">
          <NavbarBrand href="#" onClick={(e) => e.preventDefault()}>
            <DemoLogo />
          </NavbarBrand>
          <NavbarNav className="absolute left-1/2 -translate-x-1/2">
            <NavbarLink href="#" active>Home</NavbarLink>
            <NavbarLink href="#">Features</NavbarLink>
            <NavbarLink href="#">Pricing</NavbarLink>
          </NavbarNav>
          <NavbarActions>
            <NavbarButton href="#">Try free</NavbarButton>
          </NavbarActions>
          <NavbarToggle />
        </NavbarContent>
        <NavbarMobileMenu>
          <NavbarLink href="#" active>Home</NavbarLink>
          <NavbarLink href="#">Features</NavbarLink>
          <NavbarLink href="#">Pricing</NavbarLink>
          <NavbarButton href="#" className="mt-2">Try free</NavbarButton>
        </NavbarMobileMenu>
      </Navbar>
    </div>
  );
}
