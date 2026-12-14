import { Marquee } from "../marquee";

const items = ["Design systems", "Accessibility", "Dark mode", "Server components", "Animations", "Forms"];

const Column = ({ reverse }: { reverse?: boolean }) => (
  <Marquee vertical fade reverse={reverse} duration={22} gap="0.75rem" repeat={4} className="h-72 w-44">
    {items.map((t) => (
      <div key={t} className="rounded-lg border bg-card px-4 py-3 text-sm font-medium text-title">
        {t}
      </div>
    ))}
  </Marquee>
);

export default function MarqueeVertical() {
  return (
    <div className="flex justify-center gap-4">
      <Column />
      <Column reverse />
    </div>
  );
}
