import Link from 'next/link';
import { FaDiscord, FaGithub } from 'react-icons/fa';
import { topNavigation } from '@/constants/navigation';

const linkClass =
  'rounded-sm outline-none transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-ring [@media(hover:hover)]:hover:text-foreground';

const social = [
  { label: 'GitHub', href: 'https://github.com/seraui/seraui', Icon: FaGithub },
  { label: 'Discord', href: 'https://discord.gg/whEJ7K8de', Icon: FaDiscord },
];

export const Footer = () => (
  <footer className="border-t text-sm text-muted-foreground">
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 py-8 sm:px-6 md:flex-row md:items-center md:justify-between">
      <p>
        © {new Date().getFullYear()} Sera UI. Built on{' '}
        <a
          href="https://ui.shadcn.com"
          target="_blank"
          rel="noopener noreferrer"
          className={`${linkClass} font-medium text-foreground underline underline-offset-4`}
        >
          shadcn/ui
        </a>
        .
      </p>

      <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
        <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-3">
          {topNavigation.map((item) => (
            <Link key={item.label} href={item.href} className={linkClass}>
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex gap-4 text-xl">
          {social.map(({ label, href, Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className={linkClass}
            >
              <Icon aria-hidden="true" />
            </a>
          ))}
        </div>
      </div>
    </div>
  </footer>
);
