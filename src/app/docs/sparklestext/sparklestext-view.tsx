import { SparklesText } from "./sparklestext";

export default function SparklesTextView() {
  return (
    <div className="flex w-full items-center justify-center p-10">
      <SparklesText
        as="p"
        colors={["#fde047", "#f97316"]}
        sparkleCount={16}
        sparkleSize={18}
        className="text-5xl font-bold tracking-tight text-foreground md:text-7xl"
      >
        Starship
      </SparklesText>
    </div>
  );
}
