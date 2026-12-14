"use client";

import { CurvedText } from "../curved-text";

export default function StaticExample() {
  return (
    <CurvedText
      text="Not draggable"
      separator=" ✦ "
      curveHeight={30}
      speed={25}
      interactive={false}
      fontSize={40}
      fontWeight={500}
      height={140}
      className="text-muted-foreground"
    />
  );
}
