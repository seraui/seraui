// Brand logos from svgl.app, stored in /public/logos/marquee.
// Logos with a light and a dark version swap with the theme.
const Img = ({ src, className }: { src: string; className?: string }) => (
  <img src={src} alt="" aria-hidden draggable={false} className={`h-full w-auto ${className ?? ""}`} />
);

const Themed = ({ name }: { name: string }) => (
  <>
    <Img src={`/logos/marquee/${name}-light.svg`} className="dark:hidden" />
    <Img src={`/logos/marquee/${name}-dark.svg`} className="hidden dark:block" />
  </>
);

export const ReactLogo = () => <Themed name="react" />;
export const AstroLogo = () => <Themed name="astro" />;
export const RemixLogo = () => <Themed name="remix" />;
export const NextjsLogo = () => <Img src="/logos/marquee/nextjs.svg" className="dark:invert" />;
export const VueLogo = () => <Img src="/logos/marquee/vue.svg" />;
export const SvelteLogo = () => <Img src="/logos/marquee/svelte.svg" />;
export const TailwindLogo = () => <Img src="/logos/marquee/tailwind.svg" />;
export const TSLogo = () => <Img src="/logos/marquee/typescript.svg" />;
