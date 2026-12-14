import { AuroraText } from "../aurora";

export default function GlowExample() {
  return (
    <div className="flex w-full justify-center p-10">
      <p className="text-center text-4xl font-black text-foreground md:text-6xl">
        Northern{" "}
        <AuroraText glow colors={["#34d399", "#22d3ee", "#a78bfa"]}>
          lights
        </AuroraText>
      </p>
    </div>
  );
}
