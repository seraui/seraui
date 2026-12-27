/**
 * PROTOTYPE, throwaway.
 * Question: what should the landing hero look like?
 * Picked: variant A, "Inset panel". Everything below the hero is the real page.
 */

import { EntranceStyles } from './shared';
import { VariantA } from './variant-a';

export const HeroPrototype = ({ componentCount }: { componentCount: number }) => (
  <>
    <EntranceStyles />
    <VariantA componentCount={componentCount} />
  </>
);
