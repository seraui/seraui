import { Kbd, KbdGroup } from "../kbd";

const items = [
  { label: "Copy", keys: ["⌘", "C"] },
  { label: "Paste", keys: ["⌘", "V"] },
  { label: "Search", keys: ["⌘", "K"] },
  { label: "Close", keys: ["Esc"] },
];

export default function MenuExample() {
  return (
    <div className="mx-auto w-full max-w-xs rounded-lg border border-border bg-card p-1 text-sm text-card-foreground">
      {items.map((item) => (
        <div key={item.label} className="flex items-center justify-between rounded-md px-3 py-2 hover:bg-accent">
          <span>{item.label}</span>
          <KbdGroup separator={null}>
            {item.keys.map((k) => (
              <Kbd key={k} variant="ghost" size="sm">
                {k}
              </Kbd>
            ))}
          </KbdGroup>
        </div>
      ))}
    </div>
  );
}
