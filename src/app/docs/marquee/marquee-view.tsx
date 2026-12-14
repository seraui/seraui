import { Marquee } from "./marquee";

const items = [
  "Design systems", "Accessibility", "Dark mode", "Animations",
  "Forms", "Charts", "Navigation", "Feedback",
];

export default function MarqueeView() {
  return (
    <Marquee fade pauseOnHover duration={30} gap="1rem" className="w-full py-2">
      {items.map((t) => (
        <div
          key={t}
          className="flex h-14 items-center rounded-xl border bg-card px-6 text-sm font-medium text-title"
        >
          {t}
        </div>
      ))}
    </Marquee>
  );
}
