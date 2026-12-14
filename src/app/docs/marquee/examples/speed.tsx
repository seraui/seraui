import { Marquee } from "../marquee";

const Chip = ({ children }: { children: React.ReactNode }) => (
  <span className="rounded-full border bg-card px-4 py-1.5 text-sm text-title">{children}</span>
);
const tags = ["React", "Tailwind", "TypeScript", "Next.js", "Vite", "Astro"];

export default function MarqueeSpeed() {
  return (
    <div className="flex w-full flex-col gap-4">
      {[10, 25, 60].map((d) => (
        <div key={d} className="flex flex-col gap-1">
          <p className="text-xs text-muted-foreground">duration={d}</p>
          <Marquee duration={d} gap="0.75rem" fade repeat={4}>
            {tags.map((t) => <Chip key={t}>{t}</Chip>)}
          </Marquee>
        </div>
      ))}
    </div>
  );
}
