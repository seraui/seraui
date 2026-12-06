"use client";

import { FancyTabs } from "./tabs-fancy";

const tabs = [
  { id: 1, name: "Photos", icon: "📸", content: "This is the PHOTOS tab content. Here you would display your photo gallery or image collection." },
  { id: 2, name: "Music", icon: "🎵", content: "This is the MUSIC tab content. Here you would display your music player or audio tracks." },
  { id: 3, name: "Videos", icon: "🎬", content: "This is the VIDEOS tab content. Here you would display your video player or video collection." },
];

export default function TabsViewFancy() {
  return (
    <div className="flex w-full justify-center p-4">
      <FancyTabs items={tabs} loadingDelay={400} contentHeight={256} />
    </div>
  );
}
