import { NumberTicker } from "../ticker";

const stats = [
  { label: "Downloads", value: 1280000, notation: "compact" as const, suffix: "+", decimals: 1 },
  { label: "Happy customers", value: 8450, suffix: "", decimals: 0 },
  { label: "Uptime", value: 99.98, suffix: "%", decimals: 2 },
  { label: "Revenue", value: 45200.5, prefix: "$", decimals: 2 },
];

export default function StatsExample() {
  return (
    <div className="grid w-full grid-cols-2 gap-4 p-6 md:grid-cols-4">
      {stats.map((s) => (
        <div
          key={s.label}
          className="flex flex-col items-center gap-1 rounded-lg border border-border bg-card p-4"
        >
          <NumberTicker
            value={s.value}
            notation={s.notation}
            prefix={s.prefix}
            suffix={s.suffix}
            decimalPlaces={s.decimals}
            className="text-2xl font-bold text-foreground md:text-3xl"
          />
          <span className="text-xs text-muted-foreground">{s.label}</span>
        </div>
      ))}
    </div>
  );
}
