"use client";

import {
  Navbar,
  NavbarBrand,
  NavbarContent,
  NavbarDropdown,
  NavbarDropdownItem,
  NavbarDropdownLabel,
  NavbarDropdownSeparator,
  NavbarIconButton,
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

const bell = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M6 8a6 6 0 1 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10.3 21a1.9 1.9 0 0 0 3.4 0" />
  </svg>
);

/** A dashboard bar: search, theme switch, notifications with a badge, and an account menu. */
export default function NavbarApp() {
  return (
    <div className="w-full self-start">
      <Navbar>
        <NavbarContent className="h-14 max-w-none">
          <NavbarBrand href="#" onClick={(e) => e.preventDefault()}>
            <DemoLogo />
          </NavbarBrand>
          <NavbarNav className="ml-2">
            <NavbarLink href="#" active>Overview</NavbarLink>
            <NavbarLink href="#">Reports</NavbarLink>
            <NavbarLink href="#">Team</NavbarLink>
          </NavbarNav>
          <NavbarSpacer />

          <NavbarSearch />
          <NavbarThemeToggle />

          <NavbarDropdown
            label={
              <span className="relative flex">
                {bell}
                <span aria-hidden="true" className="absolute -right-1.5 -top-1.5 flex size-4 items-center justify-center rounded-full bg-destructive text-[10px] font-semibold text-white">2</span>
              </span>
            }
            aria-label="Notifications, 2 new"
            align="end"
            chevron={false}
            triggerClassName="relative size-9 justify-center p-0 [&_svg]:size-5"
            panelClassName="w-80"
          >
            <NavbarDropdownLabel>Notifications</NavbarDropdownLabel>
            <NavbarDropdownItem href="#" description="2 minutes ago">New report is ready</NavbarDropdownItem>
            <NavbarDropdownItem href="#" description="1 hour ago">Ana joined the team</NavbarDropdownItem>
            <NavbarDropdownItem href="#" description="Yesterday">Backup finished</NavbarDropdownItem>
          </NavbarDropdown>

          <NavbarDropdown
            label={<span className="flex size-9 items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-foreground">N</span>}
            aria-label="Account"
            align="end"
            chevron={false}
            triggerClassName="rounded-full p-0 hover:bg-transparent"
            panelClassName="w-56"
          >
            <NavbarDropdownLabel>naim@example.com</NavbarDropdownLabel>
            <NavbarDropdownItem href="#">Profile</NavbarDropdownItem>
            <NavbarDropdownItem href="#">Settings</NavbarDropdownItem>
            <NavbarDropdownSeparator />
            <NavbarDropdownItem href="#">Sign out</NavbarDropdownItem>
          </NavbarDropdown>

          <NavbarToggle className="ml-0" />
        </NavbarContent>
        <NavbarMobileMenu>
          <NavbarSearch className="mb-2 block w-full" />
          <NavbarLink href="#" active>Overview</NavbarLink>
          <NavbarLink href="#">Reports</NavbarLink>
          <NavbarLink href="#">Team</NavbarLink>
        </NavbarMobileMenu>
      </Navbar>
    </div>
  );
}
