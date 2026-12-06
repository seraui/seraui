"use client";

import Gradient from "../gradient";

export default function CustomExample() {
  return (
    <div className="mx-auto grid w-full max-w-4xl gap-8 p-6 sm:grid-cols-2">
      <Gradient colors={["#f43f5e", "#f59e0b", "#facc15"]} glow="none" borderWidth={1} animated={false}>
        <div className="p-6">
          <p className="font-semibold">Plain border</p>
          <p className="text-sm text-muted-foreground">glow=&quot;none&quot;, borderWidth=1, animated=false</p>
        </div>
      </Gradient>
      <Gradient colors={["#22d3ee", "#a78bfa", "#f472b6"]} glow="strong" borderWidth={3} duration={8} radius={24}>
        <div className="p-6">
          <p className="font-semibold">Strong glow</p>
          <p className="text-sm text-muted-foreground">glow=&quot;strong&quot;, borderWidth=3, duration=8</p>
        </div>
      </Gradient>
    </div>
  );
}
