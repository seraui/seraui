import { Kbd } from "../kbd";

export default function VariantsExample() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-6 p-8">
      {(["default", "outline", "ghost"] as const).map((v) => (
        <div key={v} className="flex flex-col items-center gap-2">
          <Kbd variant={v}>Enter</Kbd>
          <span className="text-xs text-muted-foreground">{v}</span>
        </div>
      ))}
    </div>
  );
}
