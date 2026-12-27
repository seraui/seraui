import { cn } from '@/lib/utils';

const frameworks: { name: string; light: string; dark?: string; invertDark?: boolean }[] = [
  { name: 'Next.js', light: 'nextjs.svg', invertDark: true },
  { name: 'React', light: 'react-light.svg', dark: 'react-dark.svg' },
  { name: 'Vite', light: 'vite.svg' },
  { name: 'Astro', light: 'astro-light.svg', dark: 'astro-dark.svg' },
  { name: 'TanStack Start', light: 'tanstack-light.svg', dark: 'tanstack-dark.svg' },
  { name: 'React Router', light: 'react-router-light.svg', dark: 'react-router-dark.svg' },
];

const LOGO_SIZE = 28;

export const FrameworkRow = () => (
  <div className="flex flex-col items-center gap-5">
    <p className="text-sm text-muted-foreground">Works with your stack</p>
    <ul role="list" className="flex flex-wrap items-center justify-center gap-x-6 gap-y-5 sm:gap-x-9">
      {frameworks.map((f) => (
        <li
          key={f.name}
          className="grayscale transition-[filter] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] [@media(hover:hover)]:hover:grayscale-0"
        >
          <img
            src={`/logos/frameworks/${f.light}`}
            alt={f.name}
            title={f.name}
            width={LOGO_SIZE}
            height={LOGO_SIZE}
            style={{ height: LOGO_SIZE, width: 'auto' }}
            className={cn(f.dark && 'dark:hidden', f.invertDark && 'dark:invert')}
          />
          {f.dark ? (
            <img
              src={`/logos/frameworks/${f.dark}`}
              alt={f.name}
              title={f.name}
              width={LOGO_SIZE}
              height={LOGO_SIZE}
              style={{ height: LOGO_SIZE, width: 'auto' }}
              className="hidden dark:block"
            />
          ) : null}
        </li>
      ))}
    </ul>
  </div>
);
