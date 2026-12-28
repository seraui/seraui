"use client";

import * as React from "react";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../dropdown";

const icon = {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

const BellIcon = ({ className = "size-5" }: { className?: string }) => (
  <svg {...icon} className={className}>
    <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
    <path d="M13.73 21a2 2 0 0 1-3.46 0" />
  </svg>
);
const CheckIcon = () => (
  <svg {...icon} className="size-4">
    <polyline points="20 6 9 17 4 12" />
  </svg>
);
const XIcon = () => (
  <svg {...icon} className="size-4">
    <path d="M18 6 6 18" />
    <path d="m6 6 12 12" />
  </svg>
);
const SettingsIcon = () => (
  <svg {...icon}>
    <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" />
    <circle cx="12" cy="12" r="3" />
  </svg>
);

const iconButton =
  "flex size-7 cursor-pointer items-center justify-center rounded-md text-muted-foreground outline-none transition-colors hover:bg-accent focus-visible:ring-[3px] focus-visible:ring-ring/50";

type Notification = {
  id: number;
  title: string;
  message: string;
  time: string;
  unread: boolean;
};

const initialNotifications: Notification[] = [
  { id: 1, title: "New message", message: "You have a new message from Sarah", time: "2 min ago", unread: true },
  { id: 2, title: "System update", message: "Your system has been updated successfully", time: "1 hour ago", unread: true },
  { id: 3, title: "Payment received", message: "Payment of $99.00 has been processed", time: "3 hours ago", unread: false },
  { id: 4, title: "Welcome!", message: "Welcome to our platform. Get started with your first project.", time: "1 day ago", unread: false },
];

export default function NotificationDropdown() {
  const [notifications, setNotifications] = React.useState(initialNotifications);
  const unreadCount = notifications.filter((n) => n.unread).length;

  const markAsRead = (id: number) =>
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, unread: false } : n)));
  const dismiss = (id: number) => setNotifications((prev) => prev.filter((n) => n.id !== id));
  const markAllAsRead = () => setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })));

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        aria-label={unreadCount > 0 ? `Notifications, ${unreadCount} unread` : "Notifications"}
        className="relative flex size-11 cursor-pointer items-center justify-center rounded-xl border border-border bg-card text-foreground outline-none transition-colors hover:bg-accent hover:text-title focus-visible:ring-[3px] focus-visible:ring-ring/50"
      >
        <BellIcon className="size-6" />
        {unreadCount > 0 && (
          <span className="absolute -top-1.5 -right-1.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-destructive px-1 text-[11px] font-semibold leading-none text-destructive-foreground ring-2 ring-background">
            {unreadCount > 9 ? "9+" : unreadCount}
          </span>
        )}
      </DropdownMenuTrigger>

      {/* Only the list below scrolls; the header and footer stay in place. */}
      <DropdownMenuContent className="max-h-none w-80 overflow-hidden p-0" align="center">
        <div className="flex items-center justify-between px-4 py-3">
          <div>
            <p className="font-semibold text-title">Notifications</p>
            <p className="text-xs text-muted-foreground">
              {unreadCount > 0
                ? `You have ${unreadCount} unread notification${unreadCount !== 1 ? "s" : ""}`
                : "You're all caught up"}
            </p>
          </div>
          {unreadCount > 0 && (
            <button
              type="button"
              onClick={markAllAsRead}
              className="cursor-pointer rounded-md px-2 py-1 text-xs font-medium text-primary outline-none hover:bg-accent focus-visible:ring-[3px] focus-visible:ring-ring/50"
            >
              Mark all read
            </button>
          )}
        </div>
        <DropdownMenuSeparator className="mx-0 my-0" />

        <div className="max-h-80 overflow-y-auto">
          {notifications.length > 0 ? (
            notifications.map((n) => (
              <div
                key={n.id}
                className={`flex items-start gap-3 border-b px-4 py-3 last:border-b-0 ${n.unread ? "bg-primary/5" : ""}`}
              >
                <span
                  aria-hidden
                  className={`mt-1.5 size-2 shrink-0 rounded-full ${n.unread ? "bg-primary" : "bg-transparent"}`}
                />
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium text-title">
                    {n.title}
                    {n.unread && <span className="sr-only"> (unread)</span>}
                  </p>
                  <p className="mt-0.5 text-sm text-muted-foreground">{n.message}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{n.time}</p>
                </div>
                <div className="flex items-center gap-0.5">
                  {n.unread && (
                    <button
                      type="button"
                      onClick={() => markAsRead(n.id)}
                      className={`${iconButton} hover:text-success`}
                      aria-label={`Mark "${n.title}" as read`}
                      title="Mark as read"
                    >
                      <CheckIcon />
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => dismiss(n.id)}
                    className={`${iconButton} hover:text-destructive`}
                    aria-label={`Dismiss "${n.title}"`}
                    title="Dismiss"
                  >
                    <XIcon />
                  </button>
                </div>
              </div>
            ))
          ) : (
            <div className="flex flex-col items-center gap-2 p-8 text-muted-foreground">
              <BellIcon className="size-10 opacity-40" />
              <p className="text-sm">No notifications</p>
            </div>
          )}
        </div>

        <DropdownMenuSeparator className="mx-0 my-0" />
        <div className="p-1">
          <DropdownMenuItem className="justify-center">
            <SettingsIcon />
            Notification settings
          </DropdownMenuItem>
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
