import { NoiseText } from "./noisetext";

export default function NoisetextView() {
  return (
    <div className="relative flex w-full items-center justify-center overflow-hidden py-16">
      {/* Colorful blobs behind the glass, so the blur and grain are visible. */}
      <div aria-hidden="true" className="absolute left-1/4 top-6 size-40 rounded-full bg-emerald-400/60 blur-2xl" />
      <div aria-hidden="true" className="absolute bottom-4 right-1/4 size-44 rounded-full bg-fuchsia-400/50 blur-2xl" />
      <NoiseText grainyText className="px-8 py-4">
        <span className="bg-gradient-to-t from-green-300 to-green-600 bg-clip-text font-mono text-6xl font-bold text-transparent">
          SERA UI
        </span>
      </NoiseText>
    </div>
  );
}
