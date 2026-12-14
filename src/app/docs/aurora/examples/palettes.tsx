import { AuroraText } from "../aurora";

const palettes = [
  { name: "Sunset", colors: ["#f97316", "#ef4444", "#ec4899"], speed: 0.8 },
  { name: "Ocean", colors: ["#06b6d4", "#3b82f6", "#6366f1"], speed: 1.5 },
  { name: "Forest", colors: ["#84cc16", "#22c55e", "#14b8a6"], speed: 1 },
  { name: "Theme", colors: ["var(--color-primary)", "#ec4899", "var(--color-primary)"], speed: 1 },
];

export default function PalettesExample() {
  return (
    <div className="grid w-full grid-cols-2 gap-4 p-6">
      {palettes.map((p) => (
        <div
          key={p.name}
          className="flex flex-col items-center gap-1 rounded-lg border border-border bg-card p-5"
        >
          <AuroraText colors={p.colors} speed={p.speed} className="text-3xl font-bold">
            {p.name}
          </AuroraText>
          <span className="text-xs text-muted-foreground">speed {p.speed}</span>
        </div>
      ))}
    </div>
  );
}
