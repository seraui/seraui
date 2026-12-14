"use client";

import { VideoText } from "../video-text";

export default function TwoLines() {
  return (
    <div className="h-64 w-full max-w-3xl">
      <VideoText
        src="https://ls29t3z55w.ufs.sh/f/JEKFIJDsOBct0vrmLYJRG8BKHmvZQkWJ9ElIVcNfzPg63Mbo"
        uppercase
        letterSpacing={0.02}
      >
        {"Move\nForward"}
      </VideoText>
    </div>
  );
}
