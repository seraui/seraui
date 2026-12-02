import { Marquee } from "../marquee";
import { AstroLogo, NextjsLogo, ReactLogo, RemixLogo, SvelteLogo, TailwindLogo, TSLogo, VueLogo } from "./logos";

const row1 = [ReactLogo, NextjsLogo, VueLogo, SvelteLogo];
const row2 = [AstroLogo, RemixLogo, TailwindLogo, TSLogo];

const Tile = ({ Logo }: { Logo: () => React.JSX.Element }) => (
  <div className="flex size-20 items-center justify-center rounded-2xl border bg-card p-5 text-muted-foreground">
    <Logo />
  </div>
);

export default function MarqueeLogosRows() {
  return (
    <div className="flex w-full flex-col gap-4">
      <Marquee fade duration={28} gap="1rem" repeat={6}>
        {row1.map((L, i) => <Tile key={i} Logo={L} />)}
      </Marquee>
      <Marquee fade reverse duration={34} gap="1rem" repeat={6}>
        {row2.map((L, i) => <Tile key={i} Logo={L} />)}
      </Marquee>
    </div>
  );
}
