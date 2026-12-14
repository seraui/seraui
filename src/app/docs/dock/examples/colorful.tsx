"use client";

import { Dock, DockItem } from "../dock";
import { HeartIcon, HomeIcon, StarIcon, ZapIcon, CameraIcon, GlobeIcon } from "./icons";

const items = [
  { label: "Home", Icon: HomeIcon, tone: "from-sky-400 to-blue-600" },
  { label: "Favorites", Icon: HeartIcon, tone: "from-pink-400 to-rose-600" },
  { label: "Starred", Icon: StarIcon, tone: "from-amber-400 to-orange-600" },
  { label: "Power", Icon: ZapIcon, tone: "from-violet-400 to-purple-600" },
  { label: "Camera", Icon: CameraIcon, tone: "from-emerald-400 to-teal-600" },
  { label: "Browser", Icon: GlobeIcon, tone: "from-indigo-400 to-cyan-600" },
];

// Each item has its own gradient with the `tone` prop.
export default function DockColorful() {
  return (
    <div className="flex w-full items-end justify-center px-4 pb-10 pt-24">
      <Dock variant="colorful" aria-label="Apps" gap={12}>
        {items.map(({ label, Icon, tone }) => (
          <DockItem key={label} label={label} tone={tone} href="#">
            <Icon />
          </DockItem>
        ))}
      </Dock>
    </div>
  );
}
