"use client";

import * as React from "react";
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
  NavbarThemeToggle,
  NavbarToggle,
} from "./navbar";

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

const demoIcon = {
  chart: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 3v18h18M7 15l4-4 3 3 5-6" /></svg>
  ),
  bolt: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M13 2 4 14h7l-1 8 9-12h-7l1-8z" /></svg>
  ),
  shield: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6l-8-3z" /></svg>
  ),
};

const links = ["Pricing", "Docs", "Blog"];

export default function NavbarView() {
  const [active, setActive] = React.useState("Docs");
  const pick = (name: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    setActive(name);
  };

  return (
    <div className="w-full self-start">
      <Navbar>
        <NavbarContent>
          <NavbarBrand href="#" onClick={(e) => e.preventDefault()}>
            <DemoLogo />
          </NavbarBrand>

          <NavbarNav className="ml-4">
            <NavbarDropdown label="Products">
              <NavbarDropdownItem href="#" icon={demoIcon.chart} description="See what your users do.">
                Analytics
              </NavbarDropdownItem>
              <NavbarDropdownItem href="#" icon={demoIcon.bolt} description="Run tasks without code.">
                Automations
              </NavbarDropdownItem>
              <NavbarDropdownItem href="#" icon={demoIcon.shield} description="Keep every account safe.">
                Security
              </NavbarDropdownItem>
            </NavbarDropdown>
            {links.map((l) => (
              <NavbarLink key={l} href="#" active={active === l} onClick={pick(l)}>
                {l}
              </NavbarLink>
            ))}
          </NavbarNav>

          <NavbarActions>
            <NavbarThemeToggle />
            <NavbarButton variant="ghost" href="#">Sign in</NavbarButton>
            <NavbarButton href="#">Get started</NavbarButton>
          </NavbarActions>

          <NavbarToggle />
        </NavbarContent>

        <NavbarMobileMenu>
          {["Products", ...links].map((l) => (
            <NavbarLink key={l} href="#" active={active === l} onClick={pick(l)}>
              {l}
            </NavbarLink>
          ))}
          <div className="mt-2 grid grid-cols-2 gap-2">
            <NavbarButton variant="outline" href="#">Sign in</NavbarButton>
            <NavbarButton href="#">Get started</NavbarButton>
          </div>
        </NavbarMobileMenu>
      </Navbar>
    </div>
  );
}
