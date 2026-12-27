import { navigation } from '@/constants/navigation';
// Type only: importing the list itself would add the whole registry to the client bundle.
import type { RegistryName } from '@/scripts/components';

/** What `shadcn add` receives. The only place that decides how a Component is addressed. */
export const getInstallSource = (name: string) =>
  `https://seraui.com/registry/${name}.json`;

/**
 * Everything the site shows about a Component, from its registry name.
 * TypeScript rejects unknown names. The throw covers MDX, which is not type-checked,
 * and Components missing from the docs navigation.
 */
export const getComponentReference = (name: RegistryName) => {
  const href = `/docs/${name}`;
  const title = navigation
    .flatMap((group) => group.children)
    .find((child) => child.href === href)?.label;
  if (!title) {
    throw new Error(
      `Unknown registry name "${name}": no "${href}" entry in src/constants/navigation.ts`
    );
  }

  const installSource = getInstallSource(name);
  return {
    href,
    title,
    installSource,
    installCommand: `npx shadcn@latest add ${installSource}`,
  };
};
