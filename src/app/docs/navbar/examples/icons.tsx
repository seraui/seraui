"use client";

import * as React from "react";
import { Navbar, NavbarContent, NavbarLink, NavbarNav } from "../navbar";

const icon = (d: string) => (
  <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="size-4 shrink-0">
    <path d={d} />
  </svg>
);

const tabs = [
  { label: "Home", d: "m3 11 9-8 9 8v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z" },
  { label: "Alerts", d: "M6 8a6 6 0 1 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10.3 21a1.9 1.9 0 0 0 3.4 0" },
  { label: "Profile", d: "M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z" },
  { label: "Settings", d: "M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3h0a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5h0a1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8v0a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z" },
];

/**
 * A small pill with icons. The name of a link shows only for the current one, and on hover or focus.
 * The bar measures its own width, so give it a width (here `w-80`) instead of `w-fit`.
 */
export default function NavbarIcons() {
  const [active, setActive] = React.useState("Home");
  return (
    <div className="flex w-full justify-center self-start">
      <Navbar variant="floating" className="w-80 max-w-full px-0 pt-0">
        <NavbarContent className="h-auto justify-center gap-0 p-1.5">
          <NavbarNav aria-label="App" className="flex gap-1">
            {tabs.map((t) => {
              const on = active === t.label;
              return (
                <NavbarLink
                  key={t.label}
                  href="#"
                  active={on}
                  onClick={(e) => {
                    e.preventDefault();
                    setActive(t.label);
                  }}
                  className="group flex items-center gap-0 rounded-xl px-3 py-2 hover:gap-2 focus-visible:gap-2 aria-[current=page]:gap-2"
                >
                  {icon(t.d)}
                  <span className="grid grid-cols-[0fr] transition-[grid-template-columns] duration-300 group-hover:grid-cols-[1fr] group-focus-visible:grid-cols-[1fr] group-aria-[current=page]:grid-cols-[1fr] motion-reduce:transition-none">
                    <span className="overflow-hidden whitespace-nowrap">{t.label}</span>
                  </span>
                </NavbarLink>
              );
            })}
          </NavbarNav>
        </NavbarContent>
      </Navbar>
    </div>
  );
}
