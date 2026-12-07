"use client";

import {
  Navbar,
  NavbarActions,
  NavbarBrand,
  NavbarButton,
  NavbarContent,
  NavbarDropdown,
  NavbarDropdownItem,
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

/** The brand sits in the middle, the links on the left and the buttons on the right. Links open menus on hover. */
export default function NavbarCentered() {
  return (
    <div className="w-full self-start">
      <Navbar>
        <NavbarContent>
          <NavbarNav className="flex-1">
            <NavbarDropdown label="Shop" hover panelClassName="w-52">
              <NavbarDropdownItem href="#">New arrivals</NavbarDropdownItem>
              <NavbarDropdownItem href="#">Best sellers</NavbarDropdownItem>
              <NavbarDropdownItem href="#">Sale</NavbarDropdownItem>
            </NavbarDropdown>
            <NavbarLink href="#">Stories</NavbarLink>
          </NavbarNav>

          <NavbarBrand href="#" onClick={(e) => e.preventDefault()} className="@max-xl/navbar:mr-auto">
            <DemoLogo />
          </NavbarBrand>

          <NavbarActions className="ml-0 flex-1 justify-end">
            <NavbarLink href="#">Help</NavbarLink>
            <NavbarButton variant="outline" href="#">Sign in</NavbarButton>
          </NavbarActions>
          <NavbarToggle className="ml-0" />
        </NavbarContent>
        <NavbarMobileMenu>
          <NavbarLink href="#">Shop</NavbarLink>
          <NavbarLink href="#">Stories</NavbarLink>
          <NavbarLink href="#">Help</NavbarLink>
          <NavbarButton variant="outline" href="#" className="mt-2">Sign in</NavbarButton>
        </NavbarMobileMenu>
      </Navbar>
    </div>
  );
}
