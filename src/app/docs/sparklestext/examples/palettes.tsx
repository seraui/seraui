import { SparklesText } from "../sparklestext";

const items = [
  { text: "Magic", colors: ["#9E7AFF", "#FE8BBB"] },
  { text: "Gold", colors: ["#fde047", "#f97316"] },
  { text: "Ice", colors: ["#67e8f9", "#a5b4fc"] },
  { text: "Theme", colors: ["var(--color-primary)", "#ec4899"] },
];

export default function PalettesExample() {
  return (
    <div className="grid w-full grid-cols-2 gap-4 p-6">
      {items.map((item) => (
        <div
          key={item.text}
          className="flex items-center justify-center rounded-lg border border-border bg-card p-8"
        >
          <SparklesText colors={item.colors} className="text-3xl font-bold text-foreground">
            {item.text}
          </SparklesText>
        </div>
      ))}
    </div>
  );
}
