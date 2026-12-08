"use client";

import { Dock, DockItem } from "../dock";
import { BellIcon, HomeIcon, MessageIcon, PlusIcon, SearchIcon, FolderIcon, ImageIcon, MusicIcon, VideoIcon } from "./icons";

// The same dock in three more looks: minimal, solid and floating.
export default function DockVariants() {
  return (
    <div className="flex w-full flex-col items-center gap-14 px-4 pb-10 pt-20">
      <Dock variant="minimal" aria-label="Minimal">
        {[HomeIcon, SearchIcon, BellIcon, MessageIcon, PlusIcon].map((Icon, i) => (
          <DockItem key={i} label={["Home", "Search", "Alerts", "Messages", "New"][i]} href="#">
            <Icon />
          </DockItem>
        ))}
      </Dock>
      <Dock variant="solid" aria-label="Solid" size={40}>
        {[HomeIcon, SearchIcon, BellIcon, MessageIcon].map((Icon, i) => (
          <DockItem key={i} label={["Home", "Search", "Alerts", "Messages"][i]} href="#" active={i === 0}>
            <Icon />
          </DockItem>
        ))}
      </Dock>
      <Dock variant="floating" aria-label="Floating" size={52} gap={12}>
        {[FolderIcon, ImageIcon, MusicIcon, VideoIcon].map((Icon, i) => (
          <DockItem key={i} label={["Files", "Photos", "Music", "Videos"][i]} href="#">
            <Icon />
          </DockItem>
        ))}
      </Dock>
    </div>
  );
}
