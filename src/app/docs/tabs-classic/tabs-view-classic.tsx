"use client";

import { ClassicTabs } from "./tabs-classic";

const tabs = [
  { id: 1, name: "Photos", icon: "📸", color: "from-pink-500 to-rose-500", content: "This is the PHOTOS tab content. Here you would display your photo gallery or image collection." },
  { id: 2, name: "Music", icon: "🎵", color: "from-purple-500 to-indigo-500", content: "This is the MUSIC tab content. Here you would display your music player or audio tracks." },
  { id: 3, name: "Videos", icon: "🎬", color: "from-blue-500 to-cyan-500", content: "This is the VIDEOS tab content. Here you would display your video player or video collection." },
];

export default function TabsViewClassic() {
  return (
    <div className="flex w-full justify-center p-4">
      <ClassicTabs items={tabs} />
    </div>
  );
}
