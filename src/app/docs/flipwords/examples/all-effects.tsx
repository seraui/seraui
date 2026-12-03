import { FlipWords, type FlipWordsEffect } from "../flipwords";

const effects: FlipWordsEffect[] = ["blur", "flip", "slide", "fade"];

export default function AllEffectsExample() {
  return (
    <div className="grid w-full grid-cols-2 gap-4 p-6 md:grid-cols-4">
      {effects.map((effect) => (
        <div
          key={effect}
          className="flex flex-col items-center gap-2 rounded-lg border border-border bg-card p-4"
        >
          <p className="text-xl font-semibold">
            <FlipWords
              effect={effect}
              reserveSpace
              words={["simple", "quick", "elegant"]}
              duration={2000}
              className="text-primary"
            />
          </p>
          <span className="text-xs text-muted-foreground">{effect}</span>
        </div>
      ))}
    </div>
  );
}
