import 'server-only'; // resolveAddCommand reads the whole registry index.

import { resolveAddCommand } from '@/lib/add-command';
import { CliBar } from './cli-bar';
import { PackageManagerTabs } from './package-manager-tabs';

type CommandProps = {
  /** What follows `shadcn@latest`. Write `add <name>.json` to install a Component. */
  command: string;
};

/** One shadcn command in a compact bar, for every package manager. */
export const Cli = ({ command }: CommandProps) => (
  <CliBar command={resolveAddCommand(command)} />
);

/** One shadcn command as a tab with a code block per package manager. */
export const PMTabs = ({ command }: CommandProps) => (
  <PackageManagerTabs command={resolveAddCommand(command)} />
);
