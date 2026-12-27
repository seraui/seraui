import { navigation } from '@/constants/navigation';
// Type only: importing the list itself would add the whole registry to the client bundle.
import type { RegistryName } from '@/scripts/components';

/** Where the site documents a Component. */
export const getDocsHref = (name: string) => `/docs/${name}`;

/** The file that holds a Component's source for the shadcn CLI and v0. */
export const getRegistryUrl = (name: string) =>
  `https://seraui.com/registry/${name}.json`;

/**
 * What every install command passes to `shadcn add`. Always the production URL, so that
 * the prerendered command and the one in the browser match (React hydration error #418).
 */
export const getInstallSource = (name: string) => getRegistryUrl(name);

/**
 * Everything the site shows about a Component, from its registry name.
 * TypeScript rejects unknown names. The throw covers Components missing from the docs navigation.
 */
export const getComponentReference = (name: RegistryName) => {
  const href = getDocsHref(name);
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
    name,
    href,
    title,
    installSource,
    installCommand: `npx shadcn@latest add ${installSource}`,
  };
};
