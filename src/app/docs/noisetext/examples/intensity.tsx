import { NoiseText } from "../noisetext";

const levels = [0.05, 0.15, 0.3, 0.5];

export default function IntensityExample() {
  return (
    <div className="relative flex w-full flex-wrap items-center justify-center gap-4 overflow-hidden py-12">
      <div aria-hidden="true" className="absolute inset-x-10 top-6 h-24 rounded-full bg-gradient-to-r from-sky-400/60 via-violet-400/60 to-pink-400/60 blur-2xl" />
      {levels.map((level) => (
        <NoiseText key={level} intensity={level} className="text-sm font-medium">
          intensity {level}
        </NoiseText>
      ))}
    </div>
  );
}
