import { GradientText } from "../gradient-text";

export default function GradientExample() {
  return (
    <div className="flex w-full flex-col items-center gap-4 p-6">
      <GradientText className="text-4xl font-black md:text-6xl">Beautiful gradients</GradientText>
      <GradientText
        colors={["#22d3ee", "#34d399", "#a3e635"]}
        speed={4}
        className="text-2xl font-bold"
      >
        Pick your own colors
      </GradientText>
    </div>
  );
}
