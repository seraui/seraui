import { SparklesText } from "../sparklestext";

export default function InlineExample() {
  return (
    <div className="flex w-full justify-center p-8">
      <p className="text-center text-2xl font-semibold text-foreground md:text-4xl">
        Introducing our{" "}
        <SparklesText sparkleCount={8} sparkleSize={12} colors={["#34d399", "#22d3ee"]}>
          brand new
        </SparklesText>{" "}
        release
      </p>
    </div>
  );
}
