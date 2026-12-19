"use client";

import { Orbit, OrbitRing, type OrbitItem } from "./orbits";
import { SeraLogo } from "./examples/brand-icons";

// Brand logos from svgl.app, stored in /public/logos/orbits.
// Logos with a light and a dark version swap with the theme.
const Logo = ({ name, themed }: { name: string; themed?: boolean }) =>
  themed ? (
    <>
      <img src={`/logos/orbits/${name}-light.svg`} alt="" aria-hidden draggable={false} className="dark:hidden" />
      <img src={`/logos/orbits/${name}-dark.svg`} alt="" aria-hidden draggable={false} className="hidden dark:block" />
    </>
  ) : (
    <img src={`/logos/orbits/${name}.svg`} alt="" aria-hidden draggable={false} />
  );

const innerItems: OrbitItem[] = [
  { id: "react", label: "React", icon: <Logo name="react" themed /> },
  { id: "nextjs", label: "Next.js", icon: <Logo name="nextjs" /> },
  { id: "typescript", label: "TypeScript", icon: <Logo name="typescript" /> },
  { id: "tailwind", label: "Tailwind CSS", icon: <Logo name="tailwind" /> },
];

const outerItems: OrbitItem[] = [
  { id: "vite", label: "Vite", icon: <Logo name="vite" /> },
  { id: "astro", label: "Astro", icon: <Logo name="astro" themed /> },
  { id: "vue", label: "Vue", icon: <Logo name="vue" /> },
  { id: "svelte", label: "Svelte", icon: <Logo name="svelte" /> },
  { id: "figma", label: "Figma", icon: <Logo name="figma" /> },
  { id: "github", label: "GitHub", icon: <Logo name="github" themed /> },
];

export default function OrbitsView() {
  return (
    <div className="flex w-full items-center justify-center py-4">
      <Orbit
        label="Frameworks and tools orbiting Sera UI"
        centerLabel="Sera UI"
        pauseOnHover
        center={<SeraLogo />}
      >
        <OrbitRing items={innerItems} radius={104} duration={20} nodeSize="sm" />
        <OrbitRing items={outerItems} radius={168} duration={32} reverse track="dashed" />
      </Orbit>
    </div>
  );
}
