"use client";

import { ClassicTabs, type ClassicTabItem } from "../tabs-classic";

const icon = (children: React.ReactNode) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {children}
  </svg>
);

const items: ClassicTabItem[] = [
  { id: "web", name: "Web", description: "Sites and apps", icon: icon(<><circle cx="12" cy="12" r="10" /><path d="M2 12h20" /><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" /></>), color: "from-sky-500 to-blue-600", content: "Websites and web apps, built to load fast and work everywhere.", href: "#web", cta: "See web work" },
  { id: "mobile", name: "Mobile", description: "Phones and tablets", icon: icon(<><rect width="14" height="20" x="5" y="2" rx="2" /><path d="M12 18h.01" /></>), color: "from-emerald-500 to-teal-500", content: "Apps for phones and tablets that feel at home on each device.", cta: "See mobile work" },
  { id: "design", name: "Design", description: "Brand and product", icon: icon(<><circle cx="13.5" cy="6.5" r=".5" /><circle cx="17.5" cy="10.5" r=".5" /><circle cx="8.5" cy="7.5" r=".5" /><circle cx="6.5" cy="12.5" r=".5" /><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.9 0 1.6-.7 1.6-1.6 0-.4-.2-.8-.4-1.1-.3-.3-.4-.7-.4-1.1 0-.9.7-1.6 1.6-1.6H16c3 0 5.5-2.5 5.5-5.5C22 6 17.5 2 12 2z" /></>), color: "from-amber-500 to-orange-500", content: "Brand, product and interface design with a clear point of view.", cta: false },
  { id: "ai", name: "AI", description: "Smart tools", icon: icon(<><path d="M12 8V4H8" /><rect width="16" height="12" x="4" y="8" rx="2" /><path d="M2 14h2M20 14h2M15 13v2M9 13v2" /></>), color: "from-fuchsia-500 to-purple-600", content: "Assistants and tools that save people time, with a human in the loop.", cta: "See AI work" },
];

export default function CustomExample() {
  return (
    <div className="flex w-full justify-center p-4">
      <ClassicTabs items={items} minCardWidth={6} />
    </div>
  );
}
