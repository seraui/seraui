"use client";

import { TypewriterText } from "../typewriter-text";

export default function TypewriterExample() {
  return (
    <div className="flex w-full justify-center p-6 text-3xl font-bold md:text-4xl">
      <p>
        We build{" "}
        <TypewriterText
          words={["fast websites", "clean interfaces", "accessible apps"]}
          className="text-primary"
        />
      </p>
    </div>
  );
}
