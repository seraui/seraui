"use client";

import { IconLibrary, type IconName } from "../svg-icons";

const names: IconName[] = ["home", "user", "mail", "bell", "heart", "star", "search", "sliders", "calendar", "lock", "camera", "globe"];

// A short list of icons, with no search and no controls.
export default function IconsCompact() {
  return <IconLibrary names={names} searchable={false} showControls={false} defaultSize={28} />;
}
