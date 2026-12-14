"use client";

import { Dock, DockItem, DockSeparator } from "./dock";
import { EditIcon, FolderIcon, HomeIcon, MailIcon, MessageIcon, SearchIcon } from "./examples/icons";

export default function DockView() {
  return (
    <div className="flex w-full items-end justify-center px-4 pb-10 pt-24">
      <Dock aria-label="Main">
        <DockItem label="Home" href="#" active>
          <HomeIcon />
        </DockItem>
        <DockItem label="Search" href="#">
          <SearchIcon />
        </DockItem>
        <DockItem label="Files" href="#">
          <FolderIcon />
        </DockItem>
        <DockSeparator />
        <DockItem label="Messages" href="#">
          <MessageIcon />
        </DockItem>
        <DockItem label="Mail" href="#">
          <MailIcon />
        </DockItem>
        <DockItem label="Write" href="#">
          <EditIcon />
        </DockItem>
      </Dock>
    </div>
  );
}
