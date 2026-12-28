import { getInstallSource } from '@/lib/component-reference';
// The whole registry index. Keep this module out of client components.
import { components } from '@/scripts/components';

/**
 * Turns `add <name>.json` into the command people run, with the namespaced install source.
 * A name outside the registry throws, which fails the build: MDX is not type-checked.
 * Other commands, such as `mcp init`, are returned as is.
 */
export const resolveAddCommand = (command: string) => {
  const target = command.match(/^\s*add(?=\s|$)([\s\S]*)$/)?.[1].trim();
  if (target === undefined) return command;

  const name = target.replace(/^"(.*)"$/, '$1').replace(/\.json$/, '');
  if (!components.some((component) => component.name === name)) {
    throw new Error(
      `Unknown registry name "${name}" in the command "${command}": it is not in src/scripts/components.ts`
    );
  }
  return `add ${getInstallSource(name)}`;
};
