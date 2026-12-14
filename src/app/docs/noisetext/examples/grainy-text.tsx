import { NoiseText } from "../noisetext";

export default function GrainyTextExample() {
  return (
    <div className="flex w-full flex-col items-center gap-6 bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 px-6 py-14">
      <NoiseText glass={false} grainyText intensity={0.35} as="p">
        <span className="bg-gradient-to-r from-orange-300 via-pink-400 to-violet-400 bg-clip-text text-6xl font-black text-transparent md:text-8xl">
          Grainy
        </span>
      </NoiseText>
      <NoiseText glass={false} grainyText intensity={0.7} as="p">
        <span className="text-4xl font-bold text-white md:text-6xl">Heavy grain</span>
      </NoiseText>
    </div>
  );
}
