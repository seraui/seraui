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
import { cn } from "@/lib/utils";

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

/** `glass` blurs what is behind it, so it is best on top of an image or a colour. */
export default function NavbarGlass() {
  const link = "text-white/85 hover:bg-white/15 hover:text-white";
  return (
    <div className="relative w-full self-start overflow-hidden rounded-xl">
      <div aria-hidden="true" className="absolute inset-0 bg-linear-to-br from-indigo-600 via-fuchsia-600 to-orange-400" />
      {/* shapes that pass behind the bar, so you can see it blur them */}
      <div aria-hidden="true" className="absolute -left-6 -top-6 size-28 rounded-full bg-yellow-300" />
      <div aria-hidden="true" className="absolute left-1/2 top-2 h-10 w-40 rounded-full bg-cyan-300" />
      <div aria-hidden="true" className="absolute -right-8 top-0 size-32 rounded-full bg-white/70 blur-md" />

      <Navbar
        variant="glass"
        className="relative px-3 pt-3 text-white"
        barClassName="rounded-2xl border-white/30 bg-white/10 shadow-lg shadow-black/10 backdrop-blur-xl supports-[backdrop-filter]:bg-white/10"
      >
        <NavbarContent className="h-14 px-3 @2xl/navbar:px-4">
          <NavbarBrand href="#" onClick={(e) => e.preventDefault()}>
            <DemoLogo />
          </NavbarBrand>
          <NavbarNav className="ml-4">
            <NavbarLink href="#" active className={cn(link, "aria-[current=page]:bg-white/20 aria-[current=page]:text-white")}>Work</NavbarLink>
            <NavbarLink href="#" className={link}>About</NavbarLink>
            <NavbarLink href="#" className={link}>Contact</NavbarLink>
          </NavbarNav>
          <NavbarActions>
            <NavbarButton variant="outline" href="#" className="border-white/40 bg-white/15 text-white hover:bg-white/25">Say hello</NavbarButton>
          </NavbarActions>
          <NavbarToggle className="text-white hover:bg-white/15" />
        </NavbarContent>
        <NavbarMobileMenu className="border-white/20 [&_a]:text-white/90">
          <NavbarLink href="#" className={link}>Work</NavbarLink>
          <NavbarLink href="#" className={link}>About</NavbarLink>
          <NavbarLink href="#" className={link}>Contact</NavbarLink>
        </NavbarMobileMenu>
      </Navbar>

      <div className="relative px-8 pb-12 pt-16 text-white">
        <p className="text-3xl font-bold tracking-tight sm:text-4xl">Designer and builder</p>
        <p className="mt-2 text-sm text-white/85">The bar above blurs the shapes behind it.</p>
      </div>
    </div>
  );
}
