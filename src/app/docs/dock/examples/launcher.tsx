"use client";

import * as React from "react";
import { Dock, DockItem, DockSeparator } from "../dock";
import { CameraIcon, FolderIcon, GlobeIcon, MusicIcon, TrashIcon } from "./icons";

const apps = [
  { id: "browser", label: "Browser", Icon: GlobeIcon },
  { id: "files", label: "Files", Icon: FolderIcon },
  { id: "music", label: "Music", Icon: MusicIcon },
  { id: "camera", label: "Camera", Icon: CameraIcon },
];

// Items without `href` are buttons. Here they open and close "apps", and the dot shows what is open.
export default function DockLauncher() {
  const [open, setOpen] = React.useState<string[]>(["browser"]);
  const toggle = (id: string) => setOpen((o) => (o.includes(id) ? o.filter((x) => x !== id) : [...o, id]));

  return (
    <div className="flex w-full flex-col items-center gap-8 px-4 pb-10 pt-20">
      <p role="status" className="text-sm text-muted-foreground">
        {open.length ? `Open: ${apps.filter((a) => open.includes(a.id)).map((a) => a.label).join(", ")}` : "No app is open"}
      </p>
      <Dock aria-label="Apps" size={48}>
        {apps.map(({ id, label, Icon }) => (
          <DockItem key={id} label={label} active={open.includes(id)} onClick={() => toggle(id)}>
            <Icon />
          </DockItem>
        ))}
        <DockSeparator />
        <DockItem label="Close all" onClick={() => setOpen([])} disabled={!open.length}>
          <TrashIcon />
        </DockItem>
      </Dock>
    </div>
  );
}
