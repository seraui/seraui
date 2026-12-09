// Logos are the official ones from svgl.app, saved in public/logos/frameworks.
// Where svgl has a light and a dark version, the one for the current theme shows.
type Logo = { light: string; dark?: string };

const base = "/logos/frameworks/";

const frameworks: { name: string; url: string; logo: Logo }[] = [
  { name: "Next.js", url: "https://ui.shadcn.com/docs/installation/next", logo: { light: "nextjs.svg" } },
  { name: "Vite", url: "https://ui.shadcn.com/docs/installation/vite", logo: { light: "vite.svg" } },
  { name: "Laravel", url: "https://ui.shadcn.com/docs/installation/laravel", logo: { light: "laravel.svg" } },
  {
    name: "React Router",
    url: "https://ui.shadcn.com/docs/installation/react-router",
    logo: { light: "react-router-light.svg", dark: "react-router-dark.svg" },
  },
  { name: "Astro", url: "https://ui.shadcn.com/docs/installation/astro", logo: { light: "astro-light.svg", dark: "astro-dark.svg" } },
  {
    name: "TanStack Start",
    url: "https://ui.shadcn.com/docs/installation/tanstack",
    logo: { light: "tanstack-light.svg", dark: "tanstack-dark.svg" },
  },
  {
    name: "TanStack Router",
    url: "https://ui.shadcn.com/docs/installation/tanstack-router",
    logo: { light: "tanstack-light.svg", dark: "tanstack-dark.svg" },
  },
  { name: "Manual", url: "https://ui.shadcn.com/docs/installation/manual", logo: { light: "react-light.svg", dark: "react-dark.svg" } },
];

const logoClass = "mb-2 h-10 w-10 object-contain transition-transform group-hover:scale-110";

function FrameworkLogo({ logo }: { logo: Logo }) {
  return (
    <>
      <img src={base + logo.light} alt="" width={40} height={40} className={logo.dark ? `${logoClass} dark:hidden` : logoClass} />
      {logo.dark && (
        <img src={base + logo.dark} alt="" width={40} height={40} className={`${logoClass} hidden dark:block`} />
      )}
    </>
  );
}

export default function Install() {
  return (
    <div className="flex flex-col gap-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {frameworks.map((fw) => (
          <a
            key={fw.name}
            href={fw.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group rounded-2xl p-6 flex flex-col items-center justify-center transition-all duration-300 bg-white/30 dark:bg-zinc-900/40 backdrop-blur-md border border-zinc-200/60 dark:border-zinc-700/60 shadow-xl hover:shadow-2xl hover:-translate-y-1 hover:scale-[1.03] ring-1 ring-zinc-100/40 dark:ring-zinc-800/40 hover:ring-2 hover:ring-blue-300/40 dark:hover:ring-blue-400/40"
            style={{ boxShadow: '0 8px 32px 0 rgba(31, 38, 135, 0.10)' }}
          >
            <span className="flex items-center justify-center mb-2">
              <span className="transition-all duration-300 group-hover:drop-shadow-[0_0_12px_rgba(59,130,246,0.25)]">
                <FrameworkLogo logo={fw.logo} />
              </span>
            </span>
            <span className="font-semibold text-base text-zinc-900 dark:text-zinc-100 group-hover:text-blue-600 dark:group-hover:text-blue-400">
              {fw.name}
            </span>
          </a>
        ))}
      </div>
      <div className="flex justify-end">
        <a
          href="https://ui.shadcn.com/docs/installation"
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-600 dark:text-blue-400 font-medium underline underline-offset-2 hover:text-blue-800 dark:hover:text-blue-300"
        >
          See all installation guides →
        </a>
      </div>
    </div>
  );
}
