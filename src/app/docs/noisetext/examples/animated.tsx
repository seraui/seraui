import { NoiseText } from "../noisetext";

export default function AnimatedExample() {
  return (
    <div className="relative flex w-full items-center justify-center overflow-hidden py-14">
      <div aria-hidden="true" className="absolute left-1/3 top-4 size-36 rounded-full bg-orange-400/60 blur-2xl" />
      <div aria-hidden="true" className="absolute bottom-2 right-1/3 size-36 rounded-full bg-sky-400/60 blur-2xl" />
      <NoiseText animated intensity={0.4} className="px-8 py-4 text-3xl font-bold">
        Live static
      </NoiseText>
    </div>
  );
}
