import { Network, type NetworkNode } from '@/app/docs/network/network';
import { getComponentReference } from '@/lib/component-reference';
import { cn } from '@/lib/utils';
import type { RegistryName } from '@/scripts/components';
import { icons } from './icons';

const node = (
  name: RegistryName & keyof typeof icons,
  label: string
): NetworkNode => ({
  name: label,
  href: getComponentReference(name).href,
  image: icons[name],
});

const app: NetworkNode = { name: 'Your app', image: icons.app };

const rings = [
  [
    node('button', 'Button'),
    node('timeline', 'Timeline'),
    node('dock', 'Dock'),
    node('pricing', 'Pricing'),
  ],
  [
    node('search', 'Search'),
    node('login', 'Login'),
    node('text', 'Text effects'),
    node('hero', 'Hero'),
    node('ticker', 'Number ticker'),
    node('orbiting', 'Orbiting skills'),
  ],
];

/** Sera components plugged into "Your app". Still until a node is hovered or focused. */
export const AppNetwork = () => (
  <Network
    center={app}
    rings={rings}
    autoPlay={false}
    label="Components installed in your app"
    className={cn(
      'max-w-none [&_svg]:text-[color-mix(in_oklab,var(--primary)_28%,var(--background))]',
      '[&_li>*]:shadow-[0_1px_2px_rgb(0_0_0/0.08),0_6px_16px_-6px_rgb(0_0_0/0.2)]',
      // The first node is the hub: no pulse, and its label always shows.
      '[&_li:first-child>*]:animate-none [&_li:first-child_[role=presentation]]:opacity-100',
      // Nodes 1 to 5 (the hub and inner ring) are filled with the theme. The outer ring is paper.
      '[&_li:nth-child(-n+5)_img]:bg-[var(--fill)]',
      '[&_li:nth-child(n+6)_img]:bg-background dark:[&_li:nth-child(n+6)_img]:bg-white dark:[&_li:nth-child(n+6)_img]:invert'
    )}
  />
);
