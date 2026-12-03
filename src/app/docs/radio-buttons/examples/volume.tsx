"use client";

import { VolumeSlider } from "../volume-slider";

export default function VolumeExample() {
  return (
    <div className="flex w-full justify-center p-8">
      <VolumeSlider defaultValue={60} />
    </div>
  );
}
