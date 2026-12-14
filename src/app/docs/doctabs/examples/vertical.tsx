"use client";

import { VerticalTabs, type VerticalTab } from "../doctabs-vertical";

const icon = (children: React.ReactNode) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {children}
  </svg>
);

const panel = (title: string, text: string) => (
  <>
    <p className="mb-4 text-2xl font-bold">{title}</p>
    <p className="text-muted-foreground">{text}</p>
  </>
);

const tabs: VerticalTab[] = [
  {
    value: "dashboard",
    label: "Dashboard",
    badge: 3,
    icon: icon(<><rect width="7" height="9" x="3" y="3" rx="1" /><rect width="7" height="5" x="14" y="3" rx="1" /><rect width="7" height="9" x="14" y="12" rx="1" /><rect width="7" height="5" x="3" y="16" rx="1" /></>),
    content: panel("Dashboard", "An overview of your important metrics and recent activity, with the key numbers in one place."),
  },
  {
    value: "analytics",
    label: "Analytics",
    badge: 12,
    icon: icon(<><path d="M3 3v18h18" /><path d="m19 9-5 5-4-4-3 3" /></>),
    content: panel("Analytics", "Detailed reports, trends and insights. Track key metrics and find chances to grow."),
  },
  {
    value: "users",
    label: "Users",
    icon: icon(<><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /></>),
    content: panel("Users", "Manage your user base. View profiles, activity logs and engagement metrics."),
  },
  {
    value: "files",
    label: "Files",
    badge: 5,
    icon: icon(<><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5z" /><path d="M14 2v6h6" /></>),
    content: panel("Files", "Upload, download and share documents with your team, all kept in order."),
  },
];

export default function VerticalExample() {
  return (
    <div className="flex w-full justify-center p-4">
      <VerticalTabs tabs={tabs} defaultValue="analytics" />
    </div>
  );
}
