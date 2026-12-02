import { Marquee } from "../marquee";

const words = ["Design", "Build", "Ship", "Repeat"];

export default function MarqueeText() {
  return (
    <div className="w-full overflow-hidden rounded-lg border bg-muted/50 py-3">
      <Marquee duration={20} gap="2rem" repeat={4}>
        {words.map((w) => (
          <span key={w} className="flex items-center gap-8 text-2xl font-semibold tracking-tight text-title">
            {w}
            <span aria-hidden className="size-1.5 rounded-full bg-primary" />
          </span>
        ))}
      </Marquee>
    </div>
  );
}
