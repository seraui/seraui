"use client";

import { CurvedText } from "../curved-text";

export default function SmileExample() {
  return (
    <CurvedText
      text="Smile, it is only a curve"
      curveHeight={-60}
      direction="right"
      speed={40}
      fontSize={48}
      height={180}
      className="text-primary"
    />
  );
}
