import Tabs from "@/components/core/tabs";

const icon = (children: React.ReactNode) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {children}
  </svg>
);

const items = [
  { id: "inbox", name: "Inbox", badge: 4, icon: icon(<><rect width="20" height="16" x="2" y="4" rx="2" /><path d="m22 7-10 6L2 7" /></>), content: "You have four unread messages." },
  { id: "sent", name: "Sent", icon: icon(<><path d="m22 2-7 20-4-9-9-4z" /><path d="M22 2 11 13" /></>), content: "Messages you have sent." },
  { id: "drafts", name: "Drafts", badge: 2, icon: icon(<><path d="M12 20h9" /><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z" /></>), content: "Two messages waiting to be finished." },
  { id: "archive", name: "Archive", disabled: true, icon: icon(<><rect width="20" height="5" x="2" y="3" rx="1" /><path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8" /></>), content: "Archived messages." },
];

export default function IconsExample() {
  return (
    <div className="flex w-full justify-center p-4">
      <Tabs items={items} />
    </div>
  );
}
