import { Marquee } from "../marquee";

const reviews = [
  { name: "Sarah Chen", role: "Product designer", text: "Sera UI saved us weeks. The components just work in dark mode." },
  { name: "Mahmud Rahman", role: "Full-stack developer", text: "Clean code I can copy and own. No surprise dependencies." },
  { name: "Alex Rivera", role: "Startup founder", text: "We shipped our landing page in a day with these blocks." },
  { name: "Priya Nair", role: "Frontend engineer", text: "Accessible by default, which is rare for UI kits." },
];

export default function MarqueeCards() {
  return (
    <Marquee pauseOnHover fade duration={45} gap="1rem" className="w-full" repeat={3}>
      {reviews.map((r) => (
        <figure key={r.name} className="w-72 shrink-0 rounded-xl border bg-card p-4">
          <blockquote className="text-sm text-title">&ldquo;{r.text}&rdquo;</blockquote>
          <figcaption className="mt-3 flex items-center gap-2">
            <span aria-hidden className="flex size-8 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold text-primary">
              {r.name.split(" ").map((w) => w[0]).join("")}
            </span>
            <span>
              <span className="block text-sm font-medium text-title">{r.name}</span>
              <span className="block text-xs text-muted-foreground">{r.role}</span>
            </span>
          </figcaption>
        </figure>
      ))}
    </Marquee>
  );
}
