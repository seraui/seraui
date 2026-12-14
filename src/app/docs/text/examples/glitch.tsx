import { GlitchText } from "../glitch-text";

export default function GlitchExample() {
  return (
    <div className="flex w-full flex-col items-center gap-6 p-6">
      <GlitchText className="text-4xl md:text-6xl">GLITCH EFFECT</GlitchText>
      <GlitchText onHover speed={2} className="text-2xl">
        HOVER ME
      </GlitchText>
      <GlitchText shadows={false} className="text-xl">
        NO COLOR SPLIT
      </GlitchText>
    </div>
  );
}
